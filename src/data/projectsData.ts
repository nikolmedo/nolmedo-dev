import { COLORS } from "../constants/colors";
import socialtrix640 from "../assets/projects/socialtrix-640.webp";
import socialtrix1440 from "../assets/projects/socialtrix-1440.webp";
import zenmai640 from "../assets/projects/zenmai-640.webp";
import zenmai1200 from "../assets/projects/zenmai-1200.webp";
import claudepulse640 from "../assets/projects/claudepulse-640.webp";
import claudepulse1200 from "../assets/projects/claudepulse-1200.webp";
import aioversight640 from "../assets/projects/aioversight-640.webp";
import aioversight1200 from "../assets/projects/aioversight-1200.webp";
import pixelpotion640 from "../assets/projects/pixelpotion-640.webp";
import pixelpotion1200 from "../assets/projects/pixelpotion-1200.webp";
import genderreveal640 from "../assets/projects/genderreveal-640.webp";
import genderreveal1200 from "../assets/projects/genderreveal-1200.webp";
import cortex640 from "../assets/projects/cortex-640.webp";
import cortex1200 from "../assets/projects/cortex-1200.webp";

/** Illustrated cover, 16:9. */
export interface ProjectImage {
  src:     string;
  srcSet?: string;
  alt:     string;
}

export interface Project {
  name:        string;
  description: string;
  tags:        string[];
  color:       string;
  icon:        string;
  image:       ProjectImage;
  /** Public source repository. Omitted for private projects. */
  github?:     string;
  /** Live product site, used instead of GitHub when present. */
  website?:    string;
  /** Highlighted as the lead project, spanning the full grid width. */
  featured?:   boolean;
  /** Short context label shown next to the name, e.g. "Master's project". */
  badge?:      string;
}

export const projectsData: Project[] = [
  {
    name:     "Socialtrix",
    icon:     "◆",
    color:    COLORS.purple,
    image: {
      src:    socialtrix1440,
      srcSet: `${socialtrix640} 640w, ${socialtrix1440} 1440w`,
      alt:    "A glowing orange lamp shaped like the Socialtrix logo lighting up a dashboard of charts",
    },
    featured: true,
    badge:    "Master's project",
    description:
      "Honest Instagram and YouTube analytics for creators and teams. Dashboards for reach, engagement, follower growth and audience built only from official platform data, AI review of individual Reels, shareable brand dashboards, and team access with per-account permissions.",
    tags:    ["Analytics", "Instagram API", "YouTube API", "Generative AI", "SaaS"],
    website: "https://socialtrix.ai/",
  },
  {
    name:  "Zenmai",
    icon:  "✦",
    color: COLORS.amber,
    image: {
      src:    zenmai1200,
      srcSet: `${zenmai640} 640w, ${zenmai1200} 1200w`,
      alt:    "A wind-up robot with mismatched arms in front of a lighthouse clock tower at night",
    },
    description:
      "An original open-world robot RPG with tactical, part-by-part duels. Build a wind-up robot from salvaged parts, explore a seaside city where time stopped at 11:11, and choose exactly which part of a rival to hit: legs to slow it down, head to ruin its aim, arms to silence a weapon.",
    tags:   ["Godot", "GDScript", "Shaders", "Game Dev", "RPG"],
    github: "https://github.com/nikolmedo/zenmai",
  },
  {
    name:  "ClaudePulse",
    icon:  "%",
    color: COLORS.cyan,
    image: {
      src:    claudepulse1200,
      srcSet: `${claudepulse640} 640w, ${claudepulse1200} 1200w`,
      alt:    "A small smart house with a glowing usage gauge and a heartbeat line on its front",
    },
    description:
      "Home Assistant custom integration that monitors Claude.ai usage metrics directly in a Home Assistant dashboard. Tracks session and weekly consumption with 10 sensor entities and automatic updates every two minutes.",
    tags:   ["Python", "Home Assistant", "HACS", "YAML", "Anthropic"],
    github: "https://github.com/nikolmedo/ClaudePulse",
  },
  {
    name:  "AIOversight",
    icon:  "⊙",
    color: COLORS.purple,
    image: {
      src:    aioversight1200,
      srcSet: `${aioversight640} 640w, ${aioversight1200} 1200w`,
      alt:    "A control tower with the AIOversight ring above it, robot drones around it and a panel of usage bars",
    },
    description:
      "A desktop tray app that acts as a control tower for AI coding agents. Notifies the instant an agent finishes or needs approval, and tracks quota and spend across Anthropic, OpenAI, Copilot, and Cursor. Local-first: encrypted credentials, no cloud, no telemetry.",
    tags:   ["TypeScript", "Electron", "Claude Code", "Anthropic", "OpenAI"],
    github: "https://github.com/nikolmedo/AIOversight",
  },
  {
    name:  "PixelPotion",
    icon:  "◈",
    color: COLORS.neonGreen,
    image: {
      src:    pixelpotion1200,
      srcSet: `${pixelpotion640} 640w, ${pixelpotion1200} 1200w`,
      alt:    "A camera fused with a potion bottle, turning one photo into different art styles",
    },
    description:
      "Raspberry Pi camera system that transforms photos into artistic styles (Pixar 3D, anime, watercolor, oil painting, cyberpunk) at the press of a physical button. Powered by Google Gemini AI and delivered instantly via Telegram.",
    tags:   ["Python", "Raspberry Pi", "Gemini", "Telegram API", "IoT"],
    github: "https://github.com/nikolmedo/PixelPotion",
  },
  {
    name:  "GenderReveal",
    icon:  "◐",
    color: COLORS.amber,
    image: {
      src:    genderreveal1200,
      srcSet: `${genderreveal640} 640w, ${genderreveal1200} 1200w`,
      alt:    "A half pink, half blue gift box about to open behind a countdown at zero, with balloons",
    },
    description:
      "A web app for synchronized gender reveal events. Guests open a shared countdown link and learn the answer at the exact same second, with the secret kept server-side until reveal time and clock drift corrected across devices. Includes anonymous voting, a custom two-color palette, and a bilingual English/Spanish interface.",
    tags:   ["TypeScript", "Next.js", "React", "Turso", "SQLite", "Vercel"],
    github: "https://github.com/nikolmedo/GenderReveal",
  },
  {
    name:  "Cortex",
    icon:  "◉",
    color: COLORS.cyan,
    image: {
      src:    cortex1200,
      srcSet: `${cortex640} 640w, ${cortex1200} 1200w`,
      alt:    "A glass cube holding a glowing brain, with a question bar and generated interface panels around it",
    },
    description:
      "An answer engine that builds its own interface. Any question — a person, a worked physics problem, a comparison, today's news — goes to a Gemini model that returns the answer together with a presentation spec: intent, layout, mood, palette and module kinds that a fixed set of React components renders. The answer streams in over SSE, so a fast router themes the interface in about a second and a grounded research pass fills it in piece by piece instead of waiting behind a spinner.",
    tags:   ["TypeScript", "React", "Vite", "Node.js", "Gemini", "Genkit", "SSE"],
    github: "https://github.com/nikolmedo/cortex",
  },
];
