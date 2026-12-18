import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { Navigation } from "./Navigation";
import { Architecture } from "./Architecture";
import { studies, studyPath } from "@/data/studies";
import { site, links, type Locale } from "@/data/portfolio";
import { pathFor } from "@/data/lab";

function lookup(slug: string) {
  return studies.find((x) => x.slug === slug) ?? notFound();
}
export function studyMeta(locale: Locale, slug: string): Metadata {
  const entry = lookup(slug),
    url = studyPath(locale, slug),
    title = entry.name + " — " + entry[locale].title + " | Oussama Moustarzik",
    description = entry[locale].intro;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: studyPath("en", slug),
        fr: studyPath("fr", slug),
        "x-default": studyPath("en", slug),
      },
    },
    openGraph: {
      title,
      description,
      url: site + url,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "article",
      images: [{ url: "/profile-final.webp", alt: "Oussama Moustarzik" }],
    },
    twitter: { card: "summary", title, description },
  };
}
export function Study({ locale, slug }: { locale: Locale; slug: string }) {
  const entry = lookup(slug),
    c = entry[locale],
    fr = locale === "fr",
    home = fr ? "/fr" : "/";
  return (
    <>
      <Navigation locale={locale} slug={slug} section="projects" />
      <main className="wrap study" id="main">
        <a href={home + "#work"} className="back">
          <ArrowLeft size={16} aria-hidden />
          {fr ? "Tous les projets" : "All projects"}
        </a>
        <article>
          <header>
            <p className="kicker">{entry.name}</p>
            <h1>{c.title}</h1>
            <p className="role">{c.role}</p>
            <p>{c.intro}</p>
          </header>
          <div className="study-body">
            <div>
              {c.sections.map(([title, body]) => (
                <section key={title}>
                  <h2>{title}</h2>
                  <p>{body}</p>
                </section>
              ))}
            </div>
            <aside>
              <p className="kicker">
                {fr ? "Exemple fictif" : "Fictional example"}
              </p>
              <p>{c.example}</p>
              <a className="button primary" href={pathFor(locale, slug)}>
                <Play size={15} aria-hidden />
                {fr ? "Essayer la démo" : "Try the demo"}
              </a>
              {slug === "callqualify" && (
                <a className="project-link" href={pathFor(locale, "rag")}>
                  {fr ? "Tester le routage RAG" : "Try the RAG router"}
                  <ArrowUpRight size={15} aria-hidden />
                </a>
              )}
            </aside>
          </div>
          {slug === "callqualify" && <Architecture fr={fr} />}
        </article>
        <footer className="demo-links">
          <a href={home + "#ask"}>
            {fr ? "Poser une question" : "Ask a question"}
            <ArrowUpRight size={16} aria-hidden />
          </a>
          <a href={links.email}>
            {fr ? "Contacter Oussama" : "Email Oussama"}
            <ArrowUpRight size={16} aria-hidden />
          </a>
        </footer>
      </main>
    </>
  );
}
