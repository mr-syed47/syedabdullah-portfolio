// ============================================================================
// ALL SITE CONTENT LIVES HERE. Edit text, links, stats, images and skills in this file.
// Placeholder images live in src/assets/placeholders/ — replace the file (same name)
// or point the import below at a new file. Empty strings hide links/buttons.
// ============================================================================
import photo from "../assets/syed-abdullah-dark.png";
import pharmaShot from "../assets/placeholders/pharma-dashboard.jpg"; // PLACEHOLDER mock UI
import restaurantShot from "../assets/placeholders/restaurant-dashboard.jpg"; // PLACEHOLDER mock UI
import noortelShot from "../assets/projects/noortel-website.jpg"; // approved design preview
import nayelShot from "../assets/projects/nayel-website.jpg"; // live site screenshot (Dec 2026)
import studioCover from "../assets/placeholders/studio-cover.jpg"; // PLACEHOLDER generated
import thFilm from "../assets/placeholders/showcase-ai-film.jpg";
import thAd from "../assets/placeholders/showcase-ai-ad.jpg";
import thAnim from "../assets/placeholders/showcase-ai-animation.jpg";
import thAvatar from "../assets/placeholders/showcase-ai-avatar.jpg";
import thPromo from "../assets/placeholders/showcase-ai-promo.jpg";

export const site = {
  title: "Syed Abdullah — Full-Stack Developer & AI Developer",
  description: "Portfolio of Syed Abdullah, Full-Stack Developer & AI Developer building intelligent software, AI agents and creative digital experiences with C#, ASP.NET Core, React and PostgreSQL.",
};

export const profile = {
  name: "Syed Abdullah",
  firstName: "Syed",
  title: "Full-Stack Developer & AI Developer",
  tagline: "Building Intelligent Software, AI Agents & Creative Digital Experiences.",
  altTagline: "Turning Ideas into Intelligent Applications with Code and AI.",
  brandMessage: "Building Modern Software. Creating Intelligent AI Solutions. Bringing Ideas to Life.",
  intro: "Full-Stack Developer, AI Developer and BS Artificial Intelligence student with 3+ years of experience — building web applications, business systems, REST APIs, AI agents, voice assistants and AI avatars.",
  badge: "Open to new opportunities",
  photo,
  photoAlt: "Portrait of Syed Abdullah",
  org: { name: "Nayel Solutions", url: "https://nayelsolutions.com" },
};

export const socials = {
  github: "https://github.com/mr-syed47",
  linkedin: "https://www.linkedin.com/in/syedata-abdullah/",
  youtube: "https://www.youtube.com/@aibdullah",
  emails: ["abdullah.dev@gmail.com", "mr.syyed@gmail.com"],
};

export const about = {
  paragraphs: [
    "I'm Syed Abdullah, a Full-Stack Developer and Artificial Intelligence enthusiast with over 3 years of experience in software development and emerging AI technologies.",
    "I specialize in building modern web applications, scalable backend systems, business management solutions and responsive user interfaces using C#, ASP.NET Core, React, JavaScript, TypeScript and PostgreSQL.",
    "Beyond traditional software development, I explore AI agents, AI voice assistants, conversational AI, AI avatars and intelligent business automation — and I work in generative AI and creative production: AI-generated advertisements, cinematic films, animations, talking avatars and engaging visual content.",
    "I believe in combining software engineering with artificial intelligence to transform ideas into practical digital solutions.",
  ],
  // Editable stats — never add clients, revenue, users or satisfaction figures.
  stats: [
    { value: "3+", label: "Years Experience" },
    { value: "4+", label: "Software Projects" },
    { value: "26+", label: "Technologies & Tools" },
  ],
};

export const experience = [
  {
    org: "Nayel Solutions", url: "https://nayelsolutions.com", role: "Full-Stack Developer & AI Developer",
    period: "Currently Working", current: true, type: "Employment",
    points: [
      "Software development, full-stack applications, business websites and technology solutions.",
      "Frontend interfaces, backend APIs and database-driven applications, plus AI integrations and automation.",
      "Contributing to digital projects that combine modern web technologies with practical business requirements.",
    ],
    tags: ["React", "ASP.NET Core", "PostgreSQL", "AI Integrations"],
  },
  {
    org: "Firnas.tech", url: "", role: "AI & Software Development Intern",
    period: "Approx. 1 year", current: false, type: "Internship",
    points: [
      "Worked with Python, Data Science, Power BI and AI-related technologies.",
      "Explored agentic AI, intelligent automation, chatbot development and AI-powered knowledge-base assistants.",
      "Practical exposure to AI application development and modern automation workflows.",
    ],
    tags: ["Python", "Data Science", "Power BI", "Agentic AI"],
  },
  {
    org: "Independent Development & AI Work", url: "", role: "Independent projects",
    period: "Alongside organisational work", current: false, type: "Independent — not formal employment",
    points: [
      "Full-stack web applications, pharmacy and restaurant management systems, corporate business websites and backend APIs.",
      "AI agents and conversational assistants, AI voice agents and voice automation.",
      "AI avatars, creative video production, AI-generated advertisements and cinematic content.",
    ],
    tags: ["Full-Stack", "AI Agents", "Voice AI", "Generative AI"],
  },
];

// ---- Skills: 26 skills. KEYS = keyboard order (7 per row). Two accent keys (esc/enter) are decorative, not skills.
const L = (n) => `${import.meta.env.BASE_URL}assets/keyboard/logos/${n}.svg`;
const T = 1.5; // iconScale for text keycaps
export const KEYS = [
  { name: "esc", label: "esc", decorative: true, color: "#26292e", icon: L("esc"), iconScale: 1.2 },
  { name: "csharp", label: "C#", shortDescription: "Strongly-typed back-end development", color: "#6a2c8c", icon: L("csharp") },
  { name: "javascript", label: "JavaScript", shortDescription: "Modern JavaScript for interactive web apps", color: "#f0d32a", icon: L("javascript") },
  { name: "typescript", label: "TypeScript", shortDescription: "Typed, safer front-end code", color: "#3178c6", icon: L("typescript") },
  { name: "react", label: "React.js", shortDescription: "Component-driven user interfaces", color: "#0e7fa6", icon: L("react") },
  { name: "jsx", label: "JSX", shortDescription: "Declarative UI markup for React", color: "#0b5f7c", icon: L("jsx"), iconScale: 1.35 },
  { name: "tsx", label: "TSX", shortDescription: "Type-safe React components", color: "#25609e", icon: L("tsx"), iconScale: 1.35 },
  { name: "html5", label: "HTML5", shortDescription: "Semantic, accessible markup", color: "#e34f26", icon: L("html5") },
  { name: "css3", label: "CSS3", shortDescription: "Responsive layouts and styling", color: "#1572b6", icon: L("css3") },
  { name: "dotnet", label: "ASP.NET Core", shortDescription: "Web APIs and scalable back-end systems", color: "#512bd4", icon: L("dotnet") },
  { name: "webapis", label: "Web APIs", shortDescription: "Back-end endpoints that power web apps", color: "#3a4a63", icon: L("webapis"), iconScale: T },
  { name: "rest", label: "REST APIs", shortDescription: "Clean, well-structured API design", color: "#3a4250", icon: L("rest"), iconScale: T },
  { name: "postgresql", label: "PostgreSQL", shortDescription: "Relational databases for business systems", color: "#336791", icon: L("postgresql") },
  { name: "supabase", label: "Supabase", shortDescription: "Postgres back-end, auth and storage", color: "#3ecf8e", icon: L("supabase") },
  { name: "dapper", label: "Dapper", shortDescription: "Lightweight data access in .NET", color: "#1f6f8b", icon: L("dapper"), iconScale: T },
  { name: "python", label: "Python", shortDescription: "AI, data science and automation", color: "#3776ab", icon: L("python") },
  { name: "cplusplus", label: "C++", shortDescription: "Programming fundamentals and problem solving", color: "#00599c", icon: L("cplusplus") },
  { name: "ml", label: "Machine Learning", shortDescription: "Models and data-driven features", color: "#7c3a5e", icon: L("ml"), iconScale: T },
  { name: "openai", label: "OpenAI API", shortDescription: "GPT-powered agents and integrations", color: "#e9e9e9", icon: L("openai") },
  { name: "gemini", label: "Google Gemini API", shortDescription: "Gemini-powered AI features", color: "#4a63e7", icon: L("gemini") },
  { name: "claude", label: "Claude AI", shortDescription: "Claude-powered assistants and workflows", color: "#d97757", icon: L("claude") },
  { name: "cloudflare", label: "Cloudflare", shortDescription: "DNS, hosting and edge delivery", color: "#f38020", icon: L("cloudflare") },
  { name: "aiagents", label: "AI Agents", shortDescription: "Agentic workflows and intelligent assistants", color: "#0f766e", icon: L("aiagents"), iconScale: T },
  { name: "aiautomation", label: "AI Automation", shortDescription: "Automating business workflows with AI", color: "#11756a", icon: L("aiautomation"), iconScale: T },
  { name: "erp", label: "ERP Systems", shortDescription: "Business management and operations software", color: "#4b5563", icon: L("erp"), iconScale: T },
  { name: "genai", label: "Generative AI", shortDescription: "AI-generated visuals, video and content", color: "#9a3b6b", icon: L("genai"), iconScale: T },
  { name: "aivideo", label: "AI Video Production", shortDescription: "Cinematic AI films, ads and animations", color: "#b4442f", icon: L("aivideo"), iconScale: T },
  { name: "enter", label: "enter", decorative: true, color: "#26292e", icon: L("enter"), iconScale: 1.2 },
];

export const SKILL_GROUPS = [
  { title: "Programming & Frontend", items: ["C#", "JavaScript", "TypeScript", "React.js", "JSX", "TSX", "HTML5", "CSS3"] },
  { title: "Backend & Database", items: ["ASP.NET Core", "Web APIs", "REST APIs", "PostgreSQL", "Supabase", "Dapper"] },
  { title: "AI & Programming", items: ["Python", "C++", "Machine Learning", "OpenAI API", "Google Gemini API", "Claude AI"] },
  { title: "Cloud, Business Systems & AI", items: ["Cloudflare", "AI Agents", "AI Automation", "ERP Systems", "Generative AI", "AI Video Production"] },
];

// ---- Projects. live/github: "" hides the button. liveNote shows a small label instead.
export const projects = [
  {
    title: "Pharma Master", subtitle: "Pharmacy Management System", category: "Full-Stack Development / ERP",
    description: "A full-stack pharmacy management system for pharmacy operations, medicines, inventory, suppliers, stock management and business workflows — a modern frontend with a structured backend API and relational database.",
    tech: ["C#", "ASP.NET Core Web API", "React", "PostgreSQL", "Dapper", "REST APIs"],
    image: pharmaShot, imageNote: "Placeholder preview", live: "", github: "",
  },
  {
    title: "Restaurant Management System", subtitle: "", category: "Software Development",
    description: "Restaurant management software designed to support restaurant operations, management workflows and business processes. Features and screenshots will be added soon.",
    tech: ["Software Development"],
    image: restaurantShot, imageNote: "Placeholder preview", live: "", github: "",
  },
  {
    title: "Noor Tel Pvt. Ltd.", subtitle: "Corporate Website", category: "Full-Stack Web Development",
    description: "A corporate website for a telecom and technology solutions company: a public-facing website, an admin panel, backend APIs and content management so administrators can manage website content.",
    tech: ["React", "ASP.NET Core Web API", "REST APIs", "Database Technologies"],
    image: noortelShot, imageNote: "", live: "", liveNote: "Coming soon", github: "",
  },
  {
    title: "Nayel Solutions", subtitle: "Corporate Website", category: "Web Development",
    description: "A professional corporate website for a software development, IT services and technology training company — presenting its services, business solutions, company information and training offerings.",
    tech: ["Web Development"],
    image: nayelShot, imageNote: "", live: "https://nayelsolutions.com", github: "",
  },
  {
    title: "AI Creative Studio", subtitle: "Creative AI Production", category: "Generative AI / Creative Production",
    description: "A creative showcase of AI-powered production: cinematic films, advertisements and promotional videos, animations, filmmaking and storytelling, creative visuals and social content, and AI video production workflows.",
    tech: ["Generative AI", "AI Video Production", "AI Filmmaking", "AI Animation"],
    image: studioCover, imageNote: "Placeholder visual", live: "", github: "", link: "#showcase", linkLabel: "View showcase", wide: true,
  },
];

export const capabilities = [
  { key: "agents", title: "AI Agents & Intelligent Automation", icon: "agents", accent: "#34d399",
    command: "agent.run(workflow)",
    items: ["AI agent development", "Agentic AI workflows", "AI-powered business automation", "OpenAI, Gemini & Claude integrations", "AI-powered chatbots", "Knowledge-base assistants", "Intelligent workflow automation"] },
  { key: "voice", title: "AI Voice Agents", icon: "voice", accent: "#60a5fa",
    command: "voice.answer(call)",
    items: ["AI voice agent development", "AI virtual receptionists", "Conversational voice assistants", "Inbound calling automation", "Outbound calling workflows", "AI-powered customer interaction", "Voice-based business automation"] },
  { key: "avatars", title: "AI Avatars", icon: "avatars", accent: "#f472b6",
    command: "avatar.present(script)",
    items: ["AI avatar creation", "Talking AI avatars", "AI-generated virtual presenters", "Digital spokesperson videos", "AI avatar-based advertisements", "AI-powered presentation videos"] },
  { key: "genai", title: "Generative AI & Video Production", icon: "film", accent: "#fbbf24",
    command: "studio.render(story)",
    items: ["AI-generated cinematic videos", "AI filmmaking & storytelling", "AI advertisements", "AI promotional videos", "AI animations", "Motion visuals", "AI-powered creative production"] },
];

export const education = {
  degree: "Bachelor of Science in Artificial Intelligence (BS AI)",
  institute: "Sarhad University of Science and Information Technology (SUIT)",
  status: "Currently Studying",
};

export const certifications = [
  // image: "" shows a clean placeholder slot. Add the real certificate image when available.
  { title: "NVIDIA AI Agent Course", issuer: "NVIDIA", status: "Completed", image: "" },
];

// ---- Creative Showcase. href "#" = placeholder; replace with YouTube/Drive links.
export const showcase = [
  { title: "AI Cinematic Short Film", type: "AI-generated video", thumb: thFilm, href: "#" },
  { title: "Product Advertisement", type: "AI advertisement", thumb: thAd, href: "#" },
  { title: "Animated Story", type: "AI animation", thumb: thAnim, href: "#" },
  { title: "Talking AI Presenter", type: "AI avatar content", thumb: thAvatar, href: "#" },
  { title: "Promo Video", type: "Cinematic / promotional", thumb: thPromo, href: "#" },
];

export const contact = {
  heading: "Let's build something intelligent",
  text: "Have a project, a role or an idea that needs software and AI? I'm always interested in hearing about it.",
};

export const nav = [
  { label: "About", href: "#about" }, { label: "Experience", href: "#experience" }, { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" }, { label: "AI", href: "#ai" }, { label: "Contact", href: "#contact" },
];
