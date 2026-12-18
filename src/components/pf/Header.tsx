"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/portfolio";
import { I } from "./icons";
import { sections } from "./nav";


export function Header() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={`pf-header${scrolled || open ? " is-scrolled" : ""}`}>
      <div className="pf-wrap">
        <div className="pf-header-row">
          <a href="#home" className="pf-logo" aria-label={`${profile.name} — home`}>
            <span className="pf-logo-mark">MWJ</span>
            <span>
              {profile.first} <b>{profile.last.split(" ")[0]}</b>
            </span>
          </a>

          <nav className="pf-nav" aria-label="Sections">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={active === s.id ? "is-active" : undefined}>
                <I name={s.icon} />
                {s.label}
              </a>
            ))}
          </nav>

          <div className="pf-header-actions">
            <a href={profile.cv} className="pf-btn pf-btn-sm pf-hide-sm" download>
              <I name="download" /> CV
            </a>
            <a href="#contact" className="pf-btn pf-btn-sm pf-btn-primary">
              <I name="briefcase" /> Hire
            </a>
            <button
              type="button"
              className="pf-menu-btn"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <I name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>

        {open && (
          <nav className="pf-mobile-nav" aria-label="Sections">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={active === s.id ? "is-active" : undefined}
                onClick={() => setOpen(false)}
              >
                {s.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
