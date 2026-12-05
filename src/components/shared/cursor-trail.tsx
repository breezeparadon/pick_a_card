"use client";

import { useEffect } from "react";

const COLORS = ["#f7f0ff", "#c4b0ff", "#ff6fb1"];
const STAR =
  '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor"><path d="M12 0c1.5 8.2 3.8 10.5 12 12-8.2 1.5-10.5 3.8-12 12C10.5 15.8 8.2 13.5 0 12 8.2 10.5 10.5 8.2 12 0Z"/></svg>';

/** Tiny twinkles that fall off the star cursor. Fine pointers only; off for reduced motion. */
export function CursorTrail() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    let last = 0;
    let lastX = 0;
    let lastY = 0;
    let live = 0;

    const onMove = (event: PointerEvent) => {
      const now = performance.now();
      const distance = Math.hypot(event.clientX - lastX, event.clientY - lastY);
      if (now - last < 45 || distance < 14 || live > 14) return;
      last = now;
      lastX = event.clientX;
      lastY = event.clientY;

      const size = 5 + Math.random() * 6;
      const star = document.createElement("span");
      star.setAttribute("aria-hidden", "true");
      star.innerHTML = STAR;
      Object.assign(star.style, {
        position: "fixed",
        left: `${event.clientX - size / 2 + (Math.random() - 0.5) * 10}px`,
        top: `${event.clientY - size / 2 + (Math.random() - 0.5) * 10}px`,
        width: `${size}px`,
        height: `${size}px`,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        pointerEvents: "none",
        zIndex: "9999",
        filter: "drop-shadow(0 0 4px rgba(255, 111, 177, 0.6))",
      });
      document.body.appendChild(star);
      live += 1;

      const drift = 10 + Math.random() * 14;
      const animation = star.animate(
        [
          { opacity: 0.95, transform: "translateY(0) scale(1) rotate(0deg)" },
          { opacity: 0, transform: `translateY(${drift}px) scale(0.2) rotate(${Math.random() > 0.5 ? 90 : -90}deg)` },
        ],
        { duration: 700 + Math.random() * 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
      animation.onfinish = () => {
        star.remove();
        live -= 1;
      };
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
