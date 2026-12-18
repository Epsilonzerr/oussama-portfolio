import type { Locale } from "./portfolio";
export const demos = [
  {
    slug: "callqualify",
    name: "CallQualify",
    fr: [
      "Évaluer un appel",
      "Comparez deux consignes de notation à une évaluation humaine.",
    ],
    en: [
      "Score a call",
      "Compare two scoring instructions against a human review.",
    ],
  },
  {
    slug: "rag",
    name: "RAG",
    fr: [
      "Interroger une campagne",
      "Explorez le choix entre calcul sur toute la campagne et recherche d’extraits.",
    ],
    en: [
      "Query a campaign",
      "Explore the choice between a full campaign calculation and passage retrieval.",
    ],
  },
  {
    slug: "codementor",
    name: "CodeMentor",
    fr: [
      "Explorer un graphe de code",
      "Suivez les appels de fonctions et examinez les extraits correspondants.",
    ],
    en: [
      "Explore a code graph",
      "Follow function calls and inspect the matching snippets.",
    ],
  },
  {
    slug: "clementia",
    name: "Clementia",
    fr: [
      "Préparer un rendez-vous",
      "Simulez un agent qui vérifie les disponibilités et rédige une réponse.",
    ],
    en: [
      "Prepare a meeting",
      "Simulate an agent checking availability and drafting a reply.",
    ],
  },
  {
    slug: "jobs",
    name: "Job Intelligence",
    fr: [
      "Classer des offres",
      "Modifiez les compétences recherchées et comparez les résultats.",
    ],
    en: [
      "Rank job openings",
      "Adjust the target skills and compare the matches.",
    ],
  },
  {
    slug: "cost",
    name: "LLM",
    fr: [
      "Estimer le coût d’inférence",
      "Ajustez les tarifs, le volume et le cache pour comparer deux scénarios.",
    ],
    en: [
      "Estimate inference cost",
      "Adjust rates, volume and cache usage to compare two scenarios.",
    ],
  },
] as const;
export type Slug = (typeof demos)[number]["slug"];
export const pathFor = (locale: Locale, slug: string) =>
  (locale === "fr" ? "/fr" : "") + "/lab/" + slug;
export const routes = () => demos.map(({ slug }) => ({ slug }));
export type Params = { params: Promise<{ slug: string }> };
