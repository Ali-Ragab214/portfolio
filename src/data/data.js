// ============================================================
// PORTFOLIO DATA — edit everything here, no component changes
// needed. Image slots accept local paths (e.g. "/images/x.png")
// placed inside /public, or remote URLs.
// ============================================================

export const PROFILE = {
  name: "Ali Ragab Ghonim",
  firstName: "Ali",
  monogram: "AG",
  title: "Software Engineer",
  specialties: "Java 17/21 · Spring Boot 4 · System Design · AI Integration",
  tagline:
    "Full-Stack Software Engineer with a strong backend specialization in Java and Spring. I’m passionate about designing and building scalable, secure, and maintainable backend systems using the Spring ecosystem, where I focus on clean architecture, RESTful APIs, and production-ready code. Alongside my backend expertise, I have full-stack experience and enjoy working across multiple tech stacks, including Laravel, Rails, .NET, and NestJS, driven by an open-source mindset and a continuous curiosity to learn and adapt. I care deeply about writing clean, testable code and building systems that are reliable, scalable, and ready for real-world use.",
  location: "Menoufia, Egypt",
  email: "alighonim78@gmail.com",
  phone: "+201017040332",
  phoneDisplay: "+20 101 704 0332",
  // Your photo lives at /public/images/profile.jpg — swap the file anytime.
  // Extra shots already processed: profile-full.jpg (full body), profile-alt.jpg.
  photo: "/images/profile.jpg",
  cvPath: "/Ali-Ragab-Ghonim-CV.pdf",
}

export const SOCIALS = {
  github: "https://github.com/Ali-Ragab214",
  linkedin: "https://www.linkedin.com/in/ali-ragab-arg214/",
  email: `mailto:${PROFILE.email}`,
  phone: `tel:${PROFILE.phone}`,
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
]

export const MARQUEE_ITEMS = [
  "Java 17/21",
  "Spring Boot 4.x",
  "Spring Security",
  "JWT (RS256)",
  "Spring AI",
  "PostgreSQL + pgvector",
  "Redis",
  "Hibernate Multi-Tenancy",
  "RAG Pipelines",
  "LLM Agents",
  "Clean Architecture",
  "Docker",
]

export const ABOUT_SEGMENTS = [
  [
    { t: "Software Engineer specializing in " },
    { t: "Java and Spring Boot", hl: true },
    { t: ", focused on building reliable, scalable software systems through " },
    { t: "Clean Architecture, secure system design, and robust engineering practices", hl: true },
    { t: "." },
  ],
  [
    { t: "Hands-on experience designing and developing " },
    { t: "multi-tenant SaaS applications", hl: true },
    { t: ", schema-per-tenant architecture, stateless JWT (RS256) authentication, concurrency-safe operations, and 70+ REST endpoints backed by 300+ automated tests. Graduate of " },
    { t: "ITI's Open Source Application Development Track", hl: true },
    { t: " (9-month intensive program), with experience in Spring AI, RAG pipelines, and human-in-the-loop LLM agents." },
  ],
]

export const STATS = [
  { value: 70, suffix: "+", decimals: 0, label: "REST endpoints designed & documented" },
  { value: 300, suffix: "+", decimals: 0, label: "Automated tests on the StockSavvy platform" },
  { value: 9, suffix: "-mo", decimals: 0, label: "Intensive ITI Open Source training" },
  { value: 3.3, suffix: "/4", decimals: 1, label: "GPA — B.Sc. Mathematics & CS" },
]

export const SKILL_CATEGORIES = [
  {
    id: "languages",
    title: "Languages & Frameworks",
    icon: "code",
    skills: [
      "Java 17/21",
      "Spring Boot 4.x",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "Hibernate Multi-Tenancy",
      "Spring AI",
      "C# (ASP.NET Core)",
      "TypeScript",
      "SQL",
      "React",
      "Laravel",
      "Ruby on Rails",
      "NestJS",
    ],
  },
  {
    id: "architecture",
    title: "Architecture & System Design",
    icon: "server",
    skills: [
      "REST API Design",
      "Clean Architecture",
      "Layered Architecture",
      "Multi-Tenancy (schema-per-tenant)",
      "OOP",
      "SOLID",
      "Design Patterns",
      "Dependency Injection",
      "HLD/LLD",
      "Horizontal/Vertical Scaling",
      "Load Balancing",
      "Caching Strategies",
      "SQL vs NoSQL",
      "Fault Tolerance",
      "Microservices (fundamentals)",
    ],
  },
  {
    id: "security",
    title: "Security",
    icon: "shield",
    skills: [
      "Spring Security",
      "JWT Authentication (RS256)",
      "RBAC",
      "BCrypt",
      "OAuth2 (fundamentals)",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "database",
    skills: [
      "PostgreSQL",
      "pgvector",
      "MySQL",
      "MongoDB",
      "Redis",
      "Relational Database Design",
      "JPA/Hibernate ORM",
      "Flyway",
    ],
  },
  {
    id: "testing",
    title: "Testing",
    icon: "flask",
    skills: ["JUnit 5", "Mockito", "Testcontainers", "Unit Testing", "Integration Testing"],
  },
  {
    id: "ai-llm",
    title: "AI & LLM",
    icon: "brain",
    skills: [
      "Spring AI",
      "OpenAI API",
      "LLM Integration & Agents",
      "RAG Pipelines",
      "Prompt Engineering",
      "Agentic AI (basics)",
      "Context Engineering (basics)",
      "Apache Tika",
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    icon: "terminal",
    skills: [
      "Docker",
      "Git",
      "GitHub",
      "Linux",
      "Maven",
      "Flyway",
      "CI/CD (fundamentals)",
      "Postman",
      "Swagger/OpenAPI 3",
      "Agile/Scrum",
    ],
  },
  {
    id: "frontend",
    title: "Frontend (Familiar)",
    icon: "layout",
    skills: ["React", "Angular", "Bootstrap 5"],
  },
]

export const PROJECTS = [
  {
    id: "stocksavvy",
    index: "01",
    title: "StockSavvy",
    tagline: "AI-Powered Multi-Tenant Inventory & Procurement Platform",
    role: "Software Engineer",
    type: "Personal Project",
    repo: "https://github.com/Ali-Ragab214/smart-inventory-management",
    demo: null,
    highlights: [
      "Designed and developed a multi-tenant SaaS platform for inventory and procurement management, combining concurrency-safe operations, RAG-based knowledge retrieval, and human-in-the-loop AI agents.",
      "Architected schema-per-tenant multi-tenancy with automated tenant provisioning, JWT-based tenant resolution, and strict cross-tenant data isolation.",
      "Secured REST APIs using stateless Spring Security, RSA-signed JWT authentication, and role-based access control.",
      "Engineered an append-only stock ledger and concurrency-safe inventory operations using pessimistic locking, transactional workflows, and integration testing.",
      "Developed vendor management, pricing history, and purchase order workflows with optimistic locking, approval controls, and transactional stock reconciliation.",
      "Built a RAG pipeline (ingestion, Apache Tika extraction, semantic chunking, embedding generation, pgvector retrieval) and a grounded knowledge assistant with metadata filtering, source attribution, query history, and exact purchase price retrieval.",
      "Developing AI agents for demand forecasting, automated restocking, vendor negotiation, and anomaly detection, governed by manager approvals, execution logs, and audit trails.",
    ],
    stack: [
      "Java 21",
      "Spring Boot 4",
      "Spring Security",
      "JWT (RS256)",
      "Hibernate",
      "Multi-Tenancy",
      "Spring AI",
      "PostgreSQL",
      "pgvector",
      "Flyway",
      "Apache Tika",
      "Testcontainers",
      "Docker",
    ],
    images: [
      "/stocksavvy-screens/01-dashboard.png",
      "/stocksavvy-screens/02-branch-dashboard.png",
      "/stocksavvy-screens/03-warehouses.png",
      "/stocksavvy-screens/04-movements.png",
    ],
  },
  {
    id: "coursepilot",
    index: "02",
    title: "CoursePilot",
    tagline: "AI-Assisted E-Learning Platform",
    role: "Full-Stack Engineer",
    type: "Personal Project",
    repo: "https://github.com/Ali-Ragab214/skill-hub-learning-platform",
    demo: null,
    highlights: [
      "E-learning platform with role-based course management and an AI assistant for students.",
      "Designed the backend as a Spring Boot 4 REST API with Clean Architecture, keeping business logic independent of the framework.",
      "Secured the API with Spring Security and JWT, enforcing role-based access control for Admin, Instructor, and Student roles.",
      "Integrated a Spring AI course assistant, a React frontend, and Swagger/OpenAPI 3 docs for all 46 REST endpoints.",
    ],
    stack: [
      "Java 17",
      "Spring Boot 4",
      "Spring AI",
      "Spring Security",
      "JWT",
      "React",
      "PostgreSQL",
      "Redis",
      "JUnit 5",
      "Mockito",
      "Docker",
      "Swagger/OpenAPI 3",
    ],
    images: [
      "/coursepilot-screens/01-landing.png",
      "/coursepilot-screens/03-instructor-dashboard.png",
      "/coursepilot-screens/05-catalog.png",
      "/coursepilot-screens/06-course-detail.png",
    ],
  },
]

export const EDUCATION = [
  {
    id: "iti",
    period: "Oct 2025 – Jun 2026 (Graduated)",
    degree: "Open Source Application Development Track — 9-Month Intensive Program",
    org: "Information Technology Institute (ITI)",
    place: "Shebin El Kom, Egypt",
    points: [
      "Java EE, Angular, Linux, database design, DevOps, and Agile/Scrum.",
      "Multiple full-stack team projects with code reviews.",
    ],
  },
  {
    id: "bsc",
    period: "Sep 2021 – Jun 2025",
    degree: "B.Sc. Mathematics & Computer Science — GPA 3.3/4.0",
    org: "Menoufia University",
    place: "Shebin El Kom, Egypt",
    points: [
      "Coursework: Data Structures, Algorithms, OOP, Database Systems, Software Engineering.",
    ],
  },
  {
    id: "iti-summer",
    period: "Jul 2023 – Sep 2023",
    degree: ".NET Development Track — 120-Hour Training",
    org: "ITI Summer Training",
    place: "Egypt",
    points: [
      "C# and ASP.NET Core course (MVC, Entity Framework Core, REST APIs); capstone: task management application.",
    ],
  },
]

export const LANGUAGES = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Professional Working Proficiency (B2+)" },
]
