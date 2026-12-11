"use client";

import { useEffect, useState } from "react";
import styles from "./oap.module.css";

const message = "OAP EXPERIENCIA 2027";

export default function EventTicker() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const [playback, setPlayback] = useState<"auto" | "playing" | "paused">("auto");
  const playing = playback === "auto" ? !reduceMotion : playback === "playing";

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <div className={styles.ticker} data-playback={playback}>
      <span className="sr-only">{message}</span>
      <div className={styles.tickerWindow} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[false, true].map(duplicate => (
            <div key={String(duplicate)} className={styles.tickerGroup} aria-hidden={duplicate || undefined}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(repeat => <span key={repeat}>{message}</span>)}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className={styles.tickerControl}
        aria-label={playing ? "Pausar letreiro" : "Reproduzir letreiro"}
        onClick={() => setPlayback(playing ? "paused" : "playing")}
      >
        <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
      </button>
    </div>
  );
}
