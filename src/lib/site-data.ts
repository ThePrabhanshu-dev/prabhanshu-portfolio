/**
 * ============================================================================
 * SITE DATA — single source of truth
 * ============================================================================
 * Everything editable about Prabhu's personal brand lives in this file.
 * Update values here and the entire site updates. No component hardcodes
 * personal information.
 * ============================================================================
 */

import { withBasePath } from "@/lib/site-url";

export const siteConfig = {
  name: "Prabhanshu Shukla",
  professionalName: "Prabhu",
  role: "Full-Stack .NET Developer",
  roles: [
    "Full-Stack .NET Developer",
    "ASP.NET Core Developer",
    "API Developer",
    "Software Engineer",
    "Python Developer",
  ],
  location: "India",
  email: "prabhupandit82@gmail.com",
  github: "https://github.com/thePrabhanshu-dev/",
  githubUsername: "thePrabhanshu-dev",
  /** Placeholder — replace with the real profile URL when available. */
  linkedin: "https://www.linkedin.com/in/prabhanshu-shukla",
  /** Placeholder — replace with the real number in international format. */
  whatsapp: "https://wa.me/919999999999",
  /** Public path of the resume PDF (basePath-aware). Replace the file in /public. */
  resumeUrl: withBasePath("/resume.pdf"),
  availability: {
    status: "Available for new opportunities",
    detail: "Open to full-time roles and freelance projects",
  },
  description:
    "Full-Stack .NET Developer building web applications, REST APIs, database-driven systems, enterprise integrations and automation solutions.",
  longDescription:
    "I am a passionate Full-Stack .NET Developer with professional experience in developing web applications, REST APIs, database-driven applications, enterprise integrations, automation solutions, and responsive websites. I have worked on government website projects, enterprise applications, SAP integrations, reporting systems, and automation solutions.",
  keywords: [
    ".NET Developer",
    "Full Stack Developer",
    "ASP.NET Core Developer",
    "C# Developer",
    "SQL Developer",
    "Web API Developer",
    "Software Engineer India",
  ],
} as const;

export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "whatsapp" | "mail";
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: siteConfig.github, icon: "github" },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: "linkedin" },
  { label: "WhatsApp", href: siteConfig.whatsapp, icon: "whatsapp" },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: "mail" },
];

/* -------------------------------------------------------------------------- */
/*  Skills                                                                     */
/* -------------------------------------------------------------------------- */

export type Skill = {
  name: string;
  /** Key into the tech icon registry (see components/tech-icon.tsx) */
  icon: string;
  /** Optional hex override for the brand colour of the icon */
  color?: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  accent: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    accent: "#3B82F6",
    skills: [
      { name: "HTML5", icon: "html5", color: "#E34F26" },
      { name: "CSS3", icon: "css3", color: "#1572B6" },
      { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
      { name: "jQuery", icon: "jquery", color: "#0769AD" },
      { name: "Responsive Web Design", icon: "responsive", color: "#38BDF8" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    accent: "#8B5CF6",
    skills: [
      { name: "C#", icon: "csharp", color: "#9B4FAD" },
      { name: "ASP.NET Core", icon: "dotnet", color: "#512BD4" },
      { name: "ASP.NET MVC", icon: "dotnet", color: "#512BD4" },
      { name: ".NET Framework", icon: "dotnet", color: "#512BD4" },
      { name: ".NET Web API", icon: "webapi", color: "#A855F7" },
      { name: ".NET 8 / .NET 10", icon: "dotnet", color: "#512BD4" },
    ],
  },
  {
    id: "database",
    title: "Database Management",
    accent: "#06B6D4",
    skills: [
      { name: "Microsoft SQL Server", icon: "sqlserver", color: "#CC2927" },
      { name: "SQL", icon: "sqlserver", color: "#CC2927" },
      { name: "ADO.NET", icon: "ado", color: "#38BDF8" },
      { name: "Dapper", icon: "dapper", color: "#22D3EE" },
    ],
  },
  {
    id: "api",
    title: "API Development",
    accent: "#EC4899",
    skills: [
      { name: "REST API Integration", icon: "restapi", color: "#F97316" },
      { name: "Quartz.NET", icon: "quartz", color: "#14B8A6" },
      { name: "Serilog", icon: "serilog", color: "#8B5CF6" },
      { name: "Python", icon: "python", color: "#3776AB" },
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise Integration",
    accent: "#F59E0B",
    skills: [
      { name: "SAP S/4HANA OData", icon: "sap", color: "#0FAaff" },
      { name: "SAP Business One", icon: "sap", color: "#0FAaff" },
      { name: "Power BI Integration", icon: "powerbi", color: "#F2C811" },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    accent: "#10B981",
    skills: [
      { name: "Git & GitHub", icon: "github", color: "#FFFFFF" },
      { name: "CI/CD", icon: "cicd", color: "#F43F5E" },
      { name: "TallyPrime", icon: "tally", color: "#D94A38" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Experience                                                                 */
/* -------------------------------------------------------------------------- */

export type Experience = {
  id: string;
  company: string;
  role: string;
  /** Editable — left blank where the exact dates are not yet confirmed. */
  period: string;
  location: string;
  /** Short factual summary. Editable. */
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    id: "vvdn",
    company: "VVDN Technologies",
    role: "Python Tester",
    period: "",
    location: "India",
    summary:
      "Worked as a Python Tester on software quality assurance activities, validating application behaviour and reporting defects.",
    highlights: [
      "Tested application functionality against expected behaviour.",
      "Reproduced, documented and reported defects for the development team.",
      "Verified fixes through regression testing before release.",
    ],
    stack: ["Python", "Testing", "Defect Tracking"],
  },
  {
    id: "techpile",
    company: "Techpile Technology Pvt. Ltd.",
    role: "Junior .NET Developer / Intern",
    period: "",
    location: "India",
    summary:
      "Developed web application features and database-driven modules as a junior .NET developer.",
    highlights: [
      "Built and maintained application modules using .NET technologies.",
      "Worked with SQL databases for data access and reporting needs.",
      "Participated in debugging, testing and code review activities.",
    ],
    stack: ["C#", "ASP.NET", "SQL Server", ".NET"],
  },
  {
    id: "aviner",
    company: "Aviner Innovative Solution",
    role: ".NET Developer",
    period: "",
    location: "India",
    summary:
      "Developed and maintained the Indian Coast Guard website — a government web platform — using .NET technologies.",
    highlights: [
      "Developed features on the Indian Coast Guard government website.",
      "Handled ongoing maintenance, bug fixes and content updates.",
      "Worked within the structure and constraints of a government project.",
    ],
    stack: ["C#", "ASP.NET", "SQL Server", "Government Web"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Projects                                                                   */
/* -------------------------------------------------------------------------- */

export type Project = {
  id: string;
  title: string;
  /** Editable category label */
  category: string;
  description: string;
  stack: string[];
  /** Gradient stops used for the generated preview artwork */
  gradient: [string, string];
  /** Editable — set a real URL when a live demo exists. */
  liveUrl: string | null;
  /** Editable — set a real URL when the repository is public. */
  githubUrl: string | null;
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: "indian-coast-guard",
    title: "Indian Coast Guard Website",
    category: "Government Web Platform",
    description:
      "Development and ongoing maintenance of the Indian Coast Guard government website using .NET technologies, with database-backed content and public information services.",
    stack: ["C#", "ASP.NET", "SQL Server"],
    gradient: ["#0EA5E9", "#1E3A8A"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    id: "tally-automation",
    title: "Tally Automation",
    category: "Automation Platform",
    description:
      "ASP.NET Core Web API solution integrating with TallyPrime, with Quartz.NET for scheduled job execution and Serilog for structured application logging.",
    stack: ["ASP.NET Core", "Web API", "Quartz.NET", "Serilog", "TallyPrime"],
    gradient: ["#14B8A6", "#0F766E"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    id: "sap-s4hana-integration",
    title: "SAP S/4HANA Integration",
    category: "Enterprise Integration",
    description:
      "Enterprise OData integration with SAP S/4HANA, handling automated data synchronization and SQL Server data management for downstream reporting.",
    stack: ["C#", "REST API", "SAP OData", "SQL Server"],
    gradient: ["#0FAaff", "#0B4A6F"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    id: "rrmotors-reports",
    title: "RRMotors Reports",
    category: "Reporting Application",
    description:
      "Modern reporting application built with ASP.NET Core MVC on SQL Server, using ADO.NET and Dapper for efficient data access and report generation.",
    stack: ["ASP.NET Core MVC", "SQL Server", "ADO.NET", "Dapper"],
    gradient: ["#8B5CF6", "#4C1D95"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    id: "erp-business-apps",
    title: "ERP & Business Applications",
    category: "Enterprise Software",
    description:
      "Enterprise-oriented application development delivering database-driven business workflows, reporting modules and integration points with existing enterprise systems.",
    stack: ["C#", "ASP.NET Core", "SQL Server", "ADO.NET"],
    gradient: ["#F59E0B", "#B45309"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
];

/* -------------------------------------------------------------------------- */
/*  Services                                                                   */
/* -------------------------------------------------------------------------- */

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
  accent: string;
};

export const services: Service[] = [
  {
    id: "website-development",
    title: "Website Development",
    description:
      "Modern, responsive websites built with clean semantic markup, fast load times and a polished visual finish.",
    icon: "globe",
    accent: "#3B82F6",
  },
  {
    id: "aspnet-core",
    title: "ASP.NET Core Development",
    description:
      "Cross-platform, high-performance applications on .NET 8 and .NET 10 with dependency injection and middleware architecture.",
    icon: "server",
    accent: "#8B5CF6",
  },
  {
    id: "custom-software",
    title: "Custom Software Development",
    description:
      "Tailored software solutions designed around your actual business workflows, data model and operating constraints.",
    icon: "code",
    accent: "#06B6D4",
  },
  {
    id: "rest-api",
    title: "REST API Development",
    description:
      "Well-structured, versioned REST APIs with authentication, validation, error handling and clear documentation.",
    icon: "api",
    accent: "#EC4899",
  },
  {
    id: "database",
    title: "Database Development",
    description:
      "Schema design, query optimisation, indexing strategy and stored procedure development on Microsoft SQL Server.",
    icon: "database",
    accent: "#10B981",
  },
  {
    id: "erp",
    title: "ERP Solutions",
    description:
      "ERP-aligned modules and integration work that connects business operations with the underlying data layer.",
    icon: "layers",
    accent: "#F59E0B",
  },
  {
    id: "third-party-api",
    title: "Third-Party API Integration",
    description:
      "Reliable integration with external systems and vendor APIs, including SAP OData, payment gateways and enterprise tools.",
    icon: "plug",
    accent: "#A855F7",
  },
  {
    id: "maintenance",
    title: "Website Maintenance",
    description:
      "Ongoing support, content updates, dependency upgrades, uptime monitoring and performance upkeep.",
    icon: "wrench",
    accent: "#38BDF8",
  },
  {
    id: "automation",
    title: "Automation Solutions",
    description:
      "Scheduled jobs and workflow automation that remove repetitive manual steps using Quartz.NET and background processing.",
    icon: "workflow",
    accent: "#22D3EE",
  },
  {
    id: "bug-fixing",
    title: "Bug Fixing and Optimization",
    description:
      "Root-cause debugging, performance tuning and code quality improvements across existing .NET applications.",
    icon: "bug",
    accent: "#F43F5E",
  },
];

/* -------------------------------------------------------------------------- */
/*  Education                                                                  */
/* -------------------------------------------------------------------------- */

export const education = {
  degree: "Bachelor of Technology / Bachelor of Engineering",
  field: "Computer Science",
  institution: "LDC Group of Institute",
  /** Editable — add the graduation year once confirmed. */
  graduationYear: "",
  details: "",
};

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "education", label: "Education" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
] as const;

export const stats = [
  { value: 3, suffix: "+", label: "Years of Experience" },
  { value: 5, suffix: "+", label: "Delivered Projects" },
  { value: 25, suffix: "+", label: "Technologies" },
  { value: 10, suffix: "", label: "Services Offered" },
];
