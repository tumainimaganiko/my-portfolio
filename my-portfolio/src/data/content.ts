export interface CaseStudy {
  slug: string;
  title: string;
  company: string;
  role: string;
  summary: string;
  tags: string[];
  context: string;
  challenge: string;
  solution: string;
  architecture: { label: string; detail: string }[];
  challenges: { problem: string; solution: string }[];
  outcomes: string[];
}

export interface Education {
  title: string;
  org: string;
  period: string;
  points: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  type: "Full-time" | "Part-time";
  summary: string;
  responsibilities: string[];
  stack: string[];
  caseStudy?: string;
}

export const profile = {
  name: "Tumaini Maganiko",
  title: "Full-Stack Developer",
  tagline: "I build enterprise software that stays fast, reliable and maintainable.",
  intro:
    "Software Developer with 3 years of experience building enterprise web applications with React, TypeScript, Angular and .NET. I work remotely with international teams on products for housing organisations and contact management, delivering clean, maintainable software that improves users' daily workflows.",
  location: "Dar es Salaam, Tanzania",
  email: "tumainimaganiko@gmail.com",
  github: "https://github.com/tumainimaganiko",
  linkedin: "https://www.linkedin.com/in/tumainimaganiko",
  photo: "./profile.jpg",
};

export const highlights = [
  { value: "3+", label: "Years in enterprise teams" },
  { value: "2", label: "Current employers" },
  { value: "1,500+", label: "Hours of full-stack training" },
  { value: "Remote", label: "International collaboration" },
];

export const stack = [
  { group: "Frontend", items: ["React", "TypeScript", "Angular", "Next.js", "Fluent UI", "MUI", "Tailwind CSS"] },
  { group: "Backend", items: ["ASP.NET / .NET", "REST APIs", "Node.js", "Ruby on Rails"] },
  { group: "Domain", items: ["E-invoicing", "Standards-based messaging", "Contact management", "Supplier portals"] },
  { group: "Tooling", items: ["Git & GitHub", "CI/CD", "Docker", "GitLab", "Agile"] },
];

export const education: Education[] = [
  {
    title: "Full-Stack Software Development Certificate",
    org: "Microverse",
    period: "2022 – 2023",
    points: [
      "1,500+ hours of intensive training in Ruby on Rails, JavaScript, React and Redux.",
      "Algorithms, data structures, OOP and software engineering principles.",
      "Remote pair programming with international developers using Git, pull requests, code reviews and Agile.",
    ],
  },
];

export const mentoring = {
  title: "Mentoring",
  period: "2023 – present",
  points: [
    "Mentor junior web developers and give technical support through code reviews.",
    "Propose improvements to code organisation to raise quality and performance.",
    "Coach newcomers on staying motivated and consistent through the programme.",
  ],
};

export const experiences: Experience[] = [
  {
    company: "LotusBase",
    role: "Software Developer",
    period: "Jul 2025 – Present",
    type: "Part-time",
    summary:
      "Visual contact management that replaces scattered Excel sheets with one complete, up-to-date place for contacts and lists.",
    responsibilities: [
      "Develop and maintain enterprise web applications with Angular, TypeScript and ASP.NET / .NET.",
      "Design and build responsive, visual interfaces for managing contacts and organising them into lists without duplication.",
      "Integrate the front end with backend REST APIs and produce new product features.",
      "Improved performance and usability by optimising existing front-end components.",
    ],
    stack: ["Angular", "TypeScript", "ASP.NET", "REST APIs", "Contact management"],
    caseStudy: "lotusbase-contacts",
  },
  {
    company: "DataBalk",
    role: "Software Developer",
    period: "Oct 2023 – Present",
    type: "Full-time",
    summary:
      "Modern software for landlords and housing associations. The DataBalk Suite brings Real Estate, Contracts, CRM and Finance into one integrated platform. I work on the React applications for maintenance, suppliers and tenant services.",
    responsibilities: [
      "Build supplier-portal interfaces where contractors receive, accept, schedule and track maintenance orders.",
      "Built a web application that converts invoices into a structured e-invoicing format, reducing manual work.",
      "Implemented standards-based electronic messaging with suppliers, including alternative workflows for suppliers who cannot use it.",
      "Contribute across multiple enterprise products: features, production fixes and code reviews in Agile teams.",
    ],
    stack: ["React", "TypeScript", "Fluent UI", "REST APIs", "Agile"],
    caseStudy: "databalk-supplier-portal",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "databalk-supplier-portal",
    title: "Supplier Portal for Maintenance Orders",
    company: "DataBalk",
    role: "Software Developer",
    summary:
      "A React portal that lets contractors receive, accept, schedule and track maintenance orders for Dutch housing corporations.",
    tags: ["React", "TypeScript", "Fluent UI", "REST APIs"],
    context:
      "DataBalk's integrated platform helps landlords and housing associations standardise processes and record data unambiguously. Maintenance is one of those processes: work is outsourced to many suppliers, and every order has to move reliably from request to completion.",
    challenge:
      "Give contractors one clear place to handle the full order lifecycle without phone calls and spreadsheets.",
    solution:
      "A responsive React + TypeScript portal built with Fluent UI, backed by REST APIs, covering receiving, accepting, scheduling and tracking orders.",
    architecture: [
      { label: "Order intake", detail: "New maintenance orders arrive from the housing corporation." },
      { label: "Accept", detail: "Suppliers review and accept or decline the work." },
      { label: "Schedule", detail: "Suppliers plan visits with tenants and update the planning." },
      { label: "Track", detail: "Status changes flow back so both sides share one source of truth." },
    ],
    challenges: [
      {
        problem: "Many order states and edge cases.",
        solution: "Typed models for order states so the UI only offers valid actions.",
      },
      {
        problem: "Work spanning front-end, back-end and product teams.",
        solution: "Close collaboration with backend developers and product owners, with code reviews on every change.",
      },
    ],
    outcomes: [
      "A single, trackable workflow for contractors across the order lifecycle.",
      "Consistent UI built on a shared component library.",
    ],
  },
  {
    slug: "databalk-invoice-automation",
    title: "Invoice Processing Automation",
    company: "DataBalk",
    role: "Software Developer",
    summary:
      "A web application that converts invoices into a structured e-invoicing format, streamlining processing and reducing manual work.",
    tags: ["React", "TypeScript", "E-invoicing"],
    context:
      "Not every supplier can send structured e-invoices. Documents that are easy for people to read are hard for systems to process.",
    challenge:
      "Turn human-readable invoices into valid, structured data that downstream systems can accept automatically.",
    solution:
      "A web app that takes an invoice and produces a structured e-invoice, removing most manual re-entry.",
    architecture: [
      { label: "Upload", detail: "The supplier provides an invoice document." },
      { label: "Convert", detail: "Invoice content is mapped to a structured format." },
      { label: "Deliver", detail: "A structured invoice is produced for downstream processing." },
    ],
    challenges: [
      {
        problem: "E-invoicing formats are strict.",
        solution: "Structured mapping so the output follows the standard rather than free-form text.",
      },
    ],
    outcomes: ["Streamlined invoice processing.", "Reduced manual work for suppliers and processors."],
  },
  {
    slug: "databalk-supplier-messaging",
    title: "Standards-Based Supplier Messaging",
    company: "DataBalk",
    role: "Software Developer",
    summary:
      "Standardised electronic messaging with suppliers, including an alternative workflow for suppliers who cannot use it.",
    tags: ["Messaging", "React", "TypeScript"],
    context:
      "In the housing sector, communication with suppliers is increasingly done through industry-standard electronic messaging.",
    challenge:
      "Adopt the standard while still serving suppliers that are not set up for it.",
    solution:
      "Implemented standardised electronic communication and added alternative workflows for suppliers outside the standard.",
    architecture: [
      { label: "Standard messages", detail: "Orders and updates exchanged using an industry standard." },
      { label: "Registered suppliers", detail: "Direct, standardised communication." },
      { label: "Other suppliers", detail: "Alternative workflow so nobody is left out." },
    ],
    challenges: [
      {
        problem: "Not every supplier is set up for the standard.",
        solution: "A parallel path that keeps the same business process working without standard access.",
      },
    ],
    outcomes: ["Standards-based supplier communication.", "Inclusive workflow for all suppliers."],
  },
  {
    slug: "lotusbase-contacts",
    title: "Visual Contact Management Platform",
    company: "LotusBase",
    role: "Software Developer",
    summary:
      "Angular and ASP.NET features for a platform that replaces scattered Excel sheets with one complete, organised view of contacts and lists.",
    tags: ["Angular", "TypeScript", "ASP.NET", "REST APIs"],
    context:
      "Before an event, teams juggle many spreadsheets of participants, speakers and guests, each in a different format, with duplicated and incomplete information. LotusBase centralises all contact details in one place.",
    challenge:
      "Make a single, always-current contact record easy to work with, so the same person can appear in many lists (participants, speakers, lunch, activities) without being duplicated.",
    solution:
      "Angular + TypeScript interfaces integrated with ASP.NET REST APIs, where contacts are stored once and organised into lists by reference. I also optimised existing front-end components for performance and usability.",
    architecture: [
      { label: "Contacts", detail: "One central, complete record per person instead of many spreadsheets." },
      { label: "Lists", detail: "Contacts are grouped into lists by reference, so nothing is duplicated." },
      { label: "Angular UI", detail: "Responsive, visual interfaces for browsing and managing contacts." },
      { label: "REST API", detail: "ASP.NET back end exposing the platform features." },
    ],
    challenges: [
      {
        problem: "Keeping contacts consistent across many lists.",
        solution: "A single contact record reused across lists, so an update appears everywhere.",
      },
      {
        problem: "Performance and usability of existing front-end components.",
        solution: "Optimised components to improve responsiveness and day-to-day usability.",
      },
    ],
    outcomes: [
      "Contact details in one place instead of multiple Excel sheets.",
      "Improved performance and usability of the front end.",
      "New product features delivered from business and user requirements.",
    ],
  },
];

export const principles = [
  { title: "Architecture first", text: "Clear boundaries and layers so software remains easy to change." },
  { title: "Typed end to end", text: "TypeScript and C# contracts that catch problems before users do." },
  { title: "Business-minded", text: "Solutions shaped by real workflows, not just technology choices." },
];
