import {
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { useEffect } from "react";

/** Soft cursor glow that trails the pointer (desktop only). */
export function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);

  const sx = useSpring(x, {
    stiffness: 180,
    damping: 22,
    mass: 0.4,
  });

  const sy = useSpring(y, {
    stiffness: 180,
    damping: 22,
    mass: 0.4,
  });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    window.addEventListener("pointermove", onMove);

    return () => {
      window.removeEventListener("pointermove", onMove);
    };
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{
        left: sx,
        top: sy,
      }}
      className="pointer-events-none fixed z-[60] hidden h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--accent)_45%,transparent)_0%,transparent_62%)] opacity-45" />
    </motion.div>
  );
}