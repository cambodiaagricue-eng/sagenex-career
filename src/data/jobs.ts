export interface Job {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  skills: string[];
  type: "remote" | "onsite" | "hybrid";
  experienceRequired: string;
  applyLink: string;
  applyLinkType: "public" | "internal" | "locked"; // New field
  status: "open" | "closed";
  totalPositions: number;
  department: string;
  location: string;
  salary?: string;
  postedDate: string;
  deadline?: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export const jobs: Job[] = [
  {
    id: "hr-01",
    title: "HR Manager",
    shortDescription: "Lead recruitment and talent management across Sagenex's global operations.",
    description: "We are looking for an experienced HR Manager to join our People Operations team. You will oversee recruitment, employee relations, and talent development across our diverse ecosystem of blockchain and fintech platforms.",
    skills: ["Recruitment", "Talent Management", "HR Operations", "Employee Relations", "Performance Management"],
    type: "remote",
    experienceRequired: "1+ year",
    applyLink: "",
    applyLinkType: "locked",
    status: "open",
    totalPositions: 1,
    department: "Human Resources",
    location: "Remote (Global)",
    salary: "Competitive",
    postedDate: "2026-04-05",
    deadline: "2026-05-15",
    responsibilities: [
      "Lead full-cycle recruitment for technical and non-technical roles",
      "Develop and implement HR policies and procedures",
      "Manage employee onboarding and offboarding processes",
      "Foster positive employee relations and company culture",
      "Conduct performance reviews and career development planning",
      "Collaborate with leadership on workforce planning and strategy"
    ],
    requirements: [
      "1+ year of HR management experience, preferably in tech or fintech",
      "Strong understanding of recruitment best practices",
      "Excellent interpersonal and communication skills",
      "Experience managing remote and distributed teams",
      "Familiarity with HR tools and applicant tracking systems",
      "Ability to work across multiple time zones"
    ],
    benefits: [
      "Fully remote work with flexible hours",
      "Competitive salary with performance bonuses",
      "Professional development and HR certification support",
      "Health insurance and wellness benefits",
      "Opportunity to build HR function in a growing company",
      "Annual team retreats and global summits"
    ],
  },
  {
    id: "sde-01",
    title: "Senior Full-Stack Developer",
    shortDescription: "Build and scale core platform services across the Sagenex ecosystem.",
    description: "We are looking for an experienced Full-Stack Developer to join our engineering team. You will design, develop, and maintain scalable web applications powering Sagenex platforms including SG Trading, SGChain, and SGSE.",
    skills: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "AWS"],
    type: "remote",
    experienceRequired: "5+ years",
    applyLink: "mailto:hr@sgxmeta.ai",
    applyLinkType: "internal",
    status: "closed",
    totalPositions: 3,
    department: "Engineering",
    location: "Remote (Global)",
    salary: "Competitive",
    postedDate: "2026-03-25",
    deadline: "2026-04-30",
    responsibilities: [
      "Architect and develop scalable web applications using React and Node.js",
      "Collaborate with blockchain engineers to integrate DeFi protocols",
      "Write clean, maintainable, and well-tested code",
      "Participate in code reviews and mentor junior developers",
      "Contribute to system design and technical documentation"
    ],
    requirements: [
      "5+ years of professional full-stack development experience",
      "Strong proficiency in React, TypeScript, and Node.js",
      "Experience with PostgreSQL and cloud services (AWS preferred)",
      "Familiarity with CI/CD pipelines and containerization (Docker)",
      "Excellent problem-solving and communication skills"
    ],
    benefits: [
      "Fully remote work with flexible hours",
      "Competitive salary with performance bonuses",
      "Access to Sagenex Academy training programs",
      "Health insurance and wellness stipend",
      "Annual team retreats and global summits"
    ],
  },
];
