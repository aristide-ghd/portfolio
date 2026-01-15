export type Language = "en" | "fr"

export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    hero: {
      role: "Full Stack Developer",
      name: "Aristide GBOHAIDA",
      description:
        "I build accessible, pixel-perfect digital experiences for the web. Crafting elegant solutions to complex problems with clean, maintainable code.",
      viewProjects: "View Projects",
      contactMe: "Contact Me",
      typingTexts: ["Full Stack Developer", "React Specialist", "UI/UX Enthusiast", "Problem Solver"],
      downloadCV: "Download CV",
    },
    about: {
      label: "About Me",
      title: "Passionate about crafting digital experiences",
      p1: "I'm a full stack developer with 5+ years of experience building web applications that are both beautiful and functional. My journey started with a curiosity about how things work, which led me to pursue a degree in Computer Science.",
      p2: "Currently, I specialize in building modern web applications using React, Node.js, and cloud technologies. I'm particularly passionate about creating accessible interfaces and writing clean, maintainable code.",
      p3: "When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge through technical writing.",
      cleanCode: "Clean Code Advocate",
      cleanCodeDesc: "Writing readable, maintainable code that stands the test of time and scales with your business.",
      problemSolver: "Problem Solver",
      problemSolverDesc:
        "Turning complex business requirements into elegant technical solutions that deliver real value.",
      teamPlayer: "Team Player",
      teamPlayerDesc: "Collaborating effectively with cross-functional teams to deliver exceptional results.",
    },
    skills: {
      label: "Tech Stack",
      title: "Skills & Technologies",
      frontend: "Frontend",
      backend: "Backend",
      tools: "Tools",
    },
    projects: {
      label: "Portfolio",
      title: "Featured Projects",
      liveDemo: "Live Demo",
      code: "Code",
      showMore: "Show More",
      showLess: "Show Less",
      items: [
        {
          title: "E-Commerce Platform",
          description:
            "All-in-one shop management solution (Monorepo). Features an analytics dashboard, transaction management, customer credit tracking, and a modern interface.",
        },
        {
          title: "Task Management App",
          description:
            "A collaborative project management tool with real-time updates, kanban boards, and team analytics.",
        },
        {
          title: "AI Writing Assistant",
          description:
            "An AI-powered writing tool that helps users create better content with grammar suggestions and style improvements.",
        },
        {
          title: "Financial Dashboard",
          description:
            "A comprehensive financial tracking dashboard with data visualization, budget planning, and expense analytics.",
        },
        {
          title: "Social Media App",
          description:
            "A modern social networking platform with real-time messaging, story sharing, and interactive user profiles.",
        },
        {
          title: "Fitness Tracker",
          description:
            "A health and fitness application for tracking workouts, nutrition logs, and visualizing progress over time.",
        },
        {
          title: "Recipe Finder",
          description:
            "A culinary application helping users discover recipes based on available ingredients and dietary preferences.",
        },
        {
          title: "Weather Dashboard",
          description:
            "A real-time weather forecasting tool with interactive maps, severe weather alerts, and location-based data.",
        },
      ],
    },
    experience: {
      label: "Career",
      title: "Work Experience",
      items: [
        {
          title: "Senior Full Stack Developer",
          company: "TechCorp Inc.",
          period: "2022 — Present",
          description:
            "Lead development of customer-facing applications serving 100k+ users. Architected microservices infrastructure and mentored junior developers.",
        },
        {
          title: "Full Stack Developer",
          company: "StartupXYZ",
          period: "2020 — 2022",
          description:
            "Built and maintained multiple client projects from concept to deployment. Implemented CI/CD pipelines and improved application performance by 40%.",
        },
        {
          title: "Frontend Developer",
          company: "Digital Agency Co.",
          period: "2018 — 2020",
          description:
            "Developed responsive web applications for various clients across industries. Collaborated with designers to implement pixel-perfect UI components.",
        },
        {
          title: "Junior Developer",
          company: "WebDev Studios",
          period: "2017 — 2018",
          description:
            "Started career building WordPress sites and custom themes. Learned fundamentals of web development and version control.",
        },
      ],
    },
    contact: {
      label: "Get In Touch",
      title: "Let's Work Together",
      description:
        "Have a project in mind or just want to chat? Feel free to reach out. I'm always open to discussing new opportunities.",
      email: "Email",
      location: "Location",
      locationValue: "San Francisco, CA",
      connect: "Connect with me",
      name: "Name",
      namePlaceholder: "John Doe",
      emailLabel: "Email",
      emailPlaceholder: "john@example.com",
      subject: "Subject",
      subjectPlaceholder: "Project inquiry",
      message: "Message",
      messagePlaceholder: "Tell me about your project...",
      send: "Send Message",
      sending: "Sending...",
      successMessage: "Message sent successfully! I'll get back to you soon.",
      errorMessage: "Something went wrong. Please try again.",
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Built with",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      experience: "Expérience",
      contact: "Contact",
    },
    hero: {
      role: "Développeur Full Stack",
      name: "Aristide GBOHAIDA",
      description:
        "Je crée des expériences numériques accessibles et pixel-perfect pour le web. Je conçois des solutions élégantes à des problèmes complexes avec un code propre et maintenable.",
      viewProjects: "Voir les projets",
      contactMe: "Me contacter",
      typingTexts: ["Développeur Full Stack", "Specialiste API REST", "Passionné UI/UX", "Résolveur de Problèmes"],
      downloadCV: "Télécharger CV",
    },
    about: {
      label: "À propos",
      title: "Passionné par la création d'expériences numériques",
      p1: "Je suis développeur full stack avec 1 ans d'expérience dans la création d'applications web à la fois belles et fonctionnelles. Mon parcours a commencé par une curiosité sur le fonctionnement des choses, ce qui m'a conduit à poursuivre un diplôme en informatique.",
      p2: "Actuellement, je me spécialise dans la création d'applications web modernes utilisant React, Node.js et les technologies cloud. Je suis particulièrement passionné par la création d'interfaces accessibles et l'écriture de code propre et maintenable.",
      p3: "Quand je ne code pas, vous me trouverez en train d'explorer de nouvelles technologies, de contribuer à des projets open-source ou de partager mes connaissances à travers l'écriture technique.",
      cleanCode: "Adepte du Code Propre",
      cleanCodeDesc: "Écrire du code lisible et maintenable qui résiste au temps et évolue avec votre entreprise.",
      problemSolver: "Résolveur de Problèmes",
      problemSolverDesc:
        "Transformer des exigences métier complexes en solutions techniques élégantes qui apportent une réelle valeur.",
      teamPlayer: "Joueur d'Équipe",
      teamPlayerDesc:
        "Collaborer efficacement avec des équipes pluridisciplinaires pour obtenir des résultats exceptionnels.",
    },
    skills: {
      label: "Stack Technique",
      title: "Compétences & Technologies",
      frontend: "Frontend",
      backend: "Backend",
      tools: "Outils",
    },
    projects: {
      label: "Portfolio",
      title: "Projets en Vedette",
      liveDemo: "Démo",
      code: "Code",
      showMore: "Voir plus",
      showLess: "Voir moins",
      items: [
        {
          title: "Plateforme E-Commerce",
          description:
            "Solution de gestion de boutique tout-en-un (Monorepo). Intègre un tableau de bord analytique, la gestion des transactions, le suivi des crédits clients et une interface moderne.",
        },
        {
          title: "Application de Gestion de Tâches",
          description:
            "Un outil de gestion de projet collaboratif avec mises à jour en temps réel, tableaux kanban et analyses d'équipe.",
        },
        {
          title: "Assistant d'Écriture IA",
          description:
            "Un outil d'écriture alimenté par l'IA qui aide les utilisateurs à créer un meilleur contenu avec des suggestions de grammaire et d'amélioration du style.",
        },
        {
          title: "Tableau de Bord Financier",
          description:
            "Un tableau de bord complet de suivi financier avec visualisation de données, planification budgétaire et analyses de dépenses.",
        },
        {
          title: "Application Réseau Social",
          description:
            "Une plateforme de réseau social moderne avec messagerie instantanée, partage de stories et profils utilisateurs interactifs.",
        },
        {
          title: "Suivi de Fitness",
          description:
            "Une application de santé et fitness pour le suivi des entraînements, journaux de nutrition et visualisation des progrès.",
        },
        {
          title: "Recherche de Recettes",
          description:
            "Une application culinaire aidant les utilisateurs à découvrir des recettes basées sur les ingrédients disponibles et préférences.",
        },
        {
          title: "Tableau de Bord Météo",
          description:
            "Un outil de prévisions météo en temps réel avec cartes interactives, alertes météo et données basées sur la localisation.",
        },
      ],
    },
    experience: {
      label: "Carrière",
      title: "Expérience Professionnelle",
      items: [
        {
          title: "Développeur Full Stack Senior",
          company: "TechCorp Inc.",
          period: "2022 — Présent",
          description:
            "Direction du développement d'applications client servant plus de 100k utilisateurs. Architecture d'infrastructure microservices et mentorat de développeurs juniors.",
        },
        {
          title: "Développeur Full Stack",
          company: "StartupXYZ",
          period: "2020 — 2022",
          description:
            "Construction et maintenance de multiples projets clients de la conception au déploiement. Implémentation de pipelines CI/CD et amélioration des performances de 40%.",
        },
        {
          title: "Développeur Frontend",
          company: "Digital Agency Co.",
          period: "2018 — 2020",
          description:
            "Développement d'applications web responsives pour divers clients dans différentes industries. Collaboration avec les designers pour implémenter des composants UI pixel-perfect.",
        },
        {
          title: "Développeur Junior",
          company: "WebDev Studios",
          period: "2017 — 2018",
          description:
            "Début de carrière avec la création de sites WordPress et thèmes personnalisés. Apprentissage des fondamentaux du développement web et du contrôle de version.",
        },
      ],
    },
    contact: {
      label: "Me Contacter",
      title: "Travaillons Ensemble",
      description:
        "Vous avez un projet en tête ou souhaitez simplement discuter ? N'hésitez pas à me contacter. Je suis toujours ouvert à discuter de nouvelles opportunités.",
      email: "Email",
      location: "Localisation",
      locationValue: "San Francisco, CA",
      connect: "Me suivre",
      name: "Nom",
      namePlaceholder: "Jean Dupont",
      emailLabel: "Email",
      emailPlaceholder: "jean@exemple.com",
      subject: "Sujet",
      subjectPlaceholder: "Demande de projet",
      message: "Message",
      messagePlaceholder: "Parlez-moi de votre projet...",
      send: "Envoyer",
      sending: "Envoi en cours...",
      successMessage: "Message envoyé avec succès ! Je vous répondrai bientôt.",
      errorMessage: "Une erreur est survenue. Veuillez réessayer.",
    },
    footer: {
      rights: "Tous droits réservés.",
      builtWith: "Construit avec",
    },
  },
}
