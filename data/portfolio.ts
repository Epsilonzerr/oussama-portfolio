export type Locale = "en" | "fr";
export const site = "https://oussama-portfolio-lake.vercel.app";
export const links = {
  email: "mailto:oussamamoustarzik7@gmail.com",
  github: "https://github.com/Epsilonzerr",
  gitlab: "https://gitlab.com/OussamaMoustarzik",
  linkedin: "https://www.linkedin.com/in/oussama-moustarzik-50341b231",
  en: "/cv/oussama-moustarzik-en.pdf",
  fr: "/cv/oussama-moustarzik-fr.pdf",
};
export const skills = [
  {en:"Applied AI",fr:"IA appliquée",items:["LLMs","RAG","Agentic RAG","GraphRAG","AI agents","Tool calling","Prompt evaluation","LangChain","LangGraph"]},
  {en:"Backend & data",fr:"Backend et données",items:["Python","FastAPI","Celery","PostgreSQL","pgvector","Redis","SQLAlchemy","Alembic","Neo4j"]},
  {en:"Product engineering",fr:"Développement produit",items:["React","TypeScript","Next.js","Java","Spring Boot","n8n","MCP"]},
  {en:"Delivery & infrastructure",fr:"DevOps et infrastructure",items:["Docker","GitLab CI/CD","AWS S3","Linux","Git"]},
];
export const copy = {
en: {
 nav:["Work","Experience","Expertise","Contact"], skip:"Skip to content", language:"Language", title:"AI Engineer", location:"Casablanca, Morocco",
 hero:["AI systems,","built for production."], intro:"I’m Oussama Moustarzik. I design, develop and deploy LLM systems, agentic RAG and AI agents for businesses, from data architecture to evaluation and production.",
 workButton:"Explore my work", cvButton:"View résumé", current:"AI Engineer at Telexcel", proof:[["Production AI","Call quality scoring used daily"],["Agentic RAG","SQL routing and tool-using agents"],["Evaluation","Human feedback and held-out calls"]],
 workLabel:"Selected work", workTitle:"Engineering behind the AI.", workIntro:"A closer look at the problems, architecture and decisions behind my professional and personal projects.",
 featuredLabel:"Telexcel · In production", featuredTitle:"CallQualify", featuredSubtitle:"AI call quality scoring platform", featuredIntro:"Automating contact-center quality assessment with business criteria, structured LLM outputs and a production scoring pipeline.",
 pipelineTitle:"Scoring pipeline", pipeline:["Call audio","Speechmatics","LLM evaluation","Structured score"], pipelineNote:"Conceptual overview of the scoring workflow.",
 designLabel:"Technical case study", challenge:"Challenge", challengeText:"Evaluate calls against detailed business criteria and make campaign-level analysis reliable, while controlling inference costs and operational errors.",
 architecture:"Architecture & decisions", decisions:[
 ["Agentic RAG with query routing","Numeric questions run in SQL across the full campaign. Other questions go to a tool-using agent. Figures are checked and personal data is masked before answers."],
 ["Prompt optimization","Identify disagreement between AI scores and human reviewers, rewrite specific criteria and evaluate on held-out calls before release."],
 ["Reliability & cost","Batch processing and prompt caching reduce costs. Truncated responses are detected and retried automatically."],
 ["Production delivery","Automated tests, database migrations and GitLab continuous integration and deployment."]
 ], caseSummary:"Read the technical case study", otherTitle:"More selected work",
 projects:[
 {name:"Clementia",type:"Professional · Telexcel",title:"AI agents for businesses",description:"Deployed agents for small and mid-sized businesses, from needs analysis to configuring email, calendar, WhatsApp, prospecting and scheduled tasks.",detail:"Ran customer demonstrations and trained non-technical users.",tags:["AI agents","Automation","Client delivery"],private:true},
 {name:"CodeMentor",type:"Personal project",title:"Codebase intelligence with GraphRAG",description:"Understand unfamiliar repositories by parsing source code with Tree-sitter and representing files, classes and functions in Neo4j.",detail:"Retrieval combines graph relationships and vector search to support codebase questions.",tags:["Python","FastAPI","Neo4j","Tree-sitter","GraphRAG"],private:true},
 {name:"Job Intelligence",type:"Personal project",title:"Automated job discovery",description:"Aggregate offers from multiple sources, normalize their structure and rank them against a candidate profile.",detail:"Automated processing orchestrated with n8n and MCP.",tags:["n8n","MCP","Automation"],private:true},
 {name:"Gestion Voyage",type:"Academic project",title:"Distributed travel services",description:"Spring Boot microservices using Eureka service discovery, RabbitMQ messaging and PostgreSQL.",detail:"A study in service boundaries and asynchronous communication.",tags:["Spring Boot","RabbitMQ","Eureka"],url:"https://gitlab.com/OussamaMoustarzik/gestion-voyage"},
 {name:"Fraud Detection",type:"Academic project",title:"Bank fraud detection",description:"Banking fraud detection with machine learning and scikit-learn.",detail:"Data preprocessing, model training and comparison.",tags:["Python","scikit-learn"],private:true},
 {name:"Shopverse",type:"Academic project",title:"Cloud commerce microservices",description:"Polyglot e-commerce platform with independent services, containerization and deployment orchestration.",detail:"Java, Node.js, Python and Go services, Kubernetes, CI/CD and monitoring.",tags:["Kubernetes","Docker","Microservices"],url:"https://github.com/Epsilonzerr/Ecommerce-Microservices-V"}
 ],
 privateLabel:"Project summary", source:"Source code", experienceLabel:"Career", experienceTitle:"Professional experience",
 experience:[
 {company:"Telexcel",role:"Artificial Intelligence Engineer",period:"Sep 2025 – Present",place:"Casablanca",description:"Design and deployment of CallQualify and implementation of business AI agents through Clementia. Work across AI pipelines, backend architecture, evaluation and delivery."},
 {company:"AnzarConseil",role:"Software Development Intern",period:"Jul – Sep 2024",place:"Rabat",description:"Built an AI-assisted document summarization and report generation application, including backend services and model integration."},
 {company:"MonBâtiment",role:"Software Development Intern",period:"Apr – Jun 2023",place:"Toulouse, France",description:"Developed a school management application, covering database modelling and backend development."}
 ],
 skillsLabel:"Technical expertise", skillsTitle:"Tools for reliable delivery.", educationLabel:"Education", educationTitle:"Engineering foundation", degrees:[
 ["IGA, Casablanca","2023 – 2026","Engineering degree in Computer Science — Software Development and Information Technology track"],
 ["EST, Casablanca","2021 – 2023","University Diploma of Technology (DUT) in Computer Science"]
 ], languages:"Languages", languagesText:"Arabic (native) · French (fluent) · English (technical)", cvLabel:"Résumé", cvTitle:"Get my résumé.", cvIntro:"December 2026 · PDF · Available in two languages.", enCV:"English résumé", frCV:"French résumé", download:"Download PDF", view:"View PDF", contactTitle:"Let’s build reliable AI.", contactIntro:"Discuss an opportunity, a technical challenge or a collaboration.", email:"Email me", footer:"AI engineering · Software systems",
 },
fr: {
 nav:["Projets","Expérience","Expertise","Contact"], skip:"Aller au contenu", language:"Langue", title:"Ingénieur IA", location:"Casablanca, Maroc",
 hero:["Des systèmes IA","conçus pour la production."], intro:"Je suis Oussama Moustarzik. Je conçois, développe et déploie des systèmes à base de LLM, du RAG agentique et des agents IA pour les entreprises, de l’architecture des données à l’évaluation et à la production.",
 workButton:"Découvrir mes projets", cvButton:"Consulter mon CV", current:"Ingénieur IA chez Telexcel", proof:[["IA en production","Qualification d’appels utilisée chaque jour"],["RAG agentique","Routage SQL et agents dotés d’outils"],["Évaluation","Retours humains et appels mis de côté"]],
 workLabel:"Projets sélectionnés", workTitle:"L’ingénierie derrière l’IA.", workIntro:"Découvrez les problématiques, l’architecture et les décisions techniques de mes projets professionnels et personnels.",
 featuredLabel:"Telexcel · En production", featuredTitle:"CallQualify", featuredSubtitle:"Plateforme de qualification d’appels par IA", featuredIntro:"Automatisation de l’évaluation qualité des centres de contact selon des critères métier, avec des résultats LLM structurés et une chaîne de qualification en production.",
 pipelineTitle:"Chaîne de qualification", pipeline:["Audio d’appel","Speechmatics","Analyse LLM","Score structuré"], pipelineNote:"Vue conceptuelle du processus de qualification.",
 designLabel:"Étude de cas technique", challenge:"Enjeu", challengeText:"Évaluer les appels selon des critères métier détaillés et fiabiliser l’analyse d’une campagne, tout en maîtrisant les coûts d’inférence et les erreurs opérationnelles.",
 architecture:"Architecture et décisions", decisions:[
 ["RAG agentique avec routeur","Les questions chiffrées sont traitées en SQL sur toute la campagne. Les autres sont confiées à un agent doté d’outils. Les chiffres sont vérifiés et les données personnelles masquées avant réponse."],
 ["Optimisation des prompts","Identifier les désaccords entre l’IA et les qualiticiens, réécrire les critères concernés et évaluer sur des appels mis de côté avant le déploiement."],
 ["Fiabilité et coûts","Le traitement par lot et le cache des requêtes réduisent les coûts. Les réponses tronquées sont détectées et relancées automatiquement."],
 ["Mise en production","Tests automatisés, migrations de base de données, intégration et déploiement continus sur GitLab."]
 ], caseSummary:"Lire l’étude de cas technique", otherTitle:"Autres projets sélectionnés",
 projects:[
 {name:"Clementia",type:"Professionnel · Telexcel",title:"Agents IA pour les entreprises",description:"Déploiement d’agents chez des PME, de l’analyse du besoin à la configuration des compétences liées aux mails, à l’agenda, à WhatsApp, à la prospection et aux tâches planifiées.",detail:"Démonstrations clients et formation des utilisateurs non techniques.",tags:["Agents IA","Automatisation","Accompagnement client"],private:true},
 {name:"CodeMentor",type:"Projet personnel",title:"Compréhension du code avec GraphRAG",description:"Comprendre des dépôts inconnus en analysant le code avec Tree-sitter et en représentant fichiers, classes et fonctions dans Neo4j.",detail:"La recherche combine les relations du graphe et les vecteurs pour répondre aux questions sur le code.",tags:["Python","FastAPI","Neo4j","Tree-sitter","GraphRAG"],private:true},
 {name:"Job Intelligence",type:"Projet personnel",title:"Veille automatisée d’offres d’emploi",description:"Agréger les offres de plusieurs sources, normaliser leur structure et les classer selon un profil candidat.",detail:"Traitements automatisés orchestrés avec n8n et MCP.",tags:["n8n","MCP","Automatisation"],private:true},
 {name:"Gestion Voyage",type:"Projet académique",title:"Services distribués de voyage",description:"Microservices Spring Boot utilisant Eureka pour la découverte de services, RabbitMQ pour la messagerie et PostgreSQL.",detail:"Étude de la séparation des services et des échanges asynchrones.",tags:["Spring Boot","RabbitMQ","Eureka"],url:"https://gitlab.com/OussamaMoustarzik/gestion-voyage"},
 {name:"Fraud Detection",type:"Projet académique",title:"Détection de fraude bancaire",description:"Détection de fraude bancaire par apprentissage automatique avec scikit-learn.",detail:"Prétraitement des données, entraînement et comparaison de modèles.",tags:["Python","scikit-learn"],private:true},
 {name:"Shopverse",type:"Projet académique",title:"Microservices e-commerce sur le cloud",description:"Plateforme e-commerce polyglotte avec services indépendants, conteneurisation et orchestration du déploiement.",detail:"Services Java, Node.js, Python et Go, Kubernetes, CI/CD et monitoring.",tags:["Kubernetes","Docker","Microservices"],url:"https://github.com/Epsilonzerr/Ecommerce-Microservices-V"}
 ],
 privateLabel:"Présentation du projet", source:"Code source", experienceLabel:"Parcours", experienceTitle:"Expérience professionnelle",
 experience:[
 {company:"Telexcel",role:"Ingénieur en intelligence artificielle",period:"Sept. 2025 – présent",place:"Casablanca",description:"Conception et déploiement de CallQualify et mise en place d’agents IA pour les entreprises avec Clementia. Intervention sur les chaînes IA, l’architecture backend, l’évaluation et la livraison."},
 {company:"AnzarConseil",role:"Stagiaire en développement informatique",period:"Juil. – sept. 2024",place:"Rabat",description:"Développement d’une application de synthèse documentaire et de génération de rapports assistée par IA, avec services backend et intégration de modèles."},
 {company:"MonBâtiment",role:"Stagiaire en développement informatique",period:"Avr. – juin 2023",place:"Toulouse, France",description:"Développement d’une application de gestion scolaire, modélisation de la base de données et backend."}
 ],
 skillsLabel:"Expertise technique", skillsTitle:"Des outils pour des systèmes fiables.", educationLabel:"Formation", educationTitle:"Parcours d’ingénieur", degrees:[
 ["IGA, Casablanca","2023 – 2026","Cycle d’ingénieur en génie informatique — option Développement Logiciel et Technologies de l’Information"],
 ["EST, Casablanca","2021 – 2023","DUT en génie informatique"]
 ], languages:"Langues", languagesText:"Arabe (langue maternelle) · Français (courant) · Anglais (technique)", cvLabel:"Curriculum vitae", cvTitle:"Retrouvez mon CV.", cvIntro:"Décembre 2026 · PDF · Disponible en deux langues.", enCV:"CV anglais", frCV:"CV français", download:"Télécharger le PDF", view:"Voir le PDF", contactTitle:"Construisons une IA fiable.", contactIntro:"Échangeons autour d’une opportunité, d’un défi technique ou d’une collaboration.", email:"Me contacter", footer:"Ingénierie IA · Génie logiciel",
 }
};
export const callStack = ["Python","FastAPI","Celery","PostgreSQL","pgvector","Redis","React","Docker","OpenAI","Speechmatics","AWS S3"];
