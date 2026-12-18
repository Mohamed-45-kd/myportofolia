/**
 * Success stories — the results Mohamed is proudest of.
 *
 * These live in code rather than in the dashboard database, so they appear on
 * every deployment without any CMS editing. Edit this file to add or update a
 * story; the home page shows the first six, /stories shows them all.
 */

export type StoryLink = { label: string; href: string };

export type Story = {
  slug: string;
  /** Short label above the title, e.g. the organiser and date. */
  eyebrow: string;
  title: string;
  /** The headline number or result. */
  metric: string;
  metricLabel: string;
  /** One or two sentences for the home-page card. */
  summary: string;
  /** Longer write-up for /stories, one paragraph per entry. */
  body: string[];
  image?: { src: string; alt: string };
  links?: StoryLink[];
  /** Gold-highlighted on the home page. */
  featured?: boolean;
};

export const stories: Story[] = [
  {
    slug: "code-the-future",
    eyebrow: "Taiwan ICDF · December 2026",
    title: "2nd place in Code the Future",
    metric: "2nd",
    metricLabel: "Place, programming competition",
    summary:
      "Three rounds of debugging and building inside a real hospital information system, in C# and JavaScript.",
    body: [
      "“From Debug to Build: three rounds to prove your skills” was a programming competition run by Taiwan ICDF's Health Information Management Efficiency Enhancement Project in Somaliland. Competitors debugged and built features in a hospital information system and presented their work to the judges.",
      "The task I presented protected the doctor's prescription workflow: the system had to reject any medicine that is unsafe in pregnancy or contains an ingredient the patient is allergic to, while still allowing safe medicine. I enforced the same safety rules in C# and in the JavaScript interface, and all visible tests passed. I finished 2nd and received a Certificate of Achievement.",
    ],
    image: { src: "/stories/taiwan-icdf.jpg", alt: "Mohamed presenting his hospital information system solution" },
    featured: true,
  },
  {
    slug: "nylp-top-25",
    eyebrow: "NYLP × AI Hackathon · October 2026",
    title: "Top 25 winner, out of ~980 entries",
    metric: "Top 25",
    metricLabel: "Of ~980 registrations worldwide",
    summary:
      "Saxe, an AI tool that marks students' exam answers, was selected as one of the hackathon's 25 winners.",
    body: [
      "For the NYLP × AI Hackathon 2026 (Building AI Products, 15–18 October), I built Saxe — an AI tool that marks students' exam answers.",
      "Saxe was announced as one of the Top 25 winners out of around 980 registrations worldwide.",
    ],
    image: { src: "/stories/nylp-top25.jpg", alt: "Official NYLP Top 25 winners announcement" },
    links: [{ label: "Code on GitHub", href: "https://github.com/Mohamed-45-kd/AI-Marking-Exam" }],
    featured: true,
  },
  {
    slug: "imtixaanhub",
    eyebrow: "Founder & developer · since July 2026",
    title: "ImtixaanHub: from 304 to 4,156 downloads",
    metric: "4,156",
    metricLabel: "Downloads · 44 registered students",
    summary:
      "A free platform where Somaliland students study past papers, notes, practice questions and mock exams in one place.",
    body: [
      "Preparing for the national exam, I struggled to find reliable past papers. So I built ImtixaanHub — a free platform with past papers by subject, year and level, notes and textbooks, practice questions and timed mock exams. Every downloaded page carries an ImtixaanHub stamp, and the platform runs on Amazon Web Services.",
      "Downloads grew more than 13 times in about six weeks, from 304 at the end of October to 4,156 in December 2026, with 4,385 file views and 44 registered students. It now holds 148 past papers, 78 notes and textbooks and 574 practice questions.",
    ],
    image: { src: "/stories/imtixaanhub.jpg", alt: "ImtixaanHub home page: Baro. Ku Celceli. Guulayso." },
    links: [{ label: "Open ImtixaanHub", href: "https://www.imtixaanhub.com" }],
    featured: true,
  },
  {
    slug: "burao-volunteers",
    eyebrow: "Head of ICT, Education Department",
    title: "Getting 130 children back into school",
    metric: "130",
    metricLabel: "Students registered · 121 expenses covered",
    summary:
      "We walked four villages recording families who cannot afford school, and I built the system that keeps every record in one place.",
    body: [
      "Burao Volunteers finds children who cannot afford school and gets their costs covered. Our team went door to door through four villages recording families; I designed the system that keeps every record in one place, and I collect and organise the data.",
      "So far 130 students are registered and 121 school expenses have been covered, including 94 primary pupils. Next, we plan reading lessons for mothers who work in the market.",
    ],
    image: { src: "/stories/burao-volunteers.jpg", alt: "Door-to-door survey of families with Burao Volunteers" },
    links: [{ label: "Open the live system", href: "https://burco-volunteers.vercel.app" }],
  },
  {
    slug: "world-science-day",
    eyebrow: "World Science Day · November 2025",
    title: "1st place with Najma the Robot",
    metric: "1st",
    metricLabel: "Place, team leader of ICT Warriors",
    summary:
      "I led a six-person team whose Python robot answers questions about our school.",
    body: [
      "I led a six-person team in Pharo's ICT & Media Society Club. Our main build was Najma, a Python-based robot that answers questions about our school using information retrieval. We also explored eye-tracking and hand-gesture control to help people with disabilities use technology, and started a smart school bell.",
      "We won 1st place at the World Science Day competition, and I demonstrated Najma to Pharo Foundation visitors.",
    ],
    image: { src: "/stories/world-science-day.jpg", alt: "Receiving 1st place at World Science Day" },
    links: [{ label: "Najma on GitHub", href: "https://github.com/Mohamed-45-kd/Najma-The-Robot" }],
  },
  {
    slug: "academic-excellence",
    eyebrow: "Pharo Sheikh Secondary School · 2022–2026",
    title: "934/1000 in the national exam",
    metric: "A+",
    metricLabel: "Somaliland National Exam · 934/1000",
    summary:
      "The only A in AS Mathematics in my cohort, and 2nd place for Academic Excellence over the full four years.",
    body: [
      "I scored 934/1000 (A+) in the Somaliland National Exam. In Pearson Edexcel AS I earned an A in Mathematics — the only A in my cohort — and a B in ICT, and won 1st place in the school's IAS award for 2025–26.",
      "I also received the Academic Excellence Award, 2nd place, for my full four-year transcript. I entered Pharo after scoring 191/200 in its entrance exam — the highest in Burao.",
    ],
    image: { src: "/stories/academic-award.jpg", alt: "Receiving the Academic Excellence award" },
  },
  {
    slug: "ambaqaad",
    eyebrow: "Telesom Academy & ILO · 2026",
    title: "TechHub Solutions in the Ambaqaad accelerator",
    metric: "6",
    metricLabel: "ILO SIYB modules completed",
    summary:
      "My company was selected for an SME acceleration program, and I pitched it on stage.",
    body: [
      "I founded TechHub Solutions in February 2026 to build digital systems for schools and entrepreneurs in Somaliland. TechHub was selected for Ambaqaad, an SME acceleration program run by Telesom Group, Telesom Academy, Solteco, Sifalo Pay and Bilow Capital with the ILO.",
      "I completed six modules of ILO Start and Improve Your Business and pitched TechHub on stage. The lesson I took home: the customer is the real queen of a business.",
    ],
    image: { src: "/stories/ambaqaad-pitch.jpg", alt: "Pitching TechHub Solutions at Ambaqaad" },
    links: [{ label: "TechHub website", href: "https://techhubsolutions.vercel.app" }],
  },
  {
    slug: "model-un",
    eyebrow: "National Diplomacy Week · Hargeisa · November 2026",
    title: "Delegate of Poland at Model UN",
    metric: "Poland",
    metricLabel: "My delegation · Somaliland's first National Diplomacy Week MUN",
    summary:
      "I presented Poland's position, debated in committee and voted on resolutions.",
    body: [
      "I took part in Somaliland's first National Diplomacy Week Model United Nations, organised by SOYAC in Hargeisa, as the Delegate of Poland. In committee I presented Poland's position to the other delegations and voted on resolutions.",
      "My own focus in diplomacy is cybersecurity and AI governance: how countries can work together to keep digital systems safe.",
    ],
    image: { src: "/stories/mun-poland.jpg", alt: "Receiving the Model UN certificate of participation" },
  },
];

/** Headline numbers for the home-page band. */
export const impactNumbers: { value: string; label: string }[] = [
  { value: "4,156", label: "ImtixaanHub downloads" },
  { value: "2nd", label: "Taiwan ICDF Code the Future" },
  { value: "Top 25", label: "NYLP AI Hackathon, of ~980" },
  { value: "130", label: "Children registered for school" },
];
