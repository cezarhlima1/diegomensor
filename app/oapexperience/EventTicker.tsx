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
      <button
        type="button"
        className={styles.tickerWindow}
        aria-label={playing ? "Pausar letreiro OAP Experiencia 2027" : "Reproduzir letreiro OAP Experiencia 2027"}
        onClick={() => setPlayback(playing ? "paused" : "playing")}
      >
        <span className={styles.tickerTrack} aria-hidden="true">
          {[false, true].map(duplicate => (
            <span key={String(duplicate)} className={styles.tickerGroup}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(repeat => <span key={repeat}>{message}</span>)}
            </span>
          ))}
        </span>
      </button>
    </div>
  );
}
