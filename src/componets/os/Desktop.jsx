import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";

import { config } from "../../config/birthday.js";
import { OsWindow } from "../os/OsWindow.jsx";
import { FloatingHearts } from "../os/FloatingHearts";
import { DesktopDecor } from "../decor/DesktopDecor.jsx";

import { LetterApp } from "../aaps/LetterApp.jsx";
import { MemoriesApp } from "../aaps/MemoriesApp.jsx";
import { GalleryApp } from "../aaps/GalleryApp.jsx";
import { PlaylistApp } from "../aaps/PlaylistApp.jsx";
import { NotesApp } from "../aaps/NotesApp.jsx";
import { CakeApp } from "../aaps/CakeApp.jsx";
import { SecretApp } from "../aaps/SecretApp.jsx";
import { SurpriseApp } from "../aaps/SurpriseApp.jsx";

import { sfx } from "../../lib/sound.js";

const ICONS = [
  {
    id: "letter",
    glyph: "💌",
    label: "Welcome Letter",
    width: "46rem",
  },
  {
    id: "memories",
    glyph: "❤️",
    label: "Memories",
    width: "56rem",
  },
  {
    id: "gallery",
    glyph: "📷",
    label: "Gallery",
    width: "52rem",
  },
  {
    id: "playlist",
    glyph: "🎵",
    label: "Playlist",
    width: "40rem",
  },
  {
    id: "notes",
    glyph: "🗒️",
    label: "Love Notes",
    width: "44rem",
  },
  {
    id: "cake",
    glyph: "🎂",
    label: "Birthday Cake",
    width: "34rem",
  },
  {
    id: "surprise",
    glyph: "🎁",
    label: "Surprise",
    width: "34rem",
  },
  {
    id: "secret",
    glyph: "⭐",
    label: "Secret Folder",
    width: "40rem",
  },
];

const OFFSETS = [
  { x: 90, y: 70 },
  { x: 150, y: 110 },
  { x: 210, y: 60 },
  { x: 120, y: 150 },
  { x: 260, y: 130 },
];

export function Desktop({ onFinale }) {
  const [open, setOpen] = useState([]);
  const [order, setOrder] = useState([]);

  const launch = useCallback((id) => {
    sfx.pop();

    setOpen((o) => (o.includes(id) ? o : [...o, id]));

    setOrder((o) => [
      ...o.filter((x) => x !== id),
      id,
    ]);
  }, []);

  const close = (id) =>
    setOpen((o) => o.filter((x) => x !== id));

  const focus = (id) =>
    setOrder((o) => [
      ...o.filter((x) => x !== id),
      id,
    ]);

  function body(id) {
    switch (id) {
      case "letter":
        return <LetterApp />;

      case "memories":
        return <MemoriesApp />;

      case "gallery":
        return <GalleryApp />;

      case "playlist":
        return <PlaylistApp />;

      case "notes":
        return <NotesApp />;

      case "cake":
        return <CakeApp />;

      case "secret":
        return (
          <SecretApp
            onFinale={onFinale}
          />
        );

      case "surprise":
        return (
          <SurpriseApp
            onFinale={onFinale}
          />
        );

      default:
        return null;
    }
  }

  return (
    <motion.main
      initial={{
        opacity: 0,
        scale: 1.02,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="paper-grain relative min-h-screen w-full max-w-full overflow-x-hidden pb-24"
    >
      <FloatingHearts />

      <DesktopDecor />

      {/* Menubar */}
      <header className="relative z-30 flex items-center justify-between gap-2 border-b border-ink/15 bg-card/70 px-3 py-1.5 backdrop-blur-sm sm:px-4">
        <span className="min-w-0 truncate font-mono text-[10px] tracking-wide text-ink sm:text-[11px]">
          ❤ BirthdayOS
          <span className="text-muted-foreground">
            {" "}
            — for {config.her}
          </span>
        </span>

        <span className="shrink-0 font-mono text-[10px] text-muted-foreground sm:text-[11px]">
          {config.birthdayDate}
        </span>
      </header>

      <h1 className="sr-only">
        BirthdayOS — an interactive birthday
        experience for {config.her}
      </h1>

            {/* Desktop Icons */}
      <div className="relative z-20 grid w-full grid-cols-4 gap-1 p-3 sm:w-36 sm:grid-cols-1 sm:gap-1 sm:p-4">
        {ICONS.map((icon, i) => (
          <motion.button
            key={icon.id}
            onDoubleClick={() => launch(icon.id)}
            onClick={() => launch(icon.id)}
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.2 + i * 0.06,
              type: "spring",
              stiffness: 200,
              damping: 18,
            }}
            whileHover={{
              scale: 1.06,
              y: -2,
            }}
            whileTap={{
              scale: 0.94,
            }}
            className="group flex min-h-16 flex-col items-center gap-1 rounded-xl px-1 py-2 text-center transition hover:bg-accent/40"
          >
            <span className="text-2xl drop-shadow-sm">
              {icon.glyph}
            </span>

            <span className="w-full truncate font-mono text-[9px] leading-tight text-ink sm:text-[10px]">
              {icon.label}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Desktop Hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="hand pointer-events-none absolute left-40 top-24 z-10 hidden max-w-40 rotate-[-6deg] text-2xl text-muted-foreground sm:block"
      >
        ↖ start here, open the letter
      </motion.p>

      {/* Windows Layer */}
      <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
        <div className="pointer-events-none relative mx-auto h-full max-w-6xl">
          <AnimatePresence>
            {open.map((id) => {
              const icon = ICONS.find((c) => c.id === id);
              const idx = ICONS.indexOf(icon);

              return (
                <div
                  key={id}
                  className="pointer-events-auto"
                >
                  <OsWindow
                    title={`${icon.glyph}  ${icon.label}`}
                    width={icon.width}
                    z={40 + order.indexOf(id)}
                    initial={
                      OFFSETS[
                        idx % OFFSETS.length
                      ]
                    }
                    onClose={() => close(id)}
                    onFocus={() => focus(id)}
                  >
                    {body(id)}
                  </OsWindow>
                </div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

            {/* Taskbar */}
      <footer className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-2 overflow-x-auto border-t border-ink/15 bg-card/85 px-3 py-1.5 backdrop-blur-sm no-scrollbar">
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          open:
        </span>

        {open.length === 0 && (
          <span className="hand shrink-0 text-lg text-muted-foreground">
            nothing yet ♡
          </span>
        )}

        {open.map((id) => {
          const icon = ICONS.find((c) => c.id === id);

          return (
            <button
              key={id}
              onClick={() => focus(id)}
              className="shrink-0 rounded-full border border-ink/25 bg-secondary px-3 py-1.5 font-mono text-[10px] text-ink transition hover:bg-accent/50"
            >
              {icon.glyph}

              <span className="hidden sm:inline">
                {" "}
                {icon.label}
              </span>
            </button>
          );
        })}
      </footer>
    </motion.main>
  );
}