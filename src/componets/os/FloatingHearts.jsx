import { motion } from "motion/react";
import { useMemo } from "react";

/** Slow drifting hearts + dust, purely decorative. */
export function FloatingHearts({ count = 12 }) {
  const bits = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: (i * 97) % 100,
        delay: (i * 1.7) % 9,
        dur: 16 + ((i * 3) % 11),
        size: i % 4 === 0 ? 14 : 7,
        heart: i % 3 === 0,
      })),
    [count]
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {bits.map((b) => (
        <motion.span
          key={b.id}
          initial={{
            y: "108%",
            opacity: 0,
          }}
          animate={{
            y: "-15%",
            opacity: [0, 0.7, 0.7, 0],
            x: [0, 18, -12, 0],
          }}
          transition={{
            duration: b.dur,
            delay: b.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: `${b.left}%`,
            fontSize: b.size,
          }}
          className={
            b.heart
              ? "absolute text-accent"
              : "absolute text-ink/25"
          }
        >
          {b.heart ? "❤" : "✦"}
        </motion.span>
      ))}
    </div>
  );
}