"use client";

import { useState } from "react";
import styles from "./oap.module.css";

const message = "OAP EXPERIENCIA 2027";

export default function EventTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.ticker} data-paused={paused}>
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
        aria-label={paused ? "Retomar letreiro" : "Pausar letreiro"}
        onClick={() => setPaused(!paused)}
      >
        <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
      </button>
    </div>
  );
}
