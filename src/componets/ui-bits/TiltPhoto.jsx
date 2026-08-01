import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

/** Photo with 3D tilt-on-hover. */
export function TiltPhoto({
  src,
  alt,
  className = "",
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rx = useSpring(
    useTransform(my, [-0.5, 0.5], [8, -8]),
    {
      stiffness: 220,
      damping: 18,
    }
  );

  const ry = useSpring(
    useTransform(mx, [-0.5, 0.5], [-10, 10]),
    {
      stiffness: 220,
      damping: 18,
    }
  );

  function move(e) {
    const r = e.currentTarget.getBoundingClientRect();

    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <motion.div
      onPointerMove={move}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{
        rotateX: rx,
        rotateY: ry,
        transformPerspective: 700,
      }}
      className={`overflow-hidden border border-border bg-card shadow-[var(--shadow-paper)] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
}