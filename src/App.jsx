import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Github } from "lucide-react";
import {
  profile,
  navigation,
  projects,
  skillGroups,
  socialLinks,
} from "./content";
import LightField from "./components/LightField.jsx";

function ContactLink({ children, href, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

function SocialIcon({ id }) {
  if (id === "github")
    return (
      <Github size={21} className="social-icon-github" aria-hidden="true" />
    );
  if (id === "linkedin")
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="2" fill="#0a66c2" />
        <circle cx="5.8" cy="6.5" r="1.5" fill="#fff" />
        <path
          fill="#fff"
          d="M4.5 10h2.6v9H4.5zM10 10h2.6v1.2c.6-.9 1.5-1.5 2.9-1.5 3 0 3.6 2 3.6 4.6V19h-2.7v-4.2c0-1.1 0-2.5-1.6-2.5s-1.9 1.2-1.9 2.4V19H10z"
        />
      </svg>
    );
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1" y="11" width="6" height="12" rx="1" fill="#f5c344" />
      <rect x="9" y="1" width="6" height="22" rx="1" fill="#2388d1" />
      <rect x="17" y="6" width="6" height="17" rx="1" fill="#e55353" />
    </svg>
  );
}

function LinkDirectory() {
  const addresses = {
    linkedin: "linkedin.com/in/antoniodjls",
    github: "github.com/antonio-djls",
    codeforces: "codeforces.com/profile/_4n70n10",
  };
  return (
    <dl className="link-directory" aria-label="Links profissionais">
      {socialLinks.map(({ id, href, label }) => (
        <div className="directory-row" key={id}>
          <dt title={label}>
            <SocialIcon id={id} />
            <span className="sr-only">{label}</span>
          </dt>
          <dd>
            <ContactLink href={href} aria-label={`${label} de Antônio Jorge`}>
              {addresses[id]}
            </ContactLink>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function wavePoints(line, time = 0) {
  return Array.from({ length: 100 }, (_, i) => {
    const x = (i / 99) * 720;
    const t = (x - 360) / 220;
    const envelope = Math.exp(-t * t * 1.35);
    const y =
      58 +
      (line - 7) * 5 +
      Math.sin(t * 4 + line * 0.27 - time * 0.9295) * envelope * 18;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
}
const initialWaves = Array.from({ length: 15 }, (_, line) => wavePoints(line));

function FieldStrip({ theme, reducedMotion }) {
  const [renderer, setRenderer] = useState("loading");
  const svg = useRef(null);
  const elapsed = useRef(0);
  useEffect(() => {
    if (renderer === "webgpu" || reducedMotion) return;
    const drawing = svg.current;
    const paths = drawing.querySelectorAll("polyline");
    let frame,
      previous = 0,
      lastPaint = 0,
      visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      previous = 0;
    });
    observer.observe(drawing);
    const animate = (now) => {
      frame = requestAnimationFrame(animate);
      if (!visible || document.hidden) {
        previous = 0;
        return;
      }
      if (previous) elapsed.current += Math.min((now - previous) / 1000, 0.1);
      previous = now;
      if (now - lastPaint < 1000 / 30) return;
      paths.forEach((path, line) =>
        path.setAttribute("points", wavePoints(line, elapsed.current)),
      );
      lastPaint = now;
    };
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [renderer, reducedMotion]);
  return (
    <div className="field-wrap">
      <div className="field-strip" aria-hidden="true" data-renderer={renderer}>
        <svg
          ref={svg}
          viewBox="0 0 720 116"
          preserveAspectRatio="none"
          className="field-fallback"
        >
          {initialWaves.map((points, i) => (
            <polyline key={i} points={points} />
          ))}
        </svg>
        <LightField
          paused={reducedMotion}
          theme={theme}
          onStatus={setRenderer}
        />
      </div>
    </div>
  );
}

function CopyEmail() {
  const [feedback, setFeedback] = useState("");
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setFeedback("Email copiado.");
    } catch {
      setFeedback("Selecione o endereço acima para copiar.");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFeedback(""), 3000);
  }
  return (
    <span className="copy-email">
      <button className="text-button" type="button" onClick={copy}>
        copiar email
      </button>
      <span role="status" className="copy-status">
        {feedback}
      </span>
    </span>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("antonio-theme") === "dark"
        ? "dark"
        : "light";
    } catch {
      return "light";
    }
  });
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#191b1b" : "#f6f4ef");
    try {
      localStorage.setItem("antonio-theme", theme);
    } catch {
      /* Theme still works without storage. */
    }
  }, [theme]);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const section = location.hash.slice(1);
    if (!navigation.some(({ id }) => id === section)) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled)
        document
          .getElementById(section)
          ?.scrollIntoView({ behavior: "instant" });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Pular para o conteúdo
      </a>
      <div className="site-layout">
        <aside className="sidebar">
          <a
            href="#inicio"
            className="index-home"
            aria-label="Antônio Jorge, início"
          >
            aj.
          </a>
          <nav aria-label="Índice da página">
            <p className="index-label">Nesta página</p>
            {navigation.map(({ id, label }) => (
              <a href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
          </nav>
          <span className="sidebar-note">
            um espaço pessoal
            <br />
            na internet.
          </span>
        </aside>

        <main id="main">
          <header id="inicio" className="page-header">
            <div className="masthead">
              <a href="#inicio">antoniojorge.com</a>
              <button
                type="button"
                className="theme-toggle"
                aria-label={
                  theme === "light" ? "Ativar tema escuro" : "Ativar tema claro"
                }
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              >
                {theme === "light" ? (
                  <Moon size={15} aria-hidden="true" />
                ) : (
                  <Sun size={15} aria-hidden="true" />
                )}
                <span>{theme === "light" ? "escuro" : "claro"}</span>
              </button>
            </div>
            <FieldStrip theme={theme} reducedMotion={reducedMotion} />
            <h1>{profile.name}</h1>
            <LinkDirectory />
          </header>

          <section
            id="sobre"
            aria-labelledby="about-title"
            className="reading-section"
          >
            <h2 id="about-title">Sobre</h2>
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section
            id="habilidades"
            aria-labelledby="skills-title"
            className="reading-section"
          >
            <h2 id="skills-title">Habilidades</h2>
            <dl className="skill-groups">
              {skillGroups.map(({ title, items }) => (
                <div className="skill-group" key={title}>
                  <dt>{title}</dt>
                  <dd>
                    <ul>
                      {items.map(([name, level]) => (
                        <li key={name}>
                          <span>{name}</span>
                          <small>{level.toLowerCase()}</small>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section
            id="projetos"
            aria-labelledby="projects-title"
            className="reading-section"
          >
            <div className="section-heading">
              <h2 id="projects-title">Projetos</h2>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project" key={project.id}>
                  <h3>
                    <ContactLink href={project.href}>
                      {project.title}
                    </ContactLink>
                  </h3>
                  <p>{project.description}</p>
                  <ul className="project-technologies" aria-label="Tecnologias">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section
            id="contato"
            aria-labelledby="contact-title"
            className="reading-section contact-section"
          >
            <h2 id="contact-title">Contato</h2>
            <p>Estou sempre aberto a novas oportunidades e colaborações.</p>
            <p className="email-line">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <CopyEmail />
            </p>
          </section>

        </main>
      </div>
    </>
  );
}
