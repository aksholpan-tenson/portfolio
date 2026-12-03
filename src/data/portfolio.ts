// All site content lives here: based on my resume and verified project sources.
// Edit this file to update the site text. Do not add private data (e.g. phone).
// Every text exists in English (en) and Russian (ru); keep both in sync.
import type { Locale } from "@/i18n";

// Same in every language.
export const profile = {
  name: "Aksholpan Amanzholkyzy",
  email: "tentenson51@gmail.com",
  linkedin: "https://www.linkedin.com/in/aksholpan-amanzholkyzy-365a64316/",
  github: "https://github.com/aksholpan-tenson",
  telegram: "https://t.me/gottago_fast",
  telegramHandle: "@gottago_fast",
};

export type Project = {
  id: string;
  title: string;
  context: string;
  points: string[];
  tags: string[];
  href?: string; // link to the source code, if public
};

const en = {
  ui: {
    metaTitle: "Portfolio",
    languageSwitch: "Language",
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      goals: "Goals",
      contact: "Contact",
    },
    ready: "> PLAYER 1 READY",
    viewProjects: "View projects",
    contactMe: "Contact me",
    languagesLabel: "Languages:",
    sections: {
      about: "About Me",
      skills: "Technical Skills",
      projects: "Projects",
      goals: "Learning Goals",
      contact: "Contact",
    },
    viewOnGithub: "View on GitHub ↗",
    githubAria: "{title} source code on GitHub",
    contactText:
      "Open to AI Developer Internship opportunities. The best way to reach me is by email or Telegram.",
    emailLabel: "EMAIL",
    telegramLabel: "TELEGRAM",
    pet: {
      sectionLabel: "Desktop Pet animation",
      windowTitle: "desktop-pet.exe — tidying up the Desktop",
      bubble: "Moved to {folder}!",
      caption: "My Desktop Pet: a cat that sorts files on the Desktop into folders.",
      link: "See the project ↗",
    },
  },
  role: "Aspiring AI Product Engineer · Cybersecurity Student",
  intro:
    "Cybersecurity student at Astana IT University with hands-on experience in Python, Django and LLM integration. I learn independently, build real things and am looking for an AI Developer Internship.",
  about: [
    "I study at the School of Cybersecurity at Astana IT University (expected graduation: 2028).",
    "During my internship at G7 Exclusive I worked on a Task Manager project: I contributed to its backend and frontend and integrated LLM features using Retrieval-Augmented Generation and local language models.",
    "I use AI-assisted development tools in my everyday work, and I review, test and understand the code they help me write. I want to grow into an AI Product Engineer who turns models into useful products.",
    "Alongside development I practise cybersecurity through CTF challenges and the CREST CCT APP Preparation Skill Path on Hack The Box Academy.",
  ],
  languages: ["Kazakh", "Russian", "English"],
  facts: [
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
  ],
  skills: [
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
  ],
  projects: [
    {
      id: "task-manager",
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
      id: "desktop-pet",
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
      id: "hexapod",
      title: "Hexapod Robot",
      context: "BALA FEST 2024 · Robotics project",
      points: [
        "Developed a six-legged (hexapod) robot.",
        "Presented the project at an event attended by the President of Kazakhstan.",
      ],
      tags: ["Robotics"],
    },
    {
      id: "ctf",
      title: "CTF Practice",
      context: "picoCTF · GTS CTF · Hack The Box Academy",
      points: [
        "Solves picoCTF challenges: password-related tasks, exploration, reverse engineering and digital forensics.",
        "Top-50 result in the GTS CTF, associated with selection for the Red Team & Blue Team Cyber Academy program.",
      ],
      tags: ["Reverse engineering", "Digital forensics"],
    },
  ] as Project[],
  learningGoals: [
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
  ],
};

export type Content = typeof en;

const ru: Content = {
  ui: {
    metaTitle: "Портфолио",
    languageSwitch: "Язык",
    nav: {
      about: "Обо мне",
      skills: "Навыки",
      projects: "Проекты",
      goals: "Цели",
      contact: "Контакты",
    },
    ready: "> ИГРОК 1 ГОТОВ",
    viewProjects: "Смотреть проекты",
    contactMe: "Связаться",
    languagesLabel: "Языки:",
    sections: {
      about: "Обо мне",
      skills: "Технические навыки",
      projects: "Проекты",
      goals: "Цели обучения",
      contact: "Контакты",
    },
    viewOnGithub: "Смотреть на GitHub ↗",
    githubAria: "Исходный код проекта {title} на GitHub",
    contactText:
      "Рассматриваю предложения о стажировке AI-разработчика (AI Developer Internship). Быстрее всего со мной можно связаться по email или в Telegram.",
    emailLabel: "EMAIL",
    telegramLabel: "TELEGRAM",
    pet: {
      sectionLabel: "Анимация Desktop Pet",
      windowTitle: "desktop-pet.exe — навожу порядок на рабочем столе",
      bubble: "Убрал в {folder}!",
      caption: "Мой Desktop Pet: кот, который раскладывает файлы с рабочего стола по папкам.",
      link: "Смотреть проект ↗",
    },
  },
  role: "Путь к AI Product Engineer · Кибербезопасность",
  intro:
    "Изучаю кибербезопасность в Astana IT University, есть практический опыт работы с Python, Django и интеграцией LLM. Учусь самостоятельно, создаю реальные проекты и ищу стажировку AI-разработчика.",
  about: [
    "Учусь в Школе кибербезопасности Astana IT University (ожидаемый выпуск — 2028 год).",
    "Стажировка в G7 Exclusive — проект Task Manager: участие в разработке бэкенда и фронтенда и интеграция LLM-функций с помощью Retrieval-Augmented Generation и локальных языковых моделей.",
    "В повседневной работе использую инструменты AI-assisted разработки, но всегда проверяю, тестирую и разбираюсь в коде, который они помогают писать. Хочу вырасти в AI Product Engineer — специалиста, который превращает модели в полезные продукты.",
    "Параллельно с разработкой практикую кибербезопасность: решаю CTF-задания и прохожу CREST CCT APP Preparation Skill Path на Hack The Box Academy.",
  ],
  languages: ["Казахский", "Русский", "Английский"],
  facts: [
    {
      label: "Образование",
      title: "Astana IT University",
      text: "Школа кибербезопасности · Ожидаемый выпуск: 2028",
    },
    {
      label: "Опыт",
      title: "Стажировка по разработке ПО · G7 Exclusive",
      text: "10–30 августа 2026",
    },
    {
      label: "Достижение",
      title: "Соревнование GTS CTF · Топ-50",
      text: "9 июня 2026 · Онлайн-CTF от Государственной технической службы Казахстана на Interactive Range",
    },
    {
      label: "Сообщество",
      title: "KazHackStan · Волонтёрство",
      text: "Мероприятие сообщества по кибербезопасности, организованное TSARKA",
    },
  ],
  skills: [
    {
      category: "LLM и RAG",
      items: ["Qwen 7B", "Ollama", "LlamaIndex", "Retrieval-Augmented Generation"],
    },
    {
      category: "Разработка",
      items: [
        "Python",
        "Django",
        "Бэкенд-разработка",
        "Фронтенд-разработка",
        "Git",
      ],
    },
    {
      category: "Кибербезопасность",
      items: [
        "CTF-задания",
        "Основы реверс-инжиниринга",
        "Практика цифровой криминалистики",
      ],
    },
    {
      category: "ОС и сети",
      items: [
        "Администрирование Linux",
        "Основы компьютерных сетей",
        "Системное администрирование",
      ],
    },
    {
      category: "Робототехника",
      items: ["Arduino", "ESP32", "Raspberry Pi", "STM32"],
    },
  ],
  projects: [
    {
      id: "task-manager",
      title: "Task Manager с LLM",
      context: "Стажировка · G7 Exclusive · август 2026",
      points: [
        "Участие в разработке бэкенда и фронтенда Task Manager.",
        "Интеграция возможностей LLM в рабочие пространства компании с помощью локальной модели (Qwen 7B через Ollama).",
        "Работа с Retrieval-Augmented Generation (LlamaIndex) для поиска информации с учётом контекста.",
      ],
      tags: ["Python", "Django", "Qwen 7B", "Ollama", "LlamaIndex", "RAG"],
    },
    {
      id: "desktop-pet",
      title: "Desktop Pet",
      context: "Личный проект · Десктопное приложение",
      points: [
        "Анимированный кот живёт внизу экрана в прозрачном окне поверх остальных окон.",
        "Следит за рабочим столом и раскладывает файлы по папкам (Documents, Images, Archives и другим) в зависимости от расширения.",
        "Ведёт журнал перемещений, поэтому последнее перемещение можно отменить правым кликом; решает конфликты имён и умеет перемещать файлы между дисками.",
      ],
      tags: ["Tauri 2", "Rust", "JavaScript"],
      href: "https://github.com/aksholpan-tenson/desktop-pet",
    },
    {
      id: "hexapod",
      title: "Робот-гексапод",
      context: "BALA FEST 2024 · Проект по робототехнике",
      points: [
        "Разработка шестиногого робота (гексапода).",
        "Проект был представлен на мероприятии, которое посетил Президент Казахстана.",
      ],
      tags: ["Робототехника"],
    },
    {
      id: "ctf",
      title: "Практика CTF",
      context: "picoCTF · GTS CTF · Hack The Box Academy",
      points: [
        "Решение задач picoCTF: задания на пароли, исследование, реверс-инжиниринг и цифровая криминалистика.",
        "Результат в Топ-50 на GTS CTF, связанный с отбором в программу Red Team & Blue Team Cyber Academy.",
      ],
      tags: ["Реверс-инжиниринг", "Цифровая криминалистика"],
    },
  ],
  learningGoals: [
    {
      title: "Вырасти в AI Product Engineer",
      text: "Развить опыт стажировки с локальными LLM и RAG (Ollama, LlamaIndex) и разобраться, как AI-функции проектируют, выпускают и поддерживают в реальных продуктах.",
    },
    {
      title: "Работать в настоящей продуктовой команде",
      text: "Получить опыт работы в международной команде на стажировке AI-разработчика: код-ревью, совместная работа и ответственное использование AI-инструментов в разработке.",
    },
    {
      title: "Пройти CREST CCT APP path",
      text: "Завершить CREST CCT APP Preparation Skill Path на Hack The Box Academy, который я прохожу сейчас.",
    },
    {
      title: "Углубиться в реверс-инжиниринг и криминалистику",
      text: "Продолжать практиковаться на CTF-платформах и переходить от основ к более сложным задачам.",
    },
  ],
};

export const content: Record<Locale, Content> = { en, ru };
