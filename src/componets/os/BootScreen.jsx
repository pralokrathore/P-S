import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { config } from "../../config/birthday.js";
import { sfx } from "../../lib/sound.js";

export function BootScreen({ onDone }) {
  const [line, setLine] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLine((l) => Math.min(l + 1, config.boot.lines.length));
      sfx.key();
    }, 480);

    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setProgress((p) =>
        Math.min(p + 2 + Math.random() * 4, 100)
      );
    }, 55);

    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (progress < 100) return;

    const id = window.setTimeout(onDone, 700);

    return () => window.clearTimeout(id);
  }, [progress, onDone]);

  return (
    <motion.div
      className="scanlines fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-night"
      exit={{
        opacity: 0,
        filter: "brightness(6)",
        scaleY: 0.004,
      }}
      transition={{
        duration: 0.55,
        ease: [0.7, 0, 0.3, 1],
      }}
    >
      <motion.div
        initial={{
          scaleY: 0.004,
          scaleX: 1.2,
          opacity: 0,
        }}
        animate={{
          scaleY: 1,
          scaleX: 1,
          opacity: 1,
        }}
        transition={{
          duration: 0.75,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="w-[min(90vw,34rem)] px-6 font-mono text-[13px] text-paper/85"
      >
        <p className="mb-6 font-display text-3xl tracking-tight text-paper">
          {config.boot.title}
          <span className="ml-1 animate-[caret_1s_steps(1)_infinite]">
            _
          </span>
        </p>

        <div className="space-y-1.5">
          {config.boot.lines.slice(0, line).map((l) => (
            <motion.p
              key={l}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {l}
            </motion.p>
          ))}
        </div>

        <div className="mt-8 h-2 w-full border border-paper/40 p-[2px]">
          <div
            className="h-full bg-paper/80 transition-[width] duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-2 text-[11px] text-paper/50">
          {Math.floor(progress)}% — do not power off your heart
        </p>
      </motion.div>
    </motion.div>
  );
}