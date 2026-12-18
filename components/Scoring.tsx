"use client";
import { useState } from "react";
import { Check, X, AudioLines } from "lucide-react";

const examples = [
  {
    fr: [
      "Contact à préciser",
      "Bonjour, ici Lina. Comment puis-je vous aider ?",
      "Je voudrais une démonstration.",
      "Je vous rappelle bientôt.",
    ],
    en: [
      "Vague follow-up",
      "Hello, this is Lina. How can I help?",
      "I’d like a demo.",
      "I’ll call you back soon.",
    ],
    human: [true, false, false],
    initial: [true, false, true],
    revised: [true, false, false],
  },
  {
    fr: [
      "Rappel confirmé",
      "Bonjour, ici Sami. Je vous écoute.",
      "Pouvez-vous me rappeler demain ?",
      "Vous souhaitez un rappel. Je vous appelle demain à 10 h.",
    ],
    en: [
      "Confirmed callback",
      "Hello, this is Sami. How can I help?",
      "Can you call me tomorrow?",
      "You’d like a callback. I’ll call you tomorrow at 10.",
    ],
    human: [true, true, true],
    initial: [true, true, true],
    revised: [true, true, true],
  },
  {
    fr: [
      "Réponse incomplète",
      "Quel est le problème ?",
      "J’ai reçu deux factures.",
      "Vous avez reçu deux factures, je comprends.",
    ],
    en: [
      "Incomplete response",
      "What’s the issue?",
      "I received two invoices.",
      "I understand you received two invoices.",
    ],
    human: [false, true, false],
    initial: [false, false, false],
    revised: [false, false, false],
  },
];
export function Scoring({
  fr,
  compact = false,
}: {
  fr: boolean;
  compact?: boolean;
}) {
  const [index, pick] = useState(0),
    [strict, revise] = useState(false);
  const e = examples[index],
    lang = fr ? "fr" : "en",
    lines = e[lang],
    scores = strict ? e.revised : e.initial;
  const criteria = fr
    ? ["Présentation", "Reformulation", "Rappel daté"]
    : ["Introduction", "Restatement", "Dated callback"];
  const score = (list: boolean[]) =>
    Math.round((100 * list.filter(Boolean).length) / list.length);
  const count = (version: "initial" | "revised") =>
    examples.reduce(
      (sum, x) => sum + x[version].filter((v, i) => v === x.human[i]).length,
      0,
    );
  const mark = (value: boolean) => (
    <span className={value ? "pass" : "fail"}>
      {value ? <Check size={16} aria-hidden /> : <X size={16} aria-hidden />}
      {value ? (fr ? "Oui" : "Yes") : fr ? "Non" : "No"}
    </span>
  );
  return (
    <div className={"scorer" + (compact ? " compact" : "")}>
      <div className="scope">
        <AudioLines aria-hidden size={19} />
        {fr ? "Simulation · Appels fictifs" : "Simulation · Fictional calls"}
      </div>
      <div className="choices">
        {examples.map((x, i) => (
          <button key={i} aria-pressed={index === i} onClick={() => pick(i)}>
            {x[lang][0]}
          </button>
        ))}
      </div>
      <div className="scorer-grid">
        <div className="conversation">
          {lines.slice(1).map((text, i) => (
            <p key={i}>
              <strong>
                {i === 1 ? (fr ? "Client" : "Customer") : "Agent"}
              </strong>
              {text}
            </p>
          ))}
        </div>
        <div className="marks">
          <div className="score-head" aria-live="polite">
            <strong>{fr ? "Score IA simulé" : "Simulated AI score"}</strong>
            <b>{score(scores)} %</b>
          </div>
          <table>
            <thead>
              <tr>
                <th>{fr ? "Critère" : "Criterion"}</th>
                <th>{fr ? "IA" : "AI"}</th>
                <th>{fr ? "Humain" : "Human"}</th>
              </tr>
            </thead>
            <tbody>
              {criteria.map((label, i) => (
                <tr
                  key={i}
                  className={scores[i] !== e.human[i] ? "mismatch" : ""}
                >
                  <th scope="row">{label}</th>
                  <td>{mark(scores[i])}</td>
                  <td>{mark(e.human[i])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="instruction">
        <div className="choices">
          {[
            fr ? "Consigne initiale" : "Original prompt",
            fr ? "Consigne précisée" : "Revised prompt",
          ].map((label, i) => (
            <button
              key={i}
              aria-pressed={strict === !!i}
              onClick={() => revise(!!i)}
            >
              {label}
            </button>
          ))}
        </div>
        <p>
          {strict
            ? fr
              ? "Valider uniquement si le jour et l’heure du rappel sont précisés."
              : "Pass only if both the day and time of the callback are specified."
            : fr
              ? "Valider si l’agent propose un rappel."
              : "Pass if the agent offers a callback."}
        </p>
      </div>
      {!compact && (
        <div className="explanation" aria-live="polite">
          <h3>
            {fr
              ? "Accord avec la référence sur les trois appels"
              : "Agreement with the reference across all three calls"}
          </h3>
          <p>
            {fr
              ? "Chaque critère a le même poids. L’accord compte les décisions identiques, positives ou négatives."
              : "Each criterion has equal weight. Agreement counts matching decisions, whether positive or negative."}
          </p>
          {(["initial", "revised"] as const).map((v, i) => (
            <div className="comparison" key={v}>
              <span>
                {i ? (fr ? "Après" : "After") : fr ? "Avant" : "Before"}
              </span>
              <progress aria-label={v} value={count(v)} max={9} />
              <b>{count(v)} / 9</b>
            </div>
          ))}
          <p>
            {fr
              ? "La consigne précisée corrige le rappel vague du premier appel. Le désaccord sur la reformulation du troisième subsiste. Ces décisions sont préécrites pour illustrer la méthode. En production, les modifications sont évaluées sur des appels réservés à la validation."
              : "The revised instruction fixes the vague callback in the first call. The disagreement on the third call’s restatement remains. Decisions are scripted for illustration. In production, changes are evaluated on held-out calls."}
          </p>
        </div>
      )}
    </div>
  );
}
