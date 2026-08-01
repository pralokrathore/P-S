import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { config } from "../config/birthday";
import { useTypewriter } from "../hooks/use-typewriter";
import { sfx, startPiano } from "../lib/sound";

function heartPoints(n) {
  return Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;

    const x = 16 * Math.sin(t) ** 3;

    const y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);

    return {
      x: 50 + x * 2.1,
      y: 48 - y * 2.1,
    };
  });
}

export function Finale({ onExit }) {
  const [stage, setStage] = useState("typing");
  const [line, setLine] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const stars = useMemo(() => heartPoints(34), []);

  const text =
    config.final.typed[
      Math.min(line, config.final.typed.length - 1)
    ];

  const [typed, done] = useTypewriter(
    text,
    42,
    stage === "typing",
    sfx.key
  );

  useEffect(() => {
    if (stage !== "typing" || !done) return;

    const id = setTimeout(() => {
      if (line < config.final.typed.length - 1) {
        setLine((l) => l + 1);
      } else {
        setStage("asking");
      }
    }, 1200);

    return () => clearTimeout(id);
  }, [done, line, stage]);

  useEffect(() => {
    if (stage !== "sky") return;
    return startPiano();
  }, [stage]);

  return (
    <div className="fixed inset-0 z-[80] overflow-hidden bg-night text-paper">

      {/* Starfield */}
      <div
        aria-hidden
        className="absolute inset-0"
      >
        {Array.from({ length: 70 }, (_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-paper"
            style={{
              left: `${(i * 61) % 100}%`,
              top: `${(i * 37) % 100}%`,
              width: i % 7 === 0 ? 2.5 : 1.4,
              height: i % 7 === 0 ? 2.5 : 1.4,
            }}
            animate={{
              opacity: [0.15, 0.75, 0.15],
            }}
            transition={{
              duration: 3 + (i % 5),
              repeat: Infinity,
              delay: (i % 11) * 0.3,
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
              {stage === "typing" && (
          <motion.div
            key="typing"
            exit={{ opacity: 0, y: -14 }}
            className="relative grid h-full place-items-center px-8 text-center"
          >
            <p className="max-w-2xl font-display text-3xl italic leading-snug sm:text-5xl">
              {typed}
              <span className="animate-[caret_1s_steps(1)_infinite]">
                |
              </span>
            </p>
          </motion.div>
        )}

        {stage === "asking" && (
          <motion.div
            key="asking"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="relative grid h-full place-items-center px-6"
          >
            <div className="window-chrome w-[min(92vw,30rem)] rounded-sm text-foreground">

              <div className="flex items-center justify-between bg-ink px-2.5 py-1.5">
                <span className="font-mono text-[11px] text-paper">
                  birthday-os — one question
                </span>

                <span className="grid h-4 w-4 place-items-center border border-paper/60 text-[9px] text-paper">
                  ✕
                </span>
              </div>

              <div className="paper-grain px-7 py-9 text-center">

                <span className="text-3xl">❤</span>

                <p className="mt-4 font-display text-2xl italic">
                  {config.final.question}
                </p>

                <div className="relative mt-8 flex items-center justify-center gap-4">

                  <motion.button
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      sfx.gift();

                      confetti({
                        particleCount: 180,
                        spread: 110,
                        colors: [
                          "#8C4B63",
                          "#E8C7CF",
                          "#F7EDE6",
                        ],
                      });

                      setStage("sky");
                    }}
                    className="border border-ink bg-ink px-7 py-2.5 font-mono text-xs tracking-[0.2em] text-paper"
                  >
                    YES ❤
                  </motion.button>

                                    <motion.button
                    animate={noPos}
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 18,
                    }}
                    onPointerEnter={() => {
                      sfx.pop();

                      setNoPos({
                        x: (Math.random() - 0.5) * 260,
                        y: (Math.random() - 0.5) * 160,
                      });
                    }}
                    className="border border-ink/30 px-7 py-2.5 font-mono text-xs tracking-[0.2em] text-muted-foreground"
                  >
                    no
                  </motion.button>

                </div>
              </div>
            </div>
          </motion.div>
        )}

        {stage === "sky" && (
          <motion.div
            key="sky"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative grid h-full grid-rows-[1fr_auto] overflow-y-auto"
          >
            <div className="relative grid place-items-center py-10">

              {/* Heart Constellation */}

              <div className="relative h-[24rem] w-[24rem]">

                {stars.map((p, i) => (
                  <motion.span
                    key={i}
                    className="absolute h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]"
                    style={{
                      left: `${p.x}%`,
                      top: `${p.y}%`,
                    }}
                    initial={{
                      opacity: 0,
                      scale: 0,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    transition={{
                      delay: 0.3 + i * 0.045,
                      type: "spring",
                      stiffness: 300,
                      damping: 16,
                    }}
                  />
                ))}

                <motion.img
                  src={config.finale.src}
                  alt={config.finale.caption}
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                  }}
                  animate={{
                    opacity: 0.95,
                    scale: 1,
                  }}
                  transition={{
                    delay: 2,
                    duration: 1.6,
                  }}
                  className="absolute inset-0 m-auto h-28 w-28 rounded-full border border-paper/30 object-cover"
                />
              </div>
            </div>

                        <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 2.8,
                duration: 1.2,
              }}
              className="px-8 pb-12 text-center"
            >
              <p className="hand mx-auto max-w-2xl text-3xl leading-snug text-paper">
                {config.final.message}
              </p>

              <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">
                {config.final.credit}
              </p>

              <button
                onClick={onExit}
                className="mt-6 border border-paper/30 px-5 py-2 font-mono text-[10px] tracking-[0.2em] text-paper/70 transition hover:bg-paper/10"
              >
                ← back to desktop
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Finale;