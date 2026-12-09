export type ProjectCategory =
  | "Full Stack"
  | "Android"
  | "Machine Learning"
  | "Python Applications";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Full Stack",
  "Android",
  "Machine Learning",
  "Python Applications",
] as const;

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  shortDescription: string;
  description: string;
  techStack: string[];
  features: string[];
  status: string;
  limitations: string;
  screenshots?: ProjectScreenshot[];
  githubUrl?: string;
  liveDemoUrl?: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  type: "Virtual Internship" | "Course" | "Skill Program";
  durationOrStatus: string;
  description: string;
  highlights?: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  detail: string;
  score: string;
  scoreType: "CGPA" | "Percentage";
  year?: string;
  isPrimary?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  description?: string;
  certificateUrl?: string;
}

export interface SkillCategoryGroup {
  id: string;
  name: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    id: "programming",
    name: "Programming",
    items: ["Python", "Java", "C", "JavaScript", "Kotlin", "TypeScript (Foundational)"],
  },
  {
    id: "frontend",
    name: "Frontend",
    items: ["HTML5", "CSS3", "React", "Next.js"],
  },
  {
    id: "backend",
    name: "Backend",
    items: ["Node.js", "Express.js", "NestJS", "REST APIs"],
  },
  {
    id: "databases",
    name: "Databases",
    items: ["PostgreSQL", "MongoDB", "Supabase", "SQLite", "Prisma"],
  },
  {
    id: "android",
    name: "Android",
    items: ["Kotlin", "Jetpack Compose", "Material 3", "MVVM"],
  },
  {
    id: "ai-ml",
    name: "AI / ML",
    items: ["Python", "YOLOv8", "Machine Learning", "Streamlit", "Generative AI"],
  },
  {
    id: "tools",
    name: "Tools",
    items: ["Git", "GitHub", "VS Code", "Android Studio", "Docker"],
  },
];

export const PERSONAL_INFO = {
  name: "Kumbha Srinivasa Rao",
  title: "Software Developer",
  tagline: "I build practical software for real-world problems.",
  description:
    "I'm a Computer Science Engineering student working across full-stack web development, Android applications, and machine learning.",
  aboutDescription:
    "I'm a Computer Science Engineering student who enjoys building practical software. My interests include full-stack development, Android applications, and machine learning.",
  location: "Andhra Pradesh, India",
  college: "Seshadri Rao Gudlavalleru Engineering College",
  educationDegree: "B.Tech Computer Science Engineering",
  cgpa: "6.9",
  expectedGraduation: "2027",
  email: "kumbhasrinivasarao422@gmail.com",
  github: "https://github.com/Srinivasrao422",
  linkedin: "https://www.linkedin.com/in/kumbha-srinivasa-rao-855502412",
  skills: [
    {
      name: "Full-Stack Web Development",
      items: ["HTML5", "CSS3", "React", "Next.js", "TypeScript", "Node.js", "Express.js", "NestJS"],
    },
    {
      name: "Android Development",
      items: ["Kotlin", "Jetpack Compose", "Material 3", "MVVM", "StateFlow", "Navigation Compose"],
    },
    {
      name: "AI & Machine Learning",
      items: ["Python", "Machine Learning", "YOLOv8", "Streamlit", "Generative AI"],
    },
    {
      name: "Databases & Tools",
      items: ["PostgreSQL", "MongoDB", "Supabase", "SQLite", "Prisma", "Docker", "Git / GitHub"],
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "ai-saas-marketplace",
    name: "AI-Powered Multi-Vendor SaaS Marketplace",
    category: "Full Stack",
    shortDescription:
      "A full-stack multi-vendor marketplace covering seller onboarding, product management, orders, finance workflows, and AI-assisted product discovery.",
    description:
      "A full-stack multi-vendor marketplace covering seller onboarding, product management, orders, finance workflows, and AI-assisted product discovery.",
    techStack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Docker"],
    features: [
      "Customer registration and authentication",
      "Seller application and approval",
      "Product catalog and inventory management",
      "Multi-seller shopping cart, orders, and stock reservations",
      "Seller ledger, commission rules, and administrative dashboard",
      "AI-assisted product search, wishlist, coupons, and reviews",
    ],
    status: "Local development",
    limitations:
      "No public production deployment; Stripe payment processing is disabled; live Gemini integration is not fully verified.",
    featured: true,
  },
  {
    id: "sheru-pocket",
    name: "Sheru Pocket",
    category: "Android",
    shortDescription:
      "Separate customer and administrator Android applications designed around simulated micro-lending workflows.",
    description:
      "Separate customer and administrator Android applications designed around simulated micro-lending workflows.",
    techStack: ["Kotlin", "Jetpack Compose", "Material 3", "MVVM", "StateFlow", "Navigation Compose"],
    features: [
      "Customer application foundation",
      "Administrator application",
      "Navigation and dashboard architecture",
      "Modular domain and data layers",
      "Simulated lending workflows with local demo data",
    ],
    status: "Sandbox / Demo",
    limitations:
      "Sandbox and demonstration mode only; no real-money lending, production operations, or regulatory licensing.",
    featured: true,
  },
  {
    id: "rentigo",
    name: "RentiGo — Vehicle Rental Management System",
    category: "Full Stack",
    shortDescription:
      "A vehicle rental management platform focused on fleet administration, booking workflows, and operational dashboards.",
    description:
      "A vehicle rental management platform focused on fleet administration, booking workflows, and operational dashboards.",
    techStack: ["React", "Node.js", "REST APIs"],
    features: [
      "Administrative dashboard",
      "Fleet management",
      "Booking management",
      "Reporting and analytics",
      "API integration",
    ],
    status: "Development project",
    limitations:
      "Advanced features such as live payments, KYC, AI pricing, GPS tracking, and loyalty systems are planned or reviewed but not verified as completed.",
    featured: true,
  },
  {
    id: "smart-police-complaint",
    name: "Smart Police Complaint Management System",
    category: "Full Stack",
    shortDescription:
      "A complaint management application with registration, case tracking, status updates, administrative dashboards, and notification workflows.",
    description:
      "A complaint management application with registration, case tracking, status updates, administrative dashboards, and notification workflows.",
    techStack: ["React", "Node.js", "Supabase"],
    features: [
      "Complaint registration",
      "Complaint status tracking",
      "Admin and member interfaces",
      "Management dashboards",
      "Notification workflows",
    ],
    status: "Project",
    limitations: "Designed for institutional demo and complaint management workflows.",
    featured: false,
  },
  {
    id: "smart-apartment-complaint",
    name: "Smart Apartment Complaint Management System",
    category: "Full Stack",
    shortDescription:
      "A resident and administrator platform for submitting, tracking, and managing apartment complaints.",
    description:
      "A resident and administrator platform for submitting, tracking, and managing apartment complaints.",
    techStack: ["React", "Node.js", "Supabase"],
    features: [
      "Resident complaint submission",
      "Administrator interface",
      "Complaint status management",
      "Tracking workflows",
      "Structured navigation",
    ],
    status: "Project",
    limitations: "Prototype implementation for residential community management.",
    featured: false,
  },
  {
    id: "ai-emi-planner",
    name: "AI-Powered EMI Planner",
    category: "Python Applications",
    shortDescription:
      "An interactive financial planning application for EMI calculations, repayment schedules, loan comparisons, and risk analysis.",
    description:
      "An interactive financial planning application for EMI calculations, repayment schedules, loan comparisons, and risk analysis.",
    techStack: ["Python", "Streamlit"],
    features: [
      "EMI calculation",
      "Repayment schedule generation",
      "Loan comparison",
      "Financial risk analysis",
      "AI-assisted guidance",
    ],
    status: "Project",
    limitations:
      "Financial recommendations are for planning and analysis purposes, not certified financial advice.",
    featured: false,
  },
  {
    id: "nexa-remote",
    name: "Nexa Remote — Remote PC Control",
    category: "Android",
    shortDescription:
      "A mobile-to-PC remote control application supporting input controls and device interaction.",
    description:
      "A mobile-to-PC remote control application supporting input controls and device interaction.",
    techStack: ["Android", "Python", "Networking"],
    features: [
      "Mouse and keyboard control",
      "Voice control",
      "Screen streaming",
      "Device pairing and quick controls",
    ],
    status: "Project",
    limitations:
      "Designed for local network interaction; no production security guarantees or internet relay.",
    featured: false,
  },
  {
    id: "ai-poultry-disease-detection",
    name: "AI Poultry Disease Detection",
    category: "Machine Learning",
    shortDescription:
      "An image-based poultry disease detection project using YOLOv8 and a Python prediction workflow.",
    description:
      "An image-based poultry disease detection project using YOLOv8 and a Python prediction workflow.",
    techStack: ["Python", "YOLOv8", "Machine Learning"],
    features: [
      "Image dataset preparation",
      "Model training",
      "Image prediction workflow",
    ],
    status: "Project",
    limitations: "Educational and experimental model; no clinical or veterinary validation claimed.",
    featured: true,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "smartbridge",
    title: "Virtual Internship",
    organization: "SmartBridge",
    type: "Virtual Internship",
    durationOrStatus: "Duration: 2 months",
    description:
      "Participated in project-based software development activities, including coding, debugging, and problem-solving.",
  },
  {
    id: "unified",
    title: "Full Stack Development Course",
    organization: "Unified",
    type: "Course",
    durationOrStatus: "Coursework",
    description:
      "Full-stack development coursework focused on strengthening web development knowledge and practical application-building skills.",
  },
  {
    id: "skill-wallet",
    title: "Skill Development",
    organization: "Skill Wallet",
    type: "Skill Program",
    durationOrStatus: "Current",
    description: "Skill-development activities and project-oriented learning.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "btech",
    degree: "B.Tech Computer Science Engineering",
    institution: "Seshadri Rao Gudlavalleru Engineering College",
    location: "Gudlavalleru, Andhra Pradesh",
    detail: "Pursuing Bachelor of Technology in Computer Science Engineering.",
    score: "6.9",
    scoreType: "CGPA",
    year: "Expected Graduation: 2027",
    isPrimary: true,
  },
  {
    id: "intermediate",
    degree: "Intermediate",
    institution: "Oxfords VIT Junior College",
    location: "Narasaraopet, Palnadu, Andhra Pradesh",
    detail: "Intermediate State Board coursework.",
    score: "87.6%",
    scoreType: "Percentage",
  },
  {
    id: "ssc",
    degree: "SSC",
    institution: "Government School",
    location: "Palapadu, Narasaraopet, Palnadu, Andhra Pradesh",
    detail: "Secondary School Certificate (10th State Board).",
    score: "92%",
    scoreType: "Percentage",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "nptel-hci",
    title: "Human Computer Interaction",
    issuer: "NPTEL",
  },
  {
    id: "skill-wallet-cert",
    title: "Skill Development",
    issuer: "Skill Wallet",
  },
];
