"use client";
import { useState } from "react";
import {
  AudioLines,
  ListChecks,
  Database,
  Workflow,
  MessageSquareText,
  Gauge,
  ArrowRight,
} from "lucide-react";
const nodes = [
  [
    AudioLines,
    "Speechmatics",
    "L’audio devient une transcription. Une erreur sur un horaire peut changer la note du rappel.",
    "Audio becomes a transcript. A misheard time can change the callback score.",
  ],
  [
    ListChecks,
    "LLM",
    "La grille métier guide l’analyse. Une réponse tronquée déclenche une nouvelle tentative.",
    "The business rubric guides scoring. A truncated response triggers a retry.",
  ],
  [
    Database,
    "PostgreSQL",
    "Les résultats structurés permettent de calculer les indicateurs sur la totalité de la campagne.",
    "Structured results support metrics computed across the whole campaign.",
  ],
  [
    Workflow,
    "RAG",
    "Le routeur distingue une demande de calcul d’une question sur le contenu des échanges.",
    "The router distinguishes numerical questions from requests about conversation content.",
  ],
  [
    MessageSquareText,
    "SQL / Agent",
    "SQL agrège les résultats. Pour les questions ouvertes, un agent mobilise ses outils. Les chiffres sont vérifiés et les données personnelles masquées.",
    "SQL aggregates results. An agent uses tools for open questions. Numbers are checked and personal data masked.",
  ],
  [
    Gauge,
    "Feedback",
    "Les écarts avec les évaluateurs guident la réécriture des critères, puis une évaluation sur des appels distincts.",
    "Reviewer disagreements inform targeted changes to criteria, followed by evaluation on separate calls.",
  ],
] as const;
export function Architecture({ fr }: { fr: boolean }) {
  const [selected, set] = useState(0);
  return (
    <div className="pipeline">
      <strong>
        {fr ? "Architecture interactive" : "Interactive architecture"}
      </strong>
      <p>
        {fr
          ? "Vue conceptuelle. Sélectionnez une étape pour voir son rôle."
          : "Conceptual view. Select a stage to explore its role."}
      </p>
      {[[0, 1, 2], [3, 4], [5]].map((row, i) => (
        <div className="node-row" key={i}>
          <b>
            {
              (fr
                ? ["Qualification", "Consultation", "Évaluation"]
                : ["Scoring", "Querying", "Evaluation"])[i]
            }
          </b>
          {row.map((n, j) => {
            const [Icon, name] = nodes[n];
            return (
              <div className="node" key={n}>
                {j > 0 && <ArrowRight size={13} aria-hidden />}
                <button aria-pressed={selected === n} onClick={() => set(n)}>
                  <Icon aria-hidden size={17} />
                  {name}
                </button>
              </div>
            );
          })}
        </div>
      ))}
      <div className="node-info" aria-live="polite">
        <strong>{nodes[selected][1]}</strong>
        <p>{nodes[selected][fr ? 2 : 3]}</p>
      </div>
    </div>
  );
}
