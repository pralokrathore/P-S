import {
  AnimatePresence,
  motion,
  useAnimationControls,
} from "motion/react";

import { useState } from "react";

import { config } from "../../config/birthday.js";
import { Teddy } from "../decor/Teddy.jsx";
import { sfx } from "../../lib/sound.js";

const KEYS = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "⌫",
  "0",
  "♥",
];

function Petals() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {Array.from({ length: 16 }, (_, i) => (
        <motion.span
          key={i}
          className="absolute text-lg opacity-70"
          style={{
            left: `${(i * 61) % 96}%`,
            top: "-8%",
          }}
          animate={{
            y: "115vh",
            rotate: [0, 180, 360],
            x: [0, 24, -18, 0],
          }}
          transition={{
            duration: 11 + (i % 6) * 2,
            delay: (i * 0.9) % 8,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {i % 3 === 0
            ? "🌸"
            : i % 3 === 1
            ? "🌷"
            : "❀"}
        </motion.span>
      ))}
    </div>
  );
}

function Ambience() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {Array.from({ length: 18 }, (_, i) => (
        <motion.span
          key={i}
          className="absolute"
          style={{
            left: `${(i * 53) % 97}%`,
            bottom: "-6%",
            fontSize: 9 + (i % 4) * 4,
          }}
          animate={{
            y: "-110vh",
            opacity: [0, 0.8, 0.8, 0],
            x: [0, 16, -14, 0],
          }}
          transition={{
            duration: 15 + (i % 7) * 2,
            delay: (i * 1.3) % 10,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <span
            className={
              i % 3 === 0
                ? "text-[var(--dusty)]"
                : "text-[var(--mauve)]"
            }
          >
            {i % 3 === 0 ? "♥" : "✦"}
          </span>
        </motion.span>
      ))}
    </div>
  );
}
function ErrorScreen({ onRetry }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 1.03,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        scale: 0.98,
        filter: "blur(6px)",
      }}
      transition={{
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="paper-grain fixed inset-0 z-[80] grid place-items-center overflow-hidden px-5"
    >
      <Petals />

      {Array.from({ length: 10 }, (_, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="pointer-events-none absolute text-xl opacity-60"
          style={{
            left: `${(i * 71) % 92}%`,
            top: "-6%",
          }}
          animate={{
            y: "112vh",
            rotate: [0, -25, 20, 0],
          }}
          transition={{
            duration: 9 + (i % 5) * 2.5,
            delay: (i * 1.1) % 6,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          💔
        </motion.span>
      ))}

      <div className="relative z-10 w-full max-w-sm text-center">
        <motion.div
          initial={{
            y: 16,
            opacity: 0,
          }}
          animate={{
            y: 0,
            opacity: 1,
          }}
          transition={{
            type: "spring",
            stiffness: 160,
            damping: 14,
          }}
          className="mx-auto w-fit"
        >
          <Teddy
            mood="sad"
            size={168}
          />
        </motion.div>

        <p className="hand mt-4 text-3xl leading-tight text-[var(--berry)]">
          {config.pinError}
        </p>

        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          hint — {config.pinHint}
        </p>

        <motion.button
          onClick={() => {
            sfx.pop();
            onRetry();
          }}
          whileHover={{
            scale: 1.04,
            y: -2,
          }}
          whileTap={{
            scale: 0.96,
          }}
          transition={{
            type: "spring",
            stiffness: 380,
            damping: 16,
          }}
          className="soft-pill mt-8 min-h-12 w-full px-8 py-3 font-mono text-xs uppercase tracking-[0.25em] text-[var(--berry)]"
        >
          Try again ♡
        </motion.button>
      </div>
    </motion.div>
  );
}
export function LockScreen({ onUnlock }) {
  const [pin, setPin] = useState("");
  const [failed, setFailed] = useState(false);

  const controls = useAnimationControls();

  function submit(value) {
    if (value === String(config.pin)) {
      sfx.unlock();
      onUnlock();
      return;
    }

    sfx.error();

    controls.start({
      x: [0, -12, 11, -8, 6, -3, 0],
      transition: {
        duration: 0.45,
      },
    });

    window.setTimeout(() => {
      setFailed(true);
      setPin("");
    }, 380);
  }

  function press(k) {
    if (k === "⌫") {
      sfx.key();
      setPin((p) => p.slice(0, -1));
      return;
    }

    if (k === "♥") {
      if (pin.length === 2) {
        submit(pin);
      } else {
        sfx.error();
      }
      return;
    }

    if (pin.length >= 2) return;

    sfx.key();

    const next = pin + k;

    setPin(next);

    if (next.length === 2) {
      window.setTimeout(() => {
        submit(next);
      }, 260);
    }
  }

  return (
    <motion.div
      className="paper-grain fixed inset-0 z-40 flex items-center justify-center overflow-hidden px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: "blur(6px)",
      }}
      transition={{
        duration: 0.5,
      }}
    >
      <Ambience />

      <motion.div
        animate={controls}
        className="relative z-10 w-full max-w-[22rem] sm:max-w-[26rem]"
      >
        <motion.div
          initial={{
            y: 26,
            opacity: 0,
            scale: 0.96,
          }}
          animate={{
            y: 0,
            opacity: 1,
            scale: 1,
          }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 16,
          }}
          className="glass-rose relative w-full rounded-3xl px-5 py-7 shadow-[var(--shadow-window)] sm:px-8"
        >
          <div className="flex items-center justify-center gap-3">
            <Teddy
              mood="wave"
              size={92}
              className="shrink-0"
            />

            <div className="min-w-0 text-left">
              <h2 className="truncate text-2xl">
                Hello, {config.her}
              </h2>

              <p className="mt-1 text-xs text-muted-foreground">
                two little numbers, then it's all yours.
              </p>
            </div>
          </div>

                    {/* PIN Dots */}
          <div className="mt-6 flex justify-center gap-4">
            {[0, 1].map((i) => (
              <motion.span
                key={i}
                animate={{
                  scale: pin.length > i ? 1.06 : 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 12,
                }}
                className={`grid h-12 w-12 place-items-center rounded-2xl border text-xl ${
                  pin.length > i
                    ? "border-[var(--berry)] bg-accent text-[var(--berry)]"
                    : "border-border bg-card/70 text-muted-foreground"
                }`}
              >
                {pin[i] ? "•" : ""}
              </motion.span>
            ))}
          </div>

          {/* Keypad */}
          <div className="mx-auto mt-6 grid max-w-[16rem] grid-cols-3 gap-2.5">
            {KEYS.map((k) => (
              <motion.button
                key={k}
                onClick={() => press(k)}
                whileHover={{
                  scale: 1.06,
                  y: -2,
                }}
                whileTap={{
                  scale: 0.92,
                }}
                transition={{
                  type: "spring",
                  stiffness: 480,
                  damping: 15,
                }}
                className={`soft-pill min-h-12 py-3 font-mono text-base ${
                  k === "♥"
                    ? "text-[var(--berry)]"
                    : "text-foreground"
                }`}
                aria-label={
                  k === "⌫"
                    ? "Delete"
                    : k === "♥"
                    ? "Unlock"
                    : k
                }
              >
                {k}
              </motion.button>
            ))}
          </div>

          <p className="hand mt-5 text-center text-[17px] text-muted-foreground">
            psst — {config.pinHint}
          </p>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {failed && (
          <ErrorScreen
            onRetry={() => setFailed(false)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}