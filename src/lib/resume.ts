export const profile = {
  name: "Ali Darwich",
  role: "Software Engineer",
  focus: "Full-Stack · Web & Mobile",
  location: "Beirut, Lebanon",
  status: "Open to work",
  shippingSince: "2024",
  email: "alyydarwich@gmail.com",
  phone: "+961 79152477",
  github: "github.com/alydarwich",
  githubUrl: "https://github.com/alydarwich",
  linkedin: "linkedin.com/in/aly-darwich",
  linkedinUrl: "https://linkedin.com/in/aly-darwich",
  tagline: "All the code that's fit to ship.",
  headline: "Full-Stack Engineer Building Products End to End",
  dek: "From e-commerce marketplaces to internal enterprise systems — web, mobile, and everything between.",
  bioLead:
    "'m a full-stack software engineer who builds and ships complete products — the React front ends, the mobile apps, the REST APIs, and the databases underneath them. I care most about shipping things that work, writing code teammates can build on, and reaching for the simplest solution that solves the problem.",
  bioTail:
    "Recently I built production client websites at Codelta, an internal call-center platform at Touch, and Habbuna — a full-stack marketplace spanning web and a React Native mobile app. I'm finishing a B.S. in Computer Science at the Islamic University of Lebanon and I'm open to new opportunities.",
};

export type Experience = {
  period: string;
  role: string;
  company: string;
  location: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    period: "Oct 2025 — Jun 2026",
    role: "Web Developer",
    company: "Codelta",
    location: "Remote",
    bullets: [
      "Built and shipped production client websites using React, Vite, and Sanity, delivering responsive, mobile-first interfaces across all screen sizes.",
      "Architected structured content schemas in Sanity (headless CMS), enabling non-technical clients to independently manage services, galleries, and pricing without developer involvement.",
      "Integrated Sanity's content APIs with GROQ queries to serve dynamic, CDN-backed content with fast load times and real-time updates.",
      "Built reusable component libraries and applied SEO best practices, accelerating delivery and improving search discoverability across client projects.",
    ],
  },
  {
    period: "Jul 2024 — Sep 2024",
    role: "Software Engineer",
    company: "Touch",
    location: "Beirut, Lebanon",
    bullets: [
      "Developed a web-based internal application using ASP.NET WebForms for the call-center department, enabling 63 employees to process action requests through a centralized system.",
      "Designed and implemented the relational database architecture on Microsoft Azure, ensuring reliable and efficient data storage and retrieval.",
      "Integrated AJAX to deliver asynchronous updates, eliminating unnecessary full-page reloads and noticeably improving application responsiveness.",
      "Contributed to integrating Windows Authentication into a secondary internal application, enabling domain users to sign in securely via single sign-on without separate credentials.",
      "Collaborated within a development team using Git and GitHub across branches, pull requests, and code reviews to maintain a clean, integrated codebase.",
    ],
  },
];

export const education = {
  school: "Islamic University of Lebanon",
  degree: "Bachelor of Science in Computer Science",
  period: "Expected July 2026",
  location: "Beirut, Lebanon",
};

export type Project = {
  name: string;
  category: string;
  period: string;
  stack: string;
  bullets: string[];
};

export const featuredProject: Project = {
  name: "Habbuna",
  category: "Feature Story — Full-Stack Marketplace",
  period: "Apr 2026 — Jul 2026",
  stack: "React · React Native · Laravel · PostgreSQL · Stripe · Redis",
  bullets: [
    "Built a full-stack, multi-role e-commerce marketplace (buyer / seller / admin) spanning web and a React Native (Expo) mobile app, sharing a single Laravel REST API of 94 endpoints across a 21-table PostgreSQL schema.",
    "Integrated Stripe Connect for marketplace payments, automating 90/10 seller–platform payout splits with server-side price verification to prevent client-side tampering.",
    "Engineered AI-powered visual and semantic product search using Jina multimodal embeddings over PostgreSQL-stored vectors, plus a Google Gemini conversational shopping assistant with function calling over the live catalog.",
    "Implemented a Redis caching layer for sessions, analytics, and auth tokens with a stale-cache fallback to stay responsive under load and during failures.",
  ],
};

export const projects: Project[] = [
  {
    name: "AI Article Summarizer",
    category: "Front End · AI",
    period: "May 2024",
    stack: "React · Redux Toolkit · Tailwind",
    bullets: [
      "Built an AI-powered article summarizer in React with Redux Toolkit, generating concise summaries from any URL via an integrated RapidAPI, with persistent search history.",
    ],
  },
];

export const skills = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "PHP", "Python", "Java", "C#", "C++", "SQL"],
  },
  {
    title: "Frameworks",
    items: ["React", "React Native", "Next.js", "Laravel", "ASP.NET", "Tailwind CSS"],
  },
  {
    title: "Data & Cache",
    items: ["PostgreSQL", "MSSQL", "Redis", "Sanity", "Azure"],
  },
  {
    title: "Tools & Libraries",
    items: ["Git", "GitHub", "Docker", "Stripe", "Vercel", "Redux", "Pandas", "NumPy"],
  },
];
