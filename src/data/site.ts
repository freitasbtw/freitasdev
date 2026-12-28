import type { ImageMetadata } from "astro";
import boost from "../assets/freitas-boost.png";
import vigilante from "../assets/vigilante-ai.png";
import whereItFalls from "../assets/where-it-falls.png";

export type Lang = "pt-BR" | "en";
type Text = Record<Lang, string>;

export const socials = [
  { label: "LinkedIn", handle: "/in/gabriel-dsf", href: "https://www.linkedin.com/in/gabriel-dsf/" },
  { label: "GitHub", handle: "@freitasbtw", href: "https://github.com/freitasbtw" },
  { label: "X", handle: "@Freitasbtw", href: "https://x.com/Freitasbtw" },
  { label: "Instagram", handle: "@freitasbtw_", href: "https://www.instagram.com/freitasbtw_/" },
];

export const copy = {
  "pt-BR": {
    title: "Gabriel Freitas, desenvolvedor de produtos digitais",
    description:
      "Portfólio de Gabriel Da Silva Freitas: software para desktop, web e inteligência artificial.",
    skip: "Pular para o conteúdo",
    nav: "Navegação principal",
    projects: "Projetos",
    contact: "Contato",
    headline: "Software para problemas reais.",
    bio: "Sou Gabriel Freitas, desenvolvedor de produtos digitais. Crio software para desktop, web e inteligência artificial, com atenção à experiência, à performance e à engenharia.",
    explore: "Ver projetos",
    portraitAlt: "Gabriel Freitas à noite, com uma avenida arborizada ao fundo",
    built: "Tecnologias",
    source: "Ver código",
    live: "Abrir projeto",
    newTab: "abre em nova aba",
    contactTitle: "Vamos conversar?",
    contactText: "O melhor caminho para falar comigo é pelo LinkedIn. O código fica no GitHub.",
    top: "Voltar ao topo",
    notFound: "Esta página não existe.",
    home: "Ir para o início",
  },
  en: {
    title: "Gabriel Freitas, digital product developer",
    description:
      "Portfolio of Gabriel Da Silva Freitas: desktop, web and artificial intelligence software.",
    skip: "Skip to content",
    nav: "Main navigation",
    projects: "Projects",
    contact: "Contact",
    headline: "Software for real problems.",
    bio: "I'm Gabriel Freitas, a digital product developer. I build desktop, web and artificial intelligence software, with care for experience, performance and engineering.",
    explore: "See projects",
    portraitAlt: "Gabriel Freitas at night, with a tree-lined avenue in the background",
    built: "Built with",
    source: "View source",
    live: "Open project",
    newTab: "opens in a new tab",
    contactTitle: "Want to talk?",
    contactText: "LinkedIn is the best way to reach me. My code lives on GitHub.",
    top: "Back to top",
    notFound: "This page doesn't exist.",
    home: "Go to the home page",
  },
} satisfies Record<Lang, Record<string, string>>;

export interface Project {
  id: string;
  title: string;
  kind: Text;
  headline: Text;
  summary: Text;
  points: Record<Lang, string[]>;
  tags: string[];
  source?: string;
  live?: string;
  image: ImageMetadata;
  alt: Text;
  caption?: Text;
}

export const projects: Project[] = [
  {
    id: "freitas-boost",
    title: "Freitas Boost",
    kind: { "pt-BR": "Aplicativo para Windows", en: "Windows app" },
    headline: {
      "pt-BR": "Mais FPS, frametime estável e menos latência.",
      en: "More FPS, stable frametime and lower latency.",
    },
    summary: {
      "pt-BR": "Otimizador nativo para quem joga competitivo. Reúne em um só aplicativo os ajustes que costumam ficar espalhados pelo sistema.",
      en: "A native optimizer for competitive players. It brings tweaks that are usually scattered across the system into one app.",
    },
    points: {
      "pt-BR": ["Limpeza, memória e processos", "Modo FPS para a hora do jogo", "Snapshots de segurança e diagnóstico"],
      en: ["Cleanup, memory and processes", "FPS mode for game time", "Safety snapshots and diagnostics"],
    },
    tags: ["C#", ".NET", "WinUI 3"],
    image: boost,
    alt: { "pt-BR": "Ícone do Freitas Boost: uma letra F branca com uma seta em forma de raio", en: "Freitas Boost icon: a white letter F with a lightning-shaped arrow" },
  },
  {
    id: "vigilante-ai",
    title: "Vigilante AI",
    kind: { "pt-BR": "Visão computacional, em equipe", en: "Computer vision, team project" },
    headline: {
      "pt-BR": "Segurança industrial monitorada em tempo real.",
      en: "Industrial safety, monitored in real time.",
    },
    summary: {
      "pt-BR": "Detecta capacete, colete e ausência de EPI em câmeras RTSP ou webcams, com um painel separado para cada empresa.",
      en: "Detects helmets, vests and missing PPE on RTSP cameras or webcams, with a separate dashboard for each company.",
    },
    points: {
      "pt-BR": ["Detecção de EPI direto no vídeo", "Violações reunidas em um painel", "Revisões humanas que retreinam o modelo"],
      en: ["PPE detection straight from video", "Violations gathered in one dashboard", "Human reviews that retrain the model"],
    },
    tags: ["Python", "YOLOv8", "FastAPI", "Next.js"],
    source: "https://github.com/freitasbtw/vigilante-ai",
    live: "https://vigilante-ai.vercel.app",
    image: vigilante,
    alt: { "pt-BR": "Trabalhador com capacete e óculos de proteção marcados por caixas de detecção", en: "Worker with a helmet and safety glasses outlined by detection boxes" },
    caption: { "pt-BR": "Imagem ilustrativa da detecção.", en: "Illustration of the detection." },
  },
  {
    id: "where-it-falls",
    title: "Where It Falls",
    kind: { "pt-BR": "Dados espaciais, em equipe na FIAP", en: "Space data, team project at FIAP" },
    headline: {
      "pt-BR": "Alertas para quem está embaixo.",
      en: "Warnings for the people below.",
    },
    summary: {
      "pt-BR": "Transforma previsões de reentrada de detritos espaciais em mapas de risco e alertas para defesa civil, aviação e população.",
      en: "Turns space-debris reentry predictions into risk maps and alerts for civil defense, aviation and the public.",
    },
    points: {
      "pt-BR": ["Previsões oficiais do Space-Track", "Corredor de risco calculado no solo", "Índice por região e estrutura crítica"],
      en: ["Official Space-Track predictions", "Risk corridor computed on the ground", "Score by region and critical asset"],
    },
    tags: ["FastAPI", "PostGIS", "React", "TypeScript"],
    source: "https://github.com/freitasbtw/whereitfalls",
    image: whereItFalls,
    alt: { "pt-BR": "Painel do Where It Falls com mapa-múndi, corredor de risco e lista de quedas previstas", en: "Where It Falls dashboard with a world map, risk corridor and list of predicted reentries" },
  },
];
