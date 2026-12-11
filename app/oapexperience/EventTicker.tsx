"use client";

import { useState } from "react";
import styles from "./oap.module.css";

const details = ["OAP EXPERIENCE", "SEGUNDA EDIÇÃO", "30 DE JANEIRO DE 2027", "BLUMENAU/SC", "100% PRESENCIAL"];

export default function EventTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.ticker} data-paused={paused}>
      <div className={styles.tickerWindow}>
        <div className={styles.tickerTrack}>
          {[false, true].map(duplicate => (
            <div key={String(duplicate)} className={styles.tickerGroup} aria-hidden={duplicate || undefined}>
              {details.map(detail => <span key={detail}>{detail}</span>)}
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
