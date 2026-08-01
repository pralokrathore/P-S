import { useEffect, useState } from "react";

/** Types out text, char by char. Returns [visible, done]. */
export function useTypewriter(
  text,
  speed = 34,
  start = true,
  onChar
) {
  const [n, setN] = useState(0);

  useEffect(() => {
    setN(0);
  }, [text]);

  useEffect(() => {
    if (!start || n >= text.length) return;

    const jitter =
      speed +
      (text[n] === "\n"
        ? 220
        : Math.random() * speed * 0.8);

    const id = window.setTimeout(() => {
      setN((v) => v + 1);

      if (onChar) {
        onChar();
      }
    }, jitter);

    return () => window.clearTimeout(id);
  }, [n, text, speed, start, onChar]);

  return [
    text.slice(0, n),
    n >= text.length,
  ];
}