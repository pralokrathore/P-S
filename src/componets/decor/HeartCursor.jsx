import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** Soft heart particles that trail the cursor. Disabled on touch devices. */
export function HeartCursor() {
  const [bits, setBits] = useState([]);
  const id = useRef(0);
  const last = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    function move(e) {
      const now = performance.now();

      if (now - last.current < 110) return;

      last.current = now;

      const glyph = Math.random() > 0.6 ? "✦" : "♥";

      const bit = {
        id: id.current++,
        x: e.clientX,
        y: e.clientY,
        glyph,
      };

      setBits((b) => [...b.slice(-14), bit]);

      window.setTimeout(() => {
        setBits((b) => b.filter((p) => p.id !== bit.id));
      }, 1100);
    }

    window.addEventListener("pointermove", move);

    return () => {
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      <AnimatePresence>
        {bits.map((b) => (
          <motion.span
            key={b.id}
            initial={{
              opacity: 0.9,
              scale: 0.6,
              x: b.x,
              y: b.y,
            }}
            animate={{
              opacity: 0,
              scale: 1.25,
              y: b.y - 42,
              x: b.x + (b.id % 2 ? 14 : -14),
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.05,
              ease: "easeOut",
            }}
            className="absolute text-sm text-[var(--dusty)]"
          >
            {b.glyph}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}