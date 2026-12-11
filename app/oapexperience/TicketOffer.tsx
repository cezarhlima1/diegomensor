"use client";

import type { ReactNode } from "react";
import { ArrowRight, Lock } from "@/components/icons";
import { useClock } from "@/components/oficina-organizada/useClock";
import layout from "@/components/oficina-organizada/oficina-organizada.module.css";
import styles from "./oap.module.css";

const zeroStarts = Date.parse("2026-12-11T19:00:00-03:00");
const firstStarts = Date.parse("2026-12-12T19:00:00-03:00");
const eventDayEnds = Date.parse("2027-01-31T00:00:00-03:00");

type Checkout = Partial<Record<"zeroSingle" | "zeroDouble" | "firstSingle" | "firstDouble", string>>;

function Ticket({ seats, price, note, href, active }: {
  seats: 1 | 2;
  price: number;
  note?: string;
  href?: string;
  active: boolean;
}) {
  const action = seats === 1 ? "GARANTIR 1 CADEIRA" : "GARANTIR 2 CADEIRAS";
  return (
    <div className={styles.ticket}>
      <h4>{seats === 1 ? "INGRESSO INDIVIDUAL" : "INGRESSO DUPLO"}<span className={styles.seats}>{seats === 1 ? " — 1 CADEIRA" : " — 2 CADEIRAS"}</span></h4>
      <strong className={styles.price} aria-label={`${price} reais`}>
        <span aria-hidden="true">R$</span><b aria-hidden="true">{price}</b><small aria-hidden="true">,00</small>
      </strong>
      {note && <p className={styles.ticketNote}>{note}</p>}
      {active && (href ? (
        <a className={`${layout.cta} ${styles.button}`} href={href}>{action}<ArrowRight className={layout.ctaArrow} aria-hidden="true" /></a>
      ) : (
        <>
          <button className={`${layout.cta} ${styles.button}`} type="button" disabled>{action}</button>
          <p className={styles.checkoutStatus}>Link de compra indisponível</p>
        </>
      ))}
    </div>
  );
}

export default function TicketOffer({ initialTime, checkout, children }: { initialTime: number; checkout: Checkout; children: ReactNode }) {
  const now = useClock(initialTime);
  const beforeZero = now < zeroStarts;
  const beforeFirst = now < firstStarts;
  const zeroOpen = !beforeZero && beforeFirst;
  const firstOpen = !beforeFirst && now < eventDayEnds;
  const seconds = Math.max(0, Math.ceil(((beforeZero ? zeroStarts : firstStarts) - now) / 1000));
  const days = seconds > 86400 ? Math.floor(seconds / 86400) : 0;
  const countdown = [
    [days, "DIAS"],
    [Math.floor((seconds - days * 86400) / 3600), "HRS"],
    [Math.floor(seconds / 60) % 60, "MIN"],
    [seconds % 60, "SEG"],
  ] as const;
  const clock = countdown.map(([value, unit]) => (
    <span key={unit}><b key={value} className={styles.clockFlip}>{String(value).padStart(2, "0")}</b><small>{unit}</small></span>
  ));
  const lotProgress = zeroOpen ? (now - zeroStarts) / (firstStarts - zeroStarts) : 0;

  const zeroLot = (
    <article className={`${styles.lot} ${beforeFirst ? styles.featuredLot : ""}`}>
      <header className={styles.lotHeader}>
        <h3>LOTE ZERO</h3>
        <span className={styles.lotBadge}>{beforeZero ? "Abre às 19h" : zeroOpen ? "● LIBERADO AGORA" : "Encerrado"}</span>
      </header>
      <div className={styles.ticketGrid}>
        <Ticket seats={1} price={297} note="Economiza R$ 200 em relação ao próximo lote." active={zeroOpen} href={checkout.zeroSingle} />
        <Ticket seats={2} price={497} note="Vem com teu sócio ou traz alguém da tua equipe." active={zeroOpen} href={checkout.zeroDouble} />
      </div>
      <p className={styles.availability}>Disponível de 11/12, às 19h, até 12/12, às 19h.</p>
    </article>
  );

  const firstLot = (
    <article className={`${styles.lot} ${firstOpen ? styles.featuredLot : ""}`}>
      <header className={styles.lotHeader}>
        <h3>LOTE 01</h3>
        {!beforeFirst && <span className={styles.lotBadge}>{firstOpen ? "● LIBERADO AGORA" : "Encerrado"}</span>}
      </header>
      <div className={styles.lotDetails}>
        <div className={`${styles.ticketGrid} ${beforeFirst ? styles.blurred : ""}`} aria-hidden={beforeFirst || undefined}>
          <Ticket seats={1} price={497} active={firstOpen} href={checkout.firstSingle} />
          <Ticket seats={2} price={597} active={firstOpen} href={checkout.firstDouble} />
        </div>
        {beforeFirst && (
          <div className={styles.lockOverlay}>
            <span className={styles.lockIcon} aria-hidden="true"><Lock /></span>
            <strong>BLOQUEADO</strong>
          </div>
        )}
      </div>
      <p className={styles.availability}>Disponível a partir de 12/12, às 19h.</p>
    </article>
  );

  return (
    <>
      <a href="#ingressos" className={`${layout.urgencyBar} ${styles.urgency}`}>
        <span className={`${layout.urgencyLabel} ${styles.urgencyLabel}`}>
          <span>
            {beforeZero ? "LOTE ZERO ABRE EM" : zeroOpen ? "VIRADA DE LOTE EM" : firstOpen ? "LOTE 01 LIBERADO" : "VENDAS ENCERRADAS"}
            {beforeFirst && <small>{beforeZero ? "11/12 às 19h" : "12/12 às 19h"}</small>}
          </span>
        </span>
        {beforeFirst && <span className={layout.timer} role="timer" aria-live="off">{clock}</span>}
        <span className={styles.urgencyAction}>VER INGRESSOS <ArrowRight /></span>
        {zeroOpen && <span className={styles.urgencyProgress} aria-hidden="true" style={{ width: `${lotProgress * 100}%` }} />}
      </a>
      {beforeFirst && (
        <div className={styles.countdownBand}>
          <div className={styles.countdownInner}>
            <div>
              <h3>{beforeZero ? "LOTE ZERO ABRE ÀS 19H" : "LOTE ZERO LIBERADO!"}</h3>
              <p>A melhor condição de ingresso desta edição, disponível por apenas 24 horas.</p>
            </div>
            <div className={styles.countdownGroup}>
              <strong>{beforeZero ? "TEMPO RESTANTE PARA A ABERTURA" : "TEMPO RESTANTE PARA A VIRADA DE LOTE"}</strong>
              <div className={styles.countdown} role="timer" aria-live="off">{clock}</div>
              <p>Condição válida até 12/12, às 19h.</p>
            </div>
          </div>
        </div>
      )}
      <div id="lotes" className={styles.lots}>
        {beforeFirst ? <>{zeroLot}{firstLot}</> : <>{firstLot}{zeroLot}</>}
        {beforeFirst && <p>Após o encerramento do LOTE ZERO, os ingressos serão vendidos pelos novos valores.</p>}
      </div>
      {children}
      {beforeFirst && <div className={layout.action}>
        <a href="#lotes" className={`${layout.cta} ${styles.button}`}>GARANTE TEU INGRESSO ANTES DA VIRADA DE LOTE<ArrowRight className={layout.ctaArrow} aria-hidden="true" /></a>
      </div>}
    </>
  );
}
