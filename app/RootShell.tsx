import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { content, HOME, type Lang } from "./content";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export function metadataFor(lang: Lang): Metadata {
  return {
    metadataBase: new URL("https://enrmar.vercel.app"),
    title: content[lang].meta.title,
    description: content[lang].meta.description,
    alternates: {
      canonical: HOME[lang],
      languages: { en: HOME.en, es: HOME.es, "x-default": HOME.en },
    },
  };
}

export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
