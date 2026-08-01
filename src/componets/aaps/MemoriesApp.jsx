import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { config } from "../../config/birthday";
import { TiltPhoto } from "../ui-bits/TiltPhoto";

function SectionLabel({ n, children }) {
  return (
    <div className="mb-6 flex items-baseline gap-3">
      <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
        {n}
      </span>

      <h3 className="text-2xl italic">{children}</h3>

      <span className="h-px flex-1 bg-ink/15" />
    </div>
  );
}

export function MemoriesApp() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    container: ref,
  });

  const heroY = useTransform(
    scrollYProgress,
    [0, 0.2],
    ["0%", "18%"]
  );

  return (
    <div ref={ref} className="no-scrollbar h-full overflow-y-auto">
      {/* Hero */}
      <div className="relative h-[60vh] overflow-hidden">
        <motion.img
          src={config.hero.src}
          alt={config.hero.caption}
          style={{ y: heroY }}
          className="absolute inset-x-0 top-[-10%] h-[125%] w-full object-cover"
        />

        <div className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--night)_75%,transparent),transparent_55%)]" />

        <div className="absolute bottom-6 left-6 right-6">
          <h2 className="font-display text-4xl text-paper sm:text-6xl">
            A year of you
          </h2>

          <p className="hand text-2xl text-paper/85">
            {config.hero.caption}
          </p>
        </div>
      </div>

      <div className="space-y-20 px-6 py-14 sm:px-12">
        {/* Timeline */}
        <section>
          <SectionLabel n="01">the timeline</SectionLabel>

          <ol className="relative space-y-10 border-l border-ink/20 pl-6">
            {config.timeline.map((t, i) => (
              <motion.li
                key={t.title}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative grid gap-4 sm:grid-cols-[9rem_1fr] sm:items-start"
              >
                <span className="absolute -left-[1.72rem] top-2 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-paper" />

                <TiltPhoto
                  src={t.src}
                  alt={t.title}
                  className="h-32 w-full rounded-sm sm:h-28"
                />

                <div>
                  <p className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground">
                    {t.date}
                  </p>

                  <h4 className="mt-1 font-display text-2xl">
                    {t.title}
                  </h4>

                  <p className="mt-1 max-w-prose text-sm leading-7 text-foreground/75">
                    {t.story}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </section>
        
        

        {/* Scrapbook1 */}
        <section>
          <SectionLabel n="02">scrapbook pages</SectionLabel>

          <div className="grid gap-8 sm:grid-cols-2">
            {config.scrapbookMY.map((p, i) => (
              <motion.figure
                key={p.note}
                initial={{
                  opacity: 0,
                  y: 26,
                  rotate: i % 2 ? 2 : -2,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 16,
                }}
                className="paper-card relative rounded-sm p-3 pb-6"
                style={{
                  rotate: `${i % 2 ? 1.4 : -1.6}deg`,
                }}
              >
                <img
                  src={p.src}
                  alt=""
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />

                <figcaption className="hand mt-3 px-1 text-xl">
                  {p.note}
                </figcaption>

                <span className="absolute -right-2 -top-2 rotate-12 text-xl">
                  📎
                </span>
              </motion.figure>
            ))}
          </div>
        </section>

        

        {/* Memory wall */}
        <section>
          <SectionLabel n="03">the memory wall</SectionLabel>

          <div className="flex flex-wrap gap-4">
            {config.wall.map((item, i) => {
              const rot = `${((i * 37) % 9) - 4}deg`;

              if (item.kind === "photo")
                return (
                  <motion.div
                    key={i}
                    whileHover={{
                      scale: 1.05,
                      rotate: 0,
                      zIndex: 5,
                    }}
                    style={{ rotate: rot }}
                    className="paper-card tape relative w-40 rounded-sm p-2"
                  >
                    <img
                      src={item.src}
                      alt=""
                      loading="lazy"
                      className="h-28 w-full object-cover"
                    />

                    <p className="hand mt-1 text-center text-lg">
                      {item.label}
                    </p>
                  </motion.div>
                );

              if (item.kind === "ticket")
                return (
                  <motion.div
                    key={i}
                    whileHover={{
                      y: -4,
                      rotate: 0,
                    }}
                    style={{ rotate: rot }}
                    className="w-56 rounded-sm border border-dashed border-ink/40 bg-secondary px-4 py-3"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-widest text-ink">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.sub}
                    </p>
                  </motion.div>
                );

              return (
                <motion.p
                  key={i}
                  whileHover={{
                    y: -4,
                    rotate: 0,
                  }}
                  style={{ rotate: rot }}
                  className="hand w-44 bg-accent/70 px-4 py-5 text-xl shadow-[var(--shadow-paper)]"
                >
                  {item.text}
                </motion.p>
              );
            })}
          </div>
        </section>

        {/* Finale */}
        <section>
          <SectionLabel n="04">and finally</SectionLabel>

          <motion.figure
            initial={{
              opacity: 0,
              scale: 0.96,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="paper-card rounded-sm p-3"
          >
            <img
              src={config.finale.src}
              alt=""
              loading="lazy"
              className="h-72 w-full object-contain    sm:h-96"
            />

            <figcaption className="hand mt-3 text-center text-2xl">
              {config.finale.caption}
            </figcaption>
          </motion.figure>
        </section>
      </div>
    </div>
  );
}