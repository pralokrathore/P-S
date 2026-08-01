import { AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

import { BootScreen } from "./componets/os/BootScreen";
import { LockScreen } from "./componets/os/LockScreen";
import { Desktop } from "./componets/os/Desktop";
import { Finale } from "./componets/Finale";
import { CursorGlow } from "./componets/os/CursorGlow";
import { HeartCursor } from "./componets/decor/HeartCursor";

import { config } from "./config/birthday.js";
import { sfx } from "./lib/sound.js";

function App() {
  const [phase, setPhase] = useState("boot");
  const [finale, setFinale] = useState(false);

  // Update page title
  useEffect(() => {
    document.title = `BirthdayOS — a birthday made for ${config.her}`;

    const description =
      "A handcrafted desktop of memories: letters, polaroids, playlists and one very important question.";

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }

    meta.setAttribute("content", description);
  }, []);

  return (
    <div className="relative min-h-screen w-full max-w-full overflow-x-hidden bg-background">
      <CursorGlow />
      <HeartCursor />

      <AnimatePresence mode="wait">
        {phase === "boot" && (
          <BootScreen
            key="boot"
            onDone={() => {
              sfx.startup();
              setPhase("lock");
            }}
          />
        )}

        {phase === "lock" && (
          <LockScreen
            key="lock"
            onUnlock={() => setPhase("desktop")}
          />
        )}
      </AnimatePresence>

      {phase === "desktop" && (
        <Desktop
          onFinale={() => setFinale(true)}
        />
      )}

      <AnimatePresence>
        {finale && (
          <Finale
            onExit={() => setFinale(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;