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
  upcoming: "Abre às 19h",
  open: "Liberado agora",
  locked: "Bloqueado",
  closed: "Encerrado",
};

function Lot({ title, availability, status, children }: {
  title: string;
  availability: string;
  status: keyof typeof lotLabels;
  children: ReactNode;
}) {
  const locked = status === "locked";
  return (
    <article className={styles.lot} data-status={status}>
      <header className={styles.lotHeader}>
        <div>
          <h3>{title}</h3>
          <p className={styles.availability}>{availability}</p>
        </div>
        <span className={styles.lotBadge}>{lotLabels[status]}</span>
      </header>
      <div className={styles.lotDetails}>
        <div className={`${styles.ticketGrid} ${locked ? styles.blurred : ""}`} aria-hidden={locked || undefined}>
          {children}
        </div>
        {locked && (
          <div className={styles.lockOverlay}>
            <span className={styles.lockIcon} aria-hidden="true"><Lock /></span>
            <strong>Disponível na virada de lote</strong>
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

export default function TicketOffer({ initialTime, checkout, children }: { initialTime: number; checkout: Checkout; children: ReactNode }) {
  const now = useClock(initialTime);
  const beforeZero = now < zeroStarts;
  const beforeFirst = now < firstStarts;
  const zeroOpen = !beforeZero && beforeFirst;
  const firstOpen = !beforeFirst;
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
    <Lot key="zero" title="Lote Zero" availability="Disponível de 11/12, às 19h, até 12/12, às 19h." status={beforeZero ? "upcoming" : zeroOpen ? "open" : "closed"}>
      <Ticket seats={1} price={297} note="Economiza R$ 200 em relação ao próximo lote." active={zeroOpen} href={checkout.zeroSingle} />
      <Ticket seats={2} price={497} note="Vem com teu sócio ou traz alguém da tua equipe." active={zeroOpen} href={checkout.zeroDouble} />
    </Lot>
  );

  const firstLot = (
    <Lot key="first" title="Lote 01" availability="Disponível a partir de 12/12, às 19h." status={firstOpen ? "open" : "locked"}>
      <Ticket seats={1} price={497} active={firstOpen} href={checkout.firstSingle} />
      <Ticket seats={2} price={597} active={firstOpen} href={checkout.firstDouble} />
    </Lot>
  );

  return (
    <>
      <a href="#ingressos" className={`${layout.urgencyBar} ${styles.urgency}`}>
        <span className={`${layout.urgencyLabel} ${styles.urgencyLabel}`}>
          <span>
            {beforeZero ? "LOTE ZERO ABRE EM" : zeroOpen ? "LOTE ZERO · VIRADA EM" : "LOTE 01 LIBERADO"}
            {beforeFirst && <small>{beforeZero ? "11/12 às 19h" : "12/12 às 19h"}</small>}
          </span>
        </span>
        {beforeFirst && <span className={layout.timer} role="timer" aria-live="off">{clock}</span>}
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
