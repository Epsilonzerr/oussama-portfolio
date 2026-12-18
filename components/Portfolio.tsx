import Image from "next/image";
import {
  MessagesSquare,
  IdCard,
  ArrowUpRight,
  ArrowDown,
  Play,
  FileDown,
  Github,
  Linkedin,
  Mail,
  ChevronDown,
} from "lucide-react";
import { callStack, copy, links, skills, type Locale } from "@/data/portfolio";
import { Navigation } from "./Navigation";
import { Architecture } from "./Architecture";
import { LabLinks } from "./Lab";
import { Find } from "./Find";
import { Scoring } from "./Scoring";
import { studyPath, studies } from "@/data/studies";
import { briefPath } from "@/data/briefs";
import { pathFor } from "@/data/lab";
function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
export default function Portfolio({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const fr = locale === "fr";
  const demos: Record<string, string> = {
    Clementia: "clementia",
    CodeMentor: "codementor",
    "Job Intelligence": "jobs",
  };
  const docs = [
    ...c.decisions.map(([title, text]) => ({
      title,
      text,
      url: studyPath(locale, "callqualify"),
      keys: "CallQualify " + (title.includes("RAG") ? "LLM SQL" : ""),
    })),
    ...c.projects.map((p) => ({
      title: p.name,
      text: p.description + " " + p.detail,
      keys: p.tags.join(" "),
      url: studies.some((s) => s.name === p.name)
        ? studyPath(locale, demos[p.name])
        : "#" + p.name.replaceAll(" ", "-"),
    })),
    ...c.experience.map((e) => ({
      title: e.company,
      text: e.role + " · " + e.period + " · " + e.description,
      url: "#experience",
    })),
    ...c.degrees.map(([title, period, text]) => ({
      title,
      text: period + " · " + text,
      url: "#education",
      keys: "formation études education degree diplôme",
    })),
    ...skills.map((s) => ({
      title: s[locale],
      text: s.items.join(" · "),
      url: "#expertise",
    })),
    {
      title: c.languages,
      text: c.languagesText,
      url: "#education",
      keys: "languages langues",
    },
  ];
  return (
    <>
      <Navigation locale={locale} />
      <main id="main">
        <div className="hero-back">
          <section className="hero wrap">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="status" /> {c.title} <span className="sep" />{" "}
                {c.location}
              </div>
              <h1>
                Oussama
                <br />
                <span>Moustarzik</span>
              </h1>
              <p className="intro">
                {fr
                  ? "Chez Telexcel, j’ai conçu CallQualify pour évaluer les appels et analyser les désaccords entre l’IA et les équipes qualité. Je développe aussi des agents IA pour les PME."
                  : "At Telexcel, I built CallQualify to score calls and investigate disagreements between AI and quality reviewers. I also deploy AI agents for small businesses."}
              </p>
              <div className="actions">
                <a className="button primary" href="#demo">
                  <Play size={16} aria-hidden />
                  {fr ? "Essayer la démo" : "Try the demo"}
                </a>
                <a className="button secondary" href="#cv">
                  {c.cvButton}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a
                  className="button secondary brief-link"
                  href={briefPath(locale, "ai")}
                >
                  <IdCard size={17} aria-hidden />
                  {fr ? "Profil en bref" : "Quick profile"}
                </a>
              </div>
              <div className="social">
                <a href={links.linkedin}>
                  <Linkedin size={17} aria-hidden="true" /> LinkedIn
                </a>
                <a href={links.github}>
                  <Github size={17} aria-hidden="true" /> GitHub
                </a>
                <a href={links.email}>
                  <Mail size={17} aria-hidden="true" /> Email
                </a>
                <a href="#ask">
                  <MessagesSquare size={17} aria-hidden />
                  {fr ? "Poser une question" : "Ask a question"}
                </a>
              </div>
            </div>
            <figure className="profile">
              <div className="photo">
                <Image
                  src="/profile-final.webp"
                  alt="Oussama Moustarzik"
                  fill
                  sizes="(max-width: 760px) 86vw, 340px"
                  priority
                />
              </div>
              <figcaption>
                <span className="status" />
                {c.current}
              </figcaption>
            </figure>
          </section>
        </div>
        <section id="demo" className="wrap demonstration">
          <div className="demo-head">
            <div>
              <p className="kicker">CallQualify</p>
              <h2>
                {fr
                  ? "Un rappel est-il confirmé ?"
                  : "Is the callback confirmed?"}
              </h2>
            </div>
            <p>
              {fr
                ? "« Je vous rappelle bientôt » suffit-il ? Changez la consigne et observez son effet sur la note."
                : "Is “I’ll call you back soon” enough? Switch the prompt and watch how the score changes."}
            </p>
          </div>
          <Scoring fr={fr} compact />
          <div className="demo-links">
            <a href={pathFor(locale, "callqualify")}>
              {fr ? "Comparer les trois appels" : "Compare all three calls"}{" "}
              <ArrowUpRight size={16} aria-hidden />
            </a>
            <a href="#work">
              {fr ? "Voir l’architecture" : "View architecture"}{" "}
              <ArrowDown size={16} aria-hidden />
            </a>
          </div>
        </section>
        <section className="wrap labs" id="lab">
          <p className="kicker">AI Engineering Lab</p>
          <h2>{fr ? "Six démos à explorer" : "Six interactive demos"}</h2>
          <p>
            {fr
              ? "Chaque simulation utilise des données fictives et s’exécute dans votre navigateur."
              : "Every simulation runs in your browser using fictional data."}
          </p>
          <LabLinks locale={locale} />
        </section>
        <section id="work" className="section wrap">
          <div className="section-heading">
            <div>
              <p className="kicker">{c.workLabel}</p>
              <h2>{c.workTitle}</h2>
            </div>
            <p>{c.workIntro}</p>
          </div>
          <article className="featured">
            <div className="feature-main">
              <div>
                <div className="project-label">
                  <span className="status" />
                  {c.featuredLabel}
                </div>
                <h3>{c.featuredTitle}</h3>
                <h4>{c.featuredSubtitle}</h4>
                <p>{c.featuredIntro}</p>
                <Tags items={callStack} />
                <a
                  className="project-link"
                  href={studyPath(locale, "callqualify")}
                >
                  {fr ? "Lire l’étude de cas" : "Read the case study"}
                  <ArrowUpRight size={16} aria-hidden />
                </a>
              </div>
              <Architecture fr={fr} />
            </div>
            <details className="case" open>
              <summary>
                {fr ? "Décisions techniques" : "Engineering decisions"}
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <div className="case-body">
                <div className="challenge">
                  <h4>{c.challenge}</h4>
                  <p>{c.challengeText}</p>
                </div>
                <h4>{c.architecture}</h4>
                <div className="decisions">
                  {c.decisions.map(([a, b]) => (
                    <div key={a}>
                      <h5>{a}</h5>
                      <p>{b}</p>
                    </div>
                  ))}
                </div>
              </div>
            </details>
          </article>
          <h3 className="subheading">{c.otherTitle}</h3>
          <div className="project-grid">
            {c.projects.map((p) => (
              <article
                id={p.name.replaceAll(" ", "-")}
                key={p.name}
                className="project"
              >
                <p className="kicker muted">{p.type}</p>
                <h4>{p.name}</h4>
                <h5>{p.title}</h5>
                <p>{p.description}</p>
                <p className="detail">{p.detail}</p>
                <Tags items={p.tags} />
                {studies.some((s) => s.name === p.name) && (
                  <a
                    className="project-link"
                    href={studyPath(locale, demos[p.name])}
                  >
                    {fr ? "Étude de cas" : "Case study"}
                    <ArrowUpRight size={16} aria-hidden />
                  </a>
                )}
                {demos[p.name] && (
                  <a
                    className="project-link"
                    href={pathFor(locale, demos[p.name])}
                  >
                    {fr ? "Essayer la démo" : "Try the demo"}{" "}
                    <ArrowUpRight size={16} aria-hidden />
                  </a>
                )}
                {"url" in p && p.url ? (
                  <a className="project-link" href={p.url}>
                    {c.source}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>
        <section className="section band" id="experience">
          <div className="wrap">
            <p className="kicker">{c.experienceLabel}</p>
            <h2>{c.experienceTitle}</h2>
            <div className="timeline">
              {c.experience.map((e) => (
                <article key={e.company}>
                  <div>
                    <p className="period">{e.period}</p>
                    <span>{e.place}</span>
                  </div>
                  <div>
                    <h3>{e.company}</h3>
                    <h4>{e.role}</h4>
                    <p>{e.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section wrap" id="expertise">
          <p className="kicker">{c.skillsLabel}</p>
          <h2>{c.skillsTitle}</h2>
          <div className="skill-grid">
            {skills.map((g) => (
              <div className="skill" key={g.en}>
                <h3>{g[locale]}</h3>
                <Tags items={g.items} />
              </div>
            ))}
          </div>
          <div className="education" id="education">
            <div>
              <p className="kicker">{c.educationLabel}</p>
              <h2>{c.educationTitle}</h2>
              <p className="muted">
                <strong>{c.languages}</strong>
                <br />
                {c.languagesText}
              </p>
            </div>
            <div>
              {c.degrees.map(([a, b, d]) => (
                <article key={a}>
                  <div>
                    <h3>{a}</h3>
                    <span>{b}</span>
                  </div>
                  <p>{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section band" id="cv">
          <div className="wrap">
            <p className="kicker">{c.cvLabel}</p>
            <h2>{c.cvTitle}</h2>
            <p className="muted">{c.cvIntro}</p>
            <div className="cv-grid">
              {([locale, fr ? "en" : "fr"] as Locale[]).map((l) => (
                <article className="cv-card" key={l}>
                  <span className="file-icon">
                    <FileDown size={24} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{l === "en" ? c.enCV : c.frCV}</h3>
                    <p>PDF · {l.toUpperCase()}</p>
                    <div className="cv-actions">
                      <a href={links[l]} target="_blank" rel="noreferrer">
                        {c.view}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                      <a href={links[l]} download>
                        {c.download}
                        <FileDown size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <Find
          fr={fr}
          skillList={skills.flatMap((group) => group.items)}
          docs={docs}
          cv={links[locale]}
        />
        <section className="contact wrap" id="contact">
          <p className="kicker">{c.nav[3]}</p>
          <h2>{c.contactTitle}</h2>
          <p>{c.contactIntro}</p>
          <div className="actions">
            <a className="button primary" href={links.email}>
              {c.email}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="button secondary" href={links.linkedin}>
              LinkedIn
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <a className="email" href={links.email}>
            oussamamoustarzik7@gmail.com
          </a>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>© 2026 Oussama Moustarzik · {c.footer}</span>
          <div>
            <a href={links.github}>GitHub</a>
            <a href={links.gitlab}>GitLab</a>
            <a href={links.linkedin}>LinkedIn</a>
          </div>
        </div>
      </footer>
    </>
  );
}
