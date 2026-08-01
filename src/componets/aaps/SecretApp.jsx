import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { config } from "../../config/birthday";
import { useTypewriter } from "../../hooks/use-typewriter.js";
import { sfx } from "../../lib/sound.js";

const FILES = [
  { id: "reasons", glyph: "❤️", name: "Reasons I Love You.txt", lockedAt: 0 },
  { id: "dreams", glyph: "📜", name: "Future Dreams.txt", lockedAt: 1 },
  { id: "letter", glyph: "💌", name: "Secret Letter.txt", lockedAt: 2 },
  { id: "messages", glyph: "🌸", name: "Cute Messages.txt", lockedAt: 3 },
  { id: "hidden", glyph: "📷", name: "Hidden Memories", lockedAt: 4 },
  { id: "final", glyph: "🎁", name: "Final Surprise", lockedAt: 5 },
];

function Stars() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {Array.from({ length: 14 }, (_, i) => (
        <motion.span
          key={i}
          className="absolute text-[var(--dusty)]"
          style={{
            left: `${(i * 67) % 96}%`,
            top: `${(i * 37) % 92}%`,
            fontSize: 8 + (i % 4) * 3,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.6, 1.2, 0.6],
          }}
          transition={{
            duration: 3 + (i % 5),
            delay: (i * 0.7) % 5,
            repeat: Infinity,
          }}
        >
          ✦
        </motion.span>
      ))}
    </div>
  );
}

/* ------------------------------ file bodies ---------------------------- */

function Reasons() {
  const [i, setI] = useState(0);
  const list = config.secret.reasons;

  return (
    <div className="grid place-items-center gap-4">
      <div
        className="relative h-56 w-full max-w-sm"
        style={{ perspective: 1200 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ rotateY: -85, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 85, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 16,
            }}
            className="paper-card absolute inset-0 grid content-center gap-3 rounded-sm px-6 py-8 text-center"
          >
            <span className="absolute left-0 top-0 h-full w-8 border-r border-dashed border-accent" />

            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Reason #{String(i + 1).padStart(2, "0")}
            </p>

            <p className="hand text-2xl leading-snug">
              {list[i]}
            </p>

            <span className="text-sm opacity-60">❀</span>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-3">
        {["‹", "›"].map((g, k) => (
          <motion.button
            key={g}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              sfx.paper();
              setI(
                (v) =>
                  (v + (k ? 1 : -1) + list.length) %
                  list.length
              );
            }}
            className="soft-pill grid h-11 w-11 place-items-center text-lg"
          >
            {g}
          </motion.button>
        ))}

        <span className="font-mono text-[10px] text-muted-foreground">
          {i + 1} / {list.length}
        </span>
      </div>
    </div>
  );
}

function Dreams() {
  const [done, setDone] = useState([]);

  return (
    <ul className="mx-auto grid max-w-sm gap-2.5">
      {config.secret.dreams.map((d, i) => {
        const on = done.includes(i);

        return (
          <motion.li
            key={i}
            whileHover={{ x: 4 }}
          >
            <button
              onClick={() => {
                sfx.pop();
                setDone((v) =>
                  on
                    ? v.filter((x) => x !== i)
                    : [...v, i]
                );
              }}
              className="paper-card flex min-h-12 w-full items-center gap-3 rounded-sm px-4 py-3 text-left"
            >
              <motion.span
                animate={
                  on
                    ? {
                        scale: [1, 1.35, 1],
                        rotate: [0, 12, 0],
                      }
                    : {}
                }
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border ${
                  on
                    ? "border-[var(--berry)] bg-accent"
                    : "border-border"
                }`}
              >
                {on ? "✓" : ""}
              </motion.span>

              <span
                className={`hand min-w-0 text-xl ${
                  on
                    ? "text-muted-foreground line-through"
                    : ""
                }`}
              >
                {d}
              </span>
            </button>
          </motion.li>
        );
      })}
    </ul>
  );
}

function Letter() {
  const [open, setOpen] = useState(false);

  return (
    <div className="grid place-items-center">
      {!open ? (
        <motion.button
          whileHover={{ scale: 1.05, rotate: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            sfx.paper();
            setOpen(true);
          }}
          className="grid place-items-center gap-2"
        >
          <span className="text-6xl">💌</span>
          <span className="hand text-2xl">unfold it</span>
        </motion.button>
      ) : (
        <motion.div
          initial={{
            rotateX: -92,
            opacity: 0,
            y: -20,
          }}
          animate={{
            rotateX: 0,
            opacity: 1,
            y: 0,
          }}
          transition={{
            type: "spring",
            stiffness: 90,
            damping: 15,
          }}
          style={{
            transformPerspective: 1000,
            transformOrigin: "top",
          }}
          className="paper-card w-full max-w-md rounded-sm px-6 py-8"
        >
          <p className="hand whitespace-pre-line text-2xl leading-relaxed">
            {config.secret.letter}
          </p>

          <p className="hand mt-6 text-right text-2xl text-muted-foreground">
            — {config.from}
          </p>
        </motion.div>
      )}
    </div>
  );
}

function Messages() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {config.notes.map((n, i) => (
        <motion.p
          key={i}
          initial={{
            opacity: 0,
            y: 18,
            rotate: 0,
          }}
          animate={{
            opacity: 1,
            y: 0,
            rotate: ((i * 37) % 9) - 4,
          }}
          whileHover={{
            scale: 1.05,
            rotate: 0,
          }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 14,
            delay: i * 0.05,
          }}
          className="hand w-36 rounded-sm bg-accent/70 px-3 py-4 text-lg shadow-[var(--shadow-paper)] sm:w-40"
        >
          {n}
        </motion.p>
      ))}
    </div>
  );
}

function Hidden() {
  const [shown, setShown] = useState([]);

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {config.secret.hidden.map((h, i) => {
        const on = shown.includes(i);

        return (
          <motion.button
            key={i}
            whileHover={{ scale: 1.03 }}
            onClick={() => {
              sfx.shutter();
              setShown((v) => (on ? v : [...v, i]));
            }}
            className="paper-card relative h-40 overflow-hidden rounded-sm p-1.5"
          >
            <img
              src={h.src}
              alt={h.caption}
              loading="lazy"
              className="h-full w-full object-cover"
            />

            <AnimatePresence>
              {!on && (
                <motion.span
                  exit={{
                    opacity: 0,
                    scale: 1.1,
                    filter: "blur(8px)",
                  }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0 grid place-items-center bg-card/95 text-3xl"
                >
                  🔒
                </motion.span>
              )}
            </AnimatePresence>

            {on && (
              <span className="hand absolute inset-x-0 bottom-0 bg-paper/85 py-1 text-lg">
                {h.caption}
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

function Intro() {
  const [typed] = useTypewriter(config.secret.body, 24);

  return (
    <p className="hand mx-auto max-w-lg text-2xl leading-relaxed">
      {typed}
    </p>
  );
}
export function SecretApp({ onFinale }) {
  const [unlocked, setUnlocked] = useState([]);
  const [openFile, setOpenFile] = useState(null);

  const nextIndex = unlocked.length;

  function tap(f, i) {
    if (unlocked.includes(f.id)) {
      sfx.pop();

      if (f.id === "final") {
        onFinale?.();
        return;
      }

      setOpenFile(f.id);
      return;
    }

    if (i !== nextIndex) {
      sfx.error();
      return;
    }

    sfx.unlock();

    setUnlocked((u) => [...u, f.id]);
  }

  return (
    <div className="relative px-4 py-8 sm:px-10">
      <Stars />

      <div className="relative">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          {config.secret.title}
        </p>

        <div className="mt-5">
          <Intro />
        </div>

        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          /secret — unlock them in order
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FILES.map((f, i) => {
            const isOpen = unlocked.includes(f.id);
            const isNext = i === nextIndex;

            return (
              <motion.button
                key={f.id}
                onClick={() => tap(f, i)}
                whileHover={{
                  scale: 1.04,
                  y: -3,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 18,
                }}
                animate={
                  isNext
                    ? {
                        boxShadow: [
                          "0 0 0 0 rgba(0,0,0,0)",
                          "0 0 22px 2px oklch(0.87 0.055 10 / 70%)",
                          "0 0 0 0 rgba(0,0,0,0)",
                        ],
                      }
                    : {}
                }
                className={`paper-card flex min-h-24 flex-col items-center justify-center gap-1.5 rounded-sm px-2 py-4 text-center ${
                  isOpen ? "" : "opacity-80"
                }`}
              >
                <span className="text-2xl">
                  {isOpen ? f.glyph : "🔒"}
                </span>

                <span className="font-mono text-[10px] leading-tight">
                  {f.name}
                </span>

                {!isOpen && (
                  <span className="hand text-base text-muted-foreground">
                    {isNext ? "tap to unlock" : "locked"}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {openFile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[72] grid place-items-center bg-night/80 p-3 backdrop-blur-sm sm:p-8"
            onClick={() => setOpenFile(null)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{
                y: 26,
                scale: 0.95,
                opacity: 0,
              }}
              animate={{
                y: 0,
                scale: 1,
                opacity: 1,
              }}
              exit={{
                y: 18,
                scale: 0.96,
                opacity: 0,
              }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 20,
              }}
              className="paper-grain no-scrollbar max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-ink"
            >
              <div className="sticky top-0 flex items-center justify-between border-b border-ink/80 bg-ink px-3 py-2">
                <span className="truncate font-mono text-[11px] text-paper">
                  {FILES.find((f) => f.id === openFile)?.name}
                </span>

                <button
                  onClick={() => setOpenFile(null)}
                  aria-label="Close file"
                  className="grid h-7 w-7 place-items-center rounded-sm border border-paper/60 text-xs text-paper"
                >
                  ✕
                </button>
              </div>

              <div className="px-4 py-7 sm:px-8">
                {openFile === "reasons" && <Reasons />}
                {openFile === "dreams" && <Dreams />}
                {openFile === "letter" && <Letter />}
                {openFile === "messages" && <Messages />}
                {openFile === "hidden" && <Hidden />}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}