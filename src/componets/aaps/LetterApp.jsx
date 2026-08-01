import { motion } from "motion/react";
import { useState } from "react";
import { config } from "../../config/birthday";
import { useTypewriter } from "../../hooks/use-typewriter";
import { sfx } from "../../lib/sound";

export function LetterApp() {
  const [open, setOpen] = useState(false);

  const [text, done] = useTypewriter(
    config.letter.body,
    22,
    open,
    sfx.key
  );

  return (
    <div className="px-6 py-8 sm:px-10">
      {!open ? (
        <div className="grid place-items-center py-10">
          <motion.button
            onClick={() => {
              sfx.paper();
              setOpen(true);
            }}
            whileHover={{ scale: 1.03, rotate: -1 }}
            whileTap={{ scale: 0.97 }}
            className="relative"
          >
            <div className="paper-card relative h-40 w-64 overflow-hidden rounded-sm sm:h-48 sm:w-80">
              <div className="absolute inset-x-0 top-0 h-1/2 border-b border-border bg-secondary [clip-path:polygon(0_0,50%_100%,100%_0)]" />

              <div className="absolute inset-0 grid place-items-center">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-lg">
                  ❤
                </span>
              </div>
            </div>

            <p className="hand mt-4 text-center text-muted-foreground">
              click to open — {config.letter.title}
            </p>
          </motion.button>
        </div>
      ) : (
        <motion.article
          initial={{
            rotateX: -80,
            opacity: 0,
            transformOrigin: "top",
          }}
          animate={{
            rotateX: 0,
            opacity: 1,
          }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="paper-card mx-auto max-w-2xl rounded-sm px-6 py-8 sm:px-12 sm:py-12"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            {config.letter.date}
          </p>

          <h2 className="mt-3 text-4xl italic">
            Happy birthday, {config.her}
          </h2>

          <div className="mt-6 h-px w-14 bg-ink/30" />

          <p className="mt-6 whitespace-pre-line text-[15px] leading-8 text-foreground/85">
            {text}
            {!done && (
              <span className="animate-[caret_1s_steps(1)_infinite]">
                |
              </span>
            )}
          </p>

          {done && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8"
            >
              <p className="text-xs text-muted-foreground">
                {config.letter.signature}
              </p>

              <p className="hand mt-1 text-3xl">
                {config.from}
              </p>
            </motion.div>
          )}
        </motion.article>
      )}
    </div>
  );
}