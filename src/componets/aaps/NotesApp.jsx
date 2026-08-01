import { motion } from "motion/react";
import { useState } from "react";
import { config } from "../../config/birthday";
import { sfx } from "../../lib/sound";

export function NotesApp() {
  const [open, setOpen] = useState(null);

  return (
    <div className="px-6 py-8 sm:px-10">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        pinned to the fridge
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {config.notes.map((n, i) => (
          <motion.button
            key={n}
            drag
            dragMomentum={false}
            dragElastic={0.15}
            onClick={() => {
              sfx.paper();
              setOpen(open === i ? null : i);
            }}
            initial={{
              opacity: 0,
              scale: 0.9,
              rotate: 0,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: ((i * 29) % 7) - 3,
            }}
            transition={{
              type: "spring",
              stiffness: 150,
              damping: 14,
              delay: i * 0.05,
            }}
            whileHover={{
              scale: 1.04,
              rotate: 0,
            }}
            className={`relative grid min-h-32 cursor-grab place-items-center px-5 py-6 text-center shadow-[var(--shadow-paper)] active:cursor-grabbing ${
              i % 2 ? "bg-accent/70" : "bg-secondary"
            }`}
          >
            <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-ink/80" />

            {open === i ? (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="hand text-xl"
              >
                {n}
              </motion.span>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/70">
                note #{i + 1}
              </span>
            )}
          </motion.button>
        ))}
      </div>

      <p className="hand mt-8 text-center text-xl text-muted-foreground">
        drag them around. they're yours. ↯
      </p>
    </div>
  );
}