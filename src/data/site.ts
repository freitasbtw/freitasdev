import type { ImageMetadata } from "astro";
import github from "@phosphor-icons/core/regular/github-logo.svg?raw";
import instagram from "@phosphor-icons/core/regular/instagram-logo.svg?raw";
import linkedin from "@phosphor-icons/core/regular/linkedin-logo.svg?raw";
import x from "@phosphor-icons/core/regular/x-logo.svg?raw";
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
    title: "Gabriel Da Silva Freitas — Desenvolvedor",
    description: "Portfólio de Gabriel Da Silva Freitas — desenvolvedor de produtos, aplicativos e experiências digitais.",
    skip: "Pular para o conteúdo",
    nav: "Navegação da página",
    language: "Idioma",
    role: "desenvolvedor de produtos digitais",
    about: "sobre",
    projects: "projetos",
    eyebrow: "Olá, eu sou Gabriel.",
    headline1: "software para",
    headline2: "problemas reais.",
    bio: "Desenvolvo produtos para desktop, web e inteligência artificial. Meu foco está na interseção entre experiência, performance e engenharia: transformar ideias em software claro, útil e bem construído.",
    explore: "explorar projetos",
    projectsIntro: "Uma seleção de produtos construídos para resolver problemas concretos.",
    solo: "projeto solo",
    tldr: "RESUMO",
    source: "Código",
    live: "Projeto online",
    newTab: "abre em nova aba",
    portraitAlt: "Retrato de Gabriel Da Silva Freitas",
    notFound: "Esta página não existe.",
    home: "Ir para o início",
  },
  en: {
    title: "Gabriel Da Silva Freitas — Developer",
    description: "Portfolio of Gabriel Da Silva Freitas — developer of products, apps, and digital experiences.",
    skip: "Skip to content",
    nav: "Page navigation",
    language: "Language",
    role: "digital product developer",
    about: "about",
    projects: "projects",
    eyebrow: "Hi, I'm Gabriel.",
    headline1: "software for",
    headline2: "real problems.",
    bio: "I build desktop, web, and artificial intelligence products. My work sits at the intersection of experience, performance, and engineering: turning ideas into clear, useful, and well-built software.",
    explore: "explore projects",
    projectsIntro: "A selection of products built to solve concrete problems.",
    solo: "solo project",
    tldr: "TLDR",
    source: "Source",
    live: "Live project",
    newTab: "opens in a new tab",
    portraitAlt: "Portrait of Gabriel Da Silva Freitas",
    notFound: "This page doesn't exist.",
    home: "Go to the home page",
  },
} satisfies Record<Lang, Record<string, string>>;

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
  },
];
