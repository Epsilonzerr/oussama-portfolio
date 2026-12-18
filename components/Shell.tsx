import "@fontsource-variable/manrope/index.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site, type Locale } from "@/data/portfolio";
export function metadataFor(locale: Locale): Metadata {
  const fr = locale === "fr";
  const title = fr
    ? "Oussama Moustarzik — Ingénieur IA"
    : "Oussama Moustarzik — AI Engineer";
  const description = fr
    ? "Ingénieur IA à Casablanca, spécialisé en LLM, RAG agentique, agents IA et systèmes en production. Découvrez mes projets, mon parcours et mon CV."
    : "AI engineer in Casablanca specializing in LLMs, agentic RAG, AI agents and production systems. Explore my projects, experience and résumé.";
  const url = fr ? "/fr" : "/";
  return {
    metadataBase: new URL(site),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: "/", fr: "/fr", "x-default": "/" },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Oussama Moustarzik",
      locale: fr ? "fr_FR" : "en_US",
      alternateLocale: fr ? "en_US" : "fr_FR",
      type: "website",
      images: [{ url: "/profile-final.webp", alt: "Oussama Moustarzik" }],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: ["/profile-final.webp"],
    },
  };
}
export function Shell({
  children,
  locale,
}: {
  children: ReactNode;
  locale: Locale;
}) {
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('portfolio-theme')==='light')document.documentElement.dataset.theme='light'}catch{}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
