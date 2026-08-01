import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { Teddy } from "../decor/Teddy";
import { sfx } from "../../lib/sound";

const rand = (seed, min, max) =>
  min + ((((Math.sin(seed * 127.1) * 43758.5453) % 1) + 1) % 1) * (max - min);

function Balloon({ i }) {
  const left = rand(i + 3, 4, 94);

  return (
    <motion.div
      className="absolute bottom-[-14%]"
      style={{ left: `${left}%` }}
      initial={{ y: 0, opacity: 0 }}
      animate={{
        y: "-125vh",
        opacity: [0, 0.85, 0.85, 0],
        x: [0, 16, -14, 8, 0],
      }}
      transition={{
        duration: 26 + rand(i, 0, 12),
        delay: rand(i + 9, 0, 18),
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <svg width="34" height="52" viewBox="0 0 34 52" aria-hidden>
        <path
          d="M17 2c8 0 14 6.5 14 14.5C31 26 22 33 17 36 12 33 3 26 3 16.5 3 8.5 9 2 17 2Z"
          fill="var(--accent)"
          stroke="var(--berry)"
          strokeWidth="1"
          opacity="0.9"
        />
        <path
          d="M17 36c3 5-3 8 0 14"
          stroke="var(--mauve)"
          strokeWidth="1"
          fill="none"
        />
      </svg>
    </motion.div>
  );
}

function Butterfly({ i }) {
  const top = rand(i + 21, 12, 78);

  return (
    <motion.div
      className="absolute"
      style={{ top: `${top}%`, left: "-8%" }}
      animate={{
        x: ["0vw", "112vw"],
        y: [0, -40, 30, -20, 0],
      }}
      transition={{
        duration: 30 + rand(i + 4, 0, 16),
        delay: rand(i + 2, 0, 22),
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <motion.svg
        width="22"
        height="18"
        viewBox="0 0 22 18"
        aria-hidden
        animate={{ scaleX: [1, 0.4, 1] }}
        transition={{ repeat: Infinity, duration: 0.5 }}
      >
        <ellipse cx="6" cy="7" rx="6" ry="6" fill="var(--rose)" opacity="0.85" />
        <ellipse cx="16" cy="7" rx="6" ry="6" fill="var(--dusty)" opacity="0.85" />
        <ellipse cx="7" cy="13" rx="4" ry="4" fill="var(--peach)" opacity="0.8" />
        <ellipse cx="15" cy="13" rx="4" ry="4" fill="var(--peach)" opacity="0.8" />
        <rect x="10.4" y="3" width="1.3" height="13" rx="0.6" fill="var(--berry)" />
      </motion.svg>
    </motion.div>
  );
}

function Cloud({ i }) {
  const top = rand(i + 41, 4, 40);
  const scale = 0.7 + rand(i + 7, 0, 0.8);

  return (
    <motion.svg
      width="120"
      height="52"
      viewBox="0 0 120 52"
      aria-hidden
      className="absolute"
      style={{ top: `${top}%`, scale }}
      initial={{ x: "-20vw" }}
      animate={{ x: "115vw" }}
      transition={{
        duration: 90 + rand(i, 0, 50),
        delay: rand(i + 5, 0, 30),
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <g fill="var(--card)" opacity="0.75">
        <ellipse cx="34" cy="32" rx="30" ry="18" />
        <ellipse cx="66" cy="26" rx="26" ry="20" />
        <ellipse cx="92" cy="34" rx="22" ry="15" />
      </g>
    </motion.svg>
  );
}

function Sparkle({ i }) {
  const top = rand(i + 61, 6, 92);
  const left = rand(i + 71, 4, 96);

  return (
    <motion.span
      className="absolute text-[var(--dusty)]"
      style={{
        top: `${top}%`,
        left: `${left}%`,
        fontSize: 10 + rand(i, 0, 8),
      }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0.5, 1.15, 0.5],
        rotate: [0, 90, 180],
      }}
      transition={{
        duration: 3.4 + rand(i + 1, 0, 3),
        delay: rand(i + 3, 0, 6),
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      ✦
    </motion.span>
  );
}

function FloatingBit({ i, glyph }) {
  const left = rand(i + 91, 6, 92);

  return (
    <motion.span
      className="absolute text-xl opacity-70"
      style={{
        left: `${left}%`,
        bottom: "-8%",
      }}
      animate={{
        y: "-110vh",
        rotate: [0, 12, -10, 0],
        opacity: [0, 0.75, 0.75, 0],
      }}
      transition={{
        duration: 34 + rand(i, 0, 14),
        delay: rand(i + 6, 0, 26),
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {glyph}
    </motion.span>
  );
}

function CornerTeddy() {
  const [mood, setMood] = useState("wave");
  const [say, setSay] = useState(null);

  const lines = [
    "hi ♡",
    "she's the best, right?",
    "*hugs*",
    "happy birthday!!",
    "one more click?",
  ];

  return (
    <div className="pointer-events-auto absolute bottom-12 right-2 z-20 flex flex-col items-center sm:bottom-14 sm:right-6">
      {say && (
        <motion.span
          initial={{ opacity: 0, y: 8, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          className="hand soft-pill mb-1 px-3 py-1 text-lg"
        >
          {say}
        </motion.span>
      )}

      <motion.button
        aria-label="Pet the teddy"
        whileTap={{ scale: 0.92, rotate: -4 }}
        whileHover={{ scale: 1.05 }}
        onClick={() => {
          sfx.pop();
          setMood("happy");
          setSay(lines[Math.floor(Math.random() * lines.length)]);

          window.setTimeout(() => setSay(null), 2400);
          window.setTimeout(() => setMood("sleep"), 6000);
          window.setTimeout(() => setMood("wave"), 12000);
        }}
      >
        <Teddy
          mood={mood}
          size={96}
          className="drop-shadow-[0_10px_20px_oklch(0.36_0.1_353/25%)] sm:hidden"
        />

        <Teddy
          mood={mood}
          size={140}
          className="hidden drop-shadow-[0_14px_26px_oklch(0.36_0.1_353/25%)] sm:block"
        />
      </motion.button>
    </div>
  );
}

export function DesktopDecor() {
  const seeds = useMemo(
    () => Array.from({ length: 40 }, (_, i) => i + 1),
    []
  );

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {seeds.slice(0, 4).map((i) => (
          <Cloud key={`c${i}`} i={i} />
        ))}

        {seeds.slice(0, 5).map((i) => (
          <Balloon key={`b${i}`} i={i} />
        ))}

        {seeds.slice(0, 3).map((i) => (
          <Butterfly key={`f${i}`} i={i} />
        ))}

        {seeds.slice(0, 14).map((i) => (
          <Sparkle key={`s${i}`} i={i} />
        ))}

        <FloatingBit i={2} glyph="💌" />
        <FloatingBit i={12} glyph="🎀" />
        <FloatingBit i={17} glyph="🌸" />
        <FloatingBit i={23} glyph="✉️" />
        <FloatingBit i={31} glyph="🌷" />

        <span className="hand absolute right-[8%] top-[16%] hidden rotate-6 text-3xl text-mauve opacity-70 lg:block">
          you ♡
        </span>

        <span className="absolute right-[22%] top-[38%] hidden text-2xl opacity-60 lg:block">
          🎀
        </span>

        <span className="absolute right-[14%] top-[54%] hidden text-2xl opacity-60 lg:block">
          🌸
        </span>

        <span className="absolute right-[32%] top-[22%] hidden text-xl opacity-50 lg:block">
          ✦
        </span>
      </div>

      <CornerTeddy />
    </>
  );
}