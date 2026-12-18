"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { I } from "./icons";

/** "Soo dhawoow" (welcome) intro, shown once per browser session. */
export function Intro() {
  const [state, setState] = useState<"hidden" | "show" | "done">("hidden");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("mwj-intro") === "1";
      sessionStorage.setItem("mwj-intro", "1");
    } catch {
      /* storage unavailable — show the intro */
    }
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setState("show");
    const t = setTimeout(() => setState("done"), 2200);
    return () => clearTimeout(t);
  }, []);

  if (state === "hidden") return null;
  return (
    <div
      className={`pf-intro${state === "done" ? " is-done" : ""}`}
      onClick={() => setState("done")}
      aria-hidden="true"
    >
      <div>
        <div className="pf-intro-word">Soo dhawoow</div>
        <div className="pf-intro-sub">Welcome</div>
      </div>
    </div>
  );
}

/** Cycles through the roles like someone typing them. */
export function TypedRoles({ roles }: { roles: string[] }) {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let chars = roles[0].length;
    let deleting = true;
    let pause = 22;
    const id = setInterval(() => {
      if (pause > 0) {
        pause -= 1;
        return;
      }
      const word = roles[i];
      if (deleting) {
        chars -= 1;
        if (chars <= 0) {
          deleting = false;
          i = (i + 1) % roles.length;
        }
      } else {
        chars += 1;
        if (chars >= roles[i].length) {
          deleting = true;
          pause = 22;
        }
      }
      setText((deleting ? word : roles[i]).slice(0, Math.max(0, chars)));
    }, 70);
    return () => clearInterval(id);
  }, [roles]);

  return (
    <p className="pf-role" aria-label={roles.join(", ")}>
      <span aria-hidden="true">{text}</span>
      <span className="pf-caret" aria-hidden="true" />
    </p>
  );
}

/** Tap to send love. The total is stored on the server, so it is the same on every device. */
export function LoveCounter() {
  const [loves, setLoves] = useState<number | null>(null);
  const [pop, setPop] = useState(false);

  useEffect(() => {
    fetch("/api/love")
      .then((r) => r.json())
      .then((d) => setLoves(d.loves ?? 0))
      .catch(() => setLoves(0));
  }, []);

  const send = async () => {
    setPop(true);
    setTimeout(() => setPop(false), 450);
    setLoves((n) => (n ?? 0) + 1);
    try {
      const d = await fetch("/api/love", { method: "POST" }).then((r) => r.json());
      if (typeof d.loves === "number") setLoves(d.loves);
    } catch {
      /* keep the optimistic count */
    }
  };

  return (
    <div className="pf-love pf-card">
      <button type="button" className={`pf-love-btn${pop ? " is-pop" : ""}`} onClick={send}>
        <I name="heart" fill="currentColor" /> Love +1
      </button>
      <div>
        <b>{loves === null ? "…" : loves.toLocaleString()} love</b> for Mohamed
        <small>Tap to send love — counted on every device</small>
      </div>
    </div>
  );
}

/** Fades content up when it scrolls into view. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`pf-reveal${inView ? " is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/** Back-to-top button, shown after scrolling down. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <a href="#home" className="pf-fab" data-hidden={!show} aria-label="Back to top">
      <I name="up" />
    </a>
  );
}
