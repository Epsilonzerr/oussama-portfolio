"use client";
import { useState } from "react";
import { ArrowDown, FileCode2, CalendarCheck } from "lucide-react";
import { Scoring } from "./Scoring";
import type { Slug } from "@/data/lab";
type Props = { fr: boolean };
function Options({
  items,
  value,
  change,
}: {
  items: readonly string[];
  value: number;
  change: (n: number) => void;
}) {
  return (
    <div className="choices">
      {items.map((x, i) => (
        <button key={x} aria-pressed={value === i} onClick={() => change(i)}>
          {x}
        </button>
      ))}
    </div>
  );
}
function Router({ fr }: Props) {
  const [q, set] = useState(0);
  const calls = [
    [
      "A01",
      true,
      fr
        ? "Je confirme le rendez-vous demain à 10 h."
        : "I confirm tomorrow’s appointment at 10.",
    ],
    [
      "A02",
      false,
      fr ? "Le prix dépasse mon budget." : "The price is beyond my budget.",
    ],
    [
      "A03",
      true,
      fr ? "Vendredi à 15 h me convient." : "Friday at 3 works for me.",
    ],
    [
      "A04",
      false,
      fr
        ? "Je dois en parler à mon associé."
        : "I need to check with my business partner.",
    ],
    [
      "A05",
      false,
      fr
        ? "Le prix est trop élevé pour mon équipe."
        : "The price is too high for my team.",
    ],
  ] as const;
  const matches = calls.filter((r) =>
    q === 2 ? r[2].includes(fr ? "prix" : "price") : r[1] === (q === 0),
  );
  return (
    <>
      <Options
        items={
          fr
            ? [
                "Quel taux de confirmation ?",
                "Combien de refus ou reports ?",
                "Que disent les clients du prix ?",
              ]
            : [
                "What is the confirmation rate?",
                "How many declines or deferrals?",
                "What did customers say about price?",
              ]
        }
        value={q}
        change={set}
      />
      <div className="duo">
        <div>
          <h2>{fr ? "Campagne fictive" : "Fictional campaign"}</h2>
          {calls.map((row) => (
            <p
              className={"record" + (matches.includes(row) ? " selected" : "")}
              key={row[0]}
            >
              <b>{row[0]}</b> {row[2]}
            </p>
          ))}
        </div>
        <div aria-live="polite">
          <h2>
            {q === 2
              ? fr
                ? "Recherche d’extraits"
                : "Passage retrieval"
              : "SQL"}
          </h2>
          {q === 2 ? (
            <>
              <p>
                {fr
                  ? "Le prix est jugé trop élevé ou hors budget."
                  : "Customers consider the price too high or outside their budget."}
              </p>
              {matches.map((r) => (
                <blockquote key={r[0]}>
                  {r[0]} · “{r[2]}”
                </blockquote>
              ))}{" "}
            </>
          ) : (
            <>
              <p className="result">
                {matches.length} / {calls.length} ·{" "}
                {(matches.length / calls.length) * 100}%
              </p>
              <pre>
                {q
                  ? "SELECT COUNT(*) FROM calls WHERE NOT confirmed;"
                  : "SELECT AVG(confirmed::int) * 100 FROM calls;"}
              </pre>
            </>
          )}
          <p>
            {fr
              ? "Les lignes en surbrillance justifient la réponse. Le calcul utilise les cinq appels. La recherche textuelle repère le mot « prix »."
              : "Highlighted rows support the answer. The calculation covers all five calls. Text retrieval matches the word ‘price’."}
          </p>
        </div>
      </div>
    </>
  );
}
const graph = [
  {
    file: "api.py",
    name: "checkout",
    src: "def checkout(order):\n    total = amount(order)\n    return charge(total)",
    uses: [1, 2],
  },
  {
    file: "pricing.py",
    name: "amount",
    src: "def amount(order):\n    return sum(order) - discount(order)",
    uses: [3],
  },
  {
    file: "billing.py",
    name: "charge",
    src: "def charge(total):\n    return {'simulated_total': total}",
    uses: [],
  },
  {
    file: "pricing.py",
    name: "discount",
    src: "def discount(order):\n    return 5 if sum(order) >= 50 else 0",
    uses: [],
  },
];
function Graph({ fr }: Props) {
  const [n, set] = useState(0),
    node = graph[n];
  const parents = graph.flatMap((g, i) => (g.uses.includes(n) ? [i] : []));
  function neighbors(ids: number[]) {
    return ids.length ? (
      ids.map((i) => (
        <button className="code-button" key={i} onClick={() => set(i)}>
          {graph[i].name}()
        </button>
      ))
    ) : (
      <span>{fr ? "Aucun" : "None"}</span>
    );
  }
  return (
    <>
      <Options items={graph.map((g) => g.name + "()")} value={n} change={set} />
      <div className="duo">
        <div className="graph">
          <p>{fr ? "Appelée par" : "Called by"}</p>
          <div>{neighbors(parents)}</div>
          <ArrowDown aria-hidden />
          <strong>{node.name}()</strong>
          <ArrowDown aria-hidden />
          <p>{fr ? "Appelle" : "Calls"}</p>
          <div>{neighbors(node.uses)}</div>
        </div>
        <div aria-live="polite">
          <h2>
            <FileCode2 size={20} aria-hidden /> {node.file}
          </h2>
          <pre>{node.src}</pre>
          <p>
            {
              (fr
                ? [
                    "Le point d’entrée calcule le total puis appelle le module de paiement.",
                    "Le total dépend de la remise. Une modification de la règle se répercute sur checkout via amount.",
                    "Cette fonction simule le paiement. Elle reçoit le total déjà calculé.",
                    "La remise s’applique dès 50. Essayez de remonter jusqu’à checkout en cliquant sur les fonctions appelantes.",
                  ]
                : [
                    "The entry point computes the total, then calls the payment module.",
                    "The total depends on the discount. A rule change propagates to checkout through amount.",
                    "This function simulates payment. It receives a precomputed total.",
                    "The discount starts at 50. Follow the callers back to checkout.",
                  ])[n]
            }
          </p>
        </div>
      </div>
      <p className="note">
        {fr
          ? "Ce petit graphe est défini à la main. Dans CodeMentor, Tree-sitter analyse le code et Neo4j représente les relations, en complément de la recherche vectorielle."
          : "This small graph is manually defined. In CodeMentor, Tree-sitter parses source code and Neo4j models relationships alongside vector retrieval."}
      </p>
    </>
  );
}
function Agent({ fr }: Props) {
  const [slot, set] = useState(0),
    [stage, run] = useState(0);
  const slots = fr
    ? ["Mardi à 10 h", "Mardi à 14 h", "Mercredi à 11 h"]
    : ["Tuesday at 10 am", "Tuesday at 2 pm", "Wednesday at 11 am"];
  const confirmed = slot === 0 ? 1 : slot;
  return (
    <>
      <Options
        items={slots}
        value={slot}
        change={(i) => {
          set(i);
          run(0);
        }}
      />
      <div className="duo">
        <div>
          <h2>{fr ? "Message reçu" : "Incoming request"}</h2>
          <blockquote>
            {fr
              ? "Bonjour, puis-je réserver une démo pour "
              : "Hi, can I book a demo for "}
            {fr ? slots[slot].toLowerCase() : slots[slot]} ?
          </blockquote>
          <button
            className="button primary"
            onClick={() => run((stage + 1) % 3)}
          >
            {
              (fr
                ? ["Vérifier l’agenda", "Rédiger le brouillon", "Recommencer"]
                : ["Check calendar", "Draft a reply", "Reset"])[stage]
            }
          </button>
        </div>
        <div aria-live="polite">
          <h2>
            <CalendarCheck aria-hidden size={20} />{" "}
            {fr ? "Agenda fictif" : "Simulated calendar"}
          </h2>
          {stage === 0 ? (
            <p>
              {fr
                ? "En attente de vérification."
                : "Waiting for calendar check."}
            </p>
          ) : (
            <>
              <p>
                {slot === 0
                  ? fr
                    ? "Conflit détecté. Premier créneau libre proposé."
                    : "Conflict detected. Proposing the next free slot."
                  : fr
                    ? "Créneau disponible."
                    : "Requested time available."}
              </p>
              <strong>{slots[confirmed]}</strong>
            </>
          )}
          {stage === 2 && (
            <blockquote>
              {fr
                ? "Bonjour, " +
                  (slot === 0 ? "ce créneau est déjà pris. " : "") +
                  "Je vous propose une démonstration " +
                  slots[confirmed].toLowerCase() +
                  ". Cela vous convient-il ?"
                : "Hello, " +
                  (slot === 0 ? "that slot is taken. " : "") +
                  "Would " +
                  slots[confirmed] +
                  " work for your demo?"}
            </blockquote>
          )}
        </div>
      </div>
      <p className="note">
        {fr
          ? "Scénario illustratif inspiré des agents configurés pour les PME. Aucun agenda connecté, aucune réservation ni envoi."
          : "Illustrative scenario inspired by agents configured for small businesses. No calendar access, reservations or messages."}
      </p>
    </>
  );
}
const offers = [
  ["ML Engineer", "Python", "RAG", "Docker"],
  ["Backend Engineer", "FastAPI", "Python", "SQL"],
  ["Platform Engineer", "Docker", "Kubernetes", "SQL"],
];
function Jobs({ fr }: Props) {
  const [profile, update] = useState(["Python", "RAG", "Docker"]);
  const ranking = offers
    .map(([name, ...tags]) => ({
      name,
      tags,
      n: tags.filter((t) => profile.includes(t)).length,
    }))
    .sort((a, b) => b.n - a.n);
  return (
    <>
      <h2>{fr ? "Compétences du profil" : "Profile skills"}</h2>
      <div className="choices">
        {Array.from(new Set(offers.flatMap((x) => x.slice(1)))).map((t) => (
          <button
            key={t}
            aria-pressed={profile.includes(t)}
            onClick={() =>
              update(
                profile.includes(t)
                  ? profile.filter((x) => x !== t)
                  : [...profile, t],
              )
            }
          >
            {t}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {ranking.map((r) => (
          <div key={r.name} className="job">
            <h3>{r.name}</h3>
            <div>
              {r.tags.map((t) => (
                <span className={profile.includes(t) ? "pass" : ""} key={t}>
                  {profile.includes(t) ? "✓ " : ""}
                  {t}
                </span>
              ))}
            </div>
            <b>
              {r.n} / {r.tags.length}
            </b>
          </div>
        ))}
      </div>
      <p className="note">
        {fr
          ? "Chaque compétence commune vaut un point. Les égalités conservent l’ordre initial. Ce classement simplifié illustre l’étape de tri après agrégation et normalisation."
          : "Each matching skill earns one point. Ties keep their original order. This simplified ranking illustrates the sorting step after aggregation and normalization."}
      </p>
    </>
  );
}
const defaults = ["1000", "2000", "300", "2", "8", "0.5", "40"];
function Costs({ fr }: Props) {
  const [values, set] = useState(defaults);
  const [volume, input, output, price, outPrice, cached, rate] =
    values.map(Number);
  const valid = values.every(
    (v, i) =>
      v !== "" &&
      Number.isFinite(+v) &&
      +v >= 0 &&
      +v <= (i === 6 ? 100 : 1e9) &&
      (i >= 3 || Number.isInteger(+v)),
  );
  const base = (volume * (input * price + output * outPrice)) / 1e6;
  const after = base - (volume * input * (price - cached) * rate) / 1e8;
  const fmt = (v: number) =>
    v.toLocaleString(fr ? "fr-FR" : "en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 5,
    });
  const labels = fr
    ? [
        "Requêtes par mois",
        "Tokens d’entrée par requête",
        "Tokens de sortie par requête",
        "Entrée ($/million)",
        "Sortie ($/million)",
        "Entrée en cache ($/million)",
        "Entrée en cache (%)",
      ]
    : [
        "Monthly requests",
        "Input tokens per request",
        "Output tokens per request",
        "Input ($/million)",
        "Output ($/million)",
        "Cached input ($/million)",
        "Cached input (%)",
      ];
  return (
    <div className="duo">
      <div className="inputs">
        {labels.map((label, i) => (
          <label key={i}>
            {label}
            <input
              type="number"
              min={0}
              max={i === 6 ? 100 : 1e9}
              step={i < 3 ? 1 : "any"}
              value={values[i]}
              onChange={(e) =>
                set(values.map((v, j) => (i === j ? e.target.value : v)))
              }
            />
          </label>
        ))}
        <button className="button secondary" onClick={() => set(defaults)}>
          {fr ? "Réinitialiser" : "Reset"}
        </button>
      </div>
      <div aria-live="polite">
        <h2>{fr ? "Coût mensuel simulé" : "Simulated monthly cost"}</h2>
        {valid ? (
          <>
            <p className="result">{fmt(after)}</p>
            <p>
              {fr ? "Sans cache" : "Without cache"} · {fmt(base)}
            </p>
            <p>
              {fr ? "Économie" : "Savings"} · {fmt(base - after)}
            </p>
          </>
        ) : (
          <p>
            {fr
              ? "Complétez les champs avec des valeurs valides. Le pourcentage va de 0 à 100."
              : "Use valid non-negative inputs and a percentage between 0 and 100."}
          </p>
        )}
        <p className="note">
          {fr
            ? "Tarifs fictifs en dollars américains. Le calcul applique à chaque catégorie de tokens son tarif par million et multiplie par le volume. Transcription et hébergement exclus."
            : "Illustrative rates in US dollars. Each token category is priced per million, then scaled by request volume. Excludes transcription and hosting."}
        </p>
      </div>
    </div>
  );
}
export function Experiment({ slug, fr }: { slug: Slug; fr: boolean }) {
  const Demo = {
    callqualify: Scoring,
    rag: Router,
    codementor: Graph,
    clementia: Agent,
    jobs: Jobs,
    cost: Costs,
  }[slug];
  return <Demo fr={fr} />;
}
