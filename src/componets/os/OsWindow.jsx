import { motion } from "motion/react";
import { useIsMobile } from "../../hooks/use-mobile";
import { sfx } from "../../lib/sound";

export function OsWindow({
  title,
  children,
  onClose,
  onFocus,
  z,
  initial,
  width = "44rem",
  tone = "paper",
}) {
  const isMobile = useIsMobile();

  const pos = isMobile
    ? { x: 0, y: 0 }
    : initial;

  return (
    <motion.div
      drag={!isMobile}
      dragMomentum={false}
      dragElastic={0.04}
      onPointerDown={onFocus}
      initial={{
        opacity: 0,
        scale: 0.9,
        y: pos.y + 26,
        x: pos.x,
        rotate: -0.4,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: pos.y,
        x: pos.x,
        rotate: 0,
      }}
      exit={{
        opacity: 0,
        scale: 0.92,
        y: pos.y + 18,
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 24,
      }}
      style={{
        zIndex: z,
        width: isMobile
          ? "94vw"
          : `min(92vw, ${width})`,
      }}
      className={`window-chrome absolute top-0 flex flex-col rounded-sm ${
        isMobile
          ? "left-[3vw] max-h-[76vh]"
          : "left-0 max-h-[82vh]"
      }`}
    >
      {/* Title Bar */}
      <div className="flex cursor-grab items-center justify-between gap-2 border-b border-ink/80 bg-ink px-2.5 py-2 active:cursor-grabbing">
        <span className="min-w-0 truncate font-mono text-[11px] tracking-wide text-paper">
          {title}
        </span>

        <button
          onClick={(e) => {
            e.stopPropagation();
            sfx.pop();
            onClose();
          }}
          aria-label={`Close ${title}`}
          className="grid h-7 w-7 shrink-0 place-items-center rounded-sm border border-paper/60 text-[10px] leading-none text-paper transition hover:bg-accent hover:text-ink sm:h-5 sm:w-5"
        >
          ✕
        </button>
      </div>

      {/* Window Content */}
      <div
        className={`no-scrollbar flex-1 overflow-y-auto overflow-x-hidden ${
          tone === "night"
            ? "bg-night text-paper"
            : "paper-grain"
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}