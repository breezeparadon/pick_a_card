"use client";

import { animate, motion, useMotionValue, useScroll, useSpring, useTransform, type MotionStyle } from "motion/react";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import styles from "./hero.module.css";

const pointerQuery = "(min-width: 1024px) and (min-height: 700px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const pointerSpring = { stiffness: 100, damping: 24 };
const dragQuery = "(width < 768px) and (prefers-reduced-motion: no-preference)";

export function HeroScene({ cards, hint, children }: {
  cards: ReactNode;
  hint: ReactNode;
  children: ReactNode;
}) {
  const target = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const pointerMedia = useRef<MediaQueryList | null>(null);
  const dragMedia = useRef<MediaQueryList | null>(null);
  const drag = useRef<{ id: number; x: number; yaw: number } | null>(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });
  const { scrollYProgress: exitProgress } = useScroll({ target, offset: ["start start", "end start"] });
  const pitch = useTransform(scrollYProgress, [0, 0.5], ["0deg", "12deg"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.25]);
  const mobilePitch = useTransform(exitProgress, [0, 1], ["0deg", "20deg"]);
  const mobileScale = useTransform(exitProgress, [0, 1], [1, 0.72]);
  const dragYaw = useMotionValue(0);
  const mobileYaw = useTransform(dragYaw, (value) => `${value}deg`);
  const pointerPitch = useSpring(0, pointerSpring);
  const pointerYaw = useSpring(0, pointerSpring);
  const pointerX = useTransform(pointerPitch, (value) => `${value}deg`);
  const pointerY = useTransform(pointerYaw, (value) => `${value}deg`);
  const copyY = useTransform(scrollYProgress, [0.55, 0.95], ["0px", "-60px"]);
  const copyOpacity = useTransform(scrollYProgress, [0.55, 0.95], [1, 0]);
  const copyPointerEvents = useTransform(copyOpacity, (opacity) => opacity < 0.15 ? "none" : "auto");
  const hintOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;

    const media = window.matchMedia(pointerQuery);
    const mobile = window.matchMedia(dragQuery);
    pointerMedia.current = media;
    dragMedia.current = mobile;
    function resetPointer() {
      pointerPitch.jump(0);
      pointerYaw.jump(0);
    }
    media.addEventListener("change", resetPointer);
    function resetDrag() {
      drag.current = null;
      dragYaw.jump(0);
    }
    mobile.addEventListener("change", resetDrag);

    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.isIntersecting);
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      media.removeEventListener("change", resetPointer);
      mobile.removeEventListener("change", resetDrag);
      resetDrag();
      pointerMedia.current = null;
      dragMedia.current = null;
    };
  }, [dragYaw, pointerPitch, pointerYaw]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!dragMedia.current?.matches || event.pointerType !== "touch" || !event.isPrimary) return;

    dragYaw.stop();
    drag.current = { id: event.pointerId, x: event.clientX, yaw: dragYaw.get() };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (gesture?.id !== event.pointerId) return;

    const yaw = gesture.yaw + (event.clientX - gesture.x) * 0.24;
    dragYaw.set(Math.max(-75, Math.min(75, yaw)));
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;

    drag.current = null;
    animate(dragYaw, 0, {
      type: "spring",
      stiffness: 38,
      damping: 13,
      velocity: event.type === "pointerup" ? Math.max(-240, Math.min(240, dragYaw.getVelocity())) : 0,
    });
  }

  function movePointer(event: PointerEvent<HTMLDivElement>) {
    if (!pointerMedia.current?.matches || event.pointerType === "touch") return;

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    pointerPitch.set((0.5 - (event.clientY - top) / height) * 6);
    pointerYaw.set(((event.clientX - left) / width - 0.5) * 8);
  }

  function centerPointer() {
    pointerPitch.set(0);
    pointerYaw.set(0);
  }

  return (
    <div ref={target} className={styles.scene}>
      <div
        ref={frame}
        className={`relative isolate grid min-h-svh place-items-center overflow-hidden py-24 ${styles.frame}`}
        onPointerMove={movePointer}
        onPointerLeave={centerPointer}
        onPointerCancel={centerPointer}
      >
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${styles.perspective}`}>
          <motion.div
            className={`absolute inset-0 ${styles.tilt}`}
            style={{
              "--sphere-pitch": pitch,
              "--sphere-scale": scale,
              "--pointer-pitch": pointerX,
              "--pointer-yaw": pointerY,
              "--mobile-pitch": mobilePitch,
              "--mobile-scale": mobileScale,
              "--mobile-yaw": mobileYaw,
            } as MotionStyle}
          >
            <div className={`absolute inset-0 ${styles.sphere}`}>{cards}</div>
          </motion.div>
        </div>
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${styles.scrim}`} />
        <div
          aria-hidden="true"
          className={`absolute inset-0 hidden touch-pan-y motion-safe:max-md:block ${styles.dragSurface}`}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
        />
        <motion.div
          className={`relative mx-auto w-full max-w-6xl px-5 text-center sm:px-10 ${styles.copy}`}
          style={{ "--copy-y": copyY, "--copy-opacity": copyOpacity, "--copy-pointer-events": copyPointerEvents } as MotionStyle}
        >
          {children}
        </motion.div>
        <motion.div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-5 max-md:hidden ${styles.hint}`}
          style={{ "--hint-opacity": hintOpacity } as MotionStyle}
        >
          {hint}
        </motion.div>
      </div>
    </div>
  );
}
