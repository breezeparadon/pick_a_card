import { animate, useAnimationFrame, useMotionValue } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { drawStickNumber } from "@/lib/siamsi/draw";
import { addEnergy, hasEnoughEnergy, shakeProgress } from "@/lib/siamsi/shake";

type Phase = { step: "idle" | "shaking" } | { step: "fallen" | "open"; number: number; quick: boolean; round: number };
type Hold = { kind: "key"; key: string } | { kind: "pointer"; id: number; startX: number; lastX: number };
type MotionConstructor = typeof DeviceMotionEvent & { requestPermission?: () => Promise<string> };

const spring = { type: "spring", stiffness: 300, damping: 14 } as const;
const touchQuery = "(any-pointer: coarse)";
const reduceQuery = "(prefers-reduced-motion: reduce)";
const noSubscription = () => () => {};

function requestMotionPermission() {
  const event = window.DeviceMotionEvent as MotionConstructor | undefined;
  return typeof event?.requestPermission === "function" ? event.requestPermission.bind(event) : undefined;
}

function isPermissionRequired() {
  return !!requestMotionPermission();
}

export function useShake(reduced: boolean) {
  const [phase, setPhase] = useState<Phase>({ step: "idle" });
  const [motionEnabled, setMotionEnabled] = useState(false);
  const needsPermission = useSyncExternalStore(noSubscription, isPermissionRequired, () => false);
  const current = useRef<Phase>({ step: "idle" });
  const hold = useRef<Hold | null>(null);
  const round = useRef(0);
  const energy = useRef({ energy: 0 });
  const drag = useRef({ x: 0, boost: 0 });
  const sensor = useRef({ intensity: 0, expires: 0 });
  const progress = useMotionValue(0);
  const rattle = useMotionValue(0);
  const rotation = useMotionValue(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const wasShaking = useRef(false);
  const settledAt = useRef(0);

  function transition(next: Phase) {
    current.current = next;
    setPhase(next);
  }

  function stopHold() {
    hold.current = null;
    drag.current = { x: 0, boost: 0 };
  }

  function draw(quick = false) {
    if ("number" in current.current) return;
    stopHold();
    progress.set(1);
    transition({ step: "fallen", number: drawStickNumber(), quick, round: ++round.current });
  }

  function start(next: Hold) {
    if (hold.current || "number" in current.current) return;
    if (reduced || window.matchMedia(reduceQuery).matches) {
      draw();
      return;
    }
    hold.current = next;
    if (current.current.step === "idle") transition({ step: "shaking" });
  }

  function open() {
    const state = current.current;
    if (state.step === "fallen") transition({ ...state, step: "open" });
  }

  function reset() {
    energy.current = { energy: 0 };
    sensor.current = { intensity: 0, expires: 0 };
    progress.set(0);
    transition({ step: "idle" });
  }

  useEffect(() => {
    function cancel() {
      hold.current = null;
      drag.current = { x: 0, boost: 0 };
      sensor.current = { intensity: 0, expires: 0 };
      energy.current = { energy: 0 };
    }
    window.addEventListener("blur", cancel);
    document.addEventListener("visibilitychange", cancel);
    return () => {
      window.removeEventListener("blur", cancel);
      document.removeEventListener("visibilitychange", cancel);
    };
  }, []);

  useEffect(() => {
    if (motionEnabled || needsPermission) return;
    function enableOnInteraction() {
      if (window.matchMedia(touchQuery).matches && !isPermissionRequired()) setMotionEnabled(true);
    }
    window.addEventListener("pointerdown", enableOnInteraction);
    window.addEventListener("keydown", enableOnInteraction);
    return () => {
      window.removeEventListener("pointerdown", enableOnInteraction);
      window.removeEventListener("keydown", enableOnInteraction);
    };
  }, [motionEnabled, needsPermission]);

  useEffect(() => {
    if (!motionEnabled) return;
    let previous: number[] | undefined;
    function onMotion(event: DeviceMotionEvent) {
      if (document.hidden || "number" in current.current) {
        previous = undefined;
        return;
      }
      const linear = event.acceleration;
      const gravity = event.accelerationIncludingGravity;
      let magnitude = 0;
      if (linear && (linear.x !== null || linear.y !== null || linear.z !== null)) {
        magnitude = Math.hypot(linear.x ?? 0, linear.y ?? 0, linear.z ?? 0);
      } else if (gravity) {
        // Use changes in the gravity-inclusive vector when linear acceleration is unavailable.
        const sample = [gravity.x ?? 0, gravity.y ?? 0, gravity.z ?? 0];
        const last = previous;
        if (last) magnitude = Math.hypot(...sample.map((value, axis) => value - last[axis]));
        previous = sample;
      }
      if (magnitude > 3) {
        sensor.current = { intensity: Math.min(1.6, magnitude / 7), expires: performance.now() + 180 };
      }
    }
    window.addEventListener("devicemotion", onMotion);
    return () => window.removeEventListener("devicemotion", onMotion);
  }, [motionEnabled]);

  async function enableMotion() {
    try {
      const request = requestMotionPermission();
      if (request && await request() === "granted") setMotionEnabled(true);
    } catch {
      // A denied or unavailable sensor leaves all manual controls available.
    }
  }

  useAnimationFrame((time, delta) => {
    const state = current.current;
    if (!("number" in state)) {
      const sensorIntensity = performance.now() < sensor.current.expires ? sensor.current.intensity : 0;
      const intensity = Math.max(hold.current ? 1 + drag.current.boost : 0, sensorIntensity);
      const dt = Math.min(delta, 50);
      drag.current.boost *= Math.exp(-dt / 120);
      energy.current = addEnergy(energy.current, dt, intensity);
      progress.set(shakeProgress(energy.current));
      if (hasEnoughEnergy(energy.current) || (reduced && intensity > 0)) draw();
      else {
        const nextStep = intensity > 0 ? "shaking" : "idle";
        if (state.step !== nextStep) transition({ step: nextStep });
      }
    }

    const step = current.current.step;
    const shaking = step === "shaking" && !reduced;
    const wave = time * Math.PI * 2 / 1000;
    if (shaking) {
      if (!wasShaking.current) {
        rotation.stop();
        x.stop();
        y.stop();
      }
      rotation.set(12 * Math.sin(wave * 7));
      x.set(drag.current.x + 6 * Math.cos(wave * 7));
      y.set(-3 * Math.abs(Math.sin(wave * 7)));
    } else if (reduced) {
      rotation.jump(0);
      x.jump(0);
      y.jump(0);
    } else if (wasShaking.current) {
      settledAt.current = time + 800;
      animate(rotation, 0, spring);
      animate(x, 0, spring);
      animate(y, 0, spring);
    } else if (step === "idle" && time >= settledAt.current) {
      const sway = Math.min(1, (time - settledAt.current) / 350);
      rotation.set(1.5 * sway * Math.sin(wave / 4));
    } else if (step !== "idle" && time >= settledAt.current) {
      rotation.set(0);
    }
    wasShaking.current = shaking;
    rattle.set(shaking ? wave * 7 : 0);
  });

  function endPointer(event: PointerEvent<HTMLButtonElement>) {
    if (hold.current?.kind === "pointer" && hold.current.id === event.pointerId) stopHold();
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  const controls = {
    onPointerDown(event: PointerEvent<HTMLButtonElement>) {
      if (!event.isPrimary || event.button !== 0 || hold.current || "number" in current.current) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      start({ kind: "pointer", id: event.pointerId, startX: event.clientX, lastX: event.clientX });
    },
    onPointerMove(event: PointerEvent<HTMLButtonElement>) {
      const pointer = hold.current;
      if (pointer?.kind !== "pointer" || pointer.id !== event.pointerId) return;
      // Capture retargets moves outside the button, so check its stationary bounds too.
      const bounds = event.currentTarget.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) {
        endPointer(event);
        return;
      }
      drag.current.x = 24 * Math.tanh((event.clientX - pointer.startX) / 48);
      drag.current.boost = Math.min(1, drag.current.boost + Math.abs(event.clientX - pointer.lastX) / 36);
      pointer.lastX = event.clientX;
    },
    onPointerUp: endPointer,
    onPointerCancel: endPointer,
    onPointerLeave: endPointer,
    onLostPointerCapture: endPointer,
    onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
      if (event.key !== " " && event.key !== "Enter") return;
      event.preventDefault();
      if (!event.repeat) start({ kind: "key", key: event.key });
    },
    onKeyUp(event: KeyboardEvent<HTMLButtonElement>) {
      if (hold.current?.kind === "key" && hold.current.key === event.key) {
        event.preventDefault();
        stopHold();
      }
    },
    onBlur() {
      if (hold.current?.kind === "key") stopHold();
    },
    // Assistive technologies can activate a native button without pointer or key events.
    onClick(event: MouseEvent<HTMLButtonElement>) {
      if (event.detail === 0) draw();
    },
  };

  return { phase, draw, open, reset, controls, progress, rattle, rotation, x, y, enableMotion, showPermission: needsPermission && !motionEnabled };
}
