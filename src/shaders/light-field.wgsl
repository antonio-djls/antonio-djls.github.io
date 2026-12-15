struct Scene {
  resolution: vec2f,
  mouse: vec2f,
  time: f32,
  pulse: f32,
  theme: f32,
  padding: f32,
};
@group(0) @binding(0) var<uniform> scene: Scene;

@vertex fn vertexMain(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  let positions = array<vec2f, 3>(vec2f(-1., -1.), vec2f(3., -1.), vec2f(-1., 3.));
  return vec4f(positions[index], 0., 1.);
}

@fragment fn fragmentMain(@builtin(position) pixel: vec4f) -> @location(0) vec4f {
  let uv = pixel.xy / scene.resolution;
  let t = (uv.x - .5) * 720. / 220.;
  let envelope = exp(-t * t * 1.35);
  let interaction = exp(-pow((uv.x - scene.mouse.x) * 6., 2.)) * (scene.mouse.y - .5) * .055;
  let age = max(scene.time - scene.pulse, 0.);
  let impulse = sin(t * 7. - age * 4.) * exp(-age * 1.5) * .025;
  var stroke = 0.;
  for (var line = 0u; line < 15u; line++) {
    let layer = f32(line);
    let wave = sin(t * 4. + layer * .27 - scene.time * .9295);
    let y = .5 + (layer - 7.) * 5. / 116. + wave * envelope * 18. / 116. + interaction + impulse;
    let distance = abs(uv.y - y) * scene.resolution.y;
    stroke = max(stroke, 1. - smoothstep(.15, 1., distance));
  }
  let paper = mix(vec3f(.9647, .9569, .9373), vec3f(.098, .106, .106), scene.theme);
  let ink = mix(vec3f(.3255, .404, .2824), vec3f(.6863, .7647, .5922), scene.theme);
  let edge = smoothstep(0., .08, uv.x) * (1. - smoothstep(.92, 1., uv.x));
  return vec4f(mix(paper, ink, stroke * .45 * edge), 1.);
}
