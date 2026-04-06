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
  {
    id: "pm-01",
    title: "Product Manager",
    shortDescription: "Drive product strategy and roadmap for SG Trading platform.",
    description: "Join our product team to lead the development of innovative trading features. You will work closely with engineering, design, and business teams to deliver exceptional user experiences.",
    skills: ["Product Management", "Agile", "User Research", "Roadmap Planning", "Stakeholder Management"],
    type: "remote",
    experienceRequired: "3+ years",
    applyLink: "https://sgxmeta.ai/careers",
    applyLinkType: "public",
    status: "open",
    totalPositions: 2,
    department: "Product",
    location: "Remote (Global)",
    salary: "$90,000 - $120,000",
    postedDate: "2026-04-01",
    deadline: "2026-05-01",
    responsibilities: [
      "Define product vision and strategy for trading platform features",
      "Conduct user research and gather feedback",
      "Create and maintain product roadmaps",
      "Work with engineering teams on feature development",
      "Analyze metrics and user behavior to drive decisions"
    ],
    requirements: [
      "3+ years of product management experience",
      "Experience in fintech or trading platforms",
      "Strong analytical and problem-solving skills",
      "Excellent communication and presentation abilities",
      "Understanding of blockchain and cryptocurrency markets"
    ],
    benefits: [
      "Fully remote work with flexible hours",
      "Competitive salary and equity",
      "Professional development budget",
      "Health and wellness benefits",
      "Annual team retreats"
    ],
  },
  {
    id: "da-01",
    title: "Data Analyst",
    shortDescription: "Analyze trading data and provide insights to drive business decisions.",
    description: "We're seeking a Data Analyst to join our analytics team. You will work with large datasets from our trading platforms to generate actionable insights.",
    skills: ["SQL", "Python", "Data Visualization", "Statistical Analysis", "Tableau"],
    type: "hybrid",
    experienceRequired: "2+ years",
    applyLink: "https://sgxmeta.ai/careers",
    applyLinkType: "public",
    status: "open",
    totalPositions: 1,
    department: "Analytics",
    location: "Singapore",
    salary: "$70,000 - $95,000",
    postedDate: "2026-03-28",
    deadline: "2026-04-28",
    responsibilities: [
      "Analyze trading patterns and user behavior",
      "Create dashboards and reports for stakeholders",
      "Develop data models and forecasting algorithms",
      "Collaborate with product teams on A/B testing",
      "Present findings to leadership teams"
    ],
    requirements: [
      "2+ years of data analysis experience",
      "Proficiency in SQL and Python",
      "Experience with data visualization tools (Tableau, Power BI)",
      "Strong statistical and analytical skills",
      "Excellent communication skills"
    ],
    benefits: [
      "Hybrid work arrangement",
      "Competitive salary",
      "Learning and development opportunities",
      "Health insurance",
      "Office snacks and amenities"
    ],
  },
  {
    id: "ux-01",
    title: "UX/UI Designer",
    shortDescription: "Design intuitive user interfaces for our blockchain platforms.",
    description: "Join our design team to create beautiful and functional user experiences across Sagenex platforms. You will work on web and mobile applications.",
    skills: ["Figma", "UI Design", "UX Research", "Prototyping", "Design Systems"],
    type: "remote",
    experienceRequired: "3+ years",
    applyLink: "https://sgxmeta.ai/careers",
    applyLinkType: "public",
    status: "open",
    totalPositions: 1,
    department: "Design",
    location: "Remote (Global)",
    salary: "$80,000 - $110,000",
    postedDate: "2026-04-02",
    deadline: "2026-05-02",
    responsibilities: [
      "Design user interfaces for web and mobile applications",
      "Conduct user research and usability testing",
      "Create and maintain design systems",
      "Collaborate with product and engineering teams",
      "Present design concepts to stakeholders"
    ],
    requirements: [
      "3+ years of UX/UI design experience",
      "Expert proficiency in Figma",
      "Strong portfolio demonstrating design skills",
      "Understanding of responsive and adaptive design",
      "Experience with fintech or blockchain products"
    ],
    benefits: [
      "Fully remote work",
      "Competitive salary and equity",
      "Design tools and software budget",
      "Health benefits",
      "Conference attendance support"
    ],
  },
  {
    id: "be-01",
    title: "Backend Engineer",
    shortDescription: "Build robust APIs and microservices for our trading infrastructure.",
    description: "We're looking for a Backend Engineer to develop high-performance backend systems. You will work on critical trading infrastructure serving millions of requests.",
    skills: ["Node.js", "Python", "PostgreSQL", "Redis", "Kubernetes", "AWS"],
    type: "remote",
    experienceRequired: "4+ years",
    applyLink: "https://sgxmeta.ai/careers",
    applyLinkType: "public",
    status: "open",
    totalPositions: 2,
    department: "Engineering",
    location: "Remote (Global)",
    salary: "$100,000 - $140,000",
    postedDate: "2026-03-30",
    deadline: "2026-04-30",
    responsibilities: [
      "Design and implement scalable backend services",
      "Build RESTful APIs and GraphQL endpoints",
      "Optimize database queries and performance",
      "Implement caching strategies with Redis",
      "Deploy and monitor services in Kubernetes"
    ],
    requirements: [
      "4+ years of backend development experience",
      "Strong proficiency in Node.js or Python",
      "Experience with PostgreSQL and NoSQL databases",
      "Knowledge of microservices architecture",
      "Understanding of cloud platforms (AWS, GCP)"
    ],
    benefits: [
      "Fully remote work",
      "Competitive salary and equity",
      "Learning budget for courses",
      "Health and dental insurance",
      "Annual team retreats"
    ],
  },
  {
    id: "sm-01",
    title: "Social Media Manager",
    shortDescription: "Manage Sagenex's presence across social media platforms.",
    description: "We're seeking a creative Social Media Manager to build our brand presence. You will create engaging content and manage our community across multiple platforms.",
    skills: ["Content Creation", "Social Media Strategy", "Community Management", "Analytics", "Copywriting"],
    type: "remote",
    experienceRequired: "2+ years",
    applyLink: "https://sgxmeta.ai/careers",
    applyLinkType: "public",
    status: "open",
    totalPositions: 1,
    department: "Marketing",
    location: "Remote (Global)",
    salary: "$55,000 - $75,000",
    postedDate: "2026-04-03",
    responsibilities: [
      "Develop and execute social media strategy",
      "Create engaging content for Twitter, LinkedIn, and Discord",
      "Manage community interactions and engagement",
      "Track and report on social media metrics",
      "Collaborate with marketing team on campaigns"
    ],
    requirements: [
      "2+ years of social media management experience",
      "Strong writing and communication skills",
      "Experience with blockchain/crypto communities",
      "Knowledge of social media analytics tools",
      "Creative mindset and attention to trends"
    ],
    benefits: [
      "Fully remote work",
      "Competitive salary",
      "Flexible working hours",
      "Health benefits",
      "Conference tickets"
    ],
  },
  {
    id: "qa-01",
    title: "QA Engineer",
    shortDescription: "Ensure quality and reliability of our trading platforms.",
    description: "Join our QA team to test and validate our platforms. You will develop automated test suites and ensure high-quality releases.",
    skills: ["Test Automation", "Selenium", "Jest", "Cypress", "API Testing", "CI/CD"],
    type: "remote",
    experienceRequired: "3+ years",
    applyLink: "https://sgxmeta.ai/careers",
    applyLinkType: "public",
    status: "open",
    totalPositions: 1,
    department: "Engineering",
    location: "Remote (Global)",
    salary: "$75,000 - $100,000",
    postedDate: "2026-04-04",
    deadline: "2026-05-04",
    responsibilities: [
      "Develop and maintain automated test suites",
      "Perform manual testing for new features",
      "Create and execute test plans",
      "Identify and document bugs",
      "Collaborate with developers on quality improvements"
    ],
    requirements: [
      "3+ years of QA engineering experience",
      "Experience with test automation tools",
      "Knowledge of CI/CD pipelines",
      "Understanding of API testing",
      "Strong attention to detail"
    ],
    benefits: [
      "Fully remote work",
      "Competitive salary",
      "Professional development support",
      "Health insurance",
      "Flexible hours"
    ],
  },
  {
    id: "ds-01",
    title: "DevOps Engineer",
    shortDescription: "Manage infrastructure and deployment pipelines for our platforms.",
    description: "We're looking for a DevOps Engineer to manage our cloud infrastructure. You will work on automation, monitoring, and scaling our systems.",
    skills: ["Docker", "Kubernetes", "AWS", "Terraform", "CI/CD", "Monitoring"],
    type: "remote",
    experienceRequired: "4+ years",
    applyLink: "https://sgxmeta.ai/careers",
    applyLinkType: "public",
    status: "open",
    totalPositions: 2,
    department: "Engineering",
    location: "Remote (Global)",
    salary: "$95,000 - $130,000",
    postedDate: "2026-04-01",
    deadline: "2026-05-01",
    responsibilities: [
      "Manage and optimize cloud infrastructure on AWS",
      "Build and maintain CI/CD pipelines",
      "Implement monitoring and alerting systems",
      "Automate deployment processes",
      "Ensure system reliability and scalability"
    ],
    requirements: [
      "4+ years of DevOps experience",
      "Strong experience with Docker and Kubernetes",
      "Proficiency in AWS services",
      "Knowledge of Infrastructure as Code (Terraform)",
      "Understanding of security best practices"
    ],
    benefits: [
      "Fully remote work",
      "Competitive salary and equity",
      "Learning and certification budget",
      "Health insurance",
      "Annual retreats"
    ],
  },
  {
    id: "cs-01",
    title: "Customer Support Specialist",
    shortDescription: "Provide exceptional support to our trading platform users.",
    description: "Join our support team to help users with trading platform issues. You will be the first point of contact for customer inquiries.",
    skills: ["Customer Service", "Technical Support", "Communication", "Problem Solving", "Zendesk"],
    type: "remote",
    experienceRequired: "1+ year",
    applyLink: "https://sgxmeta.ai/careers",
    applyLinkType: "public",
    status: "open",
    totalPositions: 3,
    department: "Customer Support",
    location: "Remote (Global)",
    salary: "$40,000 - $55,000",
    postedDate: "2026-04-05",
    deadline: "2026-05-05",
    responsibilities: [
      "Respond to customer inquiries via email and chat",
      "Troubleshoot technical issues",
      "Document common problems and solutions",
      "Escalate complex issues to technical teams",
      "Maintain customer satisfaction metrics"
    ],
    requirements: [
      "1+ year of customer support experience",
      "Excellent written and verbal communication",
      "Basic understanding of trading and cryptocurrency",
      "Patience and empathy with customers",
      "Ability to work in shifts"
    ],
    benefits: [
      "Fully remote work",
      "Competitive salary",
      "Flexible scheduling",
      "Health benefits",
      "Career growth opportunities"
    ],
  },
];
