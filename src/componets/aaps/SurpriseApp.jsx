import confetti from "canvas-confetti";
import { motion } from "motion/react";
import { useState } from "react";
import { sfx } from "../../lib/sound";

export function SurpriseApp({ onFinale }) {
  const [opened, setOpened] = useState(false);

  return (
    <div className="grid place-items-center gap-8 px-6 py-14">
      {!opened ? (
        <motion.button
          onClick={() => {
            sfx.gift();

            confetti({
              particleCount: 90,
              spread: 70,
              colors: ["#8C4B63", "#E8C7CF", "#F7EDE6"],
            });

            setOpened(true);
          }}
          whileHover={{ scale: 1.05, rotate: -2 }}
          whileTap={{ scale: 0.95 }}
          animate={{ y: [0, -6, 0] }}
          transition={{
            y: {
              repeat: Infinity,
              duration: 2.6,
              ease: "easeInOut",
            },
          }}
          className="grid place-items-center"
        >
          <span className="text-7xl">🎁</span>

          <span className="hand mt-4 text-2xl">
            shake me
          </span>
        </motion.button>
      ) : (
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.94,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          className="paper-card max-w-md rounded-sm px-8 py-10 text-center"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            one last thing
          </p>

          <p className="hand mt-4 text-2xl">
            There's a room in this computer I haven't shown you yet.
            It's dark, and it's full of stars.
          </p>

          <motion.button
            onClick={onFinale}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="mt-7 border border-ink bg-ink px-6 py-2.5 font-mono text-xs tracking-[0.2em] text-paper"
          >
            OPEN IT →
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}