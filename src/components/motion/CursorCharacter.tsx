"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { character, directions, type Direction } from "@/content/character";

/**
 * A character that turns to look at the cursor.
 *
 * With cartoon frames enabled, the frame for the cursor's direction (one of a
 * 3×3 grid around the character) is shown. Without them, the real portrait
 * tilts in 3D toward the cursor. On touch screens the character follows the
 * last tap, and returns to centre after a moment.
 */
export function CursorCharacter({
  portraitSrc,
  portraitAlt,
}: {
  portraitSrc: string;
  portraitAlt: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const [dir, setDir] = useState<Direction>("center");

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let resetTimer: ReturnType<typeof setTimeout> | undefined;

    const update = (clientX: number, clientY: number) => {
      const r = stage.getBoundingClientRect();
      // Aim at the face, roughly a third of the way down the stage.
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.36;
      const nx = Math.max(-1, Math.min(1, (clientX - cx) / (window.innerWidth / 2)));
      const ny = Math.max(-1, Math.min(1, (clientY - cy) / (window.innerHeight / 2)));

      const col = nx < -0.18 ? "left" : nx > 0.18 ? "right" : "";
      const row = ny < -0.22 ? "up" : ny > 0.22 ? "down" : "";
      const next = (row && col ? `${row}-${col}` : row || col || "center") as Direction;
      setDir(next);

      const tilt = tiltRef.current;
      if (tilt && !reduce) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          tilt.style.transform = `perspective(900px) rotateY(${nx * 10}deg) rotateX(${-ny * 8}deg) translate3d(${nx * 8}px, ${ny * 6}px, 0)`;
          tilt.style.setProperty("--gx", `${50 + nx * 35}%`);
          tilt.style.setProperty("--gy", `${30 + ny * 30}%`);
        });
      }
    };

    const reset = () => {
      setDir("center");
      if (tiltRef.current) tiltRef.current.style.transform = "";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      update(e.clientX, e.clientY);
    };
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      update(t.clientX, t.clientY);
      clearTimeout(resetTimer);
      resetTimer = setTimeout(reset, 1800);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchstart", onTouch);
      document.documentElement.removeEventListener("pointerleave", reset);
      cancelAnimationFrame(raf);
      clearTimeout(resetTimer);
    };
  }, []);

  return (
    <div className="ihero-stage" ref={stageRef}>
      {character.enabled ? (
        <div className="ihero-frames" role="img" aria-label={character.alt}>
          {directions.map((d) => (
            // Every frame is rendered (and so preloaded); only one is visible.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={d}
              src={`${character.folder}/${d}.${character.extension}`}
              alt=""
              className={`ihero-frame${d === dir ? " is-active" : ""}`}
              draggable={false}
            />
          ))}
        </div>
      ) : (
        <div className="ihero-tilt" ref={tiltRef}>
          <Image
            src={portraitSrc}
            alt={portraitAlt}
            width={960}
            height={1280}
            priority
            sizes="(max-width: 900px) 90vw, 520px"
          />
          <span className="ihero-glare" aria-hidden="true" />
        </div>
      )}
      <p className="ihero-hint" aria-hidden="true">Move your cursor — I&apos;m watching</p>
    </div>
  );
}
