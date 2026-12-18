/**
 * Everything the one-page portfolio shows. Edit this file to change the site.
 */

export const profile = {
  name: "Mohamed Weli Jama",
  first: "Mohamed",
  last: "Weli Jama",
  short: "Mohaan",
  location: "Hargeisa, Somaliland",
  available: true,
  roles: ["Software Developer", "AI Builder", "Cybersecurity Learner", "Teacher", "Founder"],
  bio: "Self-taught full-stack developer from Somaliland. I build tools that people here use every day — an exam-preparation platform for students, a business app for small shops, and records systems for community work — and I teach what I learn.",
  tags: ["Web", "AI", "Security"],
  portrait: "/brand/mohamed-weli-jama.jpg",
  heroBackground: "/gallery/taiwan-presenting.jpg",
  cv: "/mohamed-weli-jama-cv.pdf",
  email: "mohwelijama@gmail.com",
  whatsapp: "https://wa.me/252637840256",
  whatsappDisplay: "+252 63 7840256",
  github: "https://github.com/Mohamed-45-kd",
  linkedin: "https://www.linkedin.com/in/moh-weli-jama-1b174433b/",
};

export const heroStats = [
  { value: "4,156", label: "ImtixaanHub downloads" },
  { value: "2nd", label: "Taiwan ICDF Code the Future" },
  { value: "Top 25", label: "NYLP AI Hackathon, of ~980" },
  { value: "130", label: "Children registered for school" },
];

/* ---------------- About ---------------- */

export const about = {
  title: "Solving the problems I grew up with",
  paragraphs: [
    "I first used a computer properly when I joined Pharo Sheikh Secondary School in 2022. Four years later I have shipped platforms that students and businesses in Somaliland use, won national and international competitions, and started a company.",
    "Most of what I build starts with a problem I saw myself: no past papers to study from before the national exam, children out of school because their families cannot pay, shops keeping their accounts in notebooks. I am now working towards information security and AI, so the systems we depend on here are also safe.",
  ],
  focus: [
    "Web platforms and management systems",
    "AI features with the Google Gemini API",
    "Cybersecurity and networking (Cisco, CCNA path)",
    "Teaching and training young people",
  ],
  mission: "My mission is to digitalize our country — one school, shop and organisation at a time.",
  vision: "A Somaliland where every student can prepare for exams online and every organisation's records are digital and secure.",
  languages: [
    { name: "Somali", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "Arabic", level: "Intermediate" },
  ],
};

export const timeline = [
  { year: "2022", title: "Joined Pharo Sheikh Secondary School", text: "Entrance exam 191/200 — the highest in Burao." },
  { year: "2023", title: "Tech-Innovation Award", text: "My first website, built through judged stages in the ICT & Media Society Club." },
  { year: "2024", title: "Head of ICT, ICT & Media Society Club", text: "Built the school's first digital exam and online club registration with my team." },
  { year: "2025", title: "1st place, World Science Day", text: "Led team ICT Warriors with Najma the Robot. IGCSE Maths and Biology: grade 8." },
  { year: "2026", title: "Graduated with A+", text: "National exam 934/1000, AS Mathematics A. Founded TechHub Solutions and ImtixaanHub." },
  { year: "Dec 2026", title: "2nd place, Taiwan ICDF Code the Future", text: "Also a Top 25 winner of the NYLP AI Hackathon and certified in Cisco Introduction to Cybersecurity." },
  { year: "2027", title: "University", text: "Planning to study computer science and AI with a focus on cybersecurity." },
];

/* ---------------- Skills ---------------- */

export type SkillDomain = { name: string; items: string[] };

export const skillDomains: SkillDomain[] = [
  { name: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"] },
  { name: "Backend & Data", items: ["Flask", "PostgreSQL", "Supabase", "Prisma", "REST APIs"] },
  { name: "AI", items: ["Google Gemini API", "Prompt engineering", "Information retrieval", "AI marking (Saxe)"] },
  { name: "Security & Networks", items: ["Cybersecurity basics", "Networking", "Cisco Packet Tracer", "Computer hardware"] },
  { name: "Cloud & Tools", items: ["AWS Lightsail", "Vercel", "Git & GitHub", "VS Code"] },
  { name: "Languages", items: ["Python", "C#", "C", "C++", "SQL"] },
  { name: "Design & Media", items: ["Canva", "Photoshop", "Illustrator", "Premiere Pro", "Video editing"] },
];

/** Counted from the lists in this file, so they stay correct when you edit them. */
export function getSkillStats(credentialCount: number) {
  const tools = new Set(skillDomains.flatMap((d) => d.items));
  return [
    { value: `${tools.size}`, label: "Tools & technologies" },
    { value: `${skillDomains.length}`, label: "Skill domains" },
    { value: `${credentialCount}`, label: "Certificates & awards" },
    { value: "2022", label: "Coding since" },
  ];
}

/* ---------------- Projects ---------------- */

export type ProjectCategory = "Web platform" | "Website" | "AI" | "Robotics";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  date: string;
  status: "Live" | "In development" | "Prototype";
  summary: string;
  features: string[];
  tech: string[];
  image?: string;
  live?: string;
  github?: string;
  highlight?: string;
};

export const projects: Project[] = [
  {
    slug: "imtixaanhub",
    title: "ImtixaanHub",
    category: "Web platform",
    date: "Jul 2026",
    status: "Live",
    summary: "Free exam preparation for Somaliland students: past papers, notes, practice questions and timed mock exams in one place.",
    features: ["148 past papers, 78 notes, 574 practice questions", "Admin review and publishing workflow", "Stamp on every downloaded page", "Runs on AWS"],
    tech: ["Web platform", "AWS"],
    image: "/work/imtixaanhub.jpg",
    live: "https://www.imtixaanhub.com",
    highlight: "4,156 downloads",
  },
  {
    slug: "hage-ai",
    title: "Hage AI",
    category: "AI",
    date: "2026",
    status: "Live",
    summary: "Business management for small shops: income and expenses, debt reminders, and Kaaliye AI, a chatbot that explains the profit in plain language.",
    features: ["Income & expense tracking", "Debt reminders", "Kaaliye AI chatbot (Gemini)", "Used by 2+ businesses"],
    tech: ["Google Gemini API", "Vercel"],
    live: "https://businessos-weld.vercel.app",
    highlight: "Powered by Gemini",
  },
  {
    slug: "saxe",
    title: "Saxe — AI Exam Marker",
    category: "AI",
    date: "Oct 2026",
    status: "Prototype",
    summary: "An AI tool that marks students' exam answers, built for the NYLP × AI Hackathon 2026.",
    features: ["Marks written exam answers", "Built in a 4-day hackathon", "Top 25 of ~980 registrations"],
    tech: ["AI"],
    image: "/work/saxe.jpg",
    github: "https://github.com/Mohamed-45-kd/AI-Marking-Exam",
    highlight: "Top 25 winner",
  },
  {
    slug: "burao-volunteers",
    title: "Burao Volunteers System",
    category: "Web platform",
    date: "2026",
    status: "Live",
    summary: "Records system for children whose school costs Burao Volunteers covers, built from our door-to-door surveys in four villages.",
    features: ["130 students registered", "121 expenses covered", "Role-based access", "Bilingual"],
    tech: ["React", "TypeScript"],
    image: "/work/burao-dashboard.jpg",
    live: "https://burco-volunteers.vercel.app",
    highlight: "130 students",
  },
  {
    slug: "najma",
    title: "Najma the Robot",
    category: "Robotics",
    date: "Nov 2025",
    status: "Prototype",
    summary: "A Python robot that answers questions about our school using information retrieval. Won 1st place at World Science Day.",
    features: ["Question answering about the school", "Eye-tracking & hand-gesture experiments", "Six-person team I led"],
    tech: ["Python"],
    image: "/work/najma.jpg",
    github: "https://github.com/Mohamed-45-kd/Najma-The-Robot",
    highlight: "1st place",
  },
  {
    slug: "macallin-diyaarshe",
    title: "Macallin Diyaarshe Academy",
    category: "Web platform",
    date: "2026",
    status: "In development",
    summary: "Connects teachers, schools and parents: schools find qualified teachers, parents find tutors and Quran teachers.",
    features: ["Six user roles", "Teacher registration with CVs", "Online teacher exams", "Hashed passwords, role-based access"],
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    live: "https://macallindiyaarshe.vercel.app",
  },
  {
    slug: "kaabe",
    title: "Kaabe School Management",
    category: "Web platform",
    date: "2026",
    status: "In development",
    summary: "A multi-tenant school management platform for students, staff, attendance, fees and exams.",
    features: ["Multi-school (multi-tenant)", "Attendance, fees and exams", "Role-based workflows"],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    github: "https://github.com/Mohamed-45-kd/kaabeschoolsystem",
  },
  {
    slug: "buswhere",
    title: "BusWhere",
    category: "Web platform",
    date: "2026",
    status: "Prototype",
    summary: "Shows riders the nearest bus to their location, so nobody waits without knowing where the bus is. Built with teacher Abdulaziiz Allem.",
    features: ["Nearest-bus finder", "Rider and driver views"],
    tech: ["Web app"],
    live: "https://buswherefive.vercel.app",
    github: "https://github.com/Mohamed-45-kd/buswhere",
  },
  {
    slug: "warsan",
    title: "Warsan Bookshop",
    category: "Website",
    date: "2026",
    status: "Live",
    summary: "A trilingual online bookshop where readers browse and order books in the language they read in.",
    features: ["Three languages", "Book ordering"],
    tech: ["Next.js", "Supabase"],
    image: "/work/warsan.jpg",
  },
  {
    slug: "techhub",
    title: "TechHub Solutions",
    category: "Website",
    date: "Feb 2026",
    status: "Live",
    summary: "My company's website. TechHub builds digital systems for schools and entrepreneurs and was selected for the Ambaqaad accelerator.",
    features: ["Company site", "Ambaqaad accelerator (ILO SIYB)"],
    tech: ["Next.js"],
    live: "https://techhubsolutions.vercel.app",
  },
];

/* ---------------- Services ---------------- */

export type Service = { title: string; category: "Build" | "AI" | "Teach & Design"; time: string; points: string[]; tech: string[] };

export const services: Service[] = [
  { title: "Web applications", category: "Build", time: "2–6 weeks", points: ["Dashboards and portals", "User accounts and roles", "Deployed and maintained"], tech: ["Next.js", "React", "PostgreSQL"] },
  { title: "School & management systems", category: "Build", time: "3–8 weeks", points: ["Students, staff, fees, exams", "Replace paper registers", "Reports you can check"], tech: ["Next.js", "Supabase"] },
  { title: "Business websites", category: "Build", time: "1–2 weeks", points: ["Fast, mobile-first pages", "Your own domain", "Easy to update"], tech: ["Next.js", "Vercel"] },
  { title: "AI features", category: "AI", time: "1–3 weeks", points: ["Chatbots that know your data", "Summaries and reports", "Marking and grading tools"], tech: ["Gemini API", "Python"] },
  { title: "Training & tutoring", category: "Teach & Design", time: "Ongoing", points: ["Coding and networking lessons", "IGCSE tutoring", "Hardware basics"], tech: ["Python", "JavaScript"] },
  { title: "Design & media", category: "Teach & Design", time: "Days", points: ["Certificates and billboards", "Social media designs", "Short videos and animation"], tech: ["Canva", "Photoshop", "Premiere Pro"] },
];

/* ---------------- Experience ---------------- */

export type Experience = { title: string; org: string; when: string; kind: "Work" | "Volunteer" | "Competition"; text: string };

export const experience: Experience[] = [
  { title: "Intern", org: "SONYO (Somaliland National Youth Organization)", when: "Nov 2026 – now", kind: "Work", text: "Working alongside NGOs such as SOS and ActionAid on programmes for young people." },
  { title: "Founder & CEO", org: "TechHub Solutions", when: "Feb 2026 – now", kind: "Work", text: "Digital systems for schools and entrepreneurs; selected for the Ambaqaad SME accelerator." },
  { title: "English Teacher, Grades 1–4", org: "Jiil Al-Jadiid Primary School", when: "Sep 2026 – now", kind: "Work", text: "Teaching English vocabulary and reading to young learners." },
  { title: "Mathematics Teacher", org: "Oxford Primary School", when: "Aug – Sep 2026", kind: "Work", text: "Taught mathematics to primary classes." },
  { title: "Head of ICT, Education Department", org: "Burao Volunteers", when: "2026", kind: "Volunteer", text: "Designed the records system; 130 students registered and 121 expenses covered across four villages." },
  { title: "Social Studies Teacher", org: "IFTIIN Primary School, Burao", when: "2025", kind: "Volunteer", text: "Volunteer teaching, including lessons on rotation and revolution." },
  { title: "Head of ICT → Vice-Chairman", org: "ICT & Media Society Club, Pharo Sheikh", when: "2024 – 2026", kind: "Volunteer", text: "Led the team behind the school's first digital exam and online registration for 5 clubs." },
  { title: "2nd place — Code the Future", org: "Taiwan ICDF", when: "Dec 2026", kind: "Competition", text: "Debugged and built features in a hospital information system in C# and JavaScript." },
  { title: "Top 25 winner — NYLP × AI Hackathon", org: "NYLP", when: "Oct 2026", kind: "Competition", text: "Saxe, an AI exam marker, selected from ~980 registrations." },
  { title: "Delegate of Poland — Model UN", org: "National Diplomacy Week, Hargeisa", when: "Nov 2026", kind: "Competition", text: "Presented Poland's position and voted on resolutions." },
  { title: "1st place — World Science Day", org: "Pharo Sheikh", when: "Nov 2025", kind: "Competition", text: "Team leader of ICT Warriors with Najma the Robot." },
];

export const credentials = [
  { title: "Introduction to Cybersecurity", org: "Cisco Networking Academy", when: "Nov 2026", tag: "Cybersecurity" },
  { title: "Generative AI: From Prompts to Partnership", org: "LinkedIn Learning", when: "Nov 2026", tag: "AI" },
  { title: "Certificate of Achievement — 2nd place", org: "Taiwan ICDF", when: "Dec 2026", tag: "Competition" },
  { title: "Top 25 Winner — NYLP × AI Hackathon", org: "NYLP", when: "Oct 2026", tag: "Competition" },
  { title: "ILO SIYB — 6 modules (Ambaqaad)", org: "Telesom Academy & ILO", when: "2026", tag: "Business" },
  { title: "Certificate of Participation — Model UN", org: "SOYAC", when: "Nov 2026", tag: "Diplomacy" },
  { title: "DSH Hacks V1 — Smart School System Bell", org: "DSH Hacks", when: "Jun 2026", tag: "Competition" },
  { title: "Academic Excellence Award, 2nd place", org: "Pharo Sheikh", when: "2025–26", tag: "Academic" },
  { title: "Pearson Edexcel IAS award, 1st place", org: "Pharo Sheikh", when: "2025–26", tag: "Academic" },
  { title: "Science Club Nobel Prize", org: "Pharo Sheikh", when: "2025–26", tag: "Academic" },
  { title: "Tech-Innovation Award", org: "ICT & Media Society Club", when: "2023", tag: "Academic" },
  { title: "Certificate of Leadership — Student Government", org: "Pharo Sheikh", when: "2024–25", tag: "Leadership" },
];

/* ---------------- Gallery ---------------- */

export type GalleryItem = { src: string; caption: string; category: "Competitions" | "Teaching" | "Community" | "Events" };

export const gallery: GalleryItem[] = [
  { src: "/gallery/taiwan-presenting.jpg", caption: "Presenting my hospital-system solution at Taiwan ICDF's Code the Future", category: "Competitions" },
  { src: "/gallery/taiwan-certificate.jpg", caption: "Receiving the Certificate of Achievement for 2nd place", category: "Competitions" },
  { src: "/gallery/taiwan-top-three.jpg", caption: "The top three with the organisers", category: "Competitions" },
  { src: "/gallery/world-science-day.jpg", caption: "Receiving 1st place at World Science Day", category: "Competitions" },
  { src: "/gallery/najma-visitors.jpg", caption: "Pharo Foundation visitors talking with Najma the Robot", category: "Events" },
  { src: "/gallery/ambaqaad-pitch.jpg", caption: "Pitching TechHub Solutions at Ambaqaad", category: "Events" },
  { src: "/gallery/ambaqaad-cohort.jpg", caption: "The Ambaqaad cohort with our trainers", category: "Events" },
  { src: "/gallery/mun-delegates.jpg", caption: "Model UN delegates — I represented Poland", category: "Events" },
  { src: "/gallery/mun-all.jpg", caption: "All participants, National Diplomacy Week 2026", category: "Events" },
  { src: "/gallery/burao-survey.jpg", caption: "Door-to-door survey of families with Burao Volunteers", category: "Community" },
  { src: "/gallery/olympic-day.jpg", caption: "Olympic Day with the Ministry of Sports", category: "Community" },
  { src: "/gallery/networking-lesson.jpg", caption: "Teaching Grade 9 to wire Ethernet cables", category: "Teaching" },
  { src: "/gallery/iftiin-lesson.jpg", caption: "Teaching rotation and revolution at IFTIIN", category: "Teaching" },
  { src: "/gallery/english-class.jpg", caption: "End of a lesson with my students", category: "Teaching" },
  { src: "/gallery/academic-award.jpg", caption: "Receiving the Academic Excellence award", category: "Events" },
];
