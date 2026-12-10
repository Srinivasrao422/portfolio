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
  period?: string;
  duration?: string;
  completionDate?: string;
  score?: string;
  description?: string;
  certificateUrl?: string;
  imageSrc?: string;
}

export interface SkillCategoryGroup {
  id: string;
  name: string;
  items: string[];
}

export interface TechnologyItem {
  name: string;
  category: "Frontend" | "Backend" | "Databases" | "Android" | "AI/ML" | "Tools";
  roleLabel: string;
  description?: string;
  relatedProjectIds?: string[];
}

export const TECHNOLOGIES: TechnologyItem[] = [
  { name: "React", category: "Frontend", roleLabel: "Frontend", relatedProjectIds: ["rentigo", "smart-police-complaint", "emergency-dispatch-system", "smart-coworking-space", "nova-cart"] },
  { name: "Next.js", category: "Frontend", roleLabel: "Framework", relatedProjectIds: ["ai-saas-marketplace"] },
  { name: "TypeScript", category: "Frontend", roleLabel: "Language", relatedProjectIds: ["ai-saas-marketplace"] },
  { name: "JavaScript", category: "Frontend", roleLabel: "Language" },
  { name: "Tailwind CSS", category: "Frontend", roleLabel: "Styling", relatedProjectIds: ["nova-cart"] },
  { name: "HTML5", category: "Frontend", roleLabel: "Markup" },
  { name: "CSS3", category: "Frontend", roleLabel: "Styling" },
  { name: "Node.js", category: "Backend", roleLabel: "Backend", relatedProjectIds: ["rentigo", "smart-police-complaint", "emergency-dispatch-system", "nova-cart"] },
  { name: "Express.js", category: "Backend", roleLabel: "Backend Framework", relatedProjectIds: ["emergency-dispatch-system"] },
  { name: "NestJS", category: "Backend", roleLabel: "Backend Framework", relatedProjectIds: ["ai-saas-marketplace"] },
  { name: "PostgreSQL", category: "Databases", roleLabel: "Database", relatedProjectIds: ["ai-saas-marketplace", "smart-coworking-space"] },
  { name: "MongoDB", category: "Databases", roleLabel: "Database" },
  { name: "Supabase", category: "Databases", roleLabel: "Backend / Database", relatedProjectIds: ["smart-police-complaint", "smart-apartment-complaint"] },
  { name: "Redis", category: "Databases", roleLabel: "Database", relatedProjectIds: ["ai-saas-marketplace"] },
  { name: "SQLite", category: "Databases", roleLabel: "Database" },
  { name: "Prisma", category: "Databases", roleLabel: "ORM", relatedProjectIds: ["ai-saas-marketplace"] },
  { name: "Kotlin", category: "Android", roleLabel: "Android", relatedProjectIds: ["sheru-pocket"] },
  { name: "Jetpack Compose", category: "Android", roleLabel: "Android UI", relatedProjectIds: ["sheru-pocket"] },
  { name: "Android Studio", category: "Android", roleLabel: "IDE", relatedProjectIds: ["sheru-pocket", "nexa-remote"] },
  { name: "Python", category: "AI/ML", roleLabel: "Language", relatedProjectIds: ["ai-emi-planner", "ai-poultry-disease-detection", "nexa-remote"] },
  { name: "Machine Learning", category: "AI/ML", roleLabel: "AI / ML", relatedProjectIds: ["ai-poultry-disease-detection"] },
  { name: "YOLOv8", category: "AI/ML", roleLabel: "Computer Vision", relatedProjectIds: ["ai-poultry-disease-detection"] },
  { name: "Streamlit", category: "AI/ML", roleLabel: "Data Apps", relatedProjectIds: ["ai-emi-planner"] },
  { name: "Git", category: "Tools", roleLabel: "Version Control" },
  { name: "GitHub", category: "Tools", roleLabel: "Version Control" },
  { name: "Docker", category: "Tools", roleLabel: "DevOps", relatedProjectIds: ["ai-saas-marketplace"] },
  { name: "VS Code", category: "Tools", roleLabel: "IDE" },
  { name: "Vercel", category: "Tools", roleLabel: "Deployment" },
];

export const SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    id: "programming",
    name: "Programming",
    items: ["Python", "Java", "C", "JavaScript", "Kotlin", "TypeScript"],
  },
  {
    id: "frontend",
    name: "Frontend",
    items: ["HTML5", "CSS3", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    name: "Backend",
    items: ["Node.js", "Express.js", "NestJS", "REST APIs"],
  },
  {
    id: "databases",
    name: "Databases",
    items: ["PostgreSQL", "MongoDB", "Supabase", "SQLite", "Prisma", "Redis"],
  },
  {
    id: "android",
    name: "Android",
    items: ["Kotlin", "Jetpack Compose", "Material 3", "MVVM", "StateFlow"],
  },
  {
    id: "ai-ml",
    name: "AI / ML",
    items: ["Python", "YOLOv8", "Machine Learning", "Streamlit", "Generative AI"],
  },
  {
    id: "tools",
    name: "Tools & Deployment",
    items: ["Git", "GitHub", "VS Code", "Android Studio", "Docker", "Vercel"],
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
      "A vehicle rental platform for browsing available vehicles, managing bookings, and handling rental operations.",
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
    status: "Deployed Project",
    limitations:
      "Advanced features such as live payments, KYC, AI pricing, GPS tracking, and loyalty systems are planned or reviewed but not verified as completed.",
    liveDemoUrl: "https://rentigo-orpin.vercel.app/",
    featured: true,
  },
  {
    id: "smart-police-complaint",
    name: "Smart Police Complaint Management System",
    category: "Full Stack",
    shortDescription:
      "A web application for submitting complaints, tracking their progress, and managing case updates through role-based dashboards.",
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
    status: "Deployed Project",
    limitations: "Designed for institutional demo and complaint management workflows.",
    liveDemoUrl: "https://smart-police-complaint-assistant-au.vercel.app/",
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
      "A remote-control project connecting mobile and desktop workflows for convenient device interaction.",
    description:
      "A mobile-to-PC remote control application supporting input controls and device interaction.",
    techStack: ["Android", "Python", "Networking"],
    features: [
      "Mouse and keyboard control",
      "Voice control",
      "Screen streaming",
      "Device pairing and quick controls",
    ],
    status: "Deployed Project",
    limitations:
      "Designed for local network interaction; no production security guarantees or internet relay.",
    liveDemoUrl: "https://nexa-remote.vercel.app/",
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
  {
    id: "emergency-dispatch-system",
    name: "Emergency Dispatch System",
    category: "Full Stack",
    shortDescription:
      "A web application for organizing emergency requests and coordinating dispatch and response workflows.",
    description:
      "A web application for organizing emergency requests and coordinating dispatch and response workflows.",
    techStack: ["React", "Node.js", "Express.js", "REST APIs"],
    features: [
      "Emergency request submission",
      "Dispatch status management",
      "Response workflow tracking",
      "Responder coordination",
    ],
    status: "Deployed Project",
    limitations: "Demonstration workflow for emergency dispatch and resource allocation.",
    liveDemoUrl: "https://emergency-dispatch-system-topaz.vercel.app/",
    featured: false,
  },
  {
    id: "smart-coworking-space",
    name: "Smart Coworking Space",
    category: "Full Stack",
    shortDescription:
      "A workspace management platform for exploring shared spaces and organizing reservations.",
    description:
      "A workspace management platform for exploring shared spaces and organizing reservations.",
    techStack: ["React", "Node.js", "REST APIs", "PostgreSQL"],
    features: [
      "Workspace catalog browsing",
      "Desk and room reservations",
      "Availability scheduling",
      "Member reservation management",
    ],
    status: "Deployed Project",
    limitations: "Designed for coworking desk booking and room reservation administration.",
    liveDemoUrl: "https://smart-coworking-space.vercel.app/",
    featured: false,
  },
  {
    id: "nova-cart",
    name: "Nova Cart",
    category: "Full Stack",
    shortDescription:
      "An e-commerce web application focused on product discovery, catalog browsing, and a straightforward shopping experience.",
    description:
      "An e-commerce web application focused on product discovery, catalog browsing, and a straightforward shopping experience.",
    techStack: ["React", "Node.js", "REST APIs", "Tailwind CSS"],
    features: [
      "Product catalog browsing",
      "Category filtering",
      "Shopping cart workflows",
      "Order checkout foundation",
    ],
    status: "Deployed Project",
    limitations: "Demonstration e-commerce store with catalog navigation and cart management.",
    liveDemoUrl: "https://nova-cart-1.vercel.app/",
    featured: false,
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
    id: "nptel-iiot",
    title: "Introduction to Industry 4.0 and Industrial Internet of Things",
    issuer: "NPTEL / IIT Kharagpur",
    period: "July–October 2026",
    duration: "12 weeks",
    score: "Consolidated Score: 50%",
    description:
      "12-week NPTEL course on Industrial Internet of Things, cyber-physical systems, and Industry 4.0 standards.",
    imageSrc: "/certificates/nptel-industry-4-iot.svg",
  },
  {
    id: "smartbridge-ai-bfsi",
    title: "AI Specialist BFSI — Virtual Internship",
    issuer: "SmartBridge Educational Services / APSCHE",
    completionDate: "August 7, 2026",
    duration: "2 months / 120 hours",
    description:
      "Virtual internship focused on AI specialization applications in Banking, Financial Services, and Insurance.",
    imageSrc: "/certificates/smartbridge-ai-specialist-bfsi.svg",
  },
  {
    id: "aws-prompt-engineering",
    title: "Foundations of Prompt Engineering",
    issuer: "AWS Training & Certification",
    completionDate: "November 10, 2026",
    description:
      "AWS course on foundational prompt engineering techniques, LLM interaction patterns, and generative AI practices.",
    imageSrc: "/certificates/aws-prompt-engineering.svg",
  },
  {
    id: "apssdc-quantum",
    title: "Quantum Computing",
    issuer: "APSSDC (Andhra Pradesh State Skill Development Corporation)",
    period: "February 16–20, 2026",
    description:
      "Skill development program on quantum computing concepts, qubits, and quantum circuit foundations.",
    imageSrc: "/certificates/apssdc-quantum-computing.svg",
  },
];
