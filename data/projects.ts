export interface Project {
  id: string;
  title: string;
  category: "backend" | "fullstack" | "ai";
  categoryLabel: string;
  badge: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  featured: boolean;
  role: string;
  architecture: string[];
  keyFeatures: string[];
  technologies: {
    backend?: string[];
    frontend?: string[];
    security?: string[];
    database?: string[];
    ai?: string[];
    tools?: string[];
  };
  metrics?: { label: string; value: string }[];
  githubUrl?: string;
  liveUrl?: string;
  docsUrl?: string;
}

export const projectsData: Project[] = [
  {
    id: "school-saas",
    title: "Multi-Tenant School SaaS Platform",
    category: "backend",
    categoryLabel: "Modular SaaS & Multi-Tenancy",
    badge: "Modular Monolith",
    shortDesc:
      "Cloud school management system featuring isolated tenant scopes, 10 decoupled domain modules, dynamic Excel reporting, and interactive OpenAPI documentation.",
    fullDesc:
      "An educational management platform engineered with Laravel using a Modular Monolith architecture. Designed to serve multiple independent schools on a single shared codebase with strict tenant isolation, automated backups, and granular role-based permissions.",
    image: "/assets/real/school_alrowad_academic_real.png",
    featured: true,
    role: "Lead Backend Architect & API Designer",
    architecture: [
      "Modular Monolith (10 decoupled domain modules via nwidart/laravel-modules)",
      "Multi-Tenancy with automated database query scoping per tenant",
      "Repository & Service Layer pattern for clean business logic separation",
      "Comprehensive audit mutation logs (owen-it/laravel-auditing)",
      "Interactive OpenAPI specification & Swagger UI (l5-swagger)"
    ],
    keyFeatures: [
      "Ten dedicated modules: Tenant, Academic, Student, Staff, Timetable, Exams, Communication, Backup, and Auth",
      "Dynamic data export pipeline generating structured Excel reports via PhpSpreadsheet",
      "Granular permission matrix with multi-guard RBAC via Spatie Laravel-Permission",
      "Decoupled frontend dashboard built with Next.js, React Query, and Zustand"
    ],
    technologies: {
      backend: ["Laravel", "PHP", "nwidart/laravel-modules", "L5-Swagger"],
      frontend: ["Next.js", "TypeScript", "TanStack React Query", "Zustand", "Tailwind CSS"],
      security: ["Spatie RBAC", "Laravel Auditing", "Tenant Scoping"],
      database: ["MySQL", "Eloquent ORM", "Query Indexing"],
      tools: ["PhpSpreadsheet", "Firebase Cloud", "Git", "Postman"]
    },
    metrics: [
      { label: "Architecture", value: "10 Modules" },
      { label: "Tenant Model", value: "Isolated SaaS" },
      { label: "API Docs", value: "OpenAPI / Swagger" }
    ]
  },
  {
    id: "careerx-platform",
    title: "CareerX – Smart Recruitment Platform",
    category: "fullstack",
    categoryLabel: "Full-Stack SPA & Security",
    badge: "Inertia.js SPA",
    shortDesc:
      "Recruitment and talent matchmaking platform delivering a Single-Page Application experience with Two-Factor Authentication and full Arabic/English localization.",
    fullDesc:
      "CareerX streamlines recruitment workflows into a reactive web application using Inertia.js and React on top of Laravel. Built with Two-Factor Authentication, multi-language support, and clear role hierarchies for admins, recruiters, and candidates.",
    image: "/assets/real/careerx_admin_dashboard_real.png",
    featured: true,
    role: "Full-Stack Developer",
    architecture: [
      "Inertia.js full-stack architecture (client-side SPA routing with server-driven state)",
      "Two-Factor Authentication (2FA) lifecycle with recovery codes via Laravel Fortify",
      "Bi-directional RTL/LTR internationalization via laravel-localization",
      "Hierarchical Role-Based Access Control (Admin, Recruiter, Applicant)"
    ],
    keyFeatures: [
      "Reactive job application submission and candidate filtering dashboard",
      "Multi-role user authentication with email verification and 2FA protection",
      "Bilingual interface dynamically switching between Arabic (RTL) and English (LTR)",
      "Recruiter pipeline with application status tracking and candidate reviews"
    ],
    technologies: {
      backend: ["Laravel", "Inertia.js", "Laravel Fortify (2FA)"],
      frontend: ["Tailwind CSS", "Lucide React"],
      security: ["Fortify 2FA", "Role Hierarchy", "CSRF Protection"],
      database: ["MySQL", "Eloquent Relations"],
      tools: ["Vite", "Git & GitHub"]
    },
    metrics: [
      { label: "Architecture", value: "Inertia SPA" },
      { label: "Security", value: "2FA Fortify" },
      { label: "Languages", value: "AR (RTL) / EN" }
    ],
    githubUrl: "https://github.com/souha-2003/CareerX-Recruitment-Platform"
  },
  {
    id: "task-management",
    title: "Task Management System & API",
    category: "backend",
    categoryLabel: "Event-Driven & Cloud Push",
    badge: "Service Layer & FCM",
    shortDesc:
      "Task orchestration system featuring decoupled Service Layer patterns, Model Observers, and real-time Firebase Cloud Messaging (FCM) push notifications.",
    fullDesc:
      "Engineered during the ISS Software Solutions backend developer internship. Built to manage team workflows, task assignments, and automated notifications while keeping controllers clean and decoupled from business logic.",
    image: "/assets/real/task_mgmt_tasks_live.png",
    featured: true,
    role: "Backend Engineer",
    architecture: [
      "Service Layer pattern (TaskService decoupling domain logic from HTTP controllers)",
      "Event-driven workflows using Laravel Events, Listeners, and Model Observers",
      "Server-to-server Google Service Account OAuth integration via google/apiclient",
      "Firebase Cloud Messaging (FCM) push notification dispatching"
    ],
    keyFeatures: [
      "Automated push notifications dispatched on task creation, assignment, and status changes",
      "Dual authentication support: session-based Breeze for web and Sanctum tokens for APIs",
      "Fine-grained team permissions using Spatie RBAC",
      "Clean Git commit history and pull-request workflow"
    ],
    technologies: {
      backend: ["Laravel", "PHP", "Service Layer", "Laravel Sanctum"],
      security: ["Spatie RBAC", "Google OAuth", "Laravel Breeze"],
      database: ["MySQL", "Eloquent Transactions"],
      tools: ["Firebase Cloud Messaging", "google/apiclient", "Postman", "Git"]
    },
    metrics: [
      { label: "Pattern", value: "Service Layer" },
      { label: "Events", value: "Model Observers" },
      { label: "Push", value: "Firebase FCM" }
    ],
    githubUrl: "https://github.com/souha-2003/Task_Management"
  },
  {
    id: "littlehand-bot",
    title: "LittleHand Bot – Legal RAG Assistant",
    category: "ai",
    categoryLabel: "GenAI & Knowledge Retrieval",
    badge: "Graduation Project – Honors",
    shortDesc:
      "Desktop Retrieval-Augmented Generation (RAG) assistant for legal and human rights documentation, featuring FAISS vector search, Groq LLM inference, and a Qt GUI.",
    fullDesc:
      "Bachelor graduation project at Al-Shahbaa University, awarded Excellence Honors. Ingests legal treaties on child labor and human rights, chunking and indexing documents to provide verifiable answers with exact source citations.",
    image: "/assets/real/rag_bot_real_app.png",
    featured: true,
    role: "AI & Python Developer",
    architecture: [
      "Retrieval-Augmented Generation (RAG) pipeline built with LangChain",
      "FAISS local vector database for fast semantic similarity search",
      "Sentence transformer embeddings via HuggingFace",
      "Low-latency LLM inference via Groq API (ChatGroq)",
      "Multi-threaded desktop interface (PySide6 / Qt) with asynchronous QThread workers"
    ],
    keyFeatures: [
      "Source-grounded question answering backed by strict context-only prompt templates",
      "Automated document ingestion and text chunking using PyPDF2",
      "Citation engine pinpointing exact treaty clauses and legal article references",
      "Non-blocking desktop user experience via Qt multi-threading"
    ],
    technologies: {
      ai: ["LangChain", "FAISS Vector Store", "HuggingFace Embeddings", "Groq API"],
      backend: ["Python", "PyPDF2", "Prompt Engineering"],
      frontend: ["PySide6 (Qt)", "QThread Workers"]
    },
    metrics: [
      { label: "Grounding", value: "Source Citations" },
      { label: "Search", value: "FAISS Vector DB" },
      { label: "Recognition", value: "Honors Project" }
    ],
    githubUrl: "https://github.com/souha-2003/littlehand-rag-bot"
  },
  {
    id: "multistore-ecommerce",
    title: "AlphaStore – Multi-Store E-Commerce Platform",
    category: "backend",
    categoryLabel: "E-Commerce & Multi-Vendor",
    badge: "Actions & Services Pattern",
    shortDesc:
      "Multi-merchant digital storefront backend handling vendor stores, product catalogs, automated translation, and cart/order lifecycles.",
    fullDesc:
      "A commerce backend built with Laravel using Action and Service classes. Supports multiple independent vendor stores, two-factor authentication, dynamic catalog management, and automated product translation.",
    image: "/assets/real/alphastore_admin_real.png",
    featured: false,
    role: "Backend Developer",
    architecture: [
      "Action-based architecture (app/Actions and app/Services for isolated operations)",
      "Multi-store relational data model with vendor catalog separation",
      "Automated localization helper using google-translate-php",
      "Multi-guard authentication with Laravel Fortify 2FA"
    ],
    keyFeatures: [
      "Cart and checkout order lifecycle with transactional database integrity",
      "Vendor store management, product categorization, and tagging system",
      "Automated translation of product titles and descriptions",
      "Granular merchant and customer access permissions"
    ],
    technologies: {
      backend: ["Laravel", "Action/Service Pattern", "Laravel Fortify (2FA)"],
      security: ["Multi-Guard Auth", "Role Management"],
      database: ["MySQL", "Eloquent Relationships"],
      tools: ["Google Translate PHP", "Laravel Localization"]
    },
    metrics: [
      { label: "Architecture", value: "Action / Service" },
      { label: "Localization", value: "Auto-Translated" },
      { label: "Security", value: "2FA Protected" }
    ],
    githubUrl: "https://github.com/souha-2003/Alpha-Store"
  },
  {
    id: "pentella-ecommerce",
    title: "Pentella – Modern E-Commerce Storefront",
    category: "fullstack",
    categoryLabel: "Next.js & E-Commerce",
    badge: "NEXT.JS STOREFRONT",
    shortDesc: "Modern e-commerce storefront built with Next.js, TypeScript, Tailwind CSS, and state management.",
    fullDesc:
      "A modern, full-featured e-commerce web application built with Next.js and TypeScript. Features responsive product showcases, category navigation, shopping cart state management, and sleek UI components.",
    image: "/assets/real/pentella_home_real.png",
    featured: true,
    role: "Full-Stack / Frontend Developer",
    architecture: ["Next.js App Router", "Component-Driven UI", "Client State Store"],
    keyFeatures: [
      "Dynamic product catalog and storefront homepage",
      "Modular UI components with Tailwind CSS",
      "Integrated state management for cart and user interactions"
    ],
    technologies: {
      frontend: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand"]
    },
    metrics: [
      { label: "Framework", value: "Next.js" },
      { label: "Styling", value: "Tailwind CSS" }
    ],
    githubUrl: "https://github.com/souha-2003/e-commerce_pentella"
  },
  {
    id: "soho-books",
    title: "Soho – Online Bookstore & Catalog",
    category: "fullstack",
    categoryLabel: "Web Design & Frontend",
    badge: "HTML5 & CSS3",
    shortDesc: "Clean, responsive online bookstore landing page and curated catalog showcase.",
    fullDesc:
      "A clean, responsive online bookstore landing page and catalog showcase featuring curated book collections, about section, and contact interface.",
    image: "/assets/real/soho_books_real.png",
    featured: false,
    role: "Frontend Developer",
    architecture: ["Semantic HTML5", "Modular CSS3 Styling"],
    keyFeatures: [
      "Custom responsive layout built with semantic HTML5 and modern CSS3",
      "Curated book showcase cards with clean typography and visual hierarchy",
      "Smooth section navigation across Home, About, Books, and Contact"
    ],
    technologies: {
      frontend: ["HTML5", "CSS3", "Responsive Design"]
    },
    metrics: [
      { label: "UI Style", value: "Editorial Clean" },
      { label: "Layout", value: "Responsive" }
    ],
    githubUrl: "https://github.com/souha-2003/soho-books"
  },
  {
    id: "comforty-store",
    title: "Comforty – Furniture E-Commerce UI",
    category: "fullstack",
    categoryLabel: "E-Commerce Frontend",
    badge: "E-COMMERCE UI",
    shortDesc: "Modern furniture e-commerce storefront with category browsing and user login UI.",
    fullDesc:
      "A modern furniture e-commerce storefront featuring promotional top bar, product category browsing, featured items grid, and dedicated user login interface.",
    image: "/assets/real/comforty_store_real.png",
    featured: false,
    role: "Frontend Developer",
    architecture: ["Multi-page Static Storefront", "Component-based CSS"],
    keyFeatures: [
      "Full e-commerce storefront layout with top announcement bar and navigation",
      "Dedicated user authentication page (login.html) with clean form styling",
      "FontAwesome icon integration and responsive product grid"
    ],
    technologies: {
      frontend: ["HTML5", "CSS3", "FontAwesome", "Responsive UI"]
    },
    metrics: [
      { label: "Pages", value: "Storefront & Login" },
      { label: "Design", value: "Modern Retail" }
    ],
    githubUrl: "https://github.com/souha-2003/comforty-store"
  }
];