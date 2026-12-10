// import { a } from "framer-motion/client";
// import { FaC } from "react-icons/fa6";

export interface Publication {
  authors: string;
  year: string;
  title: string;
  journal: string;
  /** Bare DOI (rendered as https://doi.org/<doi>). */
  doi?: string;
  /** Fallback link when there is no DOI (theses, repositories). */
  url?: string;
  volume: string;
  issue: string;
  pages: string;
  abstract: string[];
}

export const cvData = {
  personal: {
    name: "Dr. Rochdi Boudjehem",
    title: "PhD in Computer Science",
    born: "",
    status: "",
    // TODO(rank): the university staff page (staff.univ-guelma.dz) lists the rank as
    // "Senior Lecturer Class B" (Maître de conférences classe B) while this CV says
    // "Associate Professor". Decide on one wording and keep both in sync.
    position: "Associate Professor",
    department: "Computer Science Department",
    institution: "University of 8 Mai 1945 Guelma, Algeria"
  },
  contacts: {
    // Primary contact (shown in clear text).
    email: "boudjehem.rochdi@univ-guelma.dz",
    // Personal address, base64 of the reversed string, so it never appears in the
    // prerendered HTML or as a plain string in the JS bundle. Decoded on click only.
    gmailObfuscated: "bW9jLmxpYW1nQG1laGVqZHVvYmlkaGNvcg==",
    // Phone number intentionally removed from the public page.
    address: "Guelma, Algeria",
    website: "https://staff.univ-guelma.dz/rochdi-boudjehem",
  },
  // "Links" row in the header (also used for JSON-LD sameAs). Empty values are hidden.
  profileLinks: [
    { label: "Google Scholar", url: "https://scholar.google.com/citations?hl=en&user=CXoCLWIAAAAJ", icon: "ai ai-google-scholar" },
    { label: "ResearchGate", url: "https://www.researchgate.net/profile/Rochdi-Boudjehem", icon: "ai ai-researchgate" },
    { label: "Scopus", url: "https://www.scopus.com/authid/detail.uri?authorId=57468903100", icon: "ai ai-scopus" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/rochdi-boudjehem-a142a927b/", icon: "fab fa-linkedin" },
    { label: "University page", url: "https://staff.univ-guelma.dz/rochdi-boudjehem", icon: "fas fa-building-columns" },
    // TODO(orcid): fill in your ORCID URL; the entry stays hidden while empty.
    // (academicAccounts.orcid below already holds https://orcid.org/0000-0002-9998-4833, check whether it is current.)
    { label: "ORCID", url: "", icon: "ai ai-orcid" },
  ],
  academicAccounts: {
    webOfScience: "https://www.webofscience.com/wos/author/record/ABC-4157-2021",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=57468903100",
    orcid: "https://orcid.org/0000-0002-9998-4833",
    researchGate: "https://www.researchgate.net/profile/Rochdi-Boudjehem",
    googleScholar: "https://scholar.google.com/citations?hl=en&user=CXoCLWIAAAAJ",
    semanticScholar: "https://www.semanticscholar.org/author/Rochdi-Boudjehem/2136277524",
    dblp:"https://dblp.org/pid/313/5053.html",
    academia: "https://guelma.academia.edu/RochdiBoudjehem"
  },
  social: {
    linkedin: "https://www.linkedin.com/in/rochdi-boudjehem-a142a927b/",
    github: "https://github.com/rochdiboudjehem",
    twitter: "https://twitter.com/RochdiBoudjehem",
    instagram: "https://www.instagram.com/dr.rochdi.boudjehem/",
    facebook: "https://www.facebook.com/dr.rochdi.boudjehem",
    youtube: "https://www.youtube.com/@rochdiboudjehem",
    tiktok: "https://www.tiktok.com/@rochdi.333",
    telegram: "https://t.me/rochdiboudjehem",
    discord: "https://discord.gg/rochdiboudjehem",
    reddit: "https://www.reddit.com/user/Party-Picture3943/",

  },

  education: [
    {
      degree: "PhD in Computer Science",
      year: "2022",
      institution: "University of 8 Mai 1945 – Guelma, Algeria",
      // thesis: "An agent-based approach to predict the behaviors of learners with difficulties inside human learning environments",
      // link: "http://dspace.univ-guelma.dz/jspui/handle/123456789/13893"
    },
    {
      degree: "Master in Computer Science - Media Engineering",
      year: "2016",
      institution: "University of 8 Mai 1945 – Guelma, Algeria",
      // thesis: "Maîtrise du comportement d'un système Multi-agents adaptatif",
      // link: "http://dspace.univ-guelma.dz:8080/xmlui/bitstream/handle/123456789/5410/boudjehem"
    },
    {
      degree: "Engineer in Computer Science - Hardware and Software",
      year: "2002",
      institution: "University of Badji Mokhtar - Annaba, Algeria",
      // thesis: "Distribution de charge dans un réseau"
    },
    {
      degree: "Baccalaureate in Exact Sciences",
      year: "1997",
      institution: "Adjabi High School, Guelma, Algeria"
    }
  ],
    experience: [
        {
            period: "2025-Present",
            elapsedTime: "",
            title: "Associate Professor",
            place: "Univ. Guelma",
            placeDetails: "University of 8 May 1945 Guelma, Algeria",
            details: []
        },
        {
            period: "2024-2025",
            elapsedTime: "",
            title: "Assistant Professor",
            place: "Univ. Guelma",
            placeDetails: "University of 8 May 1945 Guelma, Algeria",
            details: []
        },
        {
            period: "2003-2024",
            elapsedTime: "",
            title: "Part-time University Lecturer",
            place: "University of Guelma",
            placeDetails: "University of 8 May 1945 Guelma, Algeria",
            details: []
        },
        {
            period: "2008-2024",
            elapsedTime: "15 years 5 months",
            title: "Head Engineer in Computer Science",
            place: "ODEJ of Guelma",
            placeDetails: "Office Des Établissements de Jeunesse de Guelma",
            details: [
                "Supervise computer hardware and software",
                "Maintain IT systems",
                "Develop internal applications",
                "Deploy and maintain applications",
                "Support staff on IT systems",
                "Train staff on software usage",
                "Ensure network security",
                "Perform regular backups",
                "Manage user access rights",
                "Analyze requirements for IT projects",
                "Document technical requirements",
                "Coordinate with external vendors",
                "Procure IT equipment",
                "Maintain IT equipment",
                "Monitor network infrastructure",
                "Troubleshoot servers, routers, switches",
                "Implement IT policies",
                "Enforce IT best practices",
                "Prepare technical reports",
                "Document for audits and compliance",
                "Stay updated with technologies",
                "Recommend IT improvements"
            ]
        },
        {
            period: "2017-Present",
            elapsedTime: "",
            title: "Researcher",
            place: "LabSTIC Laboratory",
            placeDetails: "University of 8 May 1945 Guelma, Algeria",
            details: [
                "Member of the team: Web Technologies and Intelligent Systems",
                "Working on Project: Predicting Learning Difficulties in Human Learning Environments",
                "Published several scientific papers indexed in WebOfScience, Scopus, ERIH Plus and others",
                "Active participation as organization committee member in LabSTIC-organized conferences and events",
                "Served as Program committee member and head of session in several LabSTIC conferences and workshops"
            ]
        },
        {
            period: "2007-2008",
            elapsedTime: "1 Year",
            title: "Lecturer in Computer Science",
            place: "Naftogaz, SONATRACH",
            placeDetails: "SONATRACH, Hassi Messaoud, Algeria",
            details: [
                "Windows Server and Network Administration (Installation, Configuration)",
                "MS Active Directory and ISA Server (Installation, Configuration, and Usage)",
                "Linux and Bash (Installation, Configuration, and Use of the Terminal)",
                "MS Project and Project Management (Gantt and Pert)",
                "MS Outlook and Exchange Server (Installation, Configuration, and Usage)",
                "MapInfo and GIS (Installation, Configuration, and Use with Excel)",
                "MS Word, Excel, PowerPoint (Initiation, Intermediate, and Expert Level)"
            ]
        },
        {
            period: "2008-2009",
            elapsedTime: "1 year",
            title: "Lecturer in Computer Science",
            place: "NourSAMA Institute",
            placeDetails: "Dréan, El Tarf",
            details: [
                "Lecturing AutoCad and 3DsMax for SCHS (Société Des Ciments De Hadjar-Soud, Skikda)"
            ]
        },
        {
            period: "1999-2002",
            elapsedTime: "3 years",
            title: "Researcher",
            place: "LRI Laboratory",
            placeDetails: "Laboratoire de Recherche en Informatique, University of Badji Mokhtar - Annaba, Algeria",
            details: [
                "Member of the project MIND, SONATRACH Company, Hassi Messaoud, Ouargla, Algeria",
                "Working on DCS (Distributed Control System) Yokogawa for Turbo-Chargers (Nuovo Pignone Bi-Shaft), using Java Language"
            ]
        },
        {
            period: "2002-2003",
            elapsedTime: "1 year",
            title: "Lecturer in Computer Science",
            place: "INSFP Guelma (Ex CFA)",
            placeDetails: "National Institute of Vocational Training for Management (INSFPG Guelma)",
            details: [
                "Lecturing Courses:",
                "Operating System, Computer Architecture, Pascal and Delphi"
            ]
        },
        {
            period: "2002-2003",
            elapsedTime: "1 year",
            title: "Lecturer in Computer Science",
            place: "CFPA Guelma",
            placeDetails: "Centre for Vocational Training and Learning",
            details: [
                "Lecturing Courses: Algorithmics, Operating System, Computer Architecture and DataBases"
            ]
        },
        {
            period: "2006-2008",
            elapsedTime: "2 years",
            title: "Lecturer",
            place: "CLS de Guelma",
            placeDetails: "Centre de Loisirs Scientifiques",
            details: [
                "Lecturing Computer Science: MS Office, Web Design, Windows & Linux Operating Systems, MS-DOS",
                "Astronomy: General Astronomy, Solar System, Stars and Galaxies",
                "MultiMedia & Graphic Design: Adobe Photoshop, Adobe Illustrator, Video Editing"
            ]
        },
        {
            period: "2005-2006",
            elapsedTime: "",
            title: "Manager",
            place: "SaraVoyages Travel Agency",
            placeDetails: "Guelma",
            details: [
                "Webmaster and designer of the saravoyages.com website",
                "Public relations and communications manager",

            ]
        },
        {
            period: "1999-2006",
            elapsedTime: "7 years",
            title: "Trainer",
            place: "MJMY, Guelma",
            placeDetails: "M'Hamdi Youcef Youth Center, Guelma",
            details: [
                "Website design, training of members, maintenance of equipment and network",
                "Video editing and processing, image processing, design of advertising posters",
                "Sound processing, 3D design"
            ]
        },
        {
            period: "1999-2001",
            elapsedTime: "2 years",
            title: "Internship",
            place: "SONATRACH company",
            placeDetails: "Maintenance Department, SONATRACH company, Hassi Messaoud, South Directorate",
            details: [
                "Member of the team working on the national PROJECT MIND (INDUSTRIAL Maintenance)",
                "Working on the DCS (Distributed Control System) Yokogawa for Turbo-Chargers (Nuovo Pignone Bi-Shaft)",
                "Coding a simulator of the DCS synapthics using the Java Language"
            ]
        }
    ],
  // All university courses in one list (the per-position course lists were removed).
  teaching: {
    intro: "Teaching activities as courses, tutorial classes and practical work (labs), in person and online, including:",
    courses: [
      "High Performance Computing",
      "Computer Architecture",
      "Machine Structure",
      "Data Mining",
      "Entrepreneurship",
      "Creation and Management of Enterprise",
      "Theory of Languages",
      "Object-Oriented Programming (Java)",
      "Logic and Foundations of Computer Science",
      "Web Design (PHP)",
      "Office & Web Technology",
      "Information Systems",
      "Mathematical Programming Tool",
      "Algorithms and Data Structures",
      "Scientific Research Methodologies",
      "Language Theory and Compilation",
      "Distributed Information Systems",
      "Distributed Algorithms and Data Structures",
      "Operating Systems",
      "Databases",
    ],
  },
    projects: [
        {
            period: "2026",
            elapsedTime: "",
            title: "Professional Bachelor's Degree Projects Supervision",
            details: [
                "Licence Professionnelle – Réseaux et Technologies Web (Professional Bachelor's Degree in Networks and Web Technologies):",
                "1. 2026: \"Design and Development of a Digital Platform to Connect Clients and Independent Workers\", Hamida Islam, Brik Mouaadh, Djemili Djassem Chiheb Eddine.",
                "2. 2026: \"Design and Development of an Intelligent Document Assistant Using Retrieval-Augmented Generation (RAG)\", Algérie Télécom, Direction Opérationnelle des Télécommunications de Tébessa. Khemikhem Mohamed Islem, Ghoul Ahmed.",
                "3. 2026: \"Conception and Implementation of a Web-Based Medical Office Management Application\", Benkacem Hani."
            ]
        },
        {
            period: "2025",
            elapsedTime: "",
            title: "Bachelor's Degree Projects Supervision",
            details: [
                "Licence – Bachelor's Degree in Computer Science:",
                "1. 2025: \"Web Platform for Tender Management and Real-Time Project Monitoring in the Construction Industry\", Cheraitia Anis, Boucherit Abdelbadia.",
                "2. 2025: \"AttendEase: An Attendance Management System\", Bendjema Ahmed Amine, Legrini Yehya.",
                "3. 2025: \"Web Platform for Repair Management and Real-Time Monitoring for Maintenance Workshops\", Chehida Yehya, Boulmoukh Mohamed."
            ]
        },
        {
            period: "2020",
            elapsedTime: "",
            title: "Master's Degree Projects Co-Supervision",
            details: [
                "Master – Sciences et Technologies de l'Information et de la Communication (co-supervised with Pr. Lafifi Yacine):",
                "1. 2020: \"Un système de tutorat intelligent et adaptatif pour soutenir les étudiants dans les établissements de l'enseignement supérieur\", Belfarhi Halima.",
                "2. 2020: \"Une nouvelle méthode d'apprentissage collaboratif en ligne de la programmation orientée objet\", Benyounes Ali."
            ]
        },
        {
            period: "2017-2022",
            elapsedTime: "5 years",
            title: "PhD Degree Research Project",
            details: [
                "Agent-based approach for the prediction of the behaviors of learners in difficulty in human learning environments.",
                "Design and realization of a distance education platform 'e-learning' for the detection and prediction of learners in difficulty, using PHP, MySQL, HTML, CSS, JS languages"
            ]
        },
        {
            period: "2015-2016",
            elapsedTime: "1 year",
            title: "Master's Degree Final Project",
            details: [
                "Mastery of the behavior of a MultiAgent system.",
                "Design and realization of a platform capable of segmenting an image using Multi-Agent System (cooperation in Contour and Region Segmentation), Language: Java"
            ]
        },


        {
            period: "2003-2007",
            elapsedTime: "4 years",
            title: "Bachelor's Degree Projects Supervision",
            details: [
                "Supervision of several Bachelor's Degree final projects in Computer Science, at the University of 8 Mai 1945 Guelma, Algeria, including:",
                "1. 2007: \"Gestion de pharmacie\", Dafri Ahmed, Nehili Bilal.",
                "2. 2005: \"Conception et réalisation d\'un système d\'information pour suivi des mandatements au niveau de rectorat d\'université de Guelma\", Bazine Zouheyr, Djehem Abdelhak, Djehouchi Ramzi.",
                "3. 2005: \"Conception et Réalisation d\'un Système d\'information pour La Gestion de Mouvement d\'Entrée et Sortie des Produits Au Sein du CIAJ -Guelma-\", Boukerche Linda, Mahmoudi Latifa, Bouras Nadjette.",
                "4. 2005: \"Conception et Réalisation d'un Site Web Dynamique (.ASP) Gestion Pharmaceutique\", Djedouani Nafaa, Hassani Farid, Abbas Abdelsalem.",
                "5. 2004: \"Suivi de réclamation des dégrèvements des impôts de la wilaya de Guelma\", Kouadria Naïma, Maaïzia Assia.",
                "6. 2004: \"Suivi de la gestion du budget au sein du laboratoire d'automatique et d'informatique Guelma\", Elbir Houda, Elbir Farida, Bouchemala Samiha.",
                "7. 2004: \"Conception et réalisation d\'un système d'information de gestion du personnel au sein de l\'entreprise nationale du sucre\", Batah Razika, Kharoubi Ahleme, Fraga Houda.",
                "8. 2003: \"Conception et réalisation d'un système d'information relatif à la gestion de la paie au sein de la résidence universitaire mixte de Guelma\", Ceioud Rabah, Brahmia Mahmoud, Idrissi Abdelmalik."
            ]
        },
        // {
        //     period: "2003-2007",
        //     elapsedTime: "4 years",
        //     title: "Engineer's Degree Projects Co-Supervision",
        //     details: [
        //         "Co-Supervision of three Engineer's Degree final projects:" ,
        //         "Quantum Cryptography using Java language",
        //         "Semantic Web using Java language",
        //         "PHP Glossary"
        //     ]
        // },
        {
            period: "2005-2011",
            elapsedTime: "6 years",
            title: "3D Video scenes",
            details: [
                "About 'Banque d'Algérie' Tébessa headquarters, using 3DS Max"
            ]
        },
        {
            period: "2005-2007",
            elapsedTime: "2 years",
            title: "Adobe Flash animations",
            details: [
                "For the Pfizer Laboratory in the marketing project of L'Acuilix et le Tahor (drugs for cholesterol)"
            ]
        },
        {
            period: "1999-2002",
            elapsedTime: "3 years",
            title: "Fault Diagnosis System",
            details: [
                "Realizing a DCS (Yokogawa) system simulation using Java as part of the MIND project (Industrial Maintenance in partnership with DP Sud HMD, SONATRACH)"
            ]
        },
        {
            period: "2001-2002",
            elapsedTime: "1 year",
            title: "Engineer's Degree Final Project",
            details: [
                "Load Distribution in a Network.",
                "Design and realization of a load distribution architecture in a network using the object-oriented model of Java RMI"
            ]
        },
        {
            period: "2000-2001",
            elapsedTime: "1 year",
            title: "Mini-Project 'From virus to antivirus'",
            details: [
                "Implementing several Computer Viruses (com infectors, companions, parasites, and systems) in Assembly Language with Assembler 8086"
            ]
        }
      ],
  skills: {
    programming: [
      "SQL", "Java (J2SE, J2EE)", "C", "Assembler", "Pascal", "Prolog", "basic", "dBase", "clipper", "VBA for MS Office"
    ],
    web: [
      "SQL", "PHP", "CSS", "Java", "HTML", "JS", "VBS", "ActionScript (Macromedia Flash)", "ASP"
    ],
    os: [
      "Linux (Ubuntu, Manjaro, RedHat, Fedora, Mandrake)", "MS Windows", "macOS (Bash, CMD, PowerShell)"
    ],
    software: [
      "3DS Max", "Sketchup", "Autocad", "MediaStudio pro", "videoStudio", "Magix MovieMaker", "Pinnacle", "Photoshop", "Gimp", "Audacity", "CoolEdit", "WaveLab", "FruityLoops"
    ]
  },
  publications: [
    {
      type: "Web of Science",
      items: [
        {
          authors: "Bendjebar, S., Lafifi, Y., Boudjehem, R., & Laouissi, A.",
          year: "2026",
          title: "Data-Driven Insights into E-Learning: A Comprehensive Review of Eye-Tracking Applications in Learning Systems",
          journal: "Journal of Eye Movement Research",
          doi: "10.3390/jemr19020041", // verified via Crossref API
          volume: "19",
          issue: "2",
          pages: "Article 41",
          abstract: [
            "In the last few years, universities have increasingly implemented online learning environments, allowing students to study at their own pace. These environments utilize technological tools and implement methods to support training, deliver content, and promote the acquisition of new knowledge and skills. As an example of these technologies, eye tracking has emerged as a powerful tool for studying visual attention, cognitive processes, and learning behaviors. The main aim of this study is to provide a scoping review of recent eye-tracking research across diverse learner populations, ranging from K-12 students to university-level learners and educators. The present study examined recent advances in eye-tracking technologies, focusing on their potential, especially when combined with artificial intelligence (AI) techniques such as machine learning. It analyzed 54 empirical studies in the last few years, highlighting their applicability, strengths, and limitations. The research findings highlight the promise of eye-tracking technology to transform educational practices by providing data-driven insights regarding student behavior and cognitive processes. Future research must address implementation and data-analysis challenges to maximize the educational benefits of eye tracking."
          ]
        },
        {
          authors: "Boudjehem, R., & Lafifi, Y.",
          year: "2024",
          title: "An early warning system to predict dropouts inside e-learning environments",
          journal: "Education and Information Technologies",
          doi: "10.1007/s10639-024-12498-1",
          volume: "29",
          issue: "13",
          pages: "16365-16385",
          abstract: [
            "Teaching Institutions could benefit from Early Warning Systems to identify at-risk students before learning difficulties affect the quality of their acquired knowledge. An Early Warning System can help preemptively identify learners at risk of dropping out by monitoring them and analyzing their traces to promptly react to them so they can continue their learning in the best conditions. This paper presents a novel method for predicting at-risk learners based on their performance-based behavior in e-learning environments. The proposed approach can identify and predict learners with difficulties and intervene autonomously to assist them in overcoming them. A novel algorithm is developed to forecast learners who are prone to struggle or drop out. We experimented in a learning environment at a higher education institution that used the proposed strategy to examine its effectiveness, and the findings supported the proposed approach’s efficacy."
          ]


        },
        {
          authors: "Abda, Y., Mehenaoui, Z., Lafifi, Y., & Boudjehem, R.",
          year: "2024",
          title: "A new approach for assessing the quality of online courses",
          journal: "Education and Information Technologies",
          doi: "10.1007/s10639-023-12247-w",
          volume: "29",
          issue: "11",
          pages: "13929-13956",
          abstract: [
            "In this paper, we present an approach for online course evaluation based on learners' behaviors during the learning process, where the course creator can monitor the quality status of their online courses based on learners' learning outcomes and then intervene to improve the success rate. For this purpose, a set of criteria has been developed. These criteria concern learners' cognitive, affective and academic engagement. The proposed approach was adopted by a system consisting of four parts: a learning management system, a LOG preprocessing manager, a quality assessment manager, and a visualization and intervention manager. A first test was carried out on a sample of 33 students from the Department of Economics at the University of Guelma (Algeria), where the results obtained were very encouraging and promising."
          ]
        },
        {
          authors: "Boudjehem, R., & Lafifi, Y.",
          year: "2021",
          title: "A new approach to identify dropout learners based on their performance-based behavior",
          journal: "JUCS - Journal of Universal Computer Science",
          doi: "10.3897/jucs.74280",
          volume: "27",
          issue: "10",
          pages: "1001-1025",
          abstract: [
            "Distance learning environments are increasingly offering more comfort to both learners and teachers, allowing them to carry out their academic tasks remotely, especially in critical times where it is difficult, or even dangerous, to bring these actors together in one physical place. Nevertheless, these same environments are complaining about the massive dropout numbers among their learners. Therefore, designing new intelligent systems capable of reducing these numbers becomes imperative. This paper proposes a new approach capable of identifying and assisting endangered learners experiencing difficulties by monitoring and analyzing their behavior inside the e-learning environment. By building dynamic models to follow the learners’ current situation, the proposed approach could intervene autonomously to save learners identified as struggling. Relying on distributed artificial intelligence instead of humans to closely monitor learners within distance learning environments can be very effective when identifying struggling learners. Furthermore, targeting these learners with early enough and carefully designed interventions can reduce the number of dropouts."
          ]
        }
      ]
    },
    {
      type: "ERIH Plus",
      items: [
        {
          authors: "Boudjehem, R., Benyounes, A., & Lafifi, Y.",
          year: "2023",
          title: "LISS'nAP: A Peer-Advising Collaborative Learning Approach for Object-Oriented Programming Learning",
          journal: "Acta Infologica",
          doi: "10.26650/acin.869786",
          volume: "7",
          issue: "1",
          pages: "197-207",
          abstract: [
            "Among the existing programming paradigms, two of them are the most familiar and the most used by the majority of programmers: procedural programming and object-oriented programming. To teach students programming, most existing curricula, especially academic ones, begin by teaching the basics of procedural programming, before moving on to introduce the concepts of object-oriented programming. Unfortunately, this transition is not always smooth for students, and the concepts of object-oriented programming can be perceived as problematic and confusing for some students who have trouble adjusting to the new programming mode and fail to find a decent object-oriented model for a given problem. Some scientists believe that the problem lies in the transition of vision when modeling problems from one vision that is familiar to students to a new one that is object-oriented. Other scientists claim that the problem may not reside in the object-oriented paradigm itself, but rather in the existing tools available to teach it, such as the languages and the environments. In this article, we propose a new collaborative learning method for learning object-oriented programming, which can be also used to teach any other course that shares a similar pedagogical structure."
          ]

        }
      ]
    },
    {
      type: "Theses",
      items: [
        {
          authors: "Boudjehem, R.",
          year: "2022",
          title: "An agent-based approach to predict the behaviors of learners with difficulties inside human learning environments",
          journal: "[Doctoral dissertation, University of 8 Mai 1945 Guelma, Algeria]",
          url: "http://dspace.univ-guelma.dz/jspui/handle/123456789/13893",
          volume: "",
          issue: "",
          pages: "",
          abstract: [
            "During their learning process, learners may encounter learning difficulties that may affect the quality of their academic outcomes. These difficulties could be triggered by external factors such as inadequate teaching content or internal factors closely related to some learners' specific characteristics. However, rather than looking for flaws in learners, it is more effective to explore extrinsic factors such as the form and relevance of teaching pedagogical content that is more adaptable to change and improvement than learner-specific factors. Struggling learners need different forms of support to learn more effectively and, if possible, catch up with their ordinary peers in terms of academic success. Nevertheless, it is essential to identify learners with difficulties at early stages to benefit from the appropriate support. However, before that, it is imperative to determine the signs and indicators to identify these learners in the face-to-face learning context in general and in e-learning environments in particular. This research is situated in this context and focuses on the learning difficulties faced by learners when using distance learning systems, as well as the intelligent tools available to help them overcome these difficulties. The use of distributed artificial intelligence techniques and, in particular, intelligent agents can solve the problem of detecting learners' learning difficulties and offer them the appropriate support at the right time. In recent years, new intelligent tools adopting new learning theories are continually being integrated into modern learning systems through predictive modeling used as Early Warning Systems (EWS), where one can identify and predict learners at risk in a given learning unit and inform both the teacher and the learners concerned. By collecting and analyzing learners' behavior through the traces left by them and using Distributed Artificial Intelligence (DAI) algorithms such as Multi-Agent Systems (MAS), it is possible to model, track, and monitor separately the current or even future behavior of each learner and identify which of them are doing well and which will face the likely difficulties providing valuable time to intervene and help these learners. To achieve these goals, a set of cognitive agents have been designed and implemented to detect learners' difficulties on the one hand and predict learners' failure or success on the other hand based on their behaviors. Prototypes validating the ideas proposed in this research work were developed and tested under real learning conditions. The results obtained are considered very promising and very encouraging."
          ]
        },
                {
          authors: "Boudjehem, R. & Halimi H.",
          year: "2016",
          title: "Behavior control of an adaptive multi-agent system (Maîtrise du comportement d'un Système Multi-agents adaptatif)",
          journal: "[Master's thesis, University of 8 Mai 1945 Guelma, Algeria]",
          url: "http://dspace.univ-guelma.dz:8080/xmlui/bitstream/handle/123456789/5410/boudjehem",
          volume: "",
          issue: "",
          pages: "",
          abstract: [
            "Image segmentation is an essential step in image processing. The contour segmentation approach consists of locating the boundaries of regions. In contrast, region-based segmentation approaches partition the image into a set of regions where each region designates one or more related objects. In practice, the best segmentation results are obtained by combining distinct methods. By doing so, we obtain more robust and more efficient hybrid approaches, as the limitation of one method can be overcome by another, or its strength can be enhanced. In this work, a new hybrid approach to color image segmentation is proposed. It is an adaptive approach based on region-contour cooperation within a multi-agent system. Segmentation proceeds by elaborating a set of initial regions and contours mutually improved, thus providing both a global and a local vision to the segmentation process. The design of such a system is complicated, and the link between the collective and the individual's behavior that makes up the system is difficult to establish. We defend the principle of mastering the behavior of a multi-agent system by a control approach; for that, we act on it from information relative to its global behaviors."
          ]
        },
                {
          authors: "Boudjehem, R. & Bendjedid B.",
          year: "2002",
          title: "Distribution de charge dans un réseau",
          journal: "[Engineer's thesis, University of Badji Mokhtar - Annaba, Algeria]",
          volume: "",
          issue: "",
          pages: "",
          url: "", // TODO(url): no online copy known for the engineer's thesis
          abstract: [
            ""
          ]
        }
      ]
    }
  ] as { type: string; items: Publication[] }[],
  conferences: [
      {
          year: "2025",
          authors: "",
          title: "",
          event: "International Conference on Applied Artificial Intelligence and Emerging Technologies, AAIET'25",
          place: "University Ziane Achour, Djelfa, Algeria",
          participation: [
              "Program committee member",
              "Head of session"
          ]
      },
      {
          year: "2025",
          authors: "Boudjehem, R., & Lafifi, Y.",
          title: "Tumor Detection in Cardiac MRI: Left Atrium Localization using ConvNeXt Encoders and LSTM-based Slice Context",
         event: "The 8th International Hybrid Conference on Informatics and Applied Mathematics IAM'25",
          place: "University of 8 Mai 1945 Guelma, Algeria",
          participation: [
              "Organization committee member",
              "Speaker",
          ]
      },
      {
          year: "2025",
          authors: "Boudjehem, R., & Lafifi, Y.",
          title: "Federated Learning for Learner Dropout Prediction: A Comprehensive Survey and Analysis",
          event: "NCNETI25: The 2nd National Conference on New Educational Technologies and Informatics",
          place: "University of 8 Mai 1945 Guelma, Algeria",
          link: "https://ncneti25.github.io",
          participation: [
              "Speaker",
              "Organization committee member",
              "Program committee member",
          ]
      },
    {
      year: "2024",
      authors: "",
      title: "",
      event: "The 7th International Hybrid Conference on Informatics and Applied Mathematics IAM'24",
      place: "University of 8 Mai 1945 Guelma, Algeria",
      participation: [
        // "Organization committee member",
        "Program committee member",
      ]
    },
    {
      year: "2023",
      authors: "Boudjehem, R., & Lafifi, Y.",
      title: "Intelligent E-tutoring System to Help New-Coming Students",
      event: "The 6th International Hybrid Conference on Informatics and Applied Mathematics IAM'23",
      place: "University of 8 Mai 1945 Guelma, Algeria",
      participation: [
        "Speaker",
        "Program committee member",
      ]
    },
    {
      year: "2023",
      authors: "Boudjehem, R., & Lafifi, Y.",
      title: "A New Learner Model to Predict 'Slow Learners' Using Machine Learning",
      event: "NCNETI23: The 1st National Conference on New Educational Technologies and Informatics",
      place: "University of 8 Mai 1945 Guelma, Algeria",
      link: "https://ncneti23.github.io/assets/pdf/NCNETI23%20Proceedings%20Final%20%20.pdf",
      participation: [
        "Speaker",
        "Organization committee member",
        "Program committee member",
        "Head of session"
      ]
    },
    {
      year: "2022",
      authors: "Abda, Y., Mehenaoui, Z., Boudjehem, R., & Lafifi, Y.",
      title: "A study on the factors affecting the quality of learning content in the context of e-learning",
      event: "MOAD'2022: Colloque International: Méthodes et Outils d'Aide à la Décision",
      place: "University of Bejaia, Algeria",
      participation: [
        "Program committee member"
      ]
    },
    {
      year: "2022",
      authors: "Boudjehem, R., & Lafifi, Y.",
      title: "Using Machine Learning Techniques to Detect Learners with Learning Difficulties",
      event: "IAM22: 5th Conference on Informatics and Applied Mathematics",
      place: "University of 8 Mai 1945 Guelma, Algeria",
      participation: [
        "Speaker",
      ]
    },
    {
      year: "2020",
      authors: "Benyounes, A., Boudjehem, R., & Lafifi, Y.",
      title: "Study of the impact of collaboration among learners during the learning of Object-Oriented Programming",
      event: "8th International Conference on Future Learning and Informatics: Data Revolution",
      place: "Istanbul University, Turkey",
      link: "https://fl2022.istanbul.edu.tr/en",
      participation: [
        "Speaker",
      ]
    },
    {
      year: "2019",
      authors: "Lafifi, Y., Boudjehem, R., Benoughiden, R., & Mehenaoui, Z",
      title: "LISP(P): A new pedagogical approach for learning mathematics in Colleges",
      event: "The 1st International Conference on Innovative Trends in Computer Science (CITCS'2019)",
      place: "University of 8 Mai 1945 Guelma, Algeria",
      link: "https://easychair.org/publications/preprint_download/hCTG",
      participation: [
        "Speaker",
        "Organization committee member"
      ]
    },
    {
      year: "2019",
      authors: "Boudjehem, R., & Lafifi, Y.",
      title: "A decision support system to assist course design teachers",
      event: "IAM19: 2nd Conference on Informatics and Applied Mathematics",
      place: "University of 8 Mai 1945 Guelma, Algeria",
      participation: [
        "Speaker",
        "Organization committee member"
      ]
    },
    {
      year: "2018",
      authors: "Boudjehem, R., & Lafifi, Y.",
      title: "Agent-based solutions in distance education",
      event: "IAM'18: Doctoral Days on Informatics and Applied Mathematics",
      place: "University of 8 Mai 1945 Guelma, Algeria",
      participation: [
        "Speaker"
      ]
    }
  ],
  languages: [
    "Arabic (native)", "French (B2, TCF)", "English (fluent)"
  ],
  certificates: [
    "TCF Certificate (Test of French Knowledge), Level B2, French Cultural Center – Annaba (2006)"
  ],
  other: [
    "President and founder of the 'Future Generations' youth Scientific and Technical Association in Guelma",
    // Links to the calligraphy section of the Arabic artist CV
    { text: "Arabic calligraphy and Plastic Arts: Naskh and Thuluth (Aquarelle)", href: "/artist/#artist" },
  ] as (string | { text: string; href: string })[]
};