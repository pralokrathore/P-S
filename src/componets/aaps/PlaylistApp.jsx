// import { motion } from "motion/react";
// import { useEffect, useState } from "react";
// import { config } from "../../config/birthday.js";
// import { sfx, startPiano } from "../../lib/sound.js";

// export function PlaylistApp() {
//   const [playing, setPlaying] = useState(false);
//   const [track, setTrack] = useState(0);

//   useEffect(() => {
//     if (!playing) return;

//     const stop = startPiano();

//     return stop;
//   }, [playing, track]);

//   return (
//     <div className="px-6 py-8 sm:px-10">
//       <div className="paper-card mx-auto max-w-xl rounded-sm p-6 sm:p-8">
//         <div className="flex items-center gap-6">
//           <motion.div
//             animate={{ rotate: playing ? 360 : 0 }}
//             transition={
//               playing
//                 ? {
//                     repeat: Infinity,
//                     duration: 4.5,
//                     ease: "linear",
//                   }
//                 : {
//                     duration: 0.6,
//                   }
//             }
//             className="relative h-28 w-28 shrink-0 rounded-full bg-night shadow-[var(--shadow-paper)]"
//           >
//             <div className="absolute inset-3 rounded-full border border-paper/15" />
//             <div className="absolute inset-7 rounded-full border border-paper/10" />
//             <div className="absolute inset-0 m-auto h-9 w-9 rounded-full bg-accent" />
//             <div className="absolute inset-0 m-auto h-2 w-2 rounded-full bg-night" />
//           </motion.div>

//           <div className="min-w-0 flex-1">
//             <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
//               now playing
//             </p>

//             <h3 className="mt-1 truncate text-2xl italic">
//               {config.playlist[track].title}
//             </h3>

//             <p className="text-sm text-muted-foreground">
//               {config.playlist[track].artist}
//             </p>

//             <div className="mt-4 flex items-center gap-2">
//               <button
//                 onClick={() => {
//                   sfx.pop();
//                   setTrack(
//                     (t) =>
//                       (t - 1 + config.playlist.length) %
//                       config.playlist.length
//                   );
//                 }}
//                 className="border border-ink/30 px-3 py-1.5 font-mono text-xs transition hover:bg-secondary"
//               >
//                 ⏮
//               </button>

//               <motion.button
//                 whileTap={{ scale: 0.92 }}
//                 onClick={() => {
//                   sfx.pop();
//                   setPlaying((p) => !p);
//                 }}
//                 className="border border-ink bg-ink px-5 py-1.5 font-mono text-xs tracking-widest text-paper"
//               >
//                 {playing ? "PAUSE" : "PLAY"}
//               </motion.button>

//               <button
//                 onClick={() => {
//                   sfx.pop();
//                   setTrack(
//                     (t) => (t + 1) % config.playlist.length
//                   );
//                 }}
//                 className="border border-ink/30 px-3 py-1.5 font-mono text-xs transition hover:bg-secondary"
//               >
//                 ⏭
//               </button>
//             </div>
//           </div>
//         </div>

//         <ul className="mt-7 divide-y divide-border border-t border-border">
//           {config.playlist.map((s, i) => (
//             <li key={s.title}>
//               <button
//                 onClick={() => {
//                   sfx.pop();
//                   setTrack(i);
//                   setPlaying(true);
//                 }}
//                 className={`flex w-full items-baseline justify-between gap-4 px-1 py-2.5 text-left text-sm transition hover:bg-secondary ${
//                   i === track
//                     ? "text-ink"
//                     : "text-muted-foreground"
//                 }`}
//               >
//                 <span className="truncate">
//                   <span className="mr-3 font-mono text-[10px]">
//                     {String(i + 1).padStart(2, "0")}
//                   </span>
//                   {s.title}
//                 </span>

//                 <span className="font-mono text-[10px]">
//                   {s.length}
//                 </span>
//               </button>
//             </li>
//           ))}
//         </ul>

//         <p className="hand mt-5 text-center text-lg text-muted-foreground">
//           (a soft piano plays — the real playlist lives in your ears)
//         </p>
//       </div>
//     </div>
//   );
// }



import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { config } from "../../config/birthday.js";
import { sfx } from "../../lib/sound.js";

export function PlaylistApp() {
  const [playing, setPlaying] = useState(false);
  const [track, setTrack] = useState(0);

  const audioRef = useRef(new Audio());

  // Play / Pause / Change Track
  useEffect(() => {
    const audio = audioRef.current;

    audio.pause();
    audio.src = config.playlist[track].src;
    audio.load();

    if (playing) {
      audio.play().catch((err) => console.log(err));
    }

    return () => {
      audio.pause();
    };
  }, [track, playing]);

  // Auto Next Song
  useEffect(() => {
    const audio = audioRef.current;

    const handleEnded = () => {
      setTrack((prev) => (prev + 1) % config.playlist.length);
    };

    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <div className="px-6 py-8 sm:px-10">
      <div className="paper-card mx-auto max-w-xl rounded-sm p-6 sm:p-8">
        <div className="flex items-center gap-6">

          <motion.div
            animate={{ rotate: playing ? 360 : 0 }}
            transition={
              playing
                ? {
                    repeat: Infinity,
                    duration: 4.5,
                    ease: "linear",
                  }
                : {
                    duration: 0.6,
                  }
            }
            className="relative h-28 w-28 shrink-0 rounded-full bg-night shadow-[var(--shadow-paper)]"
          >
            <div className="absolute inset-3 rounded-full border border-paper/15" />
            <div className="absolute inset-7 rounded-full border border-paper/10" />
            <div className="absolute inset-0 m-auto h-9 w-9 rounded-full bg-accent" />
            <div className="absolute inset-0 m-auto h-2 w-2 rounded-full bg-night" />
          </motion.div>

          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              NOW PLAYING
            </p>

            <h3 className="mt-1 truncate text-2xl italic">
              {config.playlist[track].title}
            </h3>

            <p className="text-sm text-muted-foreground">
              {config.playlist[track].artist}
            </p>

            <div className="mt-4 flex items-center gap-2">

              {/* Previous */}
              <button
                onClick={() => {
                  sfx.pop();
                  setTrack(
                    (t) =>
                      (t - 1 + config.playlist.length) %
                      config.playlist.length
                  );
                  setPlaying(true);
                }}
                className="border border-ink/30 px-3 py-1.5 font-mono text-xs transition hover:bg-secondary"
              >
                ⏮
              </button>

              {/* Play Pause */}
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  sfx.pop();
                  setPlaying((p) => !p);
                }}
                className="border border-ink bg-ink px-5 py-1.5 font-mono text-xs tracking-widest text-paper"
              >
                {playing ? "PAUSE" : "PLAY"}
              </motion.button>

              {/* Next */}
              <button
                onClick={() => {
                  sfx.pop();
                  setTrack((t) => (t + 1) % config.playlist.length);
                  setPlaying(true);
                }}
                className="border border-ink/30 px-3 py-1.5 font-mono text-xs transition hover:bg-secondary"
              >
                ⏭
              </button>

            </div>
          </div>
        </div>

        <ul className="mt-7 divide-y divide-border border-t border-border">
          {config.playlist.map((s, i) => (
            <li key={i}>
              <button
                onClick={() => {
                  sfx.pop();
                  setTrack(i);
                  setPlaying(true);
                }}
                className={`flex w-full items-baseline justify-between gap-4 px-1 py-2.5 text-left text-sm transition hover:bg-secondary ${
                  i === track
                    ? "text-ink"
                    : "text-muted-foreground"
                }`}
              >
                <span className="truncate">
                  <span className="mr-3 font-mono text-[10px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.title}
                </span>

                <span className="font-mono text-[10px]">
                  {s.length}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <p className="hand mt-5 text-center text-lg text-muted-foreground">
          🎵 Enjoy the music ❤️
        </p>
      </div>
    </div>
  );
}