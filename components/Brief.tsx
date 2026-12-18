import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Download, Mail, Play } from "lucide-react";
import { copy, links, site, type Locale } from "@/data/portfolio";
import { briefs, briefPath } from "@/data/briefs";
import { pathFor } from "@/data/lab";
import { studyPath, studies } from "@/data/studies";
import { Navigation } from "./Navigation";
import { BriefActions } from "./BriefActions";
import "./brief.css";

function focus(slug: string) {
  return briefs.find((b) => b.slug === slug) ?? notFound();
}
export function briefMeta(locale: Locale, slug: string): Metadata {
  const [topic, description] = focus(slug)[locale];
  const title = "Oussama Moustarzik · " + topic + " | " + copy[locale].title;
  const url = briefPath(locale, slug);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: briefPath("en", slug),
        fr: briefPath("fr", slug),
        "x-default": briefPath("en", slug),
      },
    },
    openGraph: {
      title,
      description,
      url,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "profile",
      firstName: "Oussama",
      lastName: "Moustarzik",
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

export function Brief({ locale, slug }: { locale: Locale; slug: string }) {
  const fr = locale === "fr",
    c = copy[locale],
    b = focus(slug),
    home = fr ? "/fr" : "/";
  const [topic, intro] = b[locale];
  const [school, period, degree] = c.degrees[0];
  return (
    <>
      <Navigation locale={locale} section="profile" slug={slug} />
      <main id="main" className="brief wrap">
        <div className="brief-top">
          <a href={home}>
            <ArrowLeft size={16} aria-hidden />
            {fr ? "Portfolio complet" : "Full portfolio"}
          </a>
          <BriefActions fr={fr} />
        </div>
        <header className="brief-id">
          <Image
            src="/profile-final.webp"
            width={96}
            height={96}
            priority
            alt=""
          />
          <div>
            <p className="kicker">
              {c.current} · {c.location}
            </p>
            <h1>Oussama Moustarzik</h1>
          </div>
          <a className="button primary" download href={links[locale]}>
            <Download size={17} aria-hidden />
            {fr ? "CV français" : "English résumé"} · PDF
          </a>
        </header>
        <nav
          className="brief-select"
          aria-label={fr ? "Spécialité" : "Focus area"}
        >
          {briefs.map((item) => (
            <a
              key={item.slug}
              href={briefPath(locale, item.slug)}
              aria-current={slug === item.slug ? "page" : undefined}
            >
              {item[locale][0]}
            </a>
          ))}
        </nav>
        <div className="brief-layout">
          <div>
            <h2 className="brief-topic">{topic}</h2>
            <p className="brief-lead">{intro}</p>
            {b.examples.map((ex, i) => {
              const study = studies.find((s) => s.name === ex.name);
              const project = c.projects.find((p) => p.name === ex.name);
              return (
                <article key={ex.name}>
                  <span aria-hidden>0{i + 1}</span>
                  <div>
                    <h3>{ex.name}</h3>
                    <p className="brief-type">
                      {project?.type ?? c.featuredLabel}
                    </p>
                    <p>{ex[locale]}</p>
                    <div className="brief-links">
                      {study && (
                        <a
                          href={studyPath(locale, study.slug)}
                          aria-label={
                            (fr ? "Étude de cas · " : "Case study · ") + ex.name
                          }
                        >
                          {fr ? "Étude de cas" : "Case study"}{" "}
                          <ArrowUpRight size={14} aria-hidden />
                        </a>
                      )}
                      {ex.demo && (
                        <a
                          href={pathFor(locale, ex.demo)}
                          aria-label={(fr ? "Démo · " : "Demo · ") + ex.name}
                        >
                          <Play size={13} aria-hidden />
                          {fr ? "Démo" : "Demo"}
                        </a>
                      )}
                      {!study && (
                        <a href={home + "#" + ex.name.replaceAll(" ", "-")}>
                          {fr ? "Voir le projet" : "View project"}{" "}
                          <ArrowUpRight size={14} aria-hidden />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <aside aria-label={fr ? "Profil" : "Profile"}>
            <section>
              <h2>Technologies</h2>
              <ul className="tags">
                {b.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>{c.experienceLabel}</h2>
              {c.experience.map(({ company, period }) => (
                <p className="brief-job" key={company}>
                  <b>{company}</b> <span>{period}</span>
                </p>
              ))}
            </section>
            <section>
              <h2>{c.educationLabel}</h2>
              <strong>
                {school} · {period}
              </strong>
              <p>{degree}</p>
            </section>
            <section>
              <h2>{c.languages}</h2>
              <p>{c.languagesText}</p>
            </section>
            <section>
              <h2>Contact</h2>
              <a className="brief-email" href={links.email}>
                <Mail aria-hidden size={15} />
                {links.email.slice(7)}
              </a>
              <div className="brief-links">
                <a href={links.linkedin}>
                  LinkedIn <ArrowUpRight aria-hidden size={14} />
                </a>
                <a href={links.github}>
                  GitHub <ArrowUpRight aria-hidden size={14} />
                </a>
              </div>
            </section>
          </aside>
        </div>
        <footer>
          <a href={home}>
            {fr ? "Portfolio complet" : "Full portfolio"} ·{" "}
            {site.replace("https://", "") + (fr ? "/fr" : "")}
          </a>
        </footer>
      </main>
    </>
  );
}
