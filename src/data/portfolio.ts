export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const assetPath = (path: string) => `${BASE_PATH}${path}`;

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  accent: string;
  accentSoft: string;
  inkOnAccent: string;
  metricLabel: string;
  metricValue: string;
  image: string;
  repoUrl: string;
  liveUrl: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  badge: string;
  summary: string;
  highlights: string[];
  accent: string;
}

export interface SkillItem {
  name: string;
  note?: string;
  logo?: string;
  lightBg?: boolean;
  short?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  index: string;
  accent: string;
  description: string;
  items: SkillItem[];
}

export const PROFILE = {
  name: "Khorn Chitra",
  firstName: "Khorn",
  lastName: "Chitra",
  monogram: "KC",
  avatar: assetPath("/images/khorn-chitra-portrait.jpg"),
  logoAvatar: assetPath("/images/profile-logo.png"),
  role: "Creative Web Developer & Aspiring Software Engineer",
  tagline: "Engineering interactive web stories with craft, motion, and clarity.",
  location: "Cambodia",
  university: "National University of Cheasim Kamchaymear (NUCK)",
  major: "IT / Computer Science",
  studyYear: "Current Student · Year TBD", // Update with your study year later
  ambition: "Future Master's Degree · Software Engineering & Creative Tech",
  availability: "Open for creative web projects & collaborations",
  aboutShort:
    "I'm an IT student and aspiring Creative Web Developer from Cambodia who combines strong programming fundamentals in C, C++, and C# with modern web architecture, motion design, and AI-assisted workflows.",
  aboutLong: [
    "My work sits at the intersection of software engineering and editorial motion design. I study how premium interactive sites choreograph scroll, typography, and 3D space—then engineer real applications from the ground up.",
    "Beyond the browser, my hands-on background in IT Support (Microsoft SharePoint Online at GIST Solutions) and Warehouse Management Systems (GORICH SINGAPORE MANAGEMENT CO.,LTD) taught me how real operations depend on clear interfaces, reliable data, and thoughtful systems.",
  ],
  // Update your real links here whenever you're ready
  links: {
    email: "mailto:khornchitra@gmail.com",
    emailDisplay: "khornchitra@gmail.com",
    github: "https://github.com/TraFederline",
    githubDisplay: "github.com/TraFederline",
    linkedin: "https://www.linkedin.com/in/khorn-chitra-507259444",
    linkedinDisplay: "linkedin.com/in/khorn-chitra-507259444",
    telegram: "https://t.me/Chittra345",
    telegramDisplay: "t.me/Chittra345",
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "wms-smart-tracker",
    index: "01",
    title: "WMS Smart Tracker",
    subtitle: "Warehouse & Inventory Operations",
    year: "2026",
    category: "Operations Software",
    summary:
      "End-to-end warehouse inbound and outbound tracking built from real logistics workflows—featuring SKU and barcode lookup, live stock visibility, and instant PDF operational reports.",
    highlights: [
      "Inbound & outbound movement logging",
      "SKU & barcode inventory management",
      "Automated PDF warehouse reporting",
    ],
    stack: ["TypeScript", "React", "Barcode / SKU", "PDF Export"],
    accent: "#7DA3BB",
    accentSoft: "#DCE7EE",
    inkOnAccent: "#16212A",
    metricLabel: "Workflow",
    metricValue: "Inbound · Outbound",
    image: assetPath("/images/wms-smart-tracker.jpg"),
    repoUrl: "#add-github-link",
    liveUrl: "#add-live-link",
  },
  {
    id: "nary-restaurant",
    index: "02",
    title: "Nary Restaurant",
    subtitle: "POS & Dining Operations Dashboard",
    year: "2026",
    category: "Full Dashboard",
    summary:
      "A comprehensive restaurant management interface unifying live table floor status, order ticketing, menu configuration, billing, and daily revenue reporting.",
    highlights: [
      "Table & active order management",
      "Menu editor, billing & checkout flow",
      "Operational reports & store settings",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Dashboard UI"],
    accent: "#DDAD95",
    accentSoft: "#F3E1D8",
    inkOnAccent: "#2A1B14",
    metricLabel: "Modules",
    metricValue: "5 Core Views",
    image: assetPath("/images/nary-restaurant.jpg"),
    repoUrl: "#add-github-link",
    liveUrl: "#add-live-link",
  },
  {
    id: "budget-tracker",
    index: "03",
    title: "Budget Tracker",
    subtitle: "Full-Stack Personal Finance App",
    year: "2026",
    category: "Full-Stack Web",
    summary:
      "Clean, responsive personal budget tracker pairing a fast React + Vite TypeScript frontend with an Express backend to track cash flow, categories, and monthly targets.",
    highlights: [
      "Income & expense category tracking",
      "Express REST API & structured state",
      "Instant visual balance summaries",
    ],
    stack: ["React", "Vite", "TypeScript", "Express.js"],
    accent: "#B0AEC6",
    accentSoft: "#E4E3EE",
    inkOnAccent: "#1D1B2A",
    metricLabel: "Architecture",
    metricValue: "React + Express",
    image: assetPath("/images/budget-tracker.jpg"),
    repoUrl: "#add-github-link",
    liveUrl: "#add-live-link",
  },
  {
    id: "trafederline-blog",
    index: "04",
    title: "TraFederline Blog",
    subtitle: "Editorial Journal & Reading Concept",
    year: "2025",
    category: "Editorial UI",
    summary:
      "A personal publishing concept focused on crisp typographic hierarchy, smooth AOS scroll reveals, and an intentional dark/light reading experience.",
    highlights: [
      "Scroll-choreographed AOS reveals",
      "Accessible dark & light reading modes",
      "Responsive editorial article grid",
    ],
    stack: ["HTML5", "Tailwind CSS", "AOS", "Dark Mode"],
    accent: "#9EB7A8",
    accentSoft: "#DEE8E2",
    inkOnAccent: "#17241D",
    metricLabel: "Focus",
    metricValue: "Editorial & Motion",
    image: assetPath("/images/trafederline-blog.jpg"),
    repoUrl: "#add-github-link",
    liveUrl: "#add-live-link",
  },
  {
    id: "personal-portfolio-v1",
    index: "05",
    title: "Portfolio Archive v1",
    subtitle: "Interactive Showcase & Lightbox",
    year: "2026",
    category: "Personal Brand",
    summary:
      "My earlier multi-section portfolio featuring typing hero animations, interactive project filtering, dark/light theme switching, and a certificate lightbox viewer.",
    highlights: [
      "Interactive project category filtering",
      "Certificate lightbox & timeline",
      "Scroll reveals & theme persistence",
    ],
    stack: ["Next.js", "Tailwind CSS", "Motion", "UI/UX"],
    accent: "#D8B68A",
    accentSoft: "#EFE4D3",
    inkOnAccent: "#291F12",
    metricLabel: "Sections",
    metricValue: "6 Interactive Views",
    image: assetPath("/images/portfolio-v1.jpg"),
    repoUrl: "#add-github-link",
    liveUrl: "#add-live-link",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "gist-solutions",
    period: "IT Support & M365",
    role: "IT Support — Microsoft SharePoint Online",
    company: "GIST Solutions",
    location: "Cambodia",
    badge: "Enterprise Systems",
    summary:
      "Supported Microsoft 365 collaboration workflows and structured SharePoint Online environments for teams, culminating in a formal SharePoint Training Completion Report.",
    highlights: [
      "Configured SharePoint sites, permission groups, document libraries & lists",
      "Built structured internal pages and modern web parts",
      "Authored clear IT training documentation & completion reporting",
    ],
    accent: "#7DA3BB",
  },
  {
    id: "lotus-green-team",
    period: "Operations & WMS",
    role: "Warehouse & WMS Operations",
    company: "GORICH SINGAPORE MANAGEMENT CO.,LTD",
    location: "Cambodia",
    badge: "2× Inventory Competition Winner",
    summary:
      "Managed real-world warehouse flows and inventory accuracy—giving me firsthand domain insight that directly inspired my WMS Smart Tracker software.",
    highlights: [
      "Executed inbound/outbound logistics, SKU & barcode inventory control",
      "Handled MR, PR, PO, GRN, supplier quotations & stock reporting",
      "Competed in company inventory accuracy competitions — won twice",
    ],
    accent: "#DDAD95",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "core-languages",
    index: "01",
    label: "Core Programming",
    accent: "#DDAD95",
    description: "Systems foundations, OOP, algorithms & type-safe web engineering",
    items: [
      {
        name: "C",
        note: "Advanced",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg",
        short: "C",
      },
      {
        name: "C++",
        note: "Advanced",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
        short: "C++",
      },
      {
        name: "C#",
        note: "Advanced",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
        short: "C#",
      },
      {
        name: "TypeScript",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
        short: "TS",
      },
      {
        name: "JavaScript",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
        short: "JS",
      },
      {
        name: "Python",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
        short: "PY",
      },
      {
        name: "Java",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
        short: "JV",
      },
    ],
  },
  {
    id: "frontend-motion",
    index: "02",
    label: "Frontend & Motion",
    accent: "#7DA3BB",
    description: "Editorial interfaces, scroll choreography & real-time WebGL",
    items: [
      {
        name: "Next.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
        lightBg: true,
        short: "NX",
      },
      {
        name: "React",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
        short: "RE",
      },
      {
        name: "Tailwind CSS",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
        short: "TW",
      },
      {
        name: "GSAP",
        logo: "https://cdn.simpleicons.org/greensock/88CE02",
        short: "GS",
      },
      {
        name: "Three.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg",
        lightBg: true,
        short: "3D",
      },
      {
        name: "Framer Motion",
        logo: "https://cdn.simpleicons.org/framer/0099FF",
        short: "FM",
      },
      {
        name: "Vite",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg",
        short: "VT",
      },
      {
        name: "Lenis",
        logo: assetPath("/images/lenis-logo.svg"),
        short: "LN",
      },
    ],
  },
  {
    id: "backend-data",
    index: "03",
    label: "Backend & Data",
    accent: "#B0AEC6",
    description: "APIs, relational databases, cloud backends & deployment",
    items: [
      {
        name: "Node.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
        short: "ND",
      },
      {
        name: "Express.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
        lightBg: true,
        short: "EX",
      },
      {
        name: "SQL Server",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg",
        lightBg: true,
        short: "SQL",
      },
      {
        name: "Supabase",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
        short: "SB",
      },
      {
        name: "Firebase",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg",
        short: "FB",
      },
      {
        name: "Git",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
        short: "GT",
      },
      {
        name: "GitHub",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
        lightBg: true,
        short: "GH",
      },
      {
        name: "Vercel",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
        lightBg: true,
        short: "VC",
      },
    ],
  },
  {
    id: "design-ai",
    index: "04",
    label: "Design & AI Craft",
    accent: "#9EB7A8",
    description: "Visual direction, motion graphics & agentic AI workflows",
    items: [
      {
        name: "Figma",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
        short: "FG",
      },
      {
        name: "Photoshop",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/photoshop/photoshop-original.svg",
        short: "PS",
      },
      {
        name: "Illustrator",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/illustrator/illustrator-original.svg",
        short: "AI",
      },
      {
        name: "Premiere Pro",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/premierepro/premierepro-original.svg",
        short: "PR",
      },
      {
        name: "Antigravity",
        logo: "https://cdn.simpleicons.org/googlegemini/A890D3",
        short: "AG",
      },
      {
        name: "AI Studio",
        logo: "https://cdn.simpleicons.org/google/4285F4",
        short: "GS",
      },
      {
        name: "Claude",
        logo: assetPath("/images/claude-logo.svg"),
        short: "CL",
      },
      {
        name: "ChatGPT",
        logo: assetPath("/images/chatgpt-logo.svg"),
        short: "GP",
      },
    ],
  },
];

export const MOTION_STUDIES = [
  { title: "Tidewell", focus: "Scroll choreography & pastel editorial flow", color: "#DDAD95" },
  { title: "Blendy", focus: "Directional product slider & layered depth", color: "#B0AEC6" },
  { title: "Jack", focus: "Magnetic portrait & sticky stacked cards", color: "#7DA3BB" },
  { title: "Stride", focus: "Travelling 3D Three.js product across sections", color: "#9EB7A8" },
  { title: "KALAPA", focus: "Scroll-scrubbed video & 3D state machine", color: "#D8B68A" },
  { title: "Embers Foundry", focus: "Cinematic camera-move viewport transitions", color: "#C5A3AE" },
];

export interface VideoReelItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tag: string;
  accent: string;
  src: string;
}

export const VIDEO_REELS: VideoReelItem[] = [
  {
    id: "reel-01",
    index: "01",
    title: "Folio Room",
    subtitle: "Interactive Portfolio Experience",
    tag: "Completed Build",
    accent: "#7DA3BB",
    src: assetPath("/videos/reel-01.mp4"),
  },
  {
    id: "reel-02",
    index: "02",
    title: "Motion Design Showcase",
    subtitle: "Scroll & Kinetic Typography",
    tag: "Completed Build",
    accent: "#DDAD95",
    src: assetPath("/videos/reel-02.mp4"),
  },
  {
    id: "reel-03",
    index: "03",
    title: "Juno Interactive",
    subtitle: "Creative Frontend & 3D Flow",
    tag: "Completed Build",
    accent: "#B0AEC6",
    src: assetPath("/videos/reel-03.mp4"),
  },
  {
    id: "reel-04",
    index: "04",
    title: "Vante Studio",
    subtitle: "Editorial Visual Storytelling",
    tag: "Completed Build",
    accent: "#9EB7A8",
    src: assetPath("/videos/reel-04.mp4"),
  },
];
