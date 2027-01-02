// Mirrors CONTENT.md. Items in [brackets] are still missing.
export const me = {
  name: "Atiksh Prasad",
  role: "Full-stack and mobile developer",
  school: "CSE, VIT Bhopal",
  status: "Open to internships and freelance work",
  email: "prasadatiksh@gmail.com",
  whatsapp: "", // business number with country code, e.g. 91 then the 10 digits. Public once set; while empty, every WhatsApp button stays hidden
  offer: "I build websites for small businesses and launch apps for startups.",
  cv: "/resume", // the CV as a page; the PDF is downloadable from there
  cvPdf: "/resume.pdf",
};

export const featured = [
  { slug: "bvconnect", name: "BVConnect", line: "Event networking app and backend", kind: "Mobile app · live on the App Store and Google Play", stack: "React Native · Express · PostgreSQL", result: "Email sign-in codes, organiser approvals, meeting requests and messages, with automated API tests." },
  { slug: "global-trade-exchange", name: "Global Trade Exchange", line: "B2B import and export marketplace", kind: "Web app", stack: "Node.js · PostgreSQL · Zod", result: "Sealed bidding enforced on the server, explainable trust scores and an escrow step ledger." },
  { slug: "orbit", name: "Orbit", line: "Student productivity app: schedules, tasks, focus", kind: "Mobile app", stack: "React Native · Expo · TypeScript", result: "Academic scheduling, tasks and focus sessions in one app, designed and built alone." },
];

export const offers = [
  { title: "Websites for small businesses", line: "Fast, accessible sites that show what you do and get you enquiries.", proof: "This site, measured live in your browser below" },
  { title: "Apps for startups", line: "From the first screen to the App Store and Google Play, with the backend behind it.", proof: "BVConnect, live on both stores" },
];

export const agroTrace = { role: "Software Development Intern, Agro Trace", when: "Dec 2025 – Jul 2026", line: "Primary developer of a production farm ERP app used by farm staff: React Native, Node.js, Express and MySQL, with role-based access and CI on GitHub Actions." };

// Step 11: what each shipped project was built with (CONTENT.md). Skills are derived from this, so every skill shown has proof.
export const builtWith = [
  { name: "BVConnect", short: "BVC", stack: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "PostgreSQL"] },
  { name: "Global Trade Exchange", short: "GTE", stack: ["JavaScript", "HTML and CSS", "Node.js", "Express", "PostgreSQL", "Zod"] },
  { name: "Orbit", short: "Orbit", stack: ["React Native", "Expo", "TypeScript"] },
  { name: "Agro Trace ERP", short: "ERP", stack: ["React Native", "Node.js", "Express", "MySQL", "GitHub Actions"] },
];
export const layers = [
  { name: "Screens", note: "what people tap and read", skills: ["React Native", "Expo", "React", "TypeScript", "JavaScript", "HTML and CSS"] },
  { name: "Servers", note: "the logic and the rules", skills: ["Node.js", "Express", "REST APIs", "Zod"] },
  { name: "Data", note: "where it's kept", skills: ["PostgreSQL", "MySQL", "SQL"] },
  { name: "Shipping", note: "how it gets out", skills: ["Git", "GitHub Actions", "Postman", "App Store and Google Play"] },
];

// Step 12: case-study pages. Only facts from CONTENT.md; fields with nothing to say are left out.
export type Case = {
  slug: string; title: string; description: string; name: string; line: string; kind: "Mobile app" | "Web app"; status?: string;
  role: string; stack: string[]; problem?: string; built: string; note?: string;
  cover?: string; screens?: string[]; demo?: string; links?: { href: string; label: string }[];
};
export const cases: Case[] = [
  {
    slug: "bvconnect", title: "BVConnect: event networking app | Atiksh Prasad",
    description: "How I built BVConnect, an event networking app and its backend, live on the App Store and Google Play. React Native, Express and PostgreSQL.",
    name: "BVConnect", kind: "Mobile app",
    line: "An event networking app and its backend, built for Brand Vista, a consulting company",
    status: "Live on the App Store and Google Play",
    role: "Developer: mobile app and backend",
    stack: ["React Native", "Expo", "TypeScript", "Express 5", "PostgreSQL"],
    problem: "Keep the people met at business events connected: registration, schedules, meeting requests and direct messages in one app.",
    built: "Email one-time-code sign-in, organiser approvals, and reporting and blocking tools, with automated API tests.",
    screens: ["/work/bvconnect-events.jpg", "/work/bvconnect-agenda.jpg"],
    links: [{ href: "https://apps.apple.com/app/id6843599298", label: "App Store" }, { href: "https://play.google.com/store/apps/details?id=com.brandvistaconsulting.bvconnect", label: "Google Play" }],
  },
  {
    slug: "global-trade-exchange", title: "Global Trade Exchange: B2B marketplace | Atiksh Prasad",
    description: "How I built a B2B import and export marketplace with sealed bidding, trust scores and route costing. Node.js, PostgreSQL and Zod, with a live demo.",
    name: "Global Trade Exchange", kind: "Web app",
    line: "A B2B import and export marketplace connecting India with five African and South Asian markets",
    role: "Developer: web app and backend",
    stack: ["Node.js", "Express 5", "PostgreSQL", "Zod", "HTML, CSS and JavaScript"],
    problem: "Find a trading partner, run a sealed tender, cost the route door to door and keep the paperwork and trust checks in one place.",
    built: "Sealed bidding enforced on the server, explainable trust scores and an escrow step ledger.",
    note: "It records confirmations; no money moves.",
    cover: "/work/global-trade-exchange-cover.jpg", demo: "/demos/global-trade-exchange/index.html",
  },
  {
    slug: "orbit", title: "Orbit: student productivity app | Atiksh Prasad",
    description: "How I designed and built Orbit, a student app for schedules, tasks and focus sessions, on my own. React Native, Expo and TypeScript, with a live demo.",
    name: "Orbit", kind: "Mobile app",
    line: "A student productivity app: academic scheduling, tasks and focused work sessions",
    role: "Sole developer: product architecture, frontend and user experience design",
    stack: ["React Native", "Expo", "TypeScript"],
    built: "Academic scheduling, tasks and focus sessions in one app, designed and built alone.",
    cover: "/work/orbit-cover.jpg", demo: "/demos/orbit/index.html",
  },
];

// The CV page (/resume) and public/resume.pdf (made from scripts/cv.html) list the same things; change both. No phone number or home city, on purpose.
export const resume = {
  summary: "Computer Science undergraduate focused on full-stack and mobile application development. Experienced in building production-ready applications from architecture to deployment through startup internships and independent projects. Skilled in React Native, React, Node.js, Express.js, MySQL, API integration, and developing scalable user-focused software solutions.",
  skills: [
    ["Languages", "JavaScript, TypeScript, Python, Java (basic), C and C++ (basic)"],
    ["Frontend", "React, React Native, Expo, HTML, CSS"],
    ["Backend", "Node.js, Express.js, REST APIs"],
    ["Database", "PostgreSQL, MySQL, SQL"],
    ["Tools", "Git, GitHub, GitHub Actions, Postman"],
    ["Concepts", "Full-stack development, database design, authentication, RBAC, CI/CD, API integration"],
  ],
  experience: [
    {
      role: "Software Development Intern", org: "Agro Trace", when: "Dec 2025 – Jul 2026",
      points: [
        "Built the first production version of a farm ERP app from the ground up as the primary developer: the React Native frontend, Node.js and Express backend, MySQL database and API layer.",
        "Developed the core modules: staff, inventory, farm operations, dashboards and file management, with authentication and role-based access control.",
        "Designed the database structures and backend workflows, and integrated complete features across a large multi-module mobile app.",
        "Worked directly with farm users to gather requirements, run demonstrations, validate workflows and improve features from real-world feedback.",
        "Supported deployment, then moved into DevOps, contributing to CI/CD workflows on GitHub Actions in a four-member team.",
      ],
    },
    {
      role: "Corporate Partnership Developer Intern", org: "Collab Junction", when: "Aug 2024 – Mar 2025",
      points: [
        "Worked with startup teams to develop corporate partnerships and keep communication going with external stakeholders.",
        "Supported partnership discussions and outreach involving organisations including ASUS and Deloitte.",
        "Managed professional communication, follow-ups and relationship tracking across several partner conversations.",
        "Helped with social media initiatives and promotional content.",
      ],
    },
  ],
  projects: [
    { name: "BVConnect", slug: "bvconnect", line: "Event networking app and backend, live on the App Store and Google Play", stack: "React Native, Expo, TypeScript, Express 5, PostgreSQL",
      points: ["Built the mobile app and its backend: event registration, schedules, meeting requests and direct messages in one app.", "Added email one-time-code sign-in, organiser approvals, and reporting and blocking tools, covered by automated API tests."] },
    { name: "Global Trade Exchange", slug: "global-trade-exchange", line: "B2B import and export marketplace", stack: "Node.js, Express 5, PostgreSQL, Zod, HTML, CSS and JavaScript",
      points: ["Built a marketplace connecting India with five African and South Asian markets: partner search, sealed tenders, door-to-door route costing, paperwork and trust checks.", "Enforced sealed bidding on the server, with explainable trust scores and an escrow step ledger that records confirmations (no money moves)."] },
    { name: "Orbit", slug: "orbit", line: "Personalised student productivity platform", stack: "React Native, Expo, TypeScript",
      points: ["Designed and built a student productivity app on my own, combining academic scheduling, task management and focused work sessions.", "Owned the whole product architecture, frontend and user experience design as the sole developer."] },
    { name: "Finance Tracker", line: "Mobile app for stock and mutual fund investments", stack: "React Native, Expo, TypeScript",
      points: ["Built on my own: tracks stocks and mutual funds across several portfolios, with average cost and realised and unrealised profit in one place.", "Buys and sells keep a running average cost, monthly SIPs fill in their past purchases from historical prices, and prices refresh from public market data."] },
    { name: "AI Calorie Tracker", line: "Full-stack web application", stack: "",
      points: ["Built and deployed an AI calorie tracker that uses the Gemini API for food analysis and nutrition insights.", "Built the whole workflow: frontend, backend, database and the AI service calls.", "Deployed to production on Render."] },
    { name: "Neurosphere", line: "Mental health detection prototype · technical lead", stack: "",
      points: ["Led the technical development of a four-member hackathon project, owning architecture decisions and integration.", "Built app components and integrated a Python machine-learning workflow using experimental datasets."] },
  ] as { name: string; slug?: string; line: string; stack: string; points: string[] }[],
  campus: [
    "Social Media and Marketing Co-Lead, GDGC VIT Bhopal",
    "Panel Admin (club lead), AI Club, VIT Bhopal",
    "Public Relations and Outreach Team Lead, GSoC Innovators Club",
  ],
  education: { degree: "B.Tech in Computer Science and Engineering (Core)", school: "VIT Bhopal University", when: "2024 – 2028", grade: "CGPA 8.34" },
};
