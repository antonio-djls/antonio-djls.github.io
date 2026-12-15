import { useEffect, useRef } from "react";
import shader from "../shaders/light-field.wgsl?raw";

// Native WebGPU: a single triangle and one small uniform buffer.
export default function LightField({ paused, theme = "light", onStatus }) {
  const container = useRef(null);
  const pausedRef = useRef(paused);
  const themeRef = useRef(theme);
  const redrawRef = useRef(true);
  useEffect(() => {
    pausedRef.current = paused;
    redrawRef.current = true;
  }, [paused]);
  useEffect(() => {
    themeRef.current = theme;
    redrawRef.current = true;
  }, [theme]);
  useEffect(() => {
    const host = container.current;
    const root = host.parentElement;
    let cancelled = false,
      device,
      context,
      uniformBuffer,
      canvas;
    let frame, observer, resizeObserver;
    let visible = true,
      dirty = true,
      elapsed = 0,
      previous = 0,
      lastRender = 0;
    let firstFrame = true;
    const pointer = {
      x: 0.5,
      y: 0.48,
      targetX: 0.5,
      targetY: 0.48,
      pulse: -10,
    };
    const uniforms = new Float32Array(8);
    function fail(error) {
      if (cancelled) return;
      host.dataset.ready = "false";
      onStatus("static");
      cancelAnimationFrame(frame);
      cancelled = true;
      if (error)
        console.warn(
          "WebGPU indisponível; usando a composição estática.",
          error.message || error,
        );
    }
    const move = (event) => {
      if (pausedRef.current) return;
      const rect = root.getBoundingClientRect();
      pointer.targetX = (event.clientX - rect.left) / rect.width;
      pointer.targetY = 1 - (event.clientY - rect.top) / rect.height;
      dirty = true;
    };
    const leave = () => {
      pointer.targetX = 0.5;
      pointer.targetY = 0.48;
    };
    const tap = () => {
      if (!pausedRef.current) {
        pointer.pulse = elapsed;
        dirty = true;
      }
    };
    const visibility = () => {
      previous = 0;
      dirty = true;
    };
    async function initialize() {
      try {
        if (!navigator.gpu) {
          onStatus("static");
          return;
        }
        const adapter = await navigator.gpu.requestAdapter({
          powerPreference: "low-power",
        });
        if (cancelled) return;
        if (!adapter) {
          onStatus("static");
          return;
        }
        device = await adapter.requestDevice();
        if (cancelled) {
          device.destroy();
          return;
        }
        device.lost.then((info) => {
          if (!cancelled) fail(info);
        });
        device.addEventListener("uncapturederror", (event) => {
          event.preventDefault();
          fail(event.error);
        });
        device.pushErrorScope("validation");
        const module = device.createShaderModule({ code: shader });
        const pipeline = await device.createRenderPipelineAsync({
          layout: "auto",
          vertex: { module, entryPoint: "vertexMain" },
          fragment: {
            module,
            entryPoint: "fragmentMain",
            targets: [{ format: navigator.gpu.getPreferredCanvasFormat() }],
          },
          primitive: { topology: "triangle-list" },
        });
        const validationError = await device.popErrorScope();
        if (validationError) throw validationError;
        if (cancelled) return;
        canvas = document.createElement("canvas");
        canvas.setAttribute("aria-hidden", "true");
        canvas.dataset.engine = "native-webgpu";
        context = canvas.getContext("webgpu");
        if (!context) throw new Error("Canvas WebGPU não disponível.");
        context.configure({
          device,
          format: navigator.gpu.getPreferredCanvasFormat(),
          alphaMode: "opaque",
        });
        uniformBuffer = device.createBuffer({
          size: 32,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });
        const bindGroup = device.createBindGroup({
          layout: pipeline.getBindGroupLayout(0),
          entries: [{ binding: 0, resource: { buffer: uniformBuffer } }],
        });
        host.appendChild(canvas);
        const resize = () => {
          const ratio = Math.min(
            window.devicePixelRatio || 1,
            window.innerWidth < 700 ? 1.25 : 1.6,
          );
          canvas.width = Math.min(
            device.limits.maxTextureDimension2D,
            Math.max(1, Math.round(host.clientWidth * ratio)),
          );
          canvas.height = Math.min(
            device.limits.maxTextureDimension2D,
            Math.max(1, Math.round(host.clientHeight * ratio)),
          );
          dirty = true;
        };
        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);
        resize();
        observer = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          previous = 0;
          dirty = true;
        });
        observer.observe(host);
        root.addEventListener("pointermove", move, { passive: true });
        root.addEventListener("pointerleave", leave);
        root.addEventListener("pointerdown", tap, { passive: true });
        document.addEventListener("visibilitychange", visibility);
        const animate = (now) => {
          if (cancelled) return;
          frame = requestAnimationFrame(animate);
          if (document.hidden || !visible) {
            previous = 0;
            return;
          }
          const delta = previous ? Math.min((now - previous) / 1000, 0.06) : 0;
          previous = now;
          if (!pausedRef.current) {
            elapsed += delta;
            pointer.x +=
              (pointer.targetX - pointer.x) * Math.min(delta * 4.5, 1);
            pointer.y +=
              (pointer.targetY - pointer.y) * Math.min(delta * 4.5, 1);
          }
          if (pausedRef.current && !dirty && !redrawRef.current) return;
          if (!dirty && !redrawRef.current && now - lastRender < 1000 / 30)
            return;
          uniforms.set([
            canvas.width,
            canvas.height,
            pointer.x,
            pointer.y,
            elapsed,
            pointer.pulse,
            themeRef.current === "dark" ? 1 : 0,
            0,
          ]);
          try {
            device.queue.writeBuffer(uniformBuffer, 0, uniforms);
            const encoder = device.createCommandEncoder();
            const pass = encoder.beginRenderPass({
              colorAttachments: [
                {
                  view: context.getCurrentTexture().createView(),
                  clearValue: { r: 0.035, g: 0.038, b: 0.044, a: 1 },
                  loadOp: "clear",
                  storeOp: "store",
                },
              ],
            });
            pass.setPipeline(pipeline);
            pass.setBindGroup(0, bindGroup);
            pass.draw(3);
            pass.end();
            device.queue.submit([encoder.finish()]);
            if (firstFrame) {
              firstFrame = false;
              device.queue
                .onSubmittedWorkDone()
                .then(() => {
                  if (!cancelled) {
                    host.dataset.ready = "true";
                    onStatus("webgpu");
                  }
                })
                .catch(fail);
            }
          } catch (error) {
            fail(error);
          }
          dirty = false;
          redrawRef.current = false;
          lastRender = now;
        };
        frame = requestAnimationFrame(animate);
      } catch (error) {
        fail(error);
      }
    }
    initialize();
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      observer?.disconnect();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("pointerdown", tap);
      document.removeEventListener("visibilitychange", visibility);
      context?.unconfigure();
      uniformBuffer?.destroy();
      device?.destroy();
      canvas?.remove();
    };
  }, [onStatus]);
  return <div className="light-field" ref={container} aria-hidden="true" />;
}
