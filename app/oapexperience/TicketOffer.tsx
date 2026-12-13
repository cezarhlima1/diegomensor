"use client";

import type { ReactNode } from "react";
import { ArrowRight, Lock } from "@/components/icons";
import { useClock } from "@/components/oficina-organizada/useClock";
import layout from "@/components/oficina-organizada/oficina-organizada.module.css";
import styles from "./oap.module.css";

const zeroStarts = Date.parse("2026-12-11T19:00:00-03:00");
const firstStarts = Date.parse("2026-12-12T19:00:00-03:00");

type Checkout = Partial<Record<"zeroSingle" | "zeroDouble" | "firstSingle" | "firstDouble", string>>;

const lotLabels = {
  open: "Liberado agora",
  locked: "Bloqueado",
  closed: "Encerrado",
};

function Lot({ title, availability, status, closingSoon = false, children }: {
  title: string;
  availability?: string;
  status: keyof typeof lotLabels;
  closingSoon?: boolean;
  children: ReactNode;
}) {
  const locked = status === "locked";
  const unavailable = status !== "open";
  return (
    <article className={styles.lot} data-status={status}>
      <header className={styles.lotHeader}>
        <div>
          <h3>{title}</h3>
          {availability && <p className={styles.availability}>{availability}</p>}
        </div>
        <span className={styles.lotBadge}>{lotLabels[status]}</span>
      </header>
      {closingSoon && (
        <div className={styles.closingSoon}>
          <strong>LOTE 01 ENCERRA EM BREVE</strong>
          <span className={styles.closingTrack} aria-hidden="true"><span /></span>
        </div>
      )}
      <div className={styles.lotDetails}>
        <div className={`${styles.ticketGrid} ${unavailable ? styles.blurred : ""}`} aria-hidden={unavailable || undefined}>
          {children}
        </div>
        {locked && (
          <div className={styles.lockOverlay}>
            <span className={styles.lockIcon} aria-hidden="true"><Lock /></span>
            <strong>Disponível na virada de lote</strong>
          </div>
        )}
        {status === "closed" && (
          <div className={styles.closedTape} aria-hidden="true">
            {[1, 2, 3, 4, 5, 6, 7].map(repeat => <span key={repeat}>LOTE ZERO ENCERRADO</span>)}
          </div>
        )}
      </div>
    </article>
  );
}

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
      <div className={styles.ticketHeading}>
        <h4>{seats === 1 ? "Ingresso individual" : "Ingresso duplo"}</h4>
        <span className={styles.seats}>{seats === 1 ? "1 cadeira" : "2 cadeiras"}</span>
      </div>
      <div className={styles.ticketValue}>
        <span className="sr-only">R$ {price},00</span>
        <strong className={styles.price} aria-hidden="true"><span>R$</span><b>{price}</b><small>,00</small></strong>
        {note && <p className={styles.ticketNote}>{note}</p>}
      </div>
      {active && (
        <div className={styles.ticketAction}>
          {href ? (
            <a className={`${layout.cta} ${styles.button}`} href={href}>{action}<ArrowRight className={layout.ctaArrow} aria-hidden="true" /></a>
          ) : (
            <>
              <button className={`${layout.cta} ${styles.button}`} type="button" disabled>{action}</button>
              <p className={styles.checkoutStatus}>Link de compra indisponível</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default function TicketOffer({ initialTime, purchaseLink, checkout, children }: { initialTime: number; purchaseLink: string; checkout: Checkout; children: ReactNode }) {
  const now = useClock(initialTime);
  const countdownStarted = now >= zeroStarts;
  const zeroOpen = now < firstStarts;
  const firstOpen = !zeroOpen;
  const countdownTime = Math.max(now, zeroStarts);
  const seconds = Math.max(0, Math.ceil((firstStarts - countdownTime) / 1000));
  const countdown = [
    [0, "DIAS"],
    [Math.floor(seconds / 3600), "HRS"],
    [Math.floor(seconds / 60) % 60, "MIN"],
    [seconds % 60, "SEG"],
  ] as const;
  const clock = countdown.map(([value, unit]) => (
    <span key={unit}><b key={value} className={styles.clockFlip}>{String(value).padStart(2, "0")}</b><small>{unit}</small></span>
  ));
  const lotProgress = (countdownTime - zeroStarts) / (firstStarts - zeroStarts);

  const zeroLot = (
    <Lot key="zero" title="Lote Zero" availability={zeroOpen ? "Condição válida até 12/12, às 19h." : undefined} status={zeroOpen ? "open" : "closed"}>
      <Ticket seats={1} price={297} active={zeroOpen} href={checkout.zeroSingle} />
      <Ticket seats={2} price={497} note="Vem com teu sócio ou traz alguém da tua equipe." active={zeroOpen} href={checkout.zeroDouble} />
    </Lot>
  );

  const firstLot = (
    <Lot key="first" title="Lote 01" status={firstOpen ? "open" : "locked"} closingSoon={firstOpen}>
      <Ticket seats={1} price={497} active={firstOpen} href={checkout.firstSingle} />
      <Ticket seats={2} price={697} active={firstOpen} href={checkout.firstDouble} />
    </Lot>
  );

  const secondLot = (
    <Lot key="second" title="Lote 02" status="locked">
      <Ticket seats={1} price={597} active={false} />
      <Ticket seats={2} price={797} active={false} />
    </Lot>
  );

  return (
    <>
      <a href={firstOpen ? purchaseLink : "#ingressos"} className={`${layout.urgencyBar} ${styles.urgency}`} data-closing-soon={firstOpen || undefined}>
        <span className={`${layout.urgencyLabel} ${styles.urgencyLabel}`}>
          <span>
            {zeroOpen ? "LOTE ZERO LIBERADO" : "LOTE 01 ENCERRA EM BREVE"}
            {zeroOpen && <small>Virada em 12/12 às 19h</small>}
          </span>
        </span>
        {zeroOpen && <span className={layout.timer} role="timer" aria-live="off">{clock}</span>}
        {zeroOpen && countdownStarted && <span className={styles.urgencyProgress} aria-hidden="true" style={{ width: `${lotProgress * 100}%` }} />}
        {firstOpen && (
          <>
            <span className={styles.urgencyBuy}>GARANTE TEU INGRESSO <ArrowRight /></span>
            <span className={`${styles.closingTrack} ${styles.urgencyClosingTrack}`} aria-hidden="true"><span /></span>
          </>
        )}
      </a>
      {zeroOpen && (
        <div className={styles.countdownBand}>
          <div className={styles.countdownInner}>
            <div>
              <h3>LOTE ZERO LIBERADO!</h3>
              <p>A melhor condição de ingresso desta edição.</p>
            </div>
            <div className={styles.countdownGroup}>
              <strong>TEMPO PARA A VIRADA DE LOTE</strong>
              <div className={styles.countdown} role="timer" aria-live="off">{clock}</div>
            </div>
          </div>
        </div>
      )}
      <div id="lotes" className={styles.lots}>
        {zeroLot}
        {firstLot}
        {secondLot}
      </div>
      {children}
      {zeroOpen && <div className={layout.action}>
        <a href={purchaseLink} className={`${layout.cta} ${styles.button}`}>GARANTE TEU INGRESSO ANTES DA VIRADA DE LOTE<ArrowRight className={layout.ctaArrow} aria-hidden="true" /></a>
      </div>}
    </>
  );
}
