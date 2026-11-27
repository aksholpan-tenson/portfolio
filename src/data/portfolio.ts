// All site content lives here, based on my resume. Edit this file to update the site text.

export const profile = {
  name: "Aksholpan Amanzholkyzy",
  role: "Cybersecurity Student · Software Development · CTF",
  intro:
    "Cybersecurity student at Astana IT University with hands-on experience in software development, LLM integration and robotics. Looking for an AI Developer Internship.",
  about: [
    "I study at the School of Cybersecurity at Astana IT University (expected graduation: 2028).",
    "During my internship at G7 Exclusive I contributed to an LLM-powered task management system that uses Retrieval-Augmented Generation and local language models.",
    "I actively develop my cybersecurity skills through CTF challenges and the CREST CCT APP Preparation Skill Path on Hack The Box Academy.",
  ],
  email: "tentenson51@gmail.com",
  linkedin: "https://www.linkedin.com/in/aksholpan-amanzholkyzy-365a64316/",
  github: "https://github.com/aksholpan-tenson",
  telegram: "https://t.me/gottago_fast",
  telegramHandle: "@gottago_fast",
  languages: ["Kazakh", "Russian", "English"],
};

export const facts = [
  {
    label: "Education",
    title: "Astana IT University",
    text: "School of Cybersecurity · Expected graduation: 2028",
  },
  {
    label: "Experience",
    title: "Software Development Intern · G7 Exclusive",
    text: "August 10–30, 2026",
  },
  {
    label: "Achievement",
    title: "GTS CTF Competition · Top-50",
    text: "June 9, 2026 · Online CTF by Kazakhstan's State Technical Service on Interactive Range",
  },
  {
    label: "Community",
    title: "KazHackStan · Volunteer",
    text: "Cybersecurity community event organized by TSARKA",
  },
];

export const skills = [
  {
    category: "LLM & RAG",
    items: ["Qwen 7B", "Ollama", "LlamaIndex", "Retrieval-Augmented Generation"],
  },
  {
    category: "Development",
    items: ["Django", "Backend development", "Frontend development"],
  },
  {
    category: "Cybersecurity",
    items: [
      "CTF challenges",
      "Reverse engineering fundamentals",
      "Digital forensics practice",
    ],
  },
  {
    category: "OS & Networking",
    items: [
      "Linux administration",
      "Networking fundamentals",
      "System administration",
    ],
  },
  {
    category: "Robotics",
    items: ["Arduino", "ESP32", "Raspberry Pi", "STM32"],
  },
];

export type Project = {
  title: string;
  context: string;
  points: string[];
  tags: string[];
  href?: string; // link to the source code, if public
};

export const projects: Project[] = [
  {
    title: "LLM-Powered Task Management System",
    context: "Internship · G7 Exclusive · August 2026",
    points: [
      "Contributed to backend and frontend development of the system.",
      "Integrated LLM capabilities into company workspaces.",
      "Worked with Retrieval-Augmented Generation (RAG) for context-aware information retrieval.",
    ],
    tags: ["Qwen 7B", "Django", "LlamaIndex", "Ollama", "RAG"],
  },
  {
    title: "Desktop Pet",
    context: "Personal project · Open source on GitHub",
    points: [
      "A desktop pet application built with Tauri.",
      "Rust on the native side, HTML, CSS and JavaScript for the interface.",
    ],
    tags: ["Tauri", "Rust", "JavaScript"],
    href: "https://github.com/aksholpan-tenson/desktop-pet",
  },
  {
    title: "Hexapod Robot",
    context: "BALA FEST 2024 · Robotics project",
    points: [
      "Developed a six-legged (hexapod) robot.",
      "Presented the project at an event attended by the President of Kazakhstan.",
    ],
    tags: ["Robotics"],
  },
  {
    title: "CTF Practice",
    context: "picoCTF · GTS CTF · Hack The Box Academy",
    points: [
      "Solves picoCTF challenges: password-related tasks, exploration, reverse engineering and digital forensics.",
      "Top-50 result in the GTS CTF, associated with selection for the Red Team & Blue Team Cyber Academy program.",
    ],
    tags: ["Reverse engineering", "Digital forensics"],
  },
];

export const learningGoals = [
  {
    title: "Grow as an AI developer",
    text: "Build on my internship work with local LLMs and RAG (Ollama, LlamaIndex) and gain more real-world experience through an AI Developer Internship.",
  },
  {
    title: "Complete the CREST CCT APP path",
    text: "Finish the CREST CCT APP Preparation Skill Path on Hack The Box Academy, which I am currently working through.",
  },
  {
    title: "Go deeper in reverse engineering and forensics",
    text: "Keep practicing on CTF platforms to move from fundamentals to more advanced challenges.",
  },
];
