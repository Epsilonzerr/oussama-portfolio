import { studies, studyPath } from "@/data/studies";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  AudioLines,
  Network,
  Workflow,
  BriefcaseBusiness,
  Calculator,
  Database,
} from "lucide-react";
import { demos, pathFor } from "@/data/lab";
import { site, type Locale } from "@/data/portfolio";
import { Navigation } from "./Navigation";
import { Experiment } from "./Experiments";
function findDemo(slug: string) {
  const entry = demos.find((x) => x.slug === slug);
  if (!entry) notFound();
  return entry;
}
export function labMeta(locale: Locale, slug: string): Metadata {
  const d = findDemo(slug),
    url = pathFor(locale, slug),
    title = d.name + " — " + d[locale][0] + " | Oussama Moustarzik",
    description = d[locale][1];
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: pathFor("en", slug),
        fr: pathFor("fr", slug),
        "x-default": pathFor("en", slug),
      },
    },
    openGraph: {
      title,
      description,
      url: site + url,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
    },
    twitter: { card: "summary", title, description },
  };
}
const icons = [
  AudioLines,
  Database,
  Network,
  Workflow,
  BriefcaseBusiness,
  Calculator,
];
export function LabLinks({ locale }: { locale: Locale }) {
  return (
    <div className="lab-grid">
      {demos.map((d, i) => {
        const Icon = icons[i];
        return (
          <a key={d.slug} href={pathFor(locale, d.slug)}>
            <span>
              <Icon aria-hidden size={21} />
              {d.name}
              <ArrowUpRight aria-hidden size={17} />
            </span>
            <h3>{d[locale][0]}</h3>
            <p>{d[locale][1]}</p>
          </a>
        );
      })}
    </div>
  );
}
export function Lab({ locale, slug }: { locale: Locale; slug: string }) {
  const d = findDemo(slug),
    fr = locale === "fr",
    home = fr ? "/fr" : "/";
  return (
    <>
      <Navigation locale={locale} slug={slug} />
      <main className="wrap lab-page" id="main">
        <a href={home + "#lab"} className="back">
          <ArrowLeft size={17} aria-hidden />{" "}
          {fr ? "Toutes les démos" : "All demos"}
        </a>
        <p className="kicker">{d.name}</p>
        <h1>{d[locale][0]}</h1>
        <p>{d[locale][1]}</p>
        <p className="notice">
          {fr
            ? "Démonstration locale sur données fictives. Les résultats sont illustratifs."
            : "Local demo with fictional data. Results are illustrative."}
        </p>
        <div className="playground">
          <Experiment fr={fr} slug={d.slug} />
        </div>
        {studies.some((s) => s.slug === slug) && (
          <a className="project-link" href={studyPath(locale, slug)}>
            {fr ? "Lire l’étude de cas" : "Read the case study"} · {d.name}
            <ArrowUpRight size={16} aria-hidden />
          </a>
        )}
        <nav
          className="choices"
          aria-label={fr ? "Autres démos" : "Other demos"}
        >
          {demos
            .filter((x) => x.slug !== slug)
            .map((x) => (
              <a href={pathFor(locale, x.slug)} key={x.slug}>
                {x.name} <ArrowUpRight size={14} aria-hidden />
              </a>
            ))}
        </nav>
      </main>
    </>
  );
}
