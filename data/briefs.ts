import type { Locale } from "./portfolio";
import type { Slug } from "./lab";

type Example = {
  name: string;
  demo?: Slug;
  fr: string;
  en: string;
};
type Focus = {
  slug: string;
  fr: [string, string];
  en: [string, string];
  tools: string[];
  examples: Example[];
};

const code: Example = {
  name: "CodeMentor",
  demo: "codementor",
  fr: "Pour suivre une règle métier dans un dépôt inconnu, je combine recherche vectorielle et parcours des relations entre fonctions dans Neo4j.",
  en: "To trace a business rule through an unfamiliar codebase, I combine vector search with traversal of function relationships in Neo4j.",
};
const agents: Example = {
  name: "Clementia",
  demo: "clementia",
  fr: "Je configure des agents pour aider les PME à gérer leurs e-mails et leurs agendas, puis je forme les équipes à leur utilisation.",
  en: "I configure agents to help small businesses manage email and calendars, then train staff to use them.",
};
export const briefs: Focus[] = [
  {
    slug: "ai",
    fr: [
      "IA appliquée",
      "Chez Telexcel, je développe des systèmes qui évaluent les appels et permettent aux équipes qualité de vérifier les décisions de l’IA.",
    ],
    en: [
      "Applied AI",
      "At Telexcel, I build systems that score calls and let quality teams check how the AI reached its decisions.",
    ],
    tools: ["Python", "LLM", "Speechmatics", "GraphRAG", "Neo4j", "FastAPI"],
    examples: [
      {
        name: "CallQualify",
        demo: "callqualify",
        fr: "Je compare les notes de l’IA à celles des qualiticiens. En cas de désaccord, je retravaille le critère puis je le teste sur des appels mis de côté.",
        en: "I compare AI scores with human reviews. When they disagree, I revise the scoring criterion and test it on held-out calls.",
      },
      code,
      agents,
    ],
  },
  {
    slug: "backend",
    fr: [
      "Backend",
      "Je développe des services qui traitent les données en arrière-plan. Sur CallQualify, les questions chiffrées portent sur l’ensemble de la campagne.",
    ],
    en: [
      "Backend",
      "I build services that process data in the background. In CallQualify, numerical questions are answered across the entire campaign.",
    ],
    tools: [
      "Python",
      "FastAPI",
      "Celery",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Spring Boot",
    ],
    examples: [
      {
        name: "CallQualify",
        demo: "rag",
        fr: "Le routeur envoie les calculs à SQL et les autres questions à un agent. Le système contrôle les chiffres et masque les données personnelles avant de répondre.",
        en: "A router sends calculations to SQL and other questions to an agent. The system checks figures and masks personal data before returning an answer.",
      },
      code,
      {
        name: "Gestion Voyage",
        fr: "J’ai séparé les services de voyage avec Spring Boot. Ils se découvrent via Eureka et échangent des messages asynchrones avec RabbitMQ.",
        en: "I split travel functions into Spring Boot services. They discover one another through Eureka and exchange messages asynchronously through RabbitMQ.",
      },
    ],
  },
  {
    slug: "automation",
    fr: [
      "Automatisation",
      "J’accompagne les équipes depuis le choix des tâches à automatiser jusqu’à la prise en main des agents IA.",
    ],
    en: [
      "Automation",
      "I work with teams to identify tasks worth automating, configure AI agents and train the people who use them.",
    ],
    tools: ["n8n", "MCP", "Python", "FastAPI", "Celery", "Redis"],
    examples: [
      agents,
      {
        name: "Job Intelligence",
        demo: "jobs",
        fr: "J’utilise n8n et MCP pour réunir des offres issues de plusieurs sources, les mettre au même format et les classer selon un profil candidat.",
        en: "I use n8n and MCP to collect vacancies from several sources, standardize their fields and rank them against a candidate profile.",
      },
      {
        name: "CallQualify",
        demo: "callqualify",
        fr: "La chaîne transcrit les appels et produit une évaluation structurée. Elle détecte les réponses incomplètes du modèle et relance le traitement automatiquement.",
        en: "The pipeline transcribes calls and produces structured evaluations. It detects incomplete model responses and automatically retries them.",
      },
    ],
  },
];
export const briefPath = (locale: Locale, slug: string) =>
  (locale === "fr" ? "/fr" : "") + "/profile/" + slug;
export const briefRoutes = () => briefs.map(({ slug }) => ({ slug }));
