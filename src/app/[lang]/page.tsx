import { notFound } from "next/navigation";
import { content, profile } from "@/data/portfolio";
import { hasLocale } from "@/i18n";
import { BubbleField } from "@/components/BubbleField";
import { DesktopPetScene } from "@/components/DesktopPetScene";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { PixelSprite } from "@/components/PixelSprite";

const NAV_SECTIONS = ["about", "skills", "projects", "goals", "contact"] as const;

// 12x12 pixel-art robot. P = outline, L = body, W = eye, D = pupil.
const SPRITE = [
  ".....PP.....",
  ".....PP.....",
  "..PPPPPPPP..",
  ".PLLLLLLLLP.",
  ".PLWWLLWWLP.",
  ".PLWDLLWDLP.",
  ".PLLLLLLLLP.",
  ".PLLPPPPLLP.",
  ".PLLLLLLLLP.",
  "..PPPPPPPP..",
  "..P.P..P.P..",
  ".PP.P..P.PP.",
];

const SPRITE_COLORS: Record<string, string> = {
  P: "#5cc8ff",
  L: "#123a73",
  W: "#f0f9ff",
  D: "#051230",
};

function PixelRobot() {
  return (
    <div className="hero-orb shrink-0">
      <div className="float">
        <PixelSprite
          rows={SPRITE}
          colors={SPRITE_COLORS}
          className="h-28 w-28 sm:h-36 sm:w-36"
        />
      </div>
    </div>
  );
}

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-14 sm:py-20">
      <h2 className="mb-10 flex items-center gap-3 font-pixel text-base sm:text-xl">
        <span className="text-accent">{index}</span>
        <span>{title}</span>
        <span className="heading-rail" aria-hidden="true" />
      </h2>
      {children}
    </section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="border-2 border-accent-dark bg-accent-dark/20 px-2 py-0.5 text-sm text-accent">
      {children}
    </li>
  );
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const t = content[lang];
  const { ui, facts, skills, projects, learningGoals } = t;
  const desktopPet = projects.find((p) => p.id === "desktop-pet");

  return (
    <>
      <BubbleField />
      <header className="glass-bar sticky top-0 z-10 border-b-4 border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4">
          <a href={`/${lang}`} className="pixel-link font-pixel text-xs text-accent">
            AA<span className="text-foreground">.dev</span>
          </a>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <nav className="flex flex-wrap gap-x-5 gap-y-2 text-base text-muted">
              {NAV_SECTIONS.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="pixel-link hover:text-accent"
                >
                  {ui.nav[id]}
                </a>
              ))}
            </nav>
            <LanguageSwitch current={lang} label={ui.languageSwitch} />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-5">
        {/* 1. Hero */}
        <section className="flex flex-col-reverse items-start gap-10 py-16 sm:py-24 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-6 font-pixel text-[10px] text-accent sm:text-xs">
              {ui.ready}
            </p>
            <h1 className="font-pixel text-2xl leading-snug sm:text-4xl sm:leading-snug">
              {profile.name}
              <span className="cursor" aria-hidden="true" />
            </h1>
            <p className="mt-5 text-lg text-accent">{t.role}</p>
            <p className="mt-5 text-lg leading-relaxed text-muted sm:text-xl">
              {t.intro}
            </p>
            <div className="mt-10 flex flex-wrap gap-5">
              <a href="#projects" className="pixel-btn pixel-btn-primary">
                {ui.viewProjects}
              </a>
              <a href="#contact" className="pixel-btn pixel-btn-ghost">
                {ui.contactMe}
              </a>
            </div>
          </div>
          <PixelRobot />
        </section>

        {/* Desktop pet animation, a nod to my Desktop Pet project */}
        <section aria-label={ui.pet.sectionLabel} className="pb-6">
          <DesktopPetScene href={desktopPet?.href} text={ui.pet} />
        </section>

        {/* 2. About */}
        <Section id="about" index="01" title={ui.sections.about}>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              {t.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p>
                {ui.languagesLabel}{" "}
                <span className="text-foreground">
                  {t.languages.join(" · ")}
                </span>
              </p>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {facts.map((fact) => (
                <li key={fact.label} className="pixel-box p-4">
                  <p className="font-pixel text-[10px] text-accent">
                    {fact.label.toUpperCase()}
                  </p>
                  <p className="mt-2 text-lg">{fact.title}</p>
                  <p className="text-muted">{fact.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* 3. Technical skills */}
        <Section id="skills" index="02" title={ui.sections.skills}>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <div key={group.category} className="pixel-box p-5">
                <h3 className="font-pixel text-[10px] leading-relaxed text-accent">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-1.5 text-lg">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-accent" aria-hidden="true">
                        ▸
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* 4. Projects */}
        <Section id="projects" index="03" title={ui.sections.projects}>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.id}
                className="pixel-box pixel-box-hover flex flex-col p-5"
              >
                <h3 className="font-pixel text-xs leading-relaxed">
                  {project.title}
                </h3>
                <p className="mt-3 text-accent">{project.context}</p>
                <ul className="mt-4 flex-1 space-y-2 text-muted">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="text-accent" aria-hidden="true">
                        ■
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </ul>
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={ui.githubAria.replace("{title}", project.title)}
                    className="pixel-link mt-5 self-start font-pixel text-[10px] text-accent hover:underline"
                  >
                    {ui.viewOnGithub}
                  </a>
                )}
              </article>
            ))}
          </div>
        </Section>

        {/* 5. Learning goals */}
        <Section id="goals" index="04" title={ui.sections.goals}>
          <ol className="space-y-5">
            {learningGoals.map((goal, i) => (
              <li key={goal.title} className="pixel-box flex gap-5 p-5">
                <span className="font-pixel text-sm text-accent">
                  Q{i + 1}
                </span>
                <div>
                  <h3 className="text-xl">{goal.title}</h3>
                  <p className="mt-1 text-lg text-muted">{goal.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* 6. Contact */}
        <Section id="contact" index="05" title={ui.sections.contact}>
          <div className="pixel-box p-6 sm:p-10">
            <p className="max-w-xl text-lg text-muted">
              {ui.contactText}
            </p>
            <ul className="mt-6 space-y-3 text-lg">
              <li className="flex flex-wrap items-baseline gap-x-4">
                <span className="w-24 font-pixel text-[10px] text-muted">
                  {ui.emailLabel}
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="pixel-link break-all text-accent hover:underline"
                >
                  {profile.email}
                </a>
              </li>
              <li className="flex flex-wrap items-baseline gap-x-4">
                <span className="w-24 font-pixel text-[10px] text-muted">
                  {ui.telegramLabel}
                </span>
                <a
                  href={profile.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-link break-all text-accent hover:underline"
                >
                  {profile.telegramHandle}
                </a>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-btn pixel-btn-primary"
              >
                GitHub ↗
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-btn pixel-btn-ghost"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t-4 border-border px-5 py-8 text-center font-pixel text-[10px] leading-relaxed text-muted">
        © <Year /> {profile.name.toUpperCase()}
      </footer>
    </>
  );
}

async function Year() {
  "use cache";
  return new Date().getFullYear();
}
