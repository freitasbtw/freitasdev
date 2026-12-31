import type { ImageMetadata } from "astro";
import github from "@phosphor-icons/core/fill/github-logo-fill.svg?raw";
import instagram from "@phosphor-icons/core/fill/instagram-logo-fill.svg?raw";
import linkedin from "@phosphor-icons/core/fill/linkedin-logo-fill.svg?raw";
import x from "@phosphor-icons/core/fill/x-logo-fill.svg?raw";
import brazilianHumanizer from "../assets/brazilian-humanizer.webp";
import fluentwords from "../assets/fluentwords.png";
import mindfit from "../assets/mindfit.png";
import felipe from "../assets/people/felipe.jpg";
import gabriel from "../assets/people/gabriel.jpg";
import mateus from "../assets/people/mateus.jpg";
import murilo from "../assets/people/murilo.jpg";
import roberto from "../assets/people/roberto.jpg";
import surica from "../assets/surica.png";
import vigilante from "../assets/vigilante-ai.png";
import whereItFalls from "../assets/where-it-falls.png";
import xVirality from "../assets/x-virality.webp";

export type Lang = "pt-BR" | "en";
type Text = Record<Lang, string>;

interface Person { name: string; photo: ImageMetadata }

const people = {
  gabriel: { name: "Gabriel", photo: gabriel },
  murilo: { name: "Murilo", photo: murilo },
  mateus: { name: "Mateus", photo: mateus },
  roberto: { name: "Roberto", photo: roberto },
  felipe: { name: "Felipe", photo: felipe },
} satisfies Record<string, Person>;

export const socials = [
  { label: "GitHub", handle: "@freitasbtw", href: "https://github.com/freitasbtw", icon: github },
  { label: "X / Twitter", handle: "@Freitasbtw", href: "https://x.com/Freitasbtw", icon: x },
  { label: "Instagram", handle: "@freitasbtw_", href: "https://www.instagram.com/freitasbtw_/", icon: instagram },
  { label: "LinkedIn", handle: "/in/gabriel-dsf", href: "https://www.linkedin.com/in/gabriel-dsf/", icon: linkedin },
];

export const copy = {
  "pt-BR": {
    title: "Gabriel Freitas",
    description: "Portfólio de Gabriel Freitas — desenvolvedor de produtos, aplicativos e experiências digitais.",
    skip: "Pular para o conteúdo",
    nav: "Navegação da página",
    language: "Idioma",
    role: "desenvolvedor de produtos digitais",
    about: "sobre",
    skills: "skills",
    projects: "projetos",
    bio: "Desenvolvo produtos para desktop, web e inteligência artificial. Meu foco está na interseção entre experiência, performance e engenharia: transformar ideias em software claro, útil e bem construído.",
    skillsIntro: "Ferramentas e instruções abertas para agentes de IA.",
    projectsIntro: "Uma seleção de produtos construídos para resolver problemas concretos.",
    copyCommand: "Copiar comando",
    copyPrompt: "Copiar prompt",
    copied: "Copiado",
    commandTab: "Comando",
    promptTab: "Prompt",
    installMode: "Modo de instalação",
    viewDetails: "Ver detalhes",
    install: "Instalação",
    close: "Fechar",
    skillsSh: "skills.sh",
    solo: "projeto solo",
    tldr: "RESUMO",
    source: "Código",
    live: "Projeto online",
    newTab: "abre em nova aba",
    portraitAlt: "Retrato de Gabriel Freitas",
    ogAlt: "Portfólio de Gabriel Freitas, desenvolvedor de produtos digitais",
    notFound: "Esta página não existe.",
    home: "Ir para o início",
  },
  en: {
    title: "Gabriel Freitas",
    description: "Portfolio of Gabriel Freitas — developer of products, apps, and digital experiences.",
    skip: "Skip to content",
    nav: "Page navigation",
    language: "Language",
    role: "digital product developer",
    about: "about",
    skills: "skills",
    projects: "projects",
    bio: "I build desktop, web, and artificial intelligence products. My work sits at the intersection of experience, performance, and engineering: turning ideas into clear, useful, and well-built software.",
    skillsIntro: "Open instructions and tools built for AI agents.",
    projectsIntro: "A selection of products built to solve concrete problems.",
    copyCommand: "Copy command",
    copyPrompt: "Copy prompt",
    copied: "Copied",
    commandTab: "Command",
    promptTab: "Prompt",
    installMode: "Install method",
    viewDetails: "View details",
    install: "Install",
    close: "Close",
    skillsSh: "skills.sh",
    solo: "solo project",
    tldr: "TLDR",
    source: "Source",
    live: "Live project",
    newTab: "opens in a new tab",
    portraitAlt: "Portrait of Gabriel Freitas",
    ogAlt: "Portfolio of Gabriel Freitas, digital product developer",
    notFound: "This page doesn't exist.",
    home: "Go to the home page",
  },
} satisfies Record<Lang, Record<string, string>>;

export interface Skill {
  id: string;
  title: string;
  category: Text;
  tagline: Text;
  summary: Text;
  install: string;
  prompt: string;
  tags: string[];
  skillsSh: string;
  source: string;
  image?: ImageMetadata;
  ogImage?: string;
  ogAlt?: Text;
}

export const skills: Skill[] = [
  {
    id: "brazilian-humanizer",
    title: "Brazilian Humanizer",
    category: { "pt-BR": "Agent Skill · PT-BR", en: "Agent Skill · PT-BR" },
    tagline: {
      "pt-BR": "Reescreve textos em PT-BR com cara de IA para soar natural e direto.",
      en: "Rewrites AI-sounding PT-BR text to read naturally and directly.",
    },
    summary: {
      "pt-BR": "Agent skill que reescreve textos em português brasileiro com cara de IA para soar natural e direto, com 25 padrões pensados para PT-BR.",
      en: "Agent skill that rewrites AI-sounding Brazilian Portuguese text so it reads naturally and directly, covering 25 PT-BR writing patterns.",
    },
    install: "npx skills add freitasbtw/brazilian-humanizer",
    prompt: 'Use the skills in "https://github.com/freitasbtw/brazilian-humanizer" that are relevant to the current task. Run `npx skills add "https://github.com/freitasbtw/brazilian-humanizer"` and select the relevant skills, then follow their instructions.',
    tags: ["Agent Skills", "PT-BR", "MIT"],
    skillsSh: "https://skills.sh/freitasbtw/brazilian-humanizer",
    source: "https://github.com/freitasbtw/brazilian-humanizer",
    image: brazilianHumanizer,
    ogImage: "/og/brazilian-humanizer.png",
    ogAlt: {
      "pt-BR": "Brazilian Humanizer, agent skill para reescrever textos em PT-BR de forma natural e direta",
      en: "Brazilian Humanizer, agent skill to rewrite Brazilian Portuguese text naturally and directly",
    },
  },
  {
    id: "x-virality",
    title: "X Virality",
    category: { "pt-BR": "Agent Skill · X", en: "Agent Skill · X" },
    tagline: {
      "pt-BR": "6 modos editoriais e CLI zero-dependências para conteúdo orgânico no X.",
      en: "6 editorial modes and a zero-dependency CLI for organic X content.",
    },
    summary: {
      "pt-BR": "Agent skill para criar, auditar (0–100), reescrever, planejar e analisar conteúdo orgânico no X em 6 modos (Create, Audit, Rewrite, Strategy, Analyze e Reply), com CLI Node.js sem dependências.",
      en: "Agent skill for creating, auditing (0–100), rewriting, planning, and analyzing organic X content across 6 modes (Create, Audit, Rewrite, Strategy, Analyze, and Reply), with a zero-dependency Node.js CLI.",
    },
    install: "npx skills add freitasbtw/x-virality",
    prompt: 'Use the skills in "https://github.com/freitasbtw/x-virality" that are relevant to the current task. Run `npx skills add "https://github.com/freitasbtw/x-virality"` and select the relevant skills, then follow their instructions.',
    tags: ["Agent Skills", "X / Twitter", "MIT"],
    skillsSh: "https://skills.sh/freitasbtw/x-virality",
    source: "https://github.com/freitasbtw/x-virality",
    image: xVirality,
    ogImage: "/og/x-virality.png",
    ogAlt: {
      "pt-BR": "X Virality, agent skill com 6 modos editoriais e CLI zero-dependências para conteúdo orgânico no X",
      en: "X Virality, agent skill with 6 editorial modes and a zero-dependency CLI for organic X content",
    },
  },
];

export interface Project {
  id: string;
  title: string;
  category: Text;
  summary: Text;
  tags: string[];
  /** Quem fez o projeto; com uma pessoa só, aparece como projeto solo. */
  team: Person[];
  source?: string;
  live?: string;
  image: ImageMetadata;
  contain?: boolean;
}

export const projects: Project[] = [
  {
    id: "surica",
    title: "Suricá Produtora",
    category: { "pt-BR": "Web · Audiovisual", en: "Web · Video production" },
    summary: {
      "pt-BR": "Site institucional e portfólio bilíngue de uma produtora de conteúdo para YouTube. Reúne catálogo pesquisável por categoria, edição via Google Sheets e métricas de vídeos e canais pela API do YouTube.",
      en: "A bilingual website and portfolio for a YouTube content production company. It combines a searchable catalog by category, editing through Google Sheets, and video and channel metrics from the YouTube API.",
    },
    tags: ["Next.js", "TypeScript", "GSAP"],
    team: [people.gabriel],
    live: "https://surica.cc/",
    image: surica,
    contain: true,
  },
  {
    id: "fluentwords",
    title: "FluentWords",
    category: { "pt-BR": "Web · Educação", en: "Web · Education" },
    summary: {
      "pt-BR": "Plataforma para registrar, organizar e memorizar palavras em inglês. Reúne categorias, flashcards com repetição espaçada, estatísticas de progresso e ranking público em um PWA.",
      en: "A platform to record, organize, and memorize English words. It brings categories, spaced-repetition flashcards, progress statistics, and a public ranking into one PWA.",
    },
    tags: ["Next.js", "Supabase", "Stripe"],
    team: [people.gabriel],
    source: "https://github.com/freitasbtw/fluentwords",
    image: fluentwords,
    contain: true,
  },
  {
    id: "where-it-falls",
    title: "Where It Falls",
    category: { "pt-BR": "Espaço · Inteligência de risco", en: "Space · Risk intelligence" },
    summary: {
      "pt-BR": "Plataforma que transforma previsões de reentrada de detritos espaciais em corredores de risco, mapas e alertas para defesa civil, aviação e população.",
      en: "A platform that turns space-debris reentry predictions into risk corridors, maps, and alerts for civil defense, aviation, and the public.",
    },
    tags: ["FastAPI", "PostGIS", "React"],
    team: [people.gabriel, people.murilo, people.mateus, people.roberto, people.felipe],
    source: "https://github.com/freitasbtw/whereitfalls",
    image: whereItFalls,
    contain: true,
  },
  {
    id: "mindfit",
    title: "MindFit",
    category: { "pt-BR": "Saúde · Inteligência artificial", en: "Health · Artificial intelligence" },
    summary: {
      "pt-BR": "Plataforma fitness que acompanha alimentação, treinos e peso. Um assistente de IA recomenda refeições e exercícios que podem ser adicionados ao diário direto da conversa.",
      en: "A fitness platform that tracks meals, workouts, and weight. An AI assistant recommends meals and exercises that can be added to the log straight from the chat.",
    },
    tags: ["Spring Boot", "React Native", "Angular", "MongoDB"],
    team: [people.gabriel, people.murilo],
    source: "https://github.com/freitasbtw/mindfit",
    image: mindfit,
    contain: true,
  },
  {
    id: "vigilante-ai",
    title: "Vigilante AI",
    category: { "pt-BR": "IA · Visão computacional", en: "AI · Computer vision" },
    summary: {
      "pt-BR": "Sistema multi-tenant que detecta capacete, colete e ausência de EPI em streams RTSP ou webcams. Violações chegam a um painel e alimentam um ciclo de revisão e retreinamento.",
      en: "A multi-tenant system that detects helmets, vests, and missing PPE in RTSP streams or webcams. Violations feed a dashboard and a review and retraining loop.",
    },
    tags: ["Python", "YOLOv8", "Next.js"],
    team: [people.gabriel, people.murilo],
    source: "https://github.com/freitasbtw/vigilante-ai",
    live: "https://vigilante-ai.vercel.app",
    image: vigilante,
    contain: true,
  },
];
