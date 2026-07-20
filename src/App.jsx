import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Eye,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  Monitor,
  Planet,
  XLogo,
} from "@phosphor-icons/react";
import { useEffect, useState } from "react";

const copy = {
  "pt-BR": {
    role: "desenvolvedor de produtos digitais",
    navAbout: "sobre",
    navProjects: "projetos",
    eyebrow: "Olá, eu sou Gabriel.",
    headline: ["software para", "problemas reais."],
    bio: "Desenvolvo produtos para desktop, web e inteligência artificial. Meu foco está na interseção entre experiência, performance e engenharia: transformar ideias em software claro, útil e bem construído.",
    explore: "explorar projetos",
    selected: "trabalhos selecionados",
    railHint: "arraste para explorar",
    projects: "projetos",
    projectsIntro: "Uma seleção de produtos construídos para resolver problemas concretos.",
    tldr: "RESUMO",
    source: "Código",
    live: "Projeto online",
    portraitAlt: "Retrato de Gabriel Da Silva Freitas",
    footer: "Gabriel Da Silva Freitas",
  },
  en: {
    role: "digital product developer",
    navAbout: "about",
    navProjects: "projects",
    eyebrow: "Hi, I'm Gabriel.",
    headline: ["software for", "real problems."],
    bio: "I build desktop, web, and artificial intelligence products. My work sits at the intersection of experience, performance, and engineering: turning ideas into clear, useful, and well-built software.",
    explore: "explore projects",
    selected: "selected work",
    railHint: "drag to explore",
    projects: "projects",
    projectsIntro: "A selection of products built to solve concrete problems.",
    tldr: "TLDR",
    source: "Source",
    live: "Live project",
    portraitAlt: "Portrait of Gabriel Da Silva Freitas",
    footer: "Gabriel Da Silva Freitas",
  },
};

const socialLinks = [
  {
    label: "github",
    detail: "@freitasbtw",
    href: "https://github.com/freitasbtw",
    icon: GithubLogo,
  },
  {
    label: "x / twitter",
    detail: "@Freitasbtw",
    href: "https://x.com/Freitasbtw",
    icon: XLogo,
  },
  {
    label: "instagram",
    detail: "@freitasbtw_",
    href: "https://www.instagram.com/freitasbtw_/",
    icon: InstagramLogo,
  },
  {
    label: "linkedin",
    detail: "/in/gabriel-dsf",
    href: "https://www.linkedin.com/in/gabriel-dsf/",
    icon: LinkedinLogo,
  },
];

const projects = [
  {
    id: "freitas-boost",
    title: "Freitas Boost",
    category: {
      "pt-BR": "Windows · Performance",
      en: "Windows · Performance",
    },
    short: {
      "pt-BR": "Mais FPS, frametime estável e menos latência.",
      en: "More FPS, stable frametime, and lower latency.",
    },
    summary: {
      "pt-BR": "Otimizador nativo para Windows focado em jogos competitivos. Centraliza limpeza, memória, processos, modo FPS, snapshots de segurança e diagnóstico em uma experiência WinUI 3.",
      en: "A native Windows optimizer focused on competitive gaming. It brings cleanup, memory, processes, FPS mode, safety snapshots, and diagnostics into one WinUI 3 experience.",
    },
    tags: ["C#", ".NET", "WinUI 3"],
    href: "https://github.com/freitasbtw/freitas-boost",
    image: "projects/freitas-boost.png",
    imageFit: "contain",
    icon: Monitor,
  },
  {
    id: "vigilante-ai",
    title: "Vigilante AI",
    category: {
      "pt-BR": "IA · Visão computacional",
      en: "AI · Computer vision",
    },
    short: {
      "pt-BR": "Segurança industrial monitorada em tempo real.",
      en: "Real-time industrial safety monitoring.",
    },
    summary: {
      "pt-BR": "Sistema multi-tenant que detecta capacete, colete e ausência de EPI em streams RTSP ou webcams. Violações chegam a um painel e alimentam um ciclo de revisão e retreinamento.",
      en: "A multi-tenant system that detects helmets, vests, and missing PPE in RTSP streams or webcams. Violations feed a dashboard and a review and retraining loop.",
    },
    tags: ["Python", "YOLOv8", "Next.js"],
    href: "https://github.com/freitasbtw/vigilante-ai",
    liveHref: "https://vigilante-ai.vercel.app",
    image: "projects/vigilante-ai.png",
    imageFit: "cover",
    icon: Eye,
  },
  {
    id: "where-it-falls",
    title: "Where It Falls",
    category: {
      "pt-BR": "Espaço · Inteligência de risco",
      en: "Space · Risk intelligence",
    },
    short: {
      "pt-BR": "Alertas para quem está embaixo.",
      en: "Warnings for the people below.",
    },
    summary: {
      "pt-BR": "Plataforma que transforma previsões de reentrada de detritos espaciais em corredores de risco, mapas e alertas para defesa civil, aviação e população.",
      en: "A platform that turns space-debris reentry predictions into risk corridors, maps, and alerts for civil defense, aviation, and the public.",
    },
    tags: ["FastAPI", "PostGIS", "React"],
    href: "https://github.com/freitasbtw/whereitfalls",
    image: "projects/where-it-falls.png",
    imageFit: "cover",
    icon: Planet,
  },
];

function BrazilFlag() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 20"
      className="h-3.5 w-5 overflow-hidden rounded-[2px]"
    >
      <rect width="28" height="20" fill="#237B43" />
      <path d="m14 2.7 10.2 7.3L14 17.3 3.8 10 14 2.7Z" fill="#F8D34B" />
      <circle cx="14" cy="10" r="4.25" fill="#234A91" />
      <path
        d="M10.2 9.1c2.6-.65 5.4-.22 7.65 1.18"
        fill="none"
        stroke="#F4F4F2"
        strokeWidth=".85"
      />
    </svg>
  );
}

function UnitedStatesFlag() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 20"
      className="h-3.5 w-5 overflow-hidden rounded-[2px]"
    >
      <rect width="28" height="20" fill="#F4F4F2" />
      {[0, 4, 8, 12, 16].map((y) => (
        <rect key={y} y={y} width="28" height="2" fill="#B43A48" />
      ))}
      <rect width="12.5" height="10.8" fill="#304B86" />
      <g fill="#F4F4F2">
        <circle cx="2" cy="2" r=".55" />
        <circle cx="5" cy="2" r=".55" />
        <circle cx="8" cy="2" r=".55" />
        <circle cx="11" cy="2" r=".55" />
        <circle cx="3.5" cy="4.7" r=".55" />
        <circle cx="6.5" cy="4.7" r=".55" />
        <circle cx="9.5" cy="4.7" r=".55" />
        <circle cx="2" cy="7.4" r=".55" />
        <circle cx="5" cy="7.4" r=".55" />
        <circle cx="8" cy="7.4" r=".55" />
        <circle cx="11" cy="7.4" r=".55" />
      </g>
    </svg>
  );
}

function LanguageSwitcher({ language, onChange }) {
  const options = [
    { id: "pt-BR", label: "Português (Brasil)", short: "PT", flag: BrazilFlag },
    {
      id: "en",
      label: "English (United States)",
      short: "EN",
      flag: UnitedStatesFlag,
    },
  ];

  return (
    <div
      aria-label="Language selector"
      className="flex items-center rounded-full border border-white/[0.13] bg-[#0a0a0b]/88 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md"
      role="group"
    >
      {options.map((option) => {
        const Flag = option.flag;
        const selected = language === option.id;

        return (
          <button
            key={option.id}
            type="button"
            aria-label={option.label}
            aria-pressed={selected}
            onClick={() => onChange(option.id)}
            className={`flex min-h-8 touch-manipulation items-center gap-1.5 rounded-full px-2.5 text-[0.66rem] font-semibold tracking-[0.08em] outline-none transition-[background-color,color,transform] duration-300 focus-visible:ring-1 focus-visible:ring-white active:scale-[0.97] ${
              selected
                ? "bg-white text-[#0a0a0b]"
                : "text-[#8f8f8c] hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <Flag />
            <span>{option.short}</span>
          </button>
        );
      })}
    </div>
  );
}

function ProfileSidebar({ language, text }) {
  return (
    <aside
      aria-label="Gabriel Da Silva Freitas"
      className="profile-reveal self-start lg:sticky lg:top-20"
    >
      <div className="group relative aspect-square w-[min(52vw,12rem)] overflow-hidden bg-[#151517] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] sm:w-56 lg:w-full">
        <img
          src={`${import.meta.env.BASE_URL}gabriel-freitas.jpg`}
          alt={text.portraitAlt}
          className="h-full w-full object-cover object-[center_34%] grayscale-[0.12] transition-[filter,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] group-hover:grayscale-0"
          fetchPriority="high"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,transparent_62%,rgba(10,10,11,0.22))]"
        />
      </div>

      <div className="mt-5">
        <p className="text-[1.35rem] font-semibold leading-tight tracking-[-0.04em] text-[#f4f4f2]">
          Gabriel Da Silva Freitas
        </p>
        <p className="mt-1 text-sm text-[#8f8f8c]">{text.role}</p>
      </div>

      <div className="mt-4 flex gap-1.5" aria-label="Social links">
        {socialLinks.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${item.label} ${item.detail}`}
              title={`${item.label} ${item.detail}`}
              className="group/social grid size-10 touch-manipulation place-items-center border border-white/[0.11] text-[#929291] outline-none transition-[background-color,color,transform] duration-300 hover:bg-white/[0.06] hover:text-white focus-visible:ring-1 focus-visible:ring-white active:scale-[0.95]"
            >
              <Icon
                aria-hidden="true"
                className="size-[1.12rem] transition-transform duration-300 group-hover/social:-rotate-6"
                weight="regular"
              />
            </a>
          );
        })}
      </div>

      <nav
        aria-label={language === "pt-BR" ? "Navegação da página" : "Page navigation"}
        className="mt-7 border-t border-white/[0.13] pt-4"
      >
        <a
          href="#sobre"
          className="group flex min-h-9 items-center justify-between text-[0.78rem] text-[#858583] transition-colors duration-300 hover:text-white"
        >
          <span>
            <span className="mr-2 text-[#555553]">01</span>
            {text.navAbout}
          </span>
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
        <a
          href="#projetos"
          className="group flex min-h-9 items-center justify-between text-[0.78rem] text-[#858583] transition-colors duration-300 hover:text-white"
        >
          <span>
            <span className="mr-2 text-[#555553]">02</span>
            {text.navProjects}
          </span>
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </nav>
    </aside>
  );
}

function Intro({ text }) {
  return (
    <section id="sobre" className="content-reveal scroll-mt-24">
      <p className="text-sm font-medium text-[#8f8f8c]">{text.eyebrow}</p>
      <h1 className="mt-3 max-w-[14ch] text-[clamp(2.7rem,10vw,4.45rem)] font-semibold leading-[0.94] tracking-[-0.07em]">
        <span className="block">{text.headline[0]}</span>
        <span className="block">
          {" "}
          {text.headline[1]}
        </span>
      </h1>
      <p className="mt-6 min-h-[8.5rem] max-w-[42rem] text-[1.02rem] leading-[1.72] tracking-[-0.015em] text-[#a7a7a4] sm:min-h-[6.8rem] sm:text-[1.08rem] lg:min-h-[7.2rem]">
        {text.bio}
      </p>
      <a
        href="#projetos"
        className="group mt-6 inline-flex min-h-11 touch-manipulation items-center gap-2 border-b border-white/[0.28] text-sm font-medium text-white outline-none transition-colors duration-300 hover:border-white focus-visible:ring-1 focus-visible:ring-white active:translate-y-px"
      >
        {text.explore}
        <ArrowDown
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-y-1"
        />
      </a>
    </section>
  );
}

function ProjectRail({ language, text }) {
  return (
    <section className="project-rail mt-20" aria-labelledby="selected-work-title">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#5f5f5c]">
            01 / 02
          </p>
          <h2
            id="selected-work-title"
            className="mt-1 text-[1.65rem] font-semibold tracking-[-0.045em]"
          >
            {text.selected}
          </h2>
        </div>
        <p className="hidden items-center gap-2 text-xs text-[#686866] sm:flex">
          {text.railHint}
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </p>
      </div>

      <div className="rail-scroll no-scrollbar -mx-4 overflow-x-auto px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
        <div className="flex w-max snap-x snap-mandatory gap-3 pr-4 lg:w-full lg:pr-0">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <a
                key={project.id}
                href={`#${project.id}`}
                className="group relative flex min-h-[12.5rem] w-[78vw] max-w-[19rem] snap-start touch-manipulation flex-col overflow-hidden border border-white/[0.12] bg-[#101012] p-5 outline-none transition-[background-color,border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-white/[0.22] hover:bg-[#131315] focus-visible:ring-1 focus-visible:ring-white active:scale-[0.985] sm:w-[17rem] lg:min-w-0 lg:flex-1"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-8 -top-8 size-32 rounded-full border border-white/[0.05] transition-transform duration-700 group-hover:scale-125"
                />
                <div className="relative flex items-start justify-between">
                  <span className="grid size-10 place-items-center border border-white/[0.12] text-[#d7d7d3]">
                    <Icon aria-hidden="true" className="size-5" weight="regular" />
                  </span>
                  <span className="text-[0.68rem] font-medium tracking-[0.12em] text-[#5f5f5c]">
                    0{index + 1}
                  </span>
                </div>
                <div className="relative mt-auto pt-8">
                  <p className="text-[0.7rem] font-medium text-[#737371]">
                    {project.category[language]}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold tracking-[-0.04em]">
                    {project.title}
                  </h3>
                  <p className="mt-2 min-h-[2.5rem] text-[0.8rem] leading-relaxed text-[#8e8e8b]">
                    {project.short[language]}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectImage({ project, language }) {
  const alt =
    language === "pt-BR"
      ? `Visual do projeto ${project.title}`
      : `${project.title} project visual`;

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.title} — GitHub`}
      className="project-image group relative block aspect-[16/10] overflow-hidden border border-white/[0.1] bg-[#101014] outline-none focus-visible:ring-1 focus-visible:ring-white"
    >
      <img
        src={`${import.meta.env.BASE_URL}${project.image}`}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full transition-[filter,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] ${
          project.imageFit === "contain"
            ? "object-contain p-10 sm:p-12"
            : "object-cover"
        }`}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,transparent_62%,rgba(10,10,11,0.2))]"
      />
      <span className="absolute bottom-3 right-3 grid size-10 place-items-center border border-white/[0.14] bg-[#0a0a0b]/75 text-white backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
        <ArrowUpRight aria-hidden="true" className="size-4" weight="bold" />
      </span>
    </a>
  );
}

function ProjectsSection({ language, text }) {
  return (
    <section
      id="projetos"
      className="mt-24 scroll-mt-20"
      aria-labelledby="projects-title"
    >
      <div className="mb-2">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#5f5f5c]">
          02 / 02
        </p>
        <h2
          id="projects-title"
          className="mt-1 text-[2rem] font-semibold tracking-[-0.055em]"
        >
          {text.projects}
        </h2>
        <p className="mt-2 max-w-[34rem] text-sm leading-relaxed text-[#858583]">
          {text.projectsIntro}
        </p>
      </div>

      <div>
        {projects.map((project, index) => (
          <article
            key={project.id}
            id={project.id}
            className="project-entry grid scroll-mt-24 gap-7 border-t border-white/[0.13] py-10 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] md:items-center md:gap-9 md:py-14"
            style={{ "--project-delay": `${index * 90}ms` }}
          >
            <ProjectImage project={project} language={language} />

            <div className="min-w-0">
              <p className="text-[0.7rem] font-medium text-[#757573]">
                {project.category[language]}
              </p>
              <h3 className="mt-1 text-[1.7rem] font-semibold leading-tight tracking-[-0.05em] sm:text-[1.9rem]">
                {project.title}
              </h3>

              <div className="mt-4">
                <span className="mr-2 inline-flex bg-[#f0f0ec] px-1.5 py-0.5 text-[0.62rem] font-bold tracking-[0.08em] text-[#111113]">
                  {text.tldr}
                </span>
                <p className="mt-2 min-h-[6.5rem] text-[0.92rem] leading-[1.65] text-[#9a9a97] sm:min-h-[5.5rem]">
                  {project.summary[language]}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/[0.11] px-2.5 py-1 text-[0.68rem] text-[#858583]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-10 touch-manipulation items-center gap-2 text-sm font-medium text-[#d8d8d4] outline-none transition-colors duration-300 hover:text-white focus-visible:ring-1 focus-visible:ring-white active:translate-y-px"
                >
                  <GithubLogo aria-hidden="true" className="size-[1.05rem]" />
                  {text.source}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

                {project.liveHref && (
                  <a
                    href={project.liveHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-h-10 touch-manipulation items-center gap-2 text-sm font-medium text-[#d8d8d4] outline-none transition-colors duration-300 hover:text-white focus-visible:ring-1 focus-visible:ring-white active:translate-y-px"
                  >
                    {text.live}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = window.localStorage.getItem("freitasdev-language");
    return savedLanguage === "en" ? "en" : "pt-BR";
  });
  const text = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === "pt-BR"
        ? "Gabriel Da Silva Freitas — Desenvolvedor"
        : "Gabriel Da Silva Freitas — Developer";
    window.localStorage.setItem("freitasdev-language", language);
  }, [language]);

  return (
    <div className="relative min-h-[100dvh] bg-[#0a0a0b] text-[#f4f4f2] selection:bg-white selection:text-[#0a0a0b]">
      <div aria-hidden="true" className="noise-layer" />

      <div className="pointer-events-none fixed left-1/2 top-[max(1rem,env(safe-area-inset-top))] z-20 flex w-full max-w-[76rem] -translate-x-1/2 justify-end px-4 sm:px-8 lg:px-10">
        <div className="pointer-events-auto">
          <LanguageSwitcher language={language} onChange={setLanguage} />
        </div>
      </div>

      <main className="mx-auto grid w-full max-w-[76rem] grid-cols-1 gap-14 px-4 pb-20 pt-20 sm:px-8 sm:pt-24 lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-16 lg:px-10 lg:pb-28 lg:pt-20 xl:gap-20">
        <ProfileSidebar language={language} text={text} />

        <div className="min-w-0">
          <Intro text={text} />
          <ProjectRail language={language} text={text} />
          <ProjectsSection language={language} text={text} />
        </div>
      </main>

      <footer className="mx-auto flex w-[calc(100%-2rem)] max-w-[72rem] items-center justify-between border-t border-white/[0.13] pb-[calc(1.75rem+env(safe-area-inset-bottom))] pt-7 text-[0.72rem] text-[#6f6f6d] sm:w-[calc(100%-4rem)] sm:py-7">
        <span>© {new Date().getFullYear()} {text.footer}</span>
        <span className="hidden sm:inline">github.com/freitasbtw</span>
      </footer>
    </div>
  );
}

export default App;
