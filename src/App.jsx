import {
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
    greeting: ["hey, eu sou o", "gabriel."],
    subtitle: "construindo produtos, aplicativos e experiências digitais.",
    findMe: "me encontre",
    thingsIBuild: "coisas que eu construo",
    portraitAlt: "Retrato de Gabriel Da Silva Freitas",
  },
  en: {
    greeting: ["hey, i'm", "gabriel."],
    subtitle: "building products, apps, and digital experiences.",
    findMe: "find me",
    thingsIBuild: "things i build",
    portraitAlt: "Portrait of Gabriel Da Silva Freitas",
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
    label: "freitas boost",
    detail: {
      "pt-BR": "otimizador de FPS para Windows",
      en: "FPS optimizer for Windows",
    },
    href: "https://github.com/freitasbtw/freitas-boost",
    icon: Monitor,
  },
  {
    label: "vigilante ai",
    detail: {
      "pt-BR": "monitoramento de EPI com IA",
      en: "AI-powered PPE monitoring",
    },
    href: "https://github.com/freitasbtw/vigilante-ai",
    icon: Eye,
  },
  {
    label: "where it falls",
    detail: {
      "pt-BR": "alerta de detritos espaciais",
      en: "space debris warning system",
    },
    href: "https://github.com/freitasbtw/whereitfalls",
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
    { id: "en", label: "English (United States)", short: "EN", flag: UnitedStatesFlag },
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

function LinkRow({ item, index, language }) {
  const Icon = item.icon;
  const detail =
    typeof item.detail === "string" ? item.detail : item.detail[language];

  return (
    <a
      className="group relative grid min-h-[4.6rem] touch-manipulation grid-cols-[2rem_minmax(0,1fr)_1.25rem] items-center gap-3 overflow-hidden border-t border-white/[0.13] px-2 text-[#f4f4f2] outline-none transition-[color,transform] duration-300 ease-out hover:text-white focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-white active:scale-[0.99] sm:min-h-[3.65rem] sm:grid-cols-[2rem_minmax(0,1fr)_minmax(8rem,auto)_1.25rem] sm:px-3"
      href={item.href}
      target="_blank"
      rel="noreferrer"
      style={{ "--delay": `${index * 70 + 220}ms` }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-left scale-x-0 bg-white/[0.055] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />
      <Icon
        aria-hidden="true"
        className="relative size-[1.28rem] transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-105"
        weight="regular"
      />
      <span className="relative min-w-0">
        <span className="block text-[1.02rem] font-semibold tracking-[-0.025em] sm:text-base">
          {item.label}
        </span>
        <span className="mt-0.5 block truncate text-[0.75rem] leading-snug text-[#858583] transition-colors duration-300 group-hover:text-[#aaa9a7] sm:hidden">
          {detail}
        </span>
      </span>
      <span className="relative hidden text-right text-[0.84rem] text-[#929291] transition-colors duration-300 group-hover:text-[#b9b9b7] sm:block">
        {detail}
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="relative size-3.5 text-[#777775] transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
        weight="bold"
      />
    </a>
  );
}

function LinkSection({ id, eyebrow, items, language, offset = 0 }) {
  return (
    <section aria-labelledby={`${id}-title`} className="reveal-section">
      <h2
        id={`${id}-title`}
        className="mb-2 px-2 text-[0.72rem] font-medium lowercase tracking-[0.015em] text-[#868684] sm:mb-1 sm:px-3 sm:text-[0.76rem] sm:font-normal sm:tracking-[-0.01em]"
      >
        {eyebrow}
      </h2>
      <nav aria-label={eyebrow} className="border-b border-white/[0.13]">
        {items.map((item, index) => (
          <LinkRow
            key={item.href}
            item={item}
            index={index + offset}
            language={language}
          />
        ))}
      </nav>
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

      <div className="fixed left-1/2 top-[max(1rem,env(safe-area-inset-top))] z-20 flex w-full max-w-[72rem] -translate-x-1/2 justify-end px-4 pointer-events-none sm:px-8 md:px-10 lg:px-14">
        <div className="pointer-events-auto">
          <LanguageSwitcher language={language} onChange={setLanguage} />
        </div>
      </div>

      <main className="mx-auto grid min-h-[calc(100dvh-6rem)] w-full max-w-[72rem] grid-cols-1 gap-12 px-4 pb-14 pt-20 sm:gap-16 sm:px-8 sm:pb-16 sm:pt-24 md:px-10 md:py-24 lg:grid-cols-[minmax(18rem,0.86fr)_minmax(26rem,1.14fr)] lg:items-start lg:gap-28 lg:px-14 xl:gap-36">
        <header className="lg:sticky lg:top-24">
          <div className="photo-frame group relative mb-6 aspect-square w-[min(62vw,15rem)] overflow-hidden bg-[#171718] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] sm:mb-7 sm:w-[17rem] lg:w-[13.2rem]">
            <img
              src={`${import.meta.env.BASE_URL}gabriel-freitas.jpg`}
              alt={text.portraitAlt}
              className="h-full w-full object-cover object-[center_34%] grayscale-[0.18] transition-[filter,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] group-hover:grayscale-0"
              fetchPriority="high"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(10,10,11,0.16))]"
            />
          </div>

          <p className="mb-2 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#777775]">
            Gabriel Da Silva Freitas
          </p>
          <h1 className="max-w-[12ch] text-[clamp(2.25rem,10.5vw,3.45rem)] font-semibold leading-[0.98] tracking-[-0.065em] sm:text-[clamp(2.45rem,5vw,3.45rem)]">
            <span className="block">{text.greeting[0]}</span>
            <span className="block">
              {" "}
              {text.greeting[1]}
            </span>
          </h1>
          <p className="mt-4 min-h-[3.4rem] max-w-[28rem] text-base leading-relaxed tracking-[-0.02em] text-[#a8a8a5] sm:min-h-[3.75rem] sm:text-[1.08rem]">
            {text.subtitle}
          </p>
        </header>

        <div className="flex min-w-0 flex-col gap-9 sm:gap-10 lg:pt-1">
          <LinkSection
            id="social-links"
            eyebrow={text.findMe}
            items={socialLinks}
            language={language}
          />
          <LinkSection
            id="project-links"
            eyebrow={text.thingsIBuild}
            items={projects}
            language={language}
            offset={socialLinks.length}
          />
        </div>
      </main>

      <footer className="mx-auto flex w-[calc(100%-2rem)] max-w-[65rem] items-center justify-between border-t border-white/[0.13] pb-[calc(1.75rem+env(safe-area-inset-bottom))] pt-7 text-[0.75rem] text-[#777775] sm:w-[calc(100%-4rem)] sm:py-7">
        <span>© {new Date().getFullYear()} Gabriel Da Silva Freitas</span>
      </footer>
    </div>
  );
}

export default App;
