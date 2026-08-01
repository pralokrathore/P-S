import { motion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Hand-drawn style teddy bear, fully SVG so it scales and themes with tokens.
 */
export function Teddy({
  mood = "happy",
  size = 120,
  className = "",
}) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (mood === "sleep") return;

    let t;

    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true);

        window.setTimeout(() => {
          setBlink(false);
        }, 130);

        loop();
      }, 2200 + Math.random() * 3200);
    };

    loop();

    return () => window.clearTimeout(t);
  }, [mood]);

  const eyesClosed =
    blink || mood === "sleep" || mood === "sad";

  return (
    <motion.svg
      viewBox="0 0 120 130"
      width={size}
      height={(size * 130) / 120}
      className={className}
      aria-hidden
      animate={
        mood === "sleep"
          ? {
              y: [0, 2, 0],
              scale: [1, 1.02, 1],
            }
          : mood === "sad"
          ? {
              y: [0, 3, 0],
              rotate: [-1.5, 1.5, -1.5],
            }
          : {
              y: [0, -4, 0],
            }
      }
      transition={{
        repeat: Infinity,
        duration: mood === "sleep" ? 4 : 3.2,
        ease: "easeInOut",
      }}
    >
      {/* ears */}
      <circle cx="26" cy="30" r="16" fill="var(--dusty)" />
      <circle cx="94" cy="30" r="16" fill="var(--dusty)" />
      <circle cx="26" cy="30" r="8" fill="var(--rose)" />
      <circle cx="94" cy="30" r="8" fill="var(--rose)" />

      {/* body */}
      <ellipse cx="60" cy="98" rx="36" ry="28" fill="var(--dusty)" />
      <ellipse cx="60" cy="102" rx="22" ry="18" fill="var(--peach)" />

      {/* legs */}
      <ellipse cx="34" cy="120" rx="14" ry="9" fill="var(--dusty)" />
      <ellipse cx="86" cy="120" rx="14" ry="9" fill="var(--dusty)" />
      <ellipse cx="34" cy="120" rx="7" ry="4.5" fill="var(--rose)" />
      <ellipse cx="86" cy="120" rx="7" ry="4.5" fill="var(--rose)" />

      {/* arms */}
      <motion.ellipse
        cx="22"
        cy="90"
        rx="12"
        ry="9"
        fill="var(--dusty)"
        style={{
          originX: "30px",
          originY: "88px",
        }}
        animate={
          mood === "wave"
            ? {
                rotate: [0, -32, 0, -22, 0],
              }
            : {
                rotate: 0,
              }
        }
        transition={{
          repeat: mood === "wave" ? Infinity : 0,
          duration: 2.4,
          ease: "easeInOut",
          repeatDelay: 1.6,
        }}
      />

      <ellipse
        cx="98"
        cy="90"
        rx="12"
        ry="9"
        fill="var(--dusty)"
      />

      {/* heart */}
      {(mood === "happy" ||
        mood === "wave" ||
        mood === "hug") && (
        <motion.path
          d="M60 88c-9-7-16-11-16-18a8 8 0 0 1 16-4 8 8 0 0 1 16 4c0 7-7 11-16 18Z"
          fill="var(--accent)"
          stroke="var(--berry)"
          strokeWidth="1.4"
          animate={{
            scale: [1, 1.09, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.6,
            ease: "easeInOut",
          }}
          style={{
            originX: "60px",
            originY: "80px",
          }}
        />
      )}

      {mood === "sad" && (
        <g>
          <path
            d="M52 92c-8-6-14-10-14-16a7 7 0 0 1 14-3.5V92Z"
            fill="var(--accent)"
            stroke="var(--berry)"
            strokeWidth="1.3"
          />

          <path
            d="M56 92c8-6 14-10 14-16a7 7 0 0 0-14-3.5V92Z"
            fill="var(--accent)"
            stroke="var(--berry)"
            strokeWidth="1.3"
            transform="translate(6 2) rotate(9 60 80)"
          />
        </g>
      )}

      {/* head */}
      <circle cx="60" cy="52" r="34" fill="var(--dusty)" />
      <ellipse cx="60" cy="62" rx="18" ry="14" fill="var(--peach)" />

      {/* eyes */}
      {eyesClosed ? (
        <>
          <path
            d="M42 48q6 6 12 0"
            stroke="var(--berry)"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M66 48q6 6 12 0"
            stroke="var(--berry)"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <circle cx="48" cy="48" r="3.6" fill="var(--berry)" />
          <circle cx="72" cy="48" r="3.6" fill="var(--berry)" />
          <circle cx="49.2" cy="46.8" r="1.2" fill="#fff" />
          <circle cx="73.2" cy="46.8" r="1.2" fill="#fff" />
        </>
      )}

      {/* blush */}
      <ellipse
        cx="38"
        cy="58"
        rx="6"
        ry="4"
        fill="var(--rose)"
        opacity="0.75"
      />
      <ellipse
        cx="82"
        cy="58"
        rx="6"
        ry="4"
        fill="var(--rose)"
        opacity="0.75"
      />

      {/* nose */}
      <ellipse
        cx="60"
        cy="58"
        rx="4.6"
        ry="3.4"
        fill="var(--berry)"
      />

      {/* mouth */}
      {mood === "sad" ? (
        <path
          d="M53 70q7-6 14 0"
          stroke="var(--berry)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M53 65q7 7 14 0"
          stroke="var(--berry)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      )}

      {/* bow */}
      <g>
        <path
          d="M76 26l10-6v12l-10-6Z"
          fill="var(--accent)"
          stroke="var(--berry)"
          strokeWidth="1.1"
        />
        <path
          d="M96 26l-10-6v12l10-6Z"
          fill="var(--accent)"
          stroke="var(--berry)"
          strokeWidth="1.1"
        />
        <circle cx="86" cy="26" r="2.4" fill="var(--berry)" />
      </g>

      {mood === "sleep" && (
        <motion.text
          x="96"
          y="20"
          fontSize="14"
          fill="var(--mauve)"
          fontFamily="var(--font-hand)"
          animate={{
            opacity: [0, 1, 0],
            y: [22, 10, 2],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
          }}
        >
          z
        </motion.text>
      )}
    </motion.svg>
  );
}