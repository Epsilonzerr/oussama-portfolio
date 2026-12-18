import type { Locale } from "./portfolio";

export const studies = [
  {
    slug: "callqualify",
    name: "CallQualify",
    related: "rag",
    fr: {
      title: "Comment vérifier la note d’un appel ?",
      role: "Ingénieur IA chez Telexcel · En production",
      intro:
        "Une phrase comme « je vous rappelle bientôt » suffit-elle pour valider un rappel ? Cet exemple fictif illustre un problème concret. Un score dépend autant de la précision de la grille que du modèle qui l’applique.",
      sections: [
        [
          "Du fichier audio au critère métier",
          "J’ai conçu la chaîne de qualification utilisée au quotidien chez Telexcel. Speechmatics transcrit l’échange. Le modèle évalue ensuite les critères et produit une réponse structurée. Le traitement par lots et la mise en cache limitent les coûts. Les réponses tronquées sont détectées puis relancées.",
        ],
        [
          "Compter sur toute la campagne",
          "Pour connaître la proportion d’appels conformes, quelques extraits ne suffisent pas. Mon routeur confie les calculs à SQL sur l’ensemble de la campagne. Pour expliquer un motif de refus, il dirige la question vers un agent doté d’outils. Les chiffres sont vérifiés et les données personnelles masquées.",
        ],
        [
          "Réviser sans fausser la mesure",
          "J’ai développé un outil qui repère les désaccords entre l’IA et les évaluateurs, puis propose une consigne plus précise pour le critère concerné. Je mesure ensuite son effet sur des appels réservés à la validation. Cela permet de repérer une amélioration limitée aux cas déjà examinés.",
        ],
      ],
      example:
        "Comparez « proposer un rappel » et « fixer le jour et l’heure ». Observez ensuite le désaccord qui subsiste sur la reformulation du troisième appel.",
    },
    en: {
      title: "How can a call score be checked?",
      role: "AI Engineer at Telexcel · In production",
      intro:
        "Does “I’ll call you back soon” count as a confirmed callback? This fictional example illustrates how much a score depends on the wording of a criterion.",
      sections: [
        [
          "From audio to a business rule",
          "I designed the scoring pipeline used daily at Telexcel. Speechmatics transcribes the call. A language model evaluates the criteria and returns structured results. Batching and caching help control cost. The system detects truncated responses and retries them.",
        ],
        [
          "Counting across the campaign",
          "A handful of excerpts cannot establish a campaign-wide compliance rate. My router sends numerical questions to SQL over the full campaign. To explain a reason for declining, it routes the request to an agent with tools. Figures are checked and personal data masked.",
        ],
        [
          "Testing a revised instruction",
          "I built an optimizer that identifies disagreements between the model and human reviewers and targets the relevant criterion for revision. I evaluate changes on held-out calls to check whether improvements extend beyond the examples used for diagnosis.",
        ],
      ],
      example:
        "Compare ‘offer a callback’ with ‘set a day and time’. Then look at the remaining disagreement on the third call’s restatement.",
    },
  },
  {
    slug: "codementor",
    name: "CodeMentor",
    related: "callqualify",
    fr: {
      title: "Suivre une règle dans une base de code",
      role: "Projet personnel · GraphRAG",
      intro:
        "Dans un dépôt inconnu, où regarder avant de modifier une règle de remise ? Le nom de la fonction donne un point de départ. Ses dépendances indiquent quels autres calculs examiner.",
      sections: [
        [
          "Représenter les relations",
          "J’utilise Tree-sitter pour analyser les sources et représenter fichiers, classes et fonctions dans Neo4j. Le graphe conserve les liens utiles pour passer d’un symbole à son contexte.",
        ],
        [
          "Combiner deux recherches",
          "La recherche vectorielle aide à retrouver du code à partir d’une question formulée en langage naturel. Le graphe permet ensuite de suivre les relations entre les éléments identifiés. Les extraits de code permettent de contrôler l’interprétation.",
        ],
        [
          "Repérer une limite",
          "Un lien entre deux fonctions indique une dépendance possible. Il faut encore vérifier les conditions d’exécution et les valeurs transmises pour établir l’effet réel d’une modification.",
        ],
      ],
      example:
        "Dans le dépôt fictif, partez de discount(), remontez vers amount() puis checkout(). Ouvrez charge() pour voir où arrive le montant calculé.",
    },
    en: {
      title: "Tracing a business rule through code",
      role: "Personal project · GraphRAG",
      intro:
        "Where should you look before changing a discount rule in an unfamiliar repository? The function name gives you a starting point. Its dependencies reveal which calculations to inspect next.",
      sections: [
        [
          "Model the relationships",
          "I use Tree-sitter to parse code and represent files, classes and functions in Neo4j. The graph links each symbol to its surrounding context.",
        ],
        [
          "Combine two retrieval methods",
          "Vector retrieval helps locate code from a natural-language question. The graph then lets a developer follow the relationships between symbols. Source snippets provide a way to check the interpretation.",
        ],
        [
          "Recognize the limits",
          "A link between two functions indicates a potential dependency. To establish the actual effect of a change, a developer still needs to inspect the execution conditions and values passed at runtime.",
        ],
      ],
      example:
        "In the fictional repository, start at discount(), follow its callers to amount() and checkout(), then open charge() to see where the total goes.",
    },
  },
  {
    slug: "clementia",
    name: "Clementia",
    related: "jobs",
    fr: {
      title: "Configurer un agent pour une équipe métier",
      role: "Ingénieur IA chez Telexcel · Déploiements en PME",
      intro:
        "Une équipe peut demander un agent IA alors que son problème quotidien est très précis, comme retrouver un créneau libre et répondre à un prospect. Ce scénario fictif illustre ma démarche avec les PME.",
      sections: [
        [
          "Partir de la tâche",
          "J’analyse les besoins avec les utilisateurs pour déterminer les informations nécessaires et les actions attendues. Une demande de rendez-vous, par exemple, nécessite un horaire, un agenda de référence et un canal de réponse.",
        ],
        [
          "Choisir les outils",
          "J’ai configuré et déployé des agents avec des compétences adaptées à chaque entreprise, notamment la messagerie, l’agenda, WhatsApp, la prospection et les tâches planifiées.",
        ],
        [
          "Rendre le comportement compréhensible",
          "J’ai assuré les démonstrations et formé les utilisateurs non techniques. Dans l’exemple proposé ici, on peut comparer deux parcours, avec un créneau libre ou un conflit, puis contrôler le brouillon avant toute action.",
        ],
      ],
      example:
        "Choisissez le mardi à 10 h, vérifiez l’agenda et générez le brouillon. Recommencez avec un créneau libre. La démo ne réserve et n’envoie rien.",
    },
    en: {
      title: "Configuring an agent for a business team",
      role: "AI Engineer at Telexcel · Small business deployments",
      intro:
        "A team may ask for an AI agent when its everyday problem is specific, such as finding an open slot and replying to a prospect. This fictional scenario illustrates my approach with small businesses.",
      sections: [
        [
          "Start with the task",
          "I work with users to identify the information needed and the actions they expect. A meeting request, for example, requires a time, a calendar to check and a channel for the reply.",
        ],
        [
          "Choose the tools",
          "I configured and deployed agents with skills tailored to each business, including email, calendar, WhatsApp, prospecting and scheduled tasks.",
        ],
        [
          "Make the behavior understandable",
          "I ran client demonstrations and trained non-technical users. The example here lets you compare an open slot with a scheduling conflict and review a draft before acting.",
        ],
      ],
      example:
        "Select Tuesday at 10 am, check availability and prepare a draft. Repeat with an available slot. The demo makes no booking and sends no messages.",
    },
  },
] as const;
export const studyPath = (locale: Locale, slug: string) =>
  (locale === "fr" ? "/fr" : "") + "/projects/" + slug;
export const studyRoutes = () => studies.map(({ slug }) => ({ slug }));
