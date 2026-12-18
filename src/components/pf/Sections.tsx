"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";
import {
  experience,
  gallery,
  projects,
  services,
  skillDomains,
  type Experience,
  type GalleryItem,
  type Project,
  type Service,
} from "@/content/portfolio";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { I, type IconName } from "./icons";

function Tabs<T extends string>({
  options,
  value,
  onChange,
  counts,
}: {
  options: T[];
  value: T;
  onChange: (v: T) => void;
  counts?: Record<string, number>;
}) {
  return (
    <div className="pf-tabs" role="group" aria-label="Filter">
      {options.map((o) => (
        <button key={o} type="button" className="pf-tab" aria-pressed={o === value} onClick={() => onChange(o)}>
          {o}
          {counts ? <small>({counts[o] ?? 0})</small> : null}
        </button>
      ))}
    </div>
  );
}

/* ---------------- Skills ---------------- */

const donutColors = ["#0E9F6E", "#14B8A6", "#0EA5E9", "#F0B429", "#94A3B8", "#6366F1", "#F472B6"];

export function SkillsExplorer() {
  const [selected, setSelected] = useState(skillDomains[0].name);
  const [grown, setGrown] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGrown(true), 150);
    return () => clearTimeout(t);
  }, []);

  const max = Math.max(...skillDomains.map((d) => d.items.length));
  const total = skillDomains.reduce((n, d) => n + d.items.length, 0);
  const domain = skillDomains.find((d) => d.name === selected)!;

  // Donut segments
  let acc = 0;
  const r = 70;
  const c = 2 * Math.PI * r;

  return (
    <div className="pf-skills">
      <div className="pf-card pf-pad">
        <p className="pf-card-label">Overview</p>
        <h3 className="pf-card-title">Tools per skill domain</h3>
        <div className="pf-bars">
          {skillDomains.map((d) => (
            <button
              key={d.name}
              type="button"
              className="pf-bar"
              aria-pressed={d.name === selected}
              aria-label={`${d.name}: ${d.items.length} tools`}
              onClick={() => setSelected(d.name)}
            >
              <span className="pf-bar-n">{d.items.length}</span>
              <span className="pf-bar-fill" style={{ height: grown ? `${(d.items.length / max) * 85}%` : "4%" }} />
            </button>
          ))}
        </div>
        <div className="pf-bar-labels" aria-hidden="true">
          {skillDomains.map((d) => (
            <span key={d.name}>{d.name}</span>
          ))}
        </div>
        <div className="pf-skill-tags">
          {domain.items.map((it) => (
            <span key={it} className="pf-chip">
              {it}
            </span>
          ))}
        </div>
      </div>

      <div className="pf-card pf-pad">
        <p className="pf-card-label">Distribution</p>
        <h3 className="pf-card-title">Where my tools sit</h3>
        <div className="pf-donut">
          <svg viewBox="0 0 180 180" width="190" height="190" aria-hidden="true">
            <circle cx="90" cy="90" r={r} fill="none" stroke="#EEF1EF" strokeWidth="22" />
            {skillDomains.map((d, i) => {
              const len = (d.items.length / total) * c;
              const el = (
                <circle
                  key={d.name}
                  cx="90"
                  cy="90"
                  r={r}
                  fill="none"
                  stroke={donutColors[i % donutColors.length]}
                  strokeWidth={d.name === selected ? 26 : 22}
                  strokeDasharray={`${Math.max(len - 3, 0)} ${c}`}
                  strokeDashoffset={-acc}
                  transform="rotate(-90 90 90)"
                />
              );
              acc += len;
              return el;
            })}
          </svg>
          <div className="pf-donut-center">
            <div>
              <b>{total}</b>
              <span>entries</span>
            </div>
          </div>
        </div>
        <div className="pf-legend">
          {skillDomains.map((d, i) => (
            <div key={d.name}>
              <i style={{ background: donutColors[i % donutColors.length] }} />
              {d.name}
              <span>{Math.round((d.items.length / total) * 100)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Projects ---------------- */

const projectFilters = ["All", "Web platform", "AI", "Website", "Robotics"] as const;

function useLikes() {
  const [likes, setLikes] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try {
      setLikes(JSON.parse(localStorage.getItem("mwj-likes") || "{}"));
    } catch {
      /* ignore */
    }
  }, []);
  const toggle = (slug: string) =>
    setLikes((prev) => {
      const next = { ...prev, [slug]: !prev[slug] };
      try {
        localStorage.setItem("mwj-likes", JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  return { likes, toggle };
}

function ProjectCard({ p, liked, onLike }: { p: Project; liked: boolean; onLike: () => void }) {
  const initials = p.title
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <article className="pf-card pf-project">
      <div className="pf-project-media">
        {p.image ? (
          <Image src={p.image} alt={`${p.title} screenshot`} fill sizes="(max-width: 700px) 100vw, 380px" />
        ) : (
          <div className="pf-project-ph" aria-hidden="true">{initials}</div>
        )}
        <div className="pf-project-badges">
          <span className={`pf-badge${p.status === "Live" ? " pf-badge-live" : ""}`}>{p.status}</span>
          {p.highlight ? <span className="pf-badge pf-badge-gold">★ {p.highlight}</span> : null}
        </div>
      </div>
      <div className="pf-project-body">
        <div className="pf-project-top">
          <span>{p.category}</span>
          <span>{p.date}</span>
        </div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <ul className="pf-feats">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <div className="pf-tech">
          {p.tech.map((t) => (
            <span key={t} className="pf-chip">
              {t}
            </span>
          ))}
        </div>
        <div className="pf-project-foot">
          <button type="button" className="pf-like" aria-pressed={liked} onClick={onLike} aria-label={`Like ${p.title}`}>
            <I name="heart" fill={liked ? "currentColor" : "none"} /> {liked ? "Liked" : "Like"}
          </button>
          <span className="pf-push" />
          {p.github ? (
            <a className="pf-link" href={p.github} target="_blank" rel="noopener noreferrer">
              <I name="github" /> Code
            </a>
          ) : null}
          {p.live ? (
            <a className="pf-link" href={p.live} target="_blank" rel="noopener noreferrer" style={{ color: "var(--pf-accent-2)" }}>
              Live <I name="external" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectsExplorer() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");
  const [q, setQ] = useState("");
  const { likes, toggle } = useLikes();

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length };
    for (const p of projects) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, []);

  const shown = projects.filter(
    (p) =>
      (filter === "All" || p.category === filter) &&
      (q.trim() === "" ||
        `${p.title} ${p.summary} ${p.tech.join(" ")}`.toLowerCase().includes(q.trim().toLowerCase())),
  );

  return (
    <>
      <div className="pf-proj-meta">
        <span className="pf-chip pf-chip-accent">{projects.length} projects</span>
        <span className="pf-chip">{projects.filter((p) => p.status === "Live").length} live</span>
        <span className="pf-chip">4,156 ImtixaanHub downloads</span>
        <a className="pf-chip" href="https://github.com/Mohamed-45-kd" target="_blank" rel="noopener noreferrer">
          <I name="github" /> All repositories
        </a>
      </div>
      <Tabs options={[...projectFilters]} value={filter} onChange={setFilter} counts={counts} />
      <label className="pf-search">
        <I name="search" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search the ${projects.length} projects…`} aria-label="Search projects" />
      </label>
      {shown.length ? (
        <div className="pf-grid">
          {shown.map((p) => (
            <ProjectCard key={p.slug} p={p} liked={!!likes[p.slug]} onLike={() => toggle(p.slug)} />
          ))}
        </div>
      ) : (
        <p className="pf-empty">No project matches that search.</p>
      )}
    </>
  );
}

/* ---------------- Services ---------------- */

const serviceIcons: Record<Service["category"], IconName> = { Build: "layers", AI: "sparkles", "Teach & Design": "book" };

export function ServicesExplorer() {
  const opts = ["All", "Build", "AI", "Teach & Design"] as const;
  const [filter, setFilter] = useState<(typeof opts)[number]>("All");
  const shown = services.filter((s) => filter === "All" || s.category === filter);
  return (
    <>
      <Tabs options={[...opts]} value={filter} onChange={setFilter} />
      <div className="pf-grid">
        {shown.map((s) => (
          <div key={s.title} className="pf-card pf-pad pf-service">
            <div className="pf-service-top">
              <span className="pf-service-icon">
                <I name={serviceIcons[s.category]} />
              </span>
              <span className="pf-chip">{s.time}</span>
            </div>
            <h3>{s.title}</h3>
            <ul className="pf-feats">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="pf-tech">
              {s.tech.map((t) => (
                <span key={t} className="pf-chip">
                  {t}
                </span>
              ))}
            </div>
            <a href="#contact" className="pf-btn pf-btn-sm" style={{ marginTop: 16 }}>
              Request <I name="arrow" />
            </a>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------------- Experience ---------------- */

const expIcons: Record<Experience["kind"], IconName> = { Work: "briefcase", Volunteer: "users", Competition: "trophy" };

export function ExperienceExplorer() {
  const opts = ["All", "Work", "Volunteer", "Competition"] as const;
  const [filter, setFilter] = useState<(typeof opts)[number]>("All");
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: experience.length };
    for (const e of experience) c[e.kind] = (c[e.kind] ?? 0) + 1;
    return c;
  }, []);
  const shown = experience.filter((e) => filter === "All" || e.kind === filter);
  return (
    <>
      <Tabs options={[...opts]} value={filter} onChange={setFilter} counts={counts} />
      <div className="pf-exp">
        {shown.map((e) => (
          <div key={e.title + e.org} className="pf-card pf-pad pf-exp-card">
            <span className="pf-exp-icon">
              <I name={expIcons[e.kind]} />
            </span>
            <div className="pf-exp-top">
              <h3>{e.title}</h3>
              <span className="pf-exp-when">{e.when}</span>
            </div>
            <div className="pf-exp-org">{e.org}</div>
            <p className="pf-exp-text">{e.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------------- Gallery ---------------- */

export function GalleryViewer() {
  const cats = ["All", "Competitions", "Events", "Teaching", "Community"] as const;
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const items: GalleryItem[] = gallery.filter((g) => cat === "All" || g.category === cat);
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(false);
  const idx = Math.min(i, items.length - 1);
  const item = items[idx];

  useEffect(() => setI(0), [cat]);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 3500);
    return () => clearInterval(t);
  }, [auto, items.length]);

  const go = (d: number) => setI((n) => (n + d + items.length) % items.length);

  return (
    <>
      <Tabs options={[...cats]} value={cat} onChange={setCat} />
      <div className="pf-spot">
        <div>
          <div className="pf-spot-main">
            <Image key={item.src} src={item.src} alt={item.caption} fill sizes="(max-width: 900px) 100vw, 760px" />
            <div className="pf-spot-caption">
              <small>{item.category}</small>
              <p>{item.caption}</p>
            </div>
          </div>
          <div className="pf-spot-ctrls">
            <button type="button" className="pf-btn pf-btn-sm" onClick={() => go(-1)} aria-label="Previous photo">
              <I name="left" /> Back
            </button>
            <button type="button" className="pf-btn pf-btn-sm" onClick={() => go(1)} aria-label="Next photo">
              Next <I name="right" />
            </button>
            <button type="button" className="pf-btn pf-btn-sm" onClick={() => setAuto((a) => !a)} aria-pressed={auto}>
              <I name={auto ? "pause" : "play"} /> {auto ? "Pause" : "Auto-play"}
            </button>
            <span className="pf-count">
              {String(idx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
          </div>
        </div>
        <div className="pf-thumbs">
          {items.map((g, n) => (
            <button
              key={g.src}
              type="button"
              className="pf-thumb"
              aria-current={n === idx}
              aria-label={g.caption}
              onClick={() => {
                setI(n);
                setAuto(false);
              }}
            >
              <Image src={g.src} alt="" fill sizes="120px" />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

/* ---------------- Contact ---------------- */

const topics = ["Web application", "AI feature", "Website", "Training", "Hire me"];

function Send() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="pf-btn pf-btn-primary" disabled={pending} style={{ justifySelf: "start" }}>
      {pending ? "Sending…" : "Send message"} <I name="send" />
    </button>
  );
}

export function ContactForm() {
  const [state, action] = useActionState<ContactState, FormData>(submitContact, { status: "idle" });
  const [topic, setTopic] = useState(topics[0]);
  const [msg, setMsg] = useState("");

  if (state.status === "success") {
    return <p className="pf-ok" role="status">Thank you — your message has been sent. I usually reply within a day.</p>;
  }
  const v = state.values;

  return (
    <form action={action} className="pf-form" noValidate>
      <div>
        <span style={{ fontSize: ".85rem", fontWeight: 500 }}>What is it about?</span>
        <div className="pf-topics" style={{ marginTop: 8 }}>
          {topics.map((t) => (
            <button key={t} type="button" className="pf-topic" aria-pressed={t === topic} onClick={() => setTopic(t)}>
              {t}
            </button>
          ))}
        </div>
        <input type="hidden" name="subject" value={topic} />
      </div>
      <div className="pf-form-row">
        <label>
          Full name
          <input className="pf-input" name="name" defaultValue={v?.name} autoComplete="name" required />
          {state.errors?.name ? <span className="pf-err">{state.errors.name}</span> : null}
        </label>
        <label>
          Email
          <input className="pf-input" name="email" type="email" defaultValue={v?.email} autoComplete="email" required />
          {state.errors?.email ? <span className="pf-err">{state.errors.email}</span> : null}
        </label>
      </div>
      <label>
        Message
        <textarea
          className="pf-input"
          name="message"
          maxLength={4000}
          defaultValue={v?.message}
          onChange={(e) => setMsg(e.target.value)}
          required
        />
        <span className="pf-counter">{msg.length}/4000</span>
        {state.errors?.message ? <span className="pf-err">{state.errors.message}</span> : null}
      </label>
      {/* Honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true" />
      {state.status === "error" && state.message ? <p className="pf-err">{state.message}</p> : null}
      <Send />
    </form>
  );
}
