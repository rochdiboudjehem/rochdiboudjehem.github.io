// Skill groups shown as chips in the Skills section (moved verbatim from App.tsx).
export interface Skill { name: string; icon: string }
export interface SkillGroup { title: string; icon: string; items: Skill[] }

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: "fas fa-terminal",
    items: [
      { name: "Java", icon: "fab fa-java" },
      { name: "C", icon: "fas fa-c" },
      { name: "Python", icon: "fab fa-python" },
      { name: "JavaScript", icon: "fab fa-js-square" },
      { name: "PHP", icon: "fab fa-php" },
      { name: "TypeScript", icon: "fas fa-code" },
      { name: "MATLAB", icon: "fas fa-square-root-alt" },
      { name: "Assembly 8086", icon: "fas fa-microchip" },
      { name: "Prolog", icon: "fas fa-brain" },
      { name: "Pascal", icon: "fas fa-code" },
      { name: "Delphi", icon: "fas fa-code" },
      { name: "Fortran", icon: "fas fa-square-root-alt" },
    ],
  },
  {
    title: "Academic & Markup Languages",
    icon: "fas fa-file-alt",
    items: [
      { name: "LaTeX", icon: "fas fa-file-code" },
      { name: "Markdown", icon: "fab fa-markdown" },
      { name: "XML", icon: "fas fa-code" },
      { name: "BibTeX", icon: "fas fa-quote-left" },
    ],
  },
  {
    title: "Bibliographic Software",
    icon: "fas fa-book",
    items: [
      { name: "Zotero", icon: "ai ai-zotero" },
      { name: "JabRef", icon: "fas fa-bookmark" },
      { name: "EndNote", icon: "fas fa-book-medical" },
      { name: "Mendeley", icon: "ai ai-mendeley" },
      { name: "KBibTeX", icon: "fas fa-book-open" },
    ],
  },
  {
    title: "Web Technologies",
    icon: "fas fa-globe",
    items: [
      { name: "HTML5", icon: "fab fa-html5" },
      { name: "CSS3", icon: "fab fa-css3-alt" },
      { name: "Vue.js", icon: "fab fa-vuejs" },
      { name: "Node.js", icon: "fab fa-node-js" },
      { name: "JSP", icon: "fab fa-java" },
      { name: "Classic ASP", icon: "fab fa-microsoft" },
    ],
  },
  {
    title: "Databases",
    icon: "fas fa-database",
    items: [
      { name: "SQL", icon: "fas fa-table" },
      { name: "MySQL", icon: "fas fa-database" },
      { name: "SQLite", icon: "fas fa-feather-alt" },
      { name: "MS Access", icon: "fas fa-database" },
    ],
  },
  {
    title: "Modelling & Design Methods",
    icon: "fas fa-sitemap",
    items: [
      { name: "Merise", icon: "fas fa-project-diagram" },
      { name: "UML", icon: "fas fa-diagram-project" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    icon: "fas fa-cogs",
    items: [
      { name: "jQuery", icon: "fas fa-dollar-sign" },
      { name: "Bootstrap", icon: "fab fa-bootstrap" },
      { name: "Express.js", icon: "fas fa-shipping-fast" },
      { name: "React", icon: "fab fa-react" },
      { name: "Angular", icon: "fab fa-angular" }, // TODO(skills): keep Angular? Remove if not actually used.
      { name: "Java RMI", icon: "fab fa-java" },
      { name: "Pandas", icon: "fas fa-paw" },
      { name: "NumPy", icon: "fas fa-calculator" },
      { name: "Scikit-learn", icon: "fas fa-atom" },
      { name: "PyTorch", icon: "fas fa-fire" },
    ],
  },
  {
    title: "Parallel & High Performance Computing",
    icon: "fas fa-server",
    items: [
      { name: "MPI", icon: "fas fa-network-wired" },
      { name: "OpenMP", icon: "fas fa-microchip" },
      { name: "CUDA", icon: "fas fa-bolt" },
    ],
  },
  {
    title: "Graphic Design",
    icon: "fas fa-paint-brush",
    items: [
      { name: "Adobe Photoshop", icon: "fas fa-image" },
      { name: "GIMP", icon: "fas fa-paintbrush" },
      { name: "Blender", icon: "fas fa-cube" },
    ],
  },
  {
    title: "Video & Audio Editing",
    icon: "fas fa-video",
    items: [
      { name: "Adobe Premiere Pro", icon: "fas fa-video" },
      { name: "Adobe Audition", icon: "fas fa-waveform" },
      { name: "Magix Video Deluxe", icon: "fas fa-film" },
      { name: "Audacity", icon: "fas fa-volume-up" },
      { name: "Camtasia", icon: "fas fa-camera" },
      { name: "Filmora", icon: "fas fa-play-circle" },
    ],
  },
  {
    title: "CAD & 3D",
    icon: "fas fa-cube",
    items: [
      { name: "AutoCAD", icon: "fas fa-drafting-compass" },
      { name: "SketchUp", icon: "fas fa-home" },
      { name: "3D Studio Max", icon: "fas fa-cubes" },
    ],
  },
  {
    title: "CMS & LMS Platforms",
    icon: "fas fa-chalkboard-teacher",
    items: [
      { name: "WordPress", icon: "fab fa-wordpress" },
      { name: "Drupal", icon: "fab fa-drupal" },
      { name: "Joomla", icon: "fab fa-joomla" },
      { name: "Moodle", icon: "ai ai-moodle" },
      { name: "Google Classroom", icon: "fab fa-google" },
      { name: "Blackboard", icon: "fas fa-chalkboard" },
    ],
  },
  {
    title: "Command Line",
    icon: "fas fa-terminal",
    items: [
      { name: "CMD", icon: "fas fa-window-maximize" },
      { name: "Bash", icon: "fas fa-terminal" },
      { name: "PowerShell", icon: "fas fa-power-off" },
      { name: "Android Debug Bridge (ADB)", icon: "fab fa-android" },
    ],
  },
  {
    title: "Networking & Administration",
    icon: "fas fa-network-wired",
    items: [
      { name: "Network Administration", icon: "fas fa-network-wired" },
      { name: "System Maintenance", icon: "fas fa-tools" },
      { name: "Linux Server Management", icon: "fab fa-linux" },
      { name: "Firewall Configuration", icon: "fas fa-shield-alt" },
      { name: "VPN Setup", icon: "fas fa-lock" },
      { name: "Network Security", icon: "fas fa-user-shield" },
    ],
  },
  {
    title: "Maintenance & IT Support",
    icon: "fas fa-tools",
    items: [
      { name: "Hardware Troubleshooting", icon: "fas fa-screwdriver-wrench" },
      { name: "Software Installation", icon: "fas fa-download" },
      { name: "PC Assembly", icon: "fas fa-desktop" },
      { name: "Technical Support", icon: "fas fa-headset" },
      { name: "Backup & Recovery", icon: "fas fa-sync-alt" },
    ],
  },
  {
    title: "Operating Systems",
    icon: "fas fa-desktop",
    items: [
      { name: "Windows", icon: "fab fa-windows" },
      { name: "Linux", icon: "fab fa-linux" },
      { name: "macOS", icon: "fab fa-apple" },
    ],
  },
  {
    title: "Software & Tools",
    icon: "fas fa-cubes",
    items: [
      { name: "Git", icon: "fab fa-git-alt" },
      { name: "Pandoc", icon: "fas fa-exchange-alt" },
      { name: "VS Code", icon: "fas fa-code" },
      { name: "Jupyter", icon: "fas fa-book" },
      { name: "IntelliJ IDEA", icon: "fas fa-lightbulb" },
      { name: "Eclipse", icon: "fas fa-circle" },
      { name: "Overleaf", icon: "ai ai-overleaf" },
      { name: "Slidev", icon: "fas fa-person-chalkboard" },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "fas fa-cloud",
    items: [
      { name: "AWS", icon: "fab fa-aws" }, // TODO(skills): keep AWS? Remove if not actually used.
      { name: "Azure", icon: "fab fa-microsoft" }, // TODO(skills): keep Azure? Remove if not actually used.
      { name: "Google Cloud", icon: "fab fa-google" }, // TODO(skills): keep Google Cloud? Remove if not actually used.
      { name: "Jenkins", icon: "fas fa-hammer" }, // TODO(skills): keep Jenkins? Remove if not actually used.
      { name: "GitHub Actions", icon: "fab fa-github" },
      { name: "CI/CD", icon: "fas fa-sync-alt" },
    ],
  },
  {
    title: "Project Management",
    icon: "fas fa-project-diagram",
    items: [
      { name: "Jira", icon: "fab fa-jira" }, // TODO(skills): keep Jira? Remove if not actually used.
      { name: "Trello", icon: "fab fa-trello" },
      { name: "Asana", icon: "fas fa-om" }, // TODO(skills): keep Asana? Remove if not actually used.
      { name: "Agile/Scrum", icon: "fas fa-users" },
      { name: "Kanban", icon: "fas fa-columns" },
    ],
  },
  {
    title: "Other Skills",
    icon: "fas fa-language",
    items: [
      { name: "Technical Writing", icon: "fas fa-pen-nib" },
      { name: "Public Speaking", icon: "fas fa-microphone" },
      { name: "Team Leadership", icon: "fas fa-users-cog" },
      { name: "Problem Solving", icon: "fas fa-lightbulb" },
      { name: "Research", icon: "fas fa-search" },
      { name: "Scientific Communication", icon: "fas fa-comments" },
      { name: "Peer Review", icon: "fas fa-user-check" },
    ],
  },
];
