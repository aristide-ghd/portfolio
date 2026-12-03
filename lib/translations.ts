export type Language = "en" | "fr"

export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Expertise",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    common: {
      skipToContent: "Skip to content",
      mainNavigation: "Main navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      switchToLight: "Switch to light theme",
      switchToDark: "Switch to dark theme",
      backToTop: "Back to top",
      language: "Language",
    },
    hero: {
      role: "Node.js Backend Developer",
      name: "Aristide GBOHAÏDA",
      description:
        "I design and build structured backend applications, with a particular focus on business logic, security, and maintainability.",
      viewProjects: "View Projects",
      contactMe: "Get in Touch",
      downloadCV: "Download CV",
      domains: ["Backend & Architecture", "REST APIs", "Databases", "Security & Quality"],
    },
    about: {
      label: "About",
      title: "Backend engineering with a focus on structure",
      p1: "I'm a backend developer focused on Node.js and Express. I turn functional requirements into organized backend solutions, favouring a modular architecture, a clear separation of responsibilities, and explicit business rules.",
      p2: "I work with relational (PostgreSQL) and document (MongoDB) databases, designing data models that reflect business logic. I treat authentication, authorization, input validation, and error handling as first-class concerns.",
      p3: "I value modularity, business consistency, security, and maintainability. I pay particular attention to readable, reusable, and evolvable code.",
      values: [
        {
          title: "Modularity",
          description: "Components organized around precise responsibilities.",
        },
        {
          title: "Business consistency",
          description: "Explicit rules and controlled operations.",
        },
        {
          title: "Security",
          description: "Input validation and access control.",
        },
        {
          title: "Maintainability",
          description: "Readable, reusable, and evolvable code.",
        },
      ],
    },
    skills: {
      label: "Expertise",
      title: "Expertise & Tech Stack",
      description:
        "Skills organized by domain, with the technologies and concepts I actually work with.",
      domains: [
        {
          title: "Backend & Architecture",
          description:
            "Building server-side applications, REST APIs, and business logic with Node.js and Express.",
          items: [
            "Node.js & Express",
            "REST APIs",
            "Modular services",
            "Business logic",
            "Separation of concerns",
          ],
        },
        {
          title: "Databases",
          description:
            "Designing data models, managing persistence, and keeping data consistent across relational and document databases.",
          items: ["PostgreSQL", "MongoDB", "Prisma", "Mongoose", "Data modeling"],
        },
        {
          title: "Security & Quality",
          description:
            "Implementing authentication, authorization, validation, and robust error handling.",
          items: [
            "Authentication",
            "Authorization",
            "Input validation",
            "Error handling",
            "Transactions",
          ],
        },
        {
          title: "Tools & Environment",
          description:
            "Version control, API testing, and a reliable development environment.",
          items: ["Git", "GitHub", "Linux", "Postman"],
        },
      ],
    },
    projects: {
      label: "Projects",
      title: "Selected projects",
      description:
        "Backend work presented with its context, my role, and the technical contributions involved.",
      viewCaseStudy: "View case study",
      backToProjects: "Back to projects",
      overview: "Overview",
      context: "Context",
      role: "Role",
      contributions: "Role & contributions",
      stack: "Stack",
      note: "Note",
      items: [
        {
          slug: "medical-tracking-platform",
          title: "Medical Tracking Platform",
          category: "Academic · Final project",
          summary:
            "A patient tracking platform for people with chronic kidney disease, built as a final training project in a pair.",
          description:
            "The project covers patient tracking and the data needed to support it. I was responsible for the backend: APIs, business logic, and persistence.",
          context: "Final training project (defence), developed in a pair.",
          role: "Backend design and development",
          contributions: [
            "Designed and developed the APIs.",
            "Implemented the business logic.",
            "Handled data persistence.",
            "Integrated the database.",
          ],
          stack: ["Node.js", "Express", "MongoDB", "Mongoose", "JavaScript"],
          note: "No public demo or repository link was provided.",
        },
        {
          slug: "ecommerce-financial-management",
          title: "E-commerce Financial Management",
          category: "Client · Team project",
          summary:
            "A financial management application built by a team for a company in the e-commerce sector.",
          description:
            "A team project for an e-commerce company, covering server-side features and data management.",
          context: "Team project carried out for a company in the e-commerce sector.",
          role: "Backend design and development",
          contributions: [
            "Developed APIs and server-side features.",
            "Implemented the business logic.",
            "Managed data and persistence operations.",
            "Integrated the backend with the application features.",
          ],
          stack: ["Node.js", "Express", "MongoDB", "Mongoose", "JavaScript"],
          note: "Client project. No private code, secrets, or user data are exposed.",
        },
      ],
    },
    experience: {
      label: "Experience",
      title: "Professional experience",
      items: [
        {
          title: "Backend Contributor",
          company: "Ebulletin",
          subtitle: "HR Management Platform",
          period: "",
          description:
            "Contributed to the backend development of a platform serving web and mobile applications, covering company, employee, and HR process management.",
          contributions: [
            "Authentication and access rights management.",
            "Company, record, and employee management.",
            "Leave and absence management.",
            "Data validation and business rules.",
            "Service and repository organization.",
            "Document management and external integrations.",
            "APIs for web and mobile applications.",
          ],
          tech: ["Node.js", "Express", "PostgreSQL", "Prisma", "JavaScript"],
          note: "Professional project hosted in the company's GitHub organization.",
        },
      ],
    },
    contact: {
      label: "Get in touch",
      title: "Let's work together",
      description:
        "Open to conversations about Node.js, backend development, software architecture and engineering best practices. Feel free to get in touch.",
      email: "Email",
      location: "Location",
      locationValue: "Abomey-Calavi, Benin",
      connect: "Connect with me",
      name: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      subject: "Subject",
      subjectPlaceholder: "Project inquiry",
      message: "Message",
      messagePlaceholder: "Tell me about your project...",
      send: "Send message",
      sending: "Sending...",
      successMessage: "Message sent successfully. I'll get back to you soon.",
      errorMessage: "Something went wrong. Please try again.",
    },
    footer: {
      tagline: "Node.js Backend Developer",
      rights: "All rights reserved.",
      navigation: "Navigation",
      connect: "Connect",
      builtWith: "Built with Next.js, Tailwind CSS and MongoDB.",
    },
    pwa: {
      installTitle: "Install Portfolio",
      installDesc: "Install the app on your home screen for quick access and a seamless experience.",
      installBtn: "Install",
      iosInstructions: "Tap 'Share' and then 'Add to Home Screen'",
      close: "Close",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      skills: "Expertise",
      projects: "Projets",
      experience: "Expérience",
      contact: "Contact",
    },
    common: {
      skipToContent: "Aller au contenu",
      mainNavigation: "Navigation principale",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      switchToLight: "Activer le thème clair",
      switchToDark: "Activer le thème sombre",
      backToTop: "Retour en haut",
      language: "Langue",
    },
    hero: {
      role: "Développeur Backend Node.js",
      name: "Aristide GBOHAÏDA",
      description:
        "Je conçois et développe des applications backend structurées, avec une attention particulière portée à la logique métier, à la sécurité et à la maintenabilité.",
      viewProjects: "Voir les projets",
      contactMe: "Me contacter",
      downloadCV: "Télécharger CV",
      domains: ["Backend & Architecture", "APIs REST", "Bases de données", "Sécurité & Qualité"],
    },
    about: {
      label: "À propos",
      title: "Ingénierie backend centrée sur la structure",
      p1: "Je suis développeur backend orienté Node.js et Express. Je transforme les besoins fonctionnels en solutions backend organisées, en privilégiant une architecture modulaire, une séparation claire des responsabilités et des règles métier explicites.",
      p2: "Je travaille avec des bases relationnelles (PostgreSQL) et documentaires (MongoDB), en concevant des modèles de données qui reflètent la logique métier. J'intègre l'authentification, l'autorisation, la validation des données et la gestion des erreurs comme des préoccupations de premier ordre.",
      p3: "Je privilégie la modularité, la cohérence métier, la sécurité et la maintenabilité. J'accorde une attention particulière à un code lisible, réutilisable et évolutif.",
      values: [
        {
          title: "Modularité",
          description: "Composants organisés autour de responsabilités précises.",
        },
        {
          title: "Cohérence métier",
          description: "Règles explicites et opérations contrôlées.",
        },
        {
          title: "Sécurité",
          description: "Validation des entrées et contrôle des accès.",
        },
        {
          title: "Maintenabilité",
          description: "Code lisible, réutilisable et évolutif.",
        },
      ],
    },
    skills: {
      label: "Expertise",
      title: "Expertise & Stack technique",
      description:
        "Compétences organisées par domaine, avec les technologies et concepts réellement pratiqués.",
      domains: [
        {
          title: "Backend & Architecture",
          description:
            "Développement d'applications serveur, d'APIs REST et de la logique métier avec Node.js et Express.",
          items: [
            "Node.js & Express",
            "APIs REST",
            "Services modulaires",
            "Logique métier",
            "Séparation des responsabilités",
          ],
        },
        {
          title: "Bases de données",
          description:
            "Conception de modèles de données, gestion de la persistance et cohérence des données sur bases relationnelles et documentaires.",
          items: ["PostgreSQL", "MongoDB", "Prisma", "Mongoose", "Modélisation des données"],
        },
        {
          title: "Sécurité & Qualité",
          description:
            "Implémentation de l'authentification, de l'autorisation, de la validation et d'une gestion robuste des erreurs.",
          items: [
            "Authentification",
            "Autorisation",
            "Validation des données",
            "Gestion des erreurs",
            "Transactions",
          ],
        },
        {
          title: "Outils & Environnement",
          description:
            "Contrôle de version, test d'API et environnement de développement fiable.",
          items: ["Git", "GitHub", "Linux", "Postman"],
        },
      ],
    },
    projects: {
      label: "Projets",
      title: "Projets sélectionnés",
      description:
        "Des projets backend présentés avec leur contexte, mon rôle et les contributions techniques associées.",
      viewCaseStudy: "Voir l'étude de cas",
      backToProjects: "Retour aux projets",
      overview: "Aperçu",
      context: "Contexte",
      role: "Rôle",
      contributions: "Rôle & contributions",
      stack: "Stack",
      note: "Note",
      items: [
        {
          slug: "medical-tracking-platform",
          title: "Plateforme de suivi médical",
          category: "Académique · Projet de fin de formation",
          summary:
            "Une plateforme de suivi de patients atteints d'insuffisance rénale, réalisée en binôme comme projet de fin de formation.",
          description:
            "Le projet couvre le suivi des patients et les données associées. J'étais responsable du backend : APIs, logique métier et persistance.",
          context: "Projet de soutenance de fin de formation, réalisé en binôme.",
          role: "Conception et développement du backend",
          contributions: [
            "Conception et développement des APIs.",
            "Implémentation de la logique métier.",
            "Gestion et persistance des données.",
            "Intégration avec la base de données.",
          ],
          stack: ["Node.js", "Express", "MongoDB", "Mongoose", "JavaScript"],
          note: "Aucun lien de démo ou de dépôt public n'a été fourni.",
        },
        {
          slug: "ecommerce-financial-management",
          title: "Gestion financière e-commerce",
          category: "Client · Projet d'équipe",
          summary:
            "Une application de gestion financière réalisée en équipe pour une entreprise du secteur e-commerce.",
          description:
            "Projet d'équipe pour une entreprise e-commerce, couvrant les fonctionnalités serveur et la gestion des données.",
          context: "Projet d'équipe réalisé pour une entreprise du secteur e-commerce.",
          role: "Conception et développement du backend",
          contributions: [
            "Développement des APIs et des fonctionnalités serveur.",
            "Implémentation de la logique métier.",
            "Gestion des données et des opérations de persistance.",
            "Intégration du backend avec les fonctionnalités de l'application.",
          ],
          stack: ["Node.js", "Express", "MongoDB", "Mongoose", "JavaScript"],
          note: "Projet client. Aucun code privé, secret ou donnée utilisateur n'est exposé.",
        },
      ],
    },
    experience: {
      label: "Expérience",
      title: "Expérience professionnelle",
      items: [
        {
          title: "Contributeur Backend",
          company: "Ebulletin",
          subtitle: "Plateforme de gestion RH",
          period: "",
          description:
            "Contribution au développement backend d'une plateforme destinée aux applications web et mobile, couvrant la gestion des entreprises, des employés et des processus RH.",
          contributions: [
            "Authentification et gestion des droits d'accès.",
            "Gestion des entreprises, dossiers et employés.",
            "Gestion des congés et des absences.",
            "Validation des données et règles métier.",
            "Organisation des services et repositories.",
            "Gestion des documents et intégrations externes.",
            "APIs destinées aux applications web et mobile.",
          ],
          tech: ["Node.js", "Express", "PostgreSQL", "Prisma", "JavaScript"],
          note: "Projet professionnel hébergé dans l'organisation GitHub de l'entreprise.",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Travaillons ensemble",
      description:
        "Ouvert aux échanges autour de Node.js, du développement backend, de l'architecture logicielle et des bonnes pratiques d'ingénierie. N'hésitez pas à me contacter.",
      email: "Email",
      location: "Localisation",
      locationValue: "Abomey-Calavi, Bénin",
      connect: "Me suivre",
      name: "Nom",
      namePlaceholder: "Votre nom",
      emailLabel: "Email",
      emailPlaceholder: "vous@exemple.com",
      subject: "Sujet",
      subjectPlaceholder: "Demande de projet",
      message: "Message",
      messagePlaceholder: "Parlez-moi de votre projet...",
      send: "Envoyer le message",
      sending: "Envoi en cours...",
      successMessage: "Message envoyé avec succès. Je vous répondrai bientôt.",
      errorMessage: "Une erreur est survenue. Veuillez réessayer.",
    },
    footer: {
      tagline: "Développeur Backend Node.js",
      rights: "Tous droits réservés.",
      navigation: "Navigation",
      connect: "Liens",
      builtWith: "Développé avec Next.js, Tailwind CSS et MongoDB.",
    },
    pwa: {
      installTitle: "Installer le Portfolio",
      installDesc: "Installez l'application sur votre écran d'accueil pour un accès rapide et une expérience fluide.",
      installBtn: "Installer",
      iosInstructions: "Appuyez sur 'Partager' puis sur 'Sur l'écran d'accueil'",
      close: "Fermer",
    },
  },
}
