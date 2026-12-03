import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Pixelify_Sans, Press_Start_2P } from "next/font/google";
import { content, profile } from "@/data/portfolio";
import { hasLocale, locales } from "@/i18n";
import "../globals.css";

// Headings: classic 8-bit font. Body: pixel font that stays readable.
// Both fonts include Cyrillic letters for the Russian version.
const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin", "cyrillic"],
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin", "cyrillic"],
});

// Prerender /en and /ru at build time.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = content[lang];
  return {
    metadataBase: new URL("https://akoshportfolio.vercel.app"),
    title: `${profile.name} — ${t.ui.metaTitle}`,
    description: t.intro,
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${pressStart.variable} ${pixelify.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
