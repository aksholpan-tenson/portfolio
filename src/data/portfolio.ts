// All site content lives here: based on my resume and verified project sources.
// Edit this file to update the site text. Do not add private data (e.g. phone).

export const profile = {
  name: "Aksholpan Amanzholkyzy",
  role: "Aspiring AI Product Engineer · Cybersecurity Student",
  intro:
    "Cybersecurity student at Astana IT University with hands-on experience in Python, Django and LLM integration. I learn independently, build real things and am looking for an AI Developer Internship.",
  about: [
    "I study at the School of Cybersecurity at Astana IT University (expected graduation: 2028).",
    "During my internship at G7 Exclusive I worked on a Task Manager project: I contributed to its backend and frontend and integrated LLM features using Retrieval-Augmented Generation and local language models.",
    "I use AI-assisted development tools in my everyday work, and I review, test and understand the code they help me write. I want to grow into an AI Product Engineer who turns models into useful products.",
    "Alongside development I practise cybersecurity through CTF challenges and the CREST CCT APP Preparation Skill Path on Hack The Box Academy.",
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
    items: [
      "Python",
      "Django",
      "Backend development",
      "Frontend development",
      "Git",
    ],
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
    title: "LLM-Powered Task Manager",
    context: "Internship · G7 Exclusive · August 2026",
    points: [
      "Contributed to backend and frontend development of the Task Manager.",
      "Integrated LLM capabilities into company workspaces using a local model (Qwen 7B via Ollama).",
      "Worked with Retrieval-Augmented Generation (LlamaIndex) for context-aware information retrieval.",
    ],
    tags: ["Python", "Django", "Qwen 7B", "Ollama", "LlamaIndex", "RAG"],
  },
  {
    title: "Desktop Pet",
    context: "Personal project · Desktop app",
    points: [
      "An animated cat that lives at the bottom of the screen in a transparent, always-on-top window.",
      "Watches the Desktop folder and moves files into categorized folders (Documents, Images, Archives and more) by file extension.",
      "Keeps a move journal so the last move can be undone with a right-click; handles name conflicts and moves across drives.",
    ],
    tags: ["Tauri 2", "Rust", "JavaScript"],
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
    title: "Grow into an AI Product Engineer",
    text: "Build on my internship work with local LLMs and RAG (Ollama, LlamaIndex) and learn how AI features are designed, shipped and maintained in real products.",
  },
  {
    title: "Contribute to a real product team",
    text: "Gain experience in an international team through an AI Developer Internship: code review, collaboration and responsible use of AI-assisted development.",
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
