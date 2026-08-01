import confetti from "canvas-confetti";
import { motion } from "motion/react";
import { useState } from "react";
import { config } from "../../config/birthday";
import { sfx } from "../../lib/sound";

const CANDLES = [0, 1, 2, 3, 4];

export function CakeApp() {
  const [blown, setBlown] = useState([]);
  const done = blown.length === CANDLES.length;

  function blow(i) {
    if (blown.includes(i)) return;

    sfx.blow();

    const next = [...blown, i];
    setBlown(next);

    if (next.length === CANDLES.length) {
      sfx.gift();

      confetti({
        particleCount: 140,
        spread: 90,
        origin: { y: 0.6 },
        colors: ["#8C4B63", "#E8C7CF", "#F7EDE6"],
        scalar: 0.9,
      });
    }
  }

  return (
    <div className="grid place-items-center px-6 py-12">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {done ? config.cake.done : config.cake.prompt}
      </p>

      <div className="relative mt-10 w-64">
        {/* Candles */}
        <div className="absolute -top-16 left-0 right-0 flex justify-center gap-3">
          {CANDLES.map((i) => (
            <button
              key={i}
              onClick={() => blow(i)}
              className="group relative flex flex-col items-center"
            >
              {!blown.includes(i) ? (
                <span className="h-4 w-2.5 origin-bottom animate-[flicker_0.5s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle_at_50%_70%,#fff6c9,#f0a63c_60%,transparent_75%)]" />
              ) : (
                <motion.span
                  initial={{ opacity: 0.8, y: 0 }}
                  animate={{ opacity: 0, y: -22 }}
                  transition={{ duration: 1.4 }}
                  className="h-4 text-[10px] text-muted-foreground"
                >
                  ~
                </motion.span>
              )}

              <span className="mt-0.5 h-10 w-2 rounded-sm bg-accent transition group-hover:brightness-105" />
            </button>
          ))}
        </div>

        {/* Cake */}
        <motion.div
          animate={done ? { y: [0, -8, 0] } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="overflow-hidden rounded-sm border border-ink/50 shadow-[var(--shadow-paper) ]"
        >
          <div className="h-6 bg-accent" />
          <div className="h-14 bg-card" />
          <div className="h-4 bg-accent/70" />
          <div className="h-16 bg-secondary" />
          <div className="h-3 bg-ink/80" />
        </motion.div>

        <p className="hand mt-6 text-center text-2xl">
          {done
            ? `happy ${config.age}, ${config.her} ❤`
            : "tap each flame"}
        </p>
      </div>
    </div>
  );
}