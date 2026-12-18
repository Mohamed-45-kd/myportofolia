import Image from "next/image";
import Link from "next/link";
import {
  about,
  credentials,
  getSkillStats,
  heroStats,
  profile,
  timeline,
} from "@/content/portfolio";
import { formatPostDate } from "@/content/posts";
import { getPublishedPosts } from "@/lib/repo";
import { I, type IconName } from "@/components/pf/icons";
import { Intro, LoveCounter, Reveal, TypedRoles } from "@/components/pf/Interactive";
import {
  ContactForm,
  ExperienceExplorer,
  GalleryViewer,
  ProjectsExplorer,
  ServicesExplorer,
  SkillsExplorer,
} from "@/components/pf/Sections";

function Head({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <Reveal className="pf-head">
      <p className="pf-eyebrow">{eyebrow}</p>
      <h2 className="pf-title">{title}</h2>
      {lead ? <p className="pf-lead">{lead}</p> : null}
    </Reveal>
  );
}

const statIcons: IconName[] = ["download", "trophy", "award", "users"];

function NajmaSpotlight() {
  return (
    <Reveal className="pf-card pf-najma">
      <div className="pf-najma-media">
        <Image src="/work/najma-robot.jpg" alt="Najma the Robot" fill sizes="(max-width: 900px) 100vw, 600px" />
        <span className="pf-badge pf-badge-gold pf-najma-badge">★ 1st place · World Science Day</span>
      </div>
      <div className="pf-najma-body">
        <p className="pf-eyebrow">Featured · Robotics & AI</p>
        <h3>Najma the Robot</h3>
        <p>
          A Python robot that answers questions about our school using information retrieval — built by
          ICT Warriors, the six-person team I led, and the project that won us 1st place.
        </p>
        <div className="pf-najma-stats">
          <div><b>1st</b><span>World Science Day</span></div>
          <div><b>6</b><span>Team members I led</span></div>
          <div><b>Python</b><span>Information retrieval</span></div>
        </div>
        <p className="pf-najma-note">
          We also built eye-tracking and hand-gesture control to help people with disabilities use technology,
          and I demonstrated Najma to visitors.
        </p>
        <div className="pf-hero-actions" style={{ marginTop: 18 }}>
          <a href="https://github.com/Mohamed-45-kd/Najma-The-Robot" target="_blank" rel="noopener noreferrer" className="pf-btn pf-btn-primary">
            <I name="github" /> See the code
          </a>
          <a href="#gallery" className="pf-btn">
            <I name="image" /> Photos
          </a>
        </div>
      </div>
    </Reveal>
  );
}

export default async function HomePage() {
  const posts = (await getPublishedPosts()).slice(0, 3);
  const skillStats = getSkillStats(credentials.length);

  return (
    <>
      <Intro />

      {/* ---------------- Hero ---------------- */}
      <section id="home" className="pf-hero">
        <div className="pf-hero-bg" aria-hidden="true">
          <Image src={profile.heroBackground} alt="" fill priority sizes="100vw" />
        </div>
        <div className="pf-wrap">
          <div className="pf-hero-grid">
            <div>
              <p className="pf-hello">
                Hello, I&apos;m
                <span>
                  <I name="pin" /> {profile.location}
                </span>
                {profile.available ? (
                  <span>
                    <i className="pf-dot" /> Available for work
                  </span>
                ) : null}
              </p>
              <h1 className="pf-name">
                {profile.first} <em>{profile.last}</em>
              </h1>
              <TypedRoles roles={profile.roles} />
              <p className="pf-bio">{profile.bio}</p>
              <p className="pf-tagline">{profile.tags.join(" · ")}</p>
              <div className="pf-hero-actions">
                <a href={profile.cv} className="pf-btn pf-btn-primary" download>
                  <I name="download" /> Download CV
                </a>
                <a href="#contact" className="pf-btn">
                  <I name="briefcase" /> Hire me
                </a>
                <a href="#projects" className="pf-btn pf-btn-ghost">
                  View work <I name="arrow" />
                </a>
              </div>
              <div className="pf-socials">
                <a className="pf-social" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <I name="github" />
                </a>
                <a className="pf-social" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <I name="linkedin" />
                </a>
                <a className="pf-social" href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <I name="whatsapp" />
                </a>
                <a className="pf-social" href={`mailto:${profile.email}`} aria-label="Email">
                  <I name="mail" />
                </a>
              </div>
              <LoveCounter />
            </div>

            <div className="pf-portrait">
              <div className="pf-portrait-inner">
                <Image src={profile.portrait} alt={profile.name} fill priority sizes="(max-width: 960px) 90vw, 400px" />
                <div className="pf-portrait-name">
                  <b>{profile.name}</b>
                  <span>Founder · ImtixaanHub</span>
                </div>
              </div>
              <div className="pf-float" style={{ top: 28, left: -18 }}>
                Experience
                <b>3+ years</b>
              </div>
              <div className="pf-float pf-float-dark" style={{ top: 46, right: -14, animationDelay: "-2s" }}>
                Next.js
              </div>
              <div className="pf-float pf-float-dark" style={{ bottom: 120, left: -22, animationDelay: "-4s" }}>
                Gemini AI
              </div>
              <div className="pf-float" style={{ bottom: -14, right: -10, animationDelay: "-1s" }}>
                <i className="pf-dot" style={{ display: "inline-block", marginRight: 6 }} />
                Available
              </div>
            </div>
          </div>

          <div className="pf-hero-stats">
            {heroStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <div className="pf-card pf-pad pf-stat">
                  <span className="pf-stat-icon">
                    <I name={statIcons[i]} />
                  </span>
                  <div>
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- About ---------------- */}
      <section id="about" className="pf-section pf-section-white">
        <div className="pf-wrap">
          <Head eyebrow="About me" title={about.title} />
          <div className="pf-about">
            <Reveal className="pf-card pf-pad">
              <h3>Who I am</h3>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
              <ul className="pf-list">
                {about.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="pf-card pf-pad" delay={100}>
              <h3>Languages</h3>
              <div style={{ marginTop: 12 }}>
                {about.languages.map((l) => (
                  <div className="pf-lang" key={l.name}>
                    {l.name} <span>{l.level}</span>
                  </div>
                ))}
              </div>
              <h3 style={{ marginTop: 24 }}>Learning</h3>
              <ul className="pf-list">
                <li>freeCodeCamp — web development curriculum</li>
                <li>Cisco Networking Academy — Introduction to Cybersecurity</li>
                <li>Harvard CS50 (online)</li>
                <li>Islamic Studies, Machad Alsunna Institute</li>
              </ul>
            </Reveal>
          </div>
          <div className="pf-mv">
            <Reveal className="pf-card pf-pad">
              <h4>Mission</h4>
              <p>{about.mission}</p>
            </Reveal>
            <Reveal className="pf-card pf-pad" delay={80}>
              <h4>Vision</h4>
              <p>{about.vision}</p>
            </Reveal>
            <Reveal className="pf-card pf-pad" delay={160}>
              <h4>Right now</h4>
              <p>Interning at SONYO, teaching English, and preparing for Cisco CCNA.</p>
            </Reveal>
          </div>

          <div className="pf-timeline-head">
            <div>
              <p className="pf-eyebrow">Path</p>
              <h3>The journey so far</h3>
            </div>
            <a href="#experience" className="pf-link" style={{ color: "var(--pf-accent-2)" }}>
              Experience <I name="arrow" />
            </a>
          </div>
          <div className="pf-timeline">
            {timeline.map((t) => (
              <div key={t.year + t.title} className="pf-card pf-pad">
                <span className="pf-tl-year">{t.year}</span>
                <p className="pf-tl-title">{t.title}</p>
                <p className="pf-tl-text">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Skills ---------------- */}
      <section id="skills" className="pf-section">
        <div className="pf-wrap">
          <Head
            eyebrow="Skills"
            title="Core skills & expertise"
            lead="Full-stack web, AI features, networking and security, and the design and teaching skills I use alongside them."
          />
          <div className="pf-stat-row">
            {skillStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 70}>
                <div className="pf-card pf-pad pf-stat">
                  <span className="pf-stat-icon">
                    <I name={(["layers", "code", "award", "sparkles"] as IconName[])[i]} />
                  </span>
                  <div>
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <SkillsExplorer />
        </div>
      </section>

      {/* ---------------- Projects ---------------- */}
      <section id="projects" className="pf-section pf-section-white">
        <div className="pf-wrap">
          <Head
            eyebrow="Projects"
            title="Featured work"
            lead="Platforms, AI tools and prototypes I have built — most of them live and used in Somaliland."
          />
          <NajmaSpotlight />
          <ProjectsExplorer />
          <div className="pf-card pf-pad pf-cta">
            <div>
              <h3>Have an idea that should be a system?</h3>
              <p>Tell me what you are doing by hand today, and I will tell you how I would build it.</p>
            </div>
            <a href="#contact" className="pf-btn pf-btn-primary">
              Start a project <I name="arrow" />
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- Services ---------------- */}
      <section id="services" className="pf-section">
        <div className="pf-wrap">
          <Head eyebrow="Services" title="What I can do for you" lead="For schools, small businesses and organisations that want to move from paper to software." />
          <ServicesExplorer />
        </div>
      </section>

      {/* ---------------- Experience ---------------- */}
      <section id="experience" className="pf-section pf-section-white">
        <div className="pf-wrap">
          <Head eyebrow="Experience" title="Work, volunteering & competitions" />
          <ExperienceExplorer />
          <h3 className="pf-subhead">Certificates & awards</h3>
          <div className="pf-creds">
            {credentials.map((c) => (
              <div key={c.title} className="pf-card pf-pad pf-cred">
                <p className="pf-cred-tag">{c.tag}</p>
                <h4>{c.title}</h4>
                <div className="pf-cred-foot">
                  <span>{c.org}</span>
                  <span>{c.when}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Gallery ---------------- */}
      <section id="gallery" className="pf-section">
        <div className="pf-wrap">
          <Head eyebrow="Gallery" title="Moments & milestones" lead="Competitions, classrooms, community work and the people I have learned from." />
          <GalleryViewer />
        </div>
      </section>

      {/* ---------------- Articles ---------------- */}
      {posts.length ? (
        <section className="pf-section pf-section-white">
          <div className="pf-wrap">
            <Head eyebrow="Writing" title="Notes from the build" />
            <div className="pf-grid">
              {posts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="pf-card pf-pad pf-article">
                  <div className="pf-article-meta">
                    <span>{formatPostDate(p.date)}</span>
                    <span>·</span>
                    <span>{p.readingTime} read</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="pf-link" style={{ padding: 0, color: "var(--pf-accent-2)" }}>
                    Read <I name="arrow" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ---------------- Contact ---------------- */}
      <section id="contact" className="pf-section">
        <div className="pf-wrap">
          <Head eyebrow="Contact" title="Let's talk" lead="Have a project, a job or a programme in mind? Send a message — WhatsApp is the fastest way to reach me." />
          <div className="pf-contact">
            <div className="pf-card pf-pad">
              <a className="pf-channel" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
                <span className="pf-stat-icon"><I name="whatsapp" /></span>
                <span>
                  <b>WhatsApp</b>
                  <span>{profile.whatsappDisplay} · fastest</span>
                </span>
              </a>
              <a className="pf-channel" href={`mailto:${profile.email}`}>
                <span className="pf-stat-icon"><I name="mail" /></span>
                <span>
                  <b>Email</b>
                  <span>{profile.email}</span>
                </span>
              </a>
              <div className="pf-channel">
                <span className="pf-stat-icon"><I name="pin" /></span>
                <span>
                  <b>Location</b>
                  <span>{profile.location}</span>
                </span>
              </div>
            </div>
            <div className="pf-card pf-pad">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
