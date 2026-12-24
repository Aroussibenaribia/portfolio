export interface Project {
  id: string;
  title: string;
  subtitle: string;
  company: string;
  period: string;
  category: 'Microservices & Full-Stack' | 'DevOps & Security' | 'Mobile' | 'AI & Hackathons';
  featured: boolean;
  github: string;
  demoUrl?: string;
  image?: string;
  summary: string;
  description: string;
  challenges: string;
  architectureDetails: string[];
  highlights: string[];
  tech: string[];
  stats: Record<string, string>;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  badge?: string;
  summary: string;
  points: string[];
  tech: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
  grade?: string;
  description: string;
  courses: string[];
}

export interface SkillCategory {
  title: string;
  iconName: string;
  description: string;
  skills: { name: string; level: number; note?: string }[];
}

export interface Achievement {
  title: string;
  organization: string;
  location: string;
  badge: string;
  description: string;
  url?: string;
  linkLabel?: string;
}

export const PERSONAL_INFO = {
  name: "Aroussi Ben Aribia",
  role: "Software Engineering Student & Full-Stack Developer",
  status: "Available from Dec 15 for a 6-month internship",
  availabilityBadge: "Open to 6-Month Internship (Dec 15+)",
  location: "Hammamet, Nabeul, Tunisia",
  email: "benaribiaaroussi@gmail.com",
  phone: "+216 53 421 050",
  github: "https://github.com/Aroussibenaribia",
  linkedin: "https://www.linkedin.com/in/aroussi-benaribia/",
  avatar: "https://avatars.githubusercontent.com/u/109491354?v=4",
  bio: "Software engineering student at ESPRIT graduating in 2027, backed by hands-on development experience across six internships. Specializing in resilient Spring Boot microservices, Angular, Flutter mobile systems, automated pre-production audit tooling, and end-to-end CI/CD delivery pipelines.",
  objective: "Seeking an impactful 6-month graduation internship in Full-Stack Engineering, DevOps, and Secure Software Delivery starting December 15."
};

export const STATS = [
  { value: "6", label: "Internships Completed", detail: "Fintech, Mobile, Enterprise & Emergency Systems" },
  { value: "8+", label: "Delivered Projects", detail: "Microservices, Flutter, Web & Cloud Tooling" },
  { value: "Très Bien", label: "Academic Distinction", detail: "Higher Technician Diploma in Software Dev" }
];

export const PROJECTS: Project[] = [
  {
    id: "deployment-readiness-checker",
    title: "Production Readiness Checker",
    subtitle: "Automated CI/CD Pre-Production Quality & Security Gate",
    company: "Vermeg",
    period: "Jul. – Aug. 2026",
    category: "DevOps & Security",
    featured: true,
    github: "https://github.com/Aroussibenaribia/deployment-readiness-checker",
    summary: "Automated pre-production audit tool that inspects technical configurations and security posture, gating CI/CD pipeline deployments.",
    description: "During my internship at Vermeg, I designed and developed an enterprise pre-production audit tool integrated directly as an automated quality gate in the CI/CD pipeline. The system enforces zero-defect production rollouts by collecting runtime configurations, evaluating them against 14 modular audit rules, and alerting engineers before deployment.",
    challenges: "Handling read-only environment probing safely without side effects on target hosts, and creating an extensible rule architecture where new compliance rules could be hot-dropped without recompiling the entire engine.",
    architectureDetails: [
      "Agent: Lightweight Java & Spring Boot read-only facts collector exposing target telemetry securely via Spring Security REST API.",
      "Checker Engine: 14-rule modular evaluator classifying anomalies by severity (Critical, High, Medium, Low).",
      "CI/CD Integration: Configured pipeline gate that automatically aborts builds if high-severity configuration leaks or insecure defaults are detected.",
      "Angular Dashboard: Real-time compliance report visualizer showing audit logs, pass/fail status, and remediation suggestions."
    ],
    highlights: [
      "Engineered read-only collection agent with Spring Security",
      "Implemented 14 modular rule classes ranking anomalies by severity",
      "Built interactive Angular compliance dashboard",
      "Integrated pipeline gate halting invalid production releases"
    ],
    tech: ["Java", "Spring Boot", "Spring Security", "Angular", "TypeScript", "Maven", "Docker", "CI/CD Gate", "REST API"],
    stats: { "Audit Engine": "14 Rules", "Target Gate": "CI/CD Pipeline", "Collection Agent": "Spring Security" }
  },
  {
    id: "esprit-formini-microservices",
    title: "Formini Platform — AI E-Learning Microservices",
    subtitle: "Enterprise & B2C AI-Powered Learning & Certification Stack",
    company: "ESPRIT School of Engineering",
    period: "Jan. – June 2026",
    category: "Microservices & Full-Stack",
    featured: true,
    github: "https://github.com/Azizfatmi22/Esprit-PI-4SAE2-2526-Sujet4",
    summary: "Distributed AI-powered e-learning platform with Netflix Eureka discovery, Spring Cloud API Gateway, Angular, and Jenkins CI/CD.",
    description: "Engineered as part of the 4th Year Engineering program at ESPRIT, Formini is a scalable microservices-based e-learning ecosystem featuring AI-driven assessments, live hybrid sessions, automated quiz correction with anti-cheat detection, and dynamic certificate issuance.",
    challenges: "Orchestrating inter-service communication with resilient fault tolerance, managing distributed transactions, and setting up automated CI/CD pipelines with Grafana telemetry.",
    architectureDetails: [
      "Microservices Architecture: Decoupled services (Auth, Course Catalog, Live Sessions, Grading, Certifications, Payment).",
      "Service Registry & Gateway: Netflix Eureka service discovery paired with Spring Cloud API Gateway for dynamic routing and load balancing.",
      "Angular Frontend: State-managed learner and instructor dashboards, video streaming, interactive real-time messaging.",
      "DevOps Pipeline: Containerized Docker stack orchestrated via Docker Compose, automated Jenkins CI/CD, and live Grafana monitoring."
    ],
    highlights: [
      "Spring Boot microservices architecture with Eureka & Spring Cloud Gateway",
      "Interactive Angular interface with video sessions & real-time chat",
      "Intelligent AI evaluation with automated quiz correction & anti-cheat",
      "Continuous deployment via Jenkins, Docker Compose, and Grafana"
    ],
    tech: ["Spring Boot", "Angular", "Netflix Eureka", "Spring Cloud Gateway", "Docker Compose", "Jenkins", "Grafana", "MySQL", "REST API"],
    stats: { "Architecture": "Microservices", "Telemetry": "Grafana + Prometheus", "Deployment": "Jenkins CI/CD" }
  },
  {
    id: "taxi-booking-app",
    title: "Smart Taxi Booking & Dispatch App",
    subtitle: "Real-Time GPS Tracking & Proximity Matching Logic",
    company: "Hammamet Informatique Services",
    period: "Dec. 2023 – Feb. 2024",
    category: "Mobile",
    featured: true,
    github: "https://github.com/Aroussibenaribia/taxiApp",
    summary: "Cross-platform mobile taxi application with live GPS fleet tracking and automated passenger-driver dispatch algorithms.",
    description: "Built a production-grade Flutter application for both passengers and taxi drivers. Features live geolocation tracking on interactive maps, automated dispatch matching based on proximity, fare calculations, and real-time ride status transitions.",
    challenges: "Minimizing battery consumption while streaming GPS coordinates continuously and resolving race conditions during peak dispatch requests.",
    architectureDetails: [
      "Flutter & Dart client optimized for 60fps smooth map animations and intuitive ride request UX.",
      "Firebase Realtime Database handles immediate driver location sync and push notification triggers.",
      "Proximity-matching dispatch algorithm calculated driver arrival ETA and route optimization.",
      "Automated CI/CD pipeline built for continuous integration and APK distribution."
    ],
    highlights: [
      "Real-time GPS coordinate streaming and Google Maps integration",
      "Intelligent driver dispatch matching logic",
      "Instant state updates through Firebase Realtime Database",
      "Automated mobile build pipeline using CI/CD scripts"
    ],
    tech: ["Flutter", "Dart", "Firebase", "Google Maps API", "CI/CD", "Git"],
    stats: { "Live Tracking": "Real-time GPS", "Matching": "Proximity Logic", "Platform": "iOS & Android" }
  },
  {
    id: "lawyer-appointment-platform",
    title: "LegalDesk — Lawyer Appointment Management",
    subtitle: "Real-Time Availability Calendar & Integrated Payments",
    company: "TEKNO ISLAND",
    period: "Jul. – Aug. 2025",
    category: "Mobile",
    featured: false,
    github: "https://github.com/Aroussibenaribia/stageETE",
    summary: "Mobile consultation booking system with real-time legal practitioner schedule viewer and third-party payment checkout.",
    description: "Developed a Flutter application enabling clients to browse lawyers, view real-time availability slots, schedule consultations, and pay fees seamlessly with integrated third-party payment gateways. Developed alongside a Dockerized backend environment.",
    challenges: "Preventing double-booking collisions in high-traffic legal firms and securing payment callbacks.",
    architectureDetails: [
      "Flutter mobile application with reactive calendar and appointment booking state.",
      "Third-party payment provider integration into checkout flow.",
      "Dockerized development and staging environment for deterministic local reproducibility.",
      "Structured multi-branch Git workflow following agile sprints."
    ],
    highlights: [
      "Real-time availability viewer and schedule booking",
      "Seamless third-party payment provider integration",
      "Dockerized container environment",
      "Strict Git branch-and-merge workflow"
    ],
    tech: ["Flutter", "Dart", "Firebase", "Docker", "REST API", "Git"],
    stats: { "Booking Flow": "Real-time Slots", "Environment": "Dockerized", "Payments": "Integrated" }
  },
  {
    id: "erasmus-hackathon-ai",
    title: "Ethical AI Anti-Disinformation & Hate Speech",
    subtitle: "Erasmus+ YSCI International Hackathon Project",
    company: "IT Business School x Euro-Med EVE Tunisie",
    period: "Feb. 6–7, 2026",
    category: "AI & Hackathons",
    featured: true,
    github: "https://github.com/Aroussibenaribia/InternationalHackathon",
    summary: "AI platform engineered during an international hackathon competing against European teams to counteract online hate speech.",
    description: "Competed in the Erasmus+ YSCI International Hackathon against multi-national European engineering teams. Our team designed and prototyped an ethical AI solution that detects hate speech, analyzes contextual toxic nuances, and provides digital citizenship remediation strategies.",
    challenges: "Classifying multi-lingual slang and disinformation patterns within a 36-hour sprint with minimal false positives.",
    architectureDetails: [
      "NLP Classification Engine: Evaluates text severity and highlights disinformation indicators.",
      "Web Dashboard: Interactive frontend built in JavaScript/React for content auditing and community flagging.",
      "Ethical Framework: Incorporates explainable AI concepts so users understand why content was flagged."
    ],
    highlights: [
      "Competed against European engineering teams in Tunis",
      "Formulated AI solution combining ethical use and anti-disinformation",
      "Built rapid React prototype for real-time moderation and severity scoring"
    ],
    tech: ["Python", "NLP / AI", "JavaScript", "React", "REST API", "Ethical AI"],
    stats: { "Event": "Erasmus+ YSCI", "Competition": "European Teams", "Focus": "Ethical AI & NLP" }
  },
  {
    id: "wafwaf-house",
    title: "Wafwaf House — Pet Care & Sitter Network",
    subtitle: "Mobile Matchmaking Platform with In-App Messaging & Payments",
    company: "Wafwaf House (Hammamet Valley Hub)",
    period: "Feb. – June 2024",
    category: "Mobile",
    featured: false,
    github: "https://github.com/Aroussibenaribia",
    summary: "Full pet owner/sitter mobile matching platform with bookings, escrow payments, push notifications, and Odoo ERP integration.",
    description: "Built during a 5-month internship at Hammamet Valley Hub. Implemented an end-to-end pet care marketplace in Flutter backed by Odoo ERP and PostgreSQL. Received highest distinction (Internship graded Très Bien).",
    challenges: "Integrating mobile client state with Odoo business logic models and establishing reliable real-time push notifications.",
    architectureDetails: [
      "Dual-interface Flutter app for pet parents and verified sitters.",
      "In-app real-time messaging and push notification infrastructure.",
      "Odoo ERP backend module connecting PostgreSQL database for invoicing and user verifications."
    ],
    highlights: [
      "End-to-end mobile app delivered and tested with real users",
      "Seamless Odoo ERP backend and PostgreSQL database integration",
      "Internship graded with distinction: Très Bien"
    ],
    tech: ["Flutter", "Odoo", "PostgreSQL", "Push Notifications", "Git"],
    stats: { "Internship Grade": "Très Bien", "Duration": "5 Months", "Backend": "Odoo + PostgreSQL" }
  },
  {
    id: "web-first-rank-elearning",
    title: "Digital Marketing E-Learning Suite",
    subtitle: "Interactive Course Management & Progress Analytics",
    company: "Web First Rank",
    period: "Jan. – Feb. 2023",
    category: "Microservices & Full-Stack",
    featured: false,
    github: "https://github.com/Aroussibenaribia",
    summary: "Full-stack e-learning platform with enrollment, video course players, interactive quizzes, and student performance dashboard.",
    description: "Developed a digital-marketing e-learning platform utilizing Angular for the single-page application and Spring Boot for secure RESTful backend services, with MySQL relational database storage.",
    challenges: "Synchronizing video progress timestamps with server state to enforce chapter completions.",
    architectureDetails: [
      "Angular SPA with reactive forms, learner dashboard, and quiz scoring.",
      "Spring Boot RESTful service handling enrollment verification and progress tracking.",
      "Normalized MySQL database storing video lessons, questions, and certificates."
    ],
    highlights: [
      "Created student dashboard with interactive quizzes and video tracking",
      "Developed secure Spring Boot REST API",
      "Designed clean relational schemas in MySQL"
    ],
    tech: ["Angular", "Spring Boot", "MySQL", "REST API", "Git"],
    stats: { "Frontend": "Angular SPA", "Backend": "Spring Boot", "Database": "MySQL" }
  },
  {
    id: "covid-supplies-locator",
    title: "COVID-19 Oxygen & Medical Supplies Portal",
    subtitle: "Emergency Medical Supply Locator with Dynamic Filtering",
    company: "Hammamet Informatique Services",
    period: "Jan. – Feb. 2022",
    category: "Microservices & Full-Stack",
    featured: false,
    github: "https://github.com/Aroussibenaribia",
    summary: "Humanitarian web platform enabling citizens and clinics to locate oxygen concentrators and vital medical supplies.",
    description: "Created an emergency response web application during the COVID-19 pandemic to help families locate scarce oxygen concentrators and urgent medical supplies with real-time status and geographic filtering.",
    challenges: "Building an ultra-fast, mobile-friendly interface usable under high-stress emergency conditions with low bandwidth.",
    architectureDetails: [
      "Symfony and PHP backend providing dynamic search, regional filtering, and inventory verification.",
      "Responsive lightweight HTML/CSS/JavaScript UI optimized for quick loading on all devices.",
      "Moderation workflow to verify inventory authenticity."
    ],
    highlights: [
      "Dynamic search and filtering by region and equipment status",
      "Robust Symfony framework architecture with MySQL",
      "Community impact during emergency medical shortages"
    ],
    tech: ["HTML", "CSS", "JavaScript", "PHP", "Symfony", "MySQL", "Git"],
    stats: { "Impact": "Humanitarian Relief", "Speed": "Instant Search", "Backend": "Symfony PHP" }
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Software Engineer Intern",
    company: "Vermeg",
    location: "Tunis, Tunisia",
    period: "Jul. – Aug. 2026 (2 months)",
    type: "Internship",
    badge: "Production Readiness Gate",
    summary: "Production Readiness Checker project: Engineered an automated pre-production audit tool that verifies technical configuration and security, integrated as an automated gate in the CI/CD pipeline.",
    points: [
      "Designed and built an automated pre-production audit tool that verifies technical configuration and security, and integrated it as a gate in the CI/CD pipeline so releases are validated before delivery.",
      "Developed a read-only collection agent (Java, Spring Boot, Spring Security) exposing technical facts through a REST API.",
      "Implemented a 14-rule audit engine, extensible through drop-in rule classes, flagging non-compliant settings and ranking anomalies by severity.",
      "Built an Angular dashboard that generates an application compliance report."
    ],
    tech: ["Java", "Spring Boot", "Spring Security", "Angular", "TypeScript", "Maven", "REST API", "Docker", "CI/CD Gate"]
  },
  {
    role: "Mobile Developer Intern",
    company: "TEKNO ISLAND",
    location: "Hammamet, Tunisia",
    period: "Jul. – Aug. 2025 (6 weeks)",
    type: "Internship",
    badge: "Mobile & Cloud",
    summary: "Built a lawyer appointment-management app in Flutter with real-time availability calendar and integrated payment gateway.",
    points: [
      "Built a lawyer appointment-management app in Flutter with a real-time availability viewer.",
      "Integrated a third-party payment provider into the booking flow.",
      "Containerized the environment with Docker and versioned the project with Git."
    ],
    tech: ["Flutter", "Dart", "Firebase", "Docker", "REST API", "Git"]
  },
  {
    role: "Mobile Developer Intern",
    company: "Wafwaf House (Hammamet Valley Hub)",
    location: "Hammamet, Tunisia",
    period: "Feb. – June 2024 (5 months)",
    type: "Internship",
    badge: "Graded Très Bien",
    summary: "Designed a pet owner/sitter matching platform supporting bookings, payments, push notifications, and in-app messaging.",
    points: [
      "Designed a pet owner/sitter matching platform supporting bookings, payments, push notifications and in-app messaging.",
      "Ran user tests and followed a Git code-review workflow. Internship graded Très Bien.",
      "Integrated with Odoo ERP backend and PostgreSQL database."
    ],
    tech: ["Flutter", "Odoo", "PostgreSQL", "Push Notifications", "Git"]
  },
  {
    role: "Mobile Developer Intern",
    company: "Hammamet Informatique Services",
    location: "Hammamet, Tunisia",
    period: "Dec. 2023 – Feb. 2024 (3 months)",
    type: "Internship",
    badge: "Real-Time GPS",
    summary: "Developed a taxi-booking app with real-time GPS tracking and implemented its dispatch-matching logic.",
    points: [
      "Developed a taxi-booking app with real-time GPS tracking and implemented its dispatch-matching logic.",
      "Deployed through a basic CI/CD pipeline with continuous-integration scripts.",
      "Managed map state and real-time ride transitions."
    ],
    tech: ["Flutter", "Firebase", "Git", "CI/CD", "Google Maps API"]
  },
  {
    role: "Web Developer Intern",
    company: "Web First Rank",
    location: "Hammamet, Tunisia",
    period: "Jan. – Feb. 2023 (2 months)",
    type: "Internship",
    badge: "E-Learning Platform",
    summary: "Built a digital-marketing e-learning platform with enrollment, course management, video tracking, and interactive quizzes.",
    points: [
      "Built a digital-marketing e-learning platform with enrollment, course management, progress tracking, videos, interactive quizzes and a learner dashboard.",
      "Developed reactive Angular interface with Spring Boot REST API.",
      "Managed MySQL database schema and user enrollments."
    ],
    tech: ["Angular", "Spring Boot", "MySQL", "REST API", "Git"]
  },
  {
    role: "Web Developer Intern",
    company: "Hammamet Informatique Services",
    location: "Hammamet, Tunisia",
    period: "Jan. – Feb. 2022 (2 months)",
    type: "Internship",
    badge: "Emergency Relief Portal",
    summary: "Developed a COVID-19 patient-support web platform to locate oxygen concentrators and medical supplies with dynamic search.",
    points: [
      "Developed a COVID-19 patient-support web platform to locate oxygen concentrators and medical supplies, with dynamic search and filtering.",
      "Engineered backend routes and verified supplier catalogs in Symfony and MySQL.",
      "Optimized performance for emergency low-bandwidth usage."
    ],
    tech: ["HTML", "CSS", "JavaScript", "PHP", "Symfony", "MySQL", "Git"]
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "Software Architecture Engineering (Final Year)",
    institution: "ESPRIT School of Engineering, Tunis",
    period: "Sept. 2024 – Present (Expected graduation: 2027)",
    location: "Tunis, Tunisia",
    description: "Advanced engineering degree focusing on distributed systems architecture, microservices, cloud engineering, enterprise security, and software quality assurance.",
    courses: [
      "Microservices Architecture & Distributed Systems",
      "DevOps, Continuous Delivery & Cloud Infrastructure",
      "Enterprise Software Security & Audit Gateways",
      "Software Design Patterns & Clean Code",
      "Scalable Database Architecture & Distributed Transactions"
    ]
  },
  {
    degree: "Higher Technician Diploma in Information Systems Development",
    institution: "ISET Nabeul",
    period: "Sept. 2022 – June 2024",
    location: "Nabeul, Tunisia",
    grade: "Graduated with Distinction (Très Bien)",
    description: "Rigorous technical curriculum in full-stack web and mobile application engineering, relational databases, operating systems, and networking fundamentals.",
    courses: [
      "Object-Oriented Programming (Java, C++)",
      "Full-Stack Web Development (PHP, JavaScript, Angular)",
      "Mobile Applications (Flutter, Android)",
      "Relational Databases (PostgreSQL, MySQL)",
      "Systems Analysis & Agile Methodologies"
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Backend & Microservices",
    iconName: "server",
    description: "Robust enterprise services, microservices architectures, and secure REST APIs.",
    skills: [
      { name: "Java", level: 92, note: "Core & Enterprise" },
      { name: "Spring Boot", level: 90, note: "Microservices & REST" },
      { name: "Spring Security", level: 85, note: "Auth & Audit Gates" },
      { name: "Eureka & API Gateway", level: 84, note: "Service Discovery" },
      { name: "Symfony / PHP", level: 80, note: "MVC Web Backends" },
      { name: "REST API Design", level: 92, note: "Stateless & OpenAPI" }
    ]
  },
  {
    title: "Frontend & Mobile",
    iconName: "layout",
    description: "Cross-platform mobile and responsive high-performance web applications.",
    skills: [
      { name: "Angular", level: 88, note: "TypeScript, RxJS, Forms" },
      { name: "Flutter & Dart", level: 90, note: "Cross-Platform Mobile" },
      { name: "TypeScript / JavaScript", level: 90, note: "Modern ES6+" },
      { name: "React / Next.js", level: 82, note: "App Router & SSR" },
      { name: "Tailwind CSS & Styling", level: 88, note: "Responsive & Modern UI" },
      { name: "HTML5 / CSS3", level: 94, note: "Semantic & Standards" }
    ]
  },
  {
    title: "DevOps & Cloud Delivery",
    iconName: "cloud",
    description: "Automated delivery pipelines, containerization, and infrastructure telemetry.",
    skills: [
      { name: "Docker & Dockerfile", level: 88, note: "Containerization" },
      { name: "Docker Compose", level: 86, note: "Multi-Service Stacks" },
      { name: "Jenkins CI/CD", level: 82, note: "Automated Build Pipelines" },
      { name: "Grafana Monitoring", level: 80, note: "Metrics & Telemetry" },
      { name: "Git & GitHub", level: 94, note: "Branching & Code Reviews" },
      { name: "Pre-Prod Audit Gates", level: 88, note: "Vermeg 14-Rule Engine" }
    ]
  },
  {
    title: "Databases & Platforms",
    iconName: "database",
    description: "Persistent storage, realtime databases, and enterprise ERP integrations.",
    skills: [
      { name: "PostgreSQL", level: 86, note: "Relational & ORM" },
      { name: "MySQL", level: 88, note: "Schema Design & Queries" },
      { name: "Firebase", level: 88, note: "Realtime DB & Auth" },
      { name: "Odoo ERP", level: 78, note: "Integration & Modules" }
    ]
  },
  {
    title: "Networking, Security & AI",
    iconName: "shield",
    description: "Network fundamentals, pre-production security verification, and AI solutions.",
    skills: [
      { name: "Security & Config Audits", level: 88, note: "Vulnerability & Misconfig" },
      { name: "Cisco CCNA (Trained)", level: 80, note: "TCP/IP, VLAN, Routing" },
      { name: "Huawei Cloud (Trained)", level: 78, note: "Cloud Fundamentals" },
      { name: "AI / NLP Hate Speech Detection", level: 82, note: "Erasmus+ Hackathon" }
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Hedera Certifications: HCDA, HBF & HCF",
    organization: "Hedera",
    location: "Nov. 20, 2026",
    badge: "3 Certifications",
    description: "Earned three official Hedera certifications: Hedera Certified Developer Associate (HCDA), Hedera Business Foundation (HBF), and Hedera Certified Foundation (HCF)."
  },
  {
    title: "AWS Academy Graduate – Cloud Foundations",
    organization: "Amazon Web Services (AWS Academy)",
    location: "Nov. 5, 2026 · 20h Badge",
    badge: "Cloud Badge",
    description: "Completed the 20-hour AWS Academy Cloud Foundations course covering core AWS cloud concepts, services, security, architecture, pricing, and support.",
    url: "https://www.credly.com/go/A1bQuodZ",
    linkLabel: "Verify badge on Credly"
  },
  {
    title: "Participant, Erasmus+ YSCI International Hackathon",
    organization: "IT Business School x Euro-Med EVE Tunisie",
    location: "Tunis, Feb. 6–7, 2026",
    badge: "International Competition",
    description: "Competed against European engineering teams on using AI against online hate speech; designed an AI solution combining ethical algorithms, digital citizenship, and anti-disinformation strategies."
  },
  {
    title: "Graduated with Highest Distinction (Très Bien)",
    organization: "ISET Nabeul",
    location: "Nabeul, June 2024",
    badge: "Academic Honor",
    description: "Awarded Higher Technician Diploma in Information Systems Development with top distinction 'Très Bien', acknowledging academic excellence across all core computing and engineering disciplines."
  },
  {
    title: "Cisco CCNA Training (Completed)",
    organization: "Cisco Networking Academy",
    location: "Tunisia",
    badge: "Infrastructure",
    description: "Comprehensive training in networking fundamentals, IPv4/IPv6 addressing, subnetting, VLANs, switching, and routing protocols."
  },
  {
    title: "Huawei Cloud Computing Fundamentals (Completed)",
    organization: "Huawei ICT Academy",
    location: "Tunisia",
    badge: "Cloud Computing",
    description: "Specialized training covering cloud computing concepts, virtualization, software-defined infrastructure, and enterprise cloud solutions."
  }
];

export const LANGUAGES = [
  { language: "Arabic", level: "Native Speaker", code: "AR" },
  { language: "French", level: "B2 (ESPRIT Assessment)", code: "FR" },
  { language: "English", level: "B2 (ESPRIT Assessment)", code: "EN" }
];
