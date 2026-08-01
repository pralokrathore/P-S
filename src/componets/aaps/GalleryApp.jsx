import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { config } from "../../config/birthday";
import { sfx } from "../../lib/sound";

const photos = [...config.gallery.photos];



function Viewer({ index, onClose, onStep }) {
  const p = photos[index];

  useEffect(() => {
    function key(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    }

    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose, onStep]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[75] grid grid-rows-[1fr_auto] bg-night/85 p-3 backdrop-blur-md sm:p-8"
    >
      <button
        onClick={onClose}
        aria-label="Close viewer"
        className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-paper/90 text-lg text-[var(--berry)]"
      >
        ✕
      </button>

      <div className="relative grid min-h-0 place-items-center">
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={p.src}
            alt={p.caption ?? p.title ?? ""}
            loading="lazy"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) onStep(1);
              else if (info.offset.x > 70) onStep(-1);
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 24,
            }}
            className="max-h-[62vh] max-w-full cursor-grab rounded-sm border-4 border-paper object-contain shadow-2xl sm:border-8"
          />
        </AnimatePresence>

        <button
          onClick={() => onStep(-1)}
          aria-label="Previous photo"
          className="absolute left-0 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-paper/85 text-[var(--berry)]"
        >
          ‹
        </button>

        <button
          onClick={() => onStep(1)}
          aria-label="Next photo"
          className="absolute right-0 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-paper/85 text-[var(--berry)]"
        >
          ›
        </button>
      </div>

      <motion.div
        key={`meta-${index}`}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-paper/95 px-5 py-4 text-center"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          {p.date} · {index + 1}/{photos.length}
        </p>

        <h3 className="mt-1 text-xl">{p.title}</h3>

        <p className="hand text-xl text-muted-foreground">
          {p.caption}
        </p>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------ sections ------------------------------ */

function Label({ children }) {
  return (
    <p className="mt-12 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground first:mt-0">
      {children}
    </p>
  );
}

function Shot({ p, onOpen, className = "" }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <button
      onClick={onOpen}
      className={`relative block w-full overflow-hidden ${className}`}
    >
      {!loaded && (
        <span className="absolute inset-0 animate-pulse bg-[linear-gradient(100deg,var(--beige),var(--card),var(--beige))]" />
      )}

      <motion.img
        src={p.src}
        alt={p.caption ?? p.title ?? ""}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className="h-full w-full object-cover"
      />
    </button>
  );
}

export function GalleryApp() {
  const [open, setOpen] = useState(null);

  const openAt = useCallback((src) => {
    const i = photos.findIndex((p) => p.src === src);
    sfx.shutter();
    setOpen(i < 0 ? 0 : i);
  }, []);

  const step = useCallback((dir) => {
    sfx.key();
    setOpen((i) =>
      i === null ? i : (i + dir + photos.length) % photos.length
    );
  }, []);

  const hero = config.gallery.hero;

  return (
    <div className="px-4 py-6 sm:px-10 sm:py-8">
      {/* hero memory */}
      <Label>hero memory</Label>

      <motion.button
        onClick={() => openAt(hero.src)}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="group relative mt-3 block w-full overflow-hidden rounded-sm border border-border"
      >
        <motion.video
          src={hero.src}
          alt={hero.caption}
          autoPlay
          loop
          muted
          playsInline
          className="h-52 w-full object-cover sm:h-72"
          
          whileHover={{ scale: 1.00 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />

        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/70 to-transparent px-4 py-3 text-left">
          <span className="hand block text-xl text-paper">
            {hero.caption}
          </span>

          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/80">
            {hero.title} — {hero.date}
          </span>
        </span>
      </motion.button>

      {/* polaroid wall */}
      <Label>polaroid wall</Label>

      <div className="mt-4 flex flex-wrap justify-center gap-5 sm:gap-8">
        {config.polaroids.map((p, i) => (
          <motion.button
            key={i}
            onClick={() => openAt(p.src)}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotate: ((i * 43) % 11) - 5,
            }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              stiffness: 130,
              damping: 14,
              delay: i * 0.06,
            }}
            whileHover={{ scale: 1.06, rotate: 0, zIndex: 3 }}
            className="paper-card tape relative w-[8.5rem] rounded-sm p-2 pb-8 sm:w-44 sm:p-2.5 sm:pb-9"
          >
            <span className="absolute -left-2 -top-2 text-base">📎</span>

            <img
              src={p.src}
              alt={p.caption}
              loading="lazy"
              className="h-28 w-full object-cover sm:h-40"
            />

            <span className="hand absolute bottom-1 left-0 right-0 text-lg sm:text-xl">
              {p.caption}
            </span>
          </motion.button>
        ))}
      </div>

      {/* scrapbook */}
      <Label>scrapbook pages</Label>

      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        {config.scrapbook.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, rotateX: -12, y: 22 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 16,
              delay: i * 0.08,
            }}
            style={{ transformPerspective: 900 }}
            className="paper-card relative rounded-sm p-3 pb-6"
          >
            <span className="absolute right-2 top-2 text-lg">🌸</span>

            {/* <Shot
              p={{ src: s.src, caption: s.note }}
              onOpen={() => openAt(s.src)}
              className="h-40 rounded-sm"
            /> */}
           <video src={s.src}
              autoPlay
              loop
              muted
              playsInline>

           </video>

            <p className="hand mt-2 text-xl">{s.note}</p>

            <span className="absolute bottom-1 left-3 text-sm opacity-70">
              ✿ ✧ ❀
            </span>
          </motion.div>
        ))}
      </div>

      {/** scrapbook2 */}
      <Label>scrapbook pages</Label>

      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        {config.scrapbook2.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, rotateX: -12, y: 22 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 16,
              delay: i * 0.08,
            }}
            style={{ transformPerspective: 900 }}
            className="paper-card relative rounded-sm p-3 pb-6"
          >
            <span className="absolute right-2 top-2 text-lg">🌸</span>

            {/* <Shot
              p={{ src: s.src, caption: s.note }}
              onOpen={() => openAt(s.src)}
              className="h-40 rounded-sm"
            /> */}
           <video src={s.src}
              autoPlay
              loop
              muted
              playsInline>

           </video>

            <p className="hand mt-2 text-xl">{s.note}</p>

            <span className="absolute bottom-1 left-3 text-sm opacity-70">
              ✿ ✧ ❀
            </span>
          </motion.div>
        ))}
      </div>
            {/* film strip */}
      <Label>film strip</Label>

      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto border-y-4 border-dashed border-ink/60 bg-ink px-2 py-3">
        {config.filmstrip.map((src, i) => (
          <motion.img
            key={i}
            src={src}
            alt=""
            loading="lazy"
            whileHover={{ scale: 1.08 }}
            onClick={() => openAt(src)}
            className="h-20 w-28 shrink-0 cursor-pointer object-cover opacity-90 grayscale-[35%] transition hover:opacity-100 hover:grayscale-0 sm:h-28 sm:w-40"
          />
        ))}
      </div>

      {/* masonry */}
      <Label>everything else</Label>

      <div className="mt-3 columns-2 gap-3 sm:columns-3 [&>*]:mb-3">
        {photos.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              type: "spring",
              stiffness: 140,
              damping: 18,
              delay: (i % 4) * 0.05,
            }}
            className="break-inside-avoid overflow-hidden rounded-sm border border-border"
          >
            <Shot
              p={p}
              onOpen={() => openAt(p.src)}
              className={i % 3 === 0 ? "h-44" : "h-32"}
            />
          </motion.div>
        ))}
      </div>

      {/* memory stack */}
      <Label>memory stack</Label>

      <div className="group relative mx-auto mt-6 h-48 w-52 sm:h-60 sm:w-64">
        {config.gallery.stack.map((src, i) => (
          <motion.img
            key={i}
            src={src}
            alt=""
            loading="lazy"
            onClick={() => openAt(src)}
            initial={{ rotate: (i - 1.5) * 4, y: i * 3 }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 9 }}
            animate={{ rotate: (i - 1.5) * 4 }}
            className="paper-card absolute inset-0 h-full w-full cursor-pointer border-4 border-card object-cover transition-transform duration-500 group-hover:[transform:rotate(var(--tw-rotate))_translateX(calc(var(--i)*10px))]"
            style={{
              zIndex: i,
              "--i": i - 1.5,
            }}
          />
        ))}
      </div>

      <p className="hand mt-4 text-center text-xl text-muted-foreground">
        hover to fan them out ♡
      </p>

      <AnimatePresence>
        {open !== null && (
          <Viewer
            index={open}
            onClose={() => setOpen(null)}
            onStep={step}
          />
        )}
      </AnimatePresence>
    </div>
  );
}