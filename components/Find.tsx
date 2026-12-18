"use client";
import { useState } from "react";
import { Search, ArrowUpRight } from "lucide-react";
type Entry = { title: string; text: string; url: string; keys?: string };
function words(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(
      (w) =>
        w.length > 1 &&
        !"je tu il les des qui que quel quels quelle quelles comment pourquoi dans pour avec une est avez vous sur au aux ton tes son the and can your you has about what how does his did has he are is for why with"
          .split(" ")
          .includes(w),
    );
}
export function Find({
  fr,
  docs,
  cv,
  skillList,
}: {
  fr: boolean;
  skillList: string[];
  docs: Entry[];
  cv: string;
}) {
  const [query, set] = useState("");
  const [job, changeJob] = useState(""),
    [compare, toggle] = useState(false);
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  const padded = " " + normalize(job) + " ";
  const skills = skillList.filter((name) =>
    [
      name,
      ...(name === "LLMs"
        ? ["LLM"]
        : name === "Next.js"
          ? ["nextjs"]
          : name === "GitLab CI/CD"
            ? ["GitLab"]
            : name === "AWS S3"
              ? ["S3"]
              : []),
    ].some((k) => padded.includes(" " + normalize(k) + " ")),
  );

  const terms = Array.from(new Set(words(query)));
  const results = docs
    .map((doc) => {
      const body = words(doc.text),
        key = words(doc.title + " " + (doc.keys || ""));
      return {
        doc,
        score: terms.reduce(
          (n, t) => n + (key.includes(t) ? 4 : body.includes(t) ? 1 : 0),
          0,
        ),
      };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  return (
    <section className="finder wrap" id="ask">
      <div>
        <p className="kicker">
          {fr ? "Recherche dans mon parcours" : "Search my background"}
        </p>
        <h2>
          {fr ? "Une question sur mon profil ?" : "Curious about my work?"}
        </h2>
        <p>
          {fr
            ? "Recherche locale par mots-clés dans mes projets, mes expériences et ma formation."
            : "Local keyword search across my projects, experience and education."}
        </p>
      </div>
      <div>
        <div className="choices">
          <button aria-pressed={!compare} onClick={() => toggle(false)}>
            {fr ? "Rechercher" : "Search"}
          </button>
          <button aria-pressed={compare} onClick={() => toggle(true)}>
            {fr ? "Comparer une offre" : "Compare a job"}
          </button>
        </div>
        {compare ? (
          <>
            <label>
              {fr
                ? "Collez les compétences demandées"
                : "Paste the job requirements"}
              <textarea
                maxLength={12000}
                rows={5}
                value={job}
                onChange={(e) => changeJob(e.target.value)}
                placeholder="Python, FastAPI, Docker…"
              />
            </label>
            <p className="note">
              {fr
                ? "Le texte reste dans ce navigateur. Seuls les termes communs avec ma liste de compétences sont affichés."
                : "Your text stays in the browser. Only keywords shared with my listed skills are shown."}
            </p>
            <div aria-live="polite">
              {job.trim() && (
                <>
                  <p>
                    {fr ? "Compétences en commun" : "Shared skills"} ·{" "}
                    {skills.length}
                  </p>
                  <ul className="tags">
                    {skills.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </>
        ) : (
          <>
            <label className="search">
              <Search size={20} aria-hidden />
              <input
                type="search"
                maxLength={180}
                value={query}
                onChange={(e) => set(e.target.value)}
                aria-label={fr ? "Rechercher dans le profil" : "Search profile"}
                placeholder={
                  fr
                    ? "Ex. Comment évalues-tu les prompts ?"
                    : "How do you evaluate prompts?"
                }
              />
            </label>
            <div className="choices">
              {[
                "RAG",
                "GitLab",
                "Clementia",
                fr ? "Formation" : "Education",
              ].map((x) => (
                <button key={x} onClick={() => set(x)}>
                  {x}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {query.trim() &&
                (results.length ? (
                  results.map(({ doc }) => (
                    <a key={doc.title} className="entry" href={doc.url}>
                      <strong>
                        {doc.title} <ArrowUpRight size={14} aria-hidden />
                      </strong>
                      <p>{doc.text}</p>
                    </a>
                  ))
                ) : (
                  <p>
                    {fr
                      ? "Aucun extrait trouvé. Essayez un autre terme ou consultez le CV."
                      : "No matching excerpts. Try another keyword or check the résumé."}
                  </p>
                ))}
            </div>
          </>
        )}
        <a className="project-link" href={cv}>
          {fr ? "Consulter le CV original" : "Read the original résumé"}{" "}
          <ArrowUpRight size={14} aria-hidden />
        </a>
      </div>
    </section>
  );
}
