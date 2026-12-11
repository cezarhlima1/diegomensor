"use client";

import { useClock } from "@/components/oficina-organizada/useClock";
import layout from "@/components/oficina-organizada/oficina-organizada.module.css";
import styles from "./oap.module.css";

const zeroStarts = Date.parse("2026-12-11T19:00:00-03:00");
const firstStarts = Date.parse("2026-12-12T19:00:00-03:00");
const eventDayEnds = Date.parse("2027-01-31T00:00:00-03:00");

type Checkout = Partial<Record<"zeroSingle" | "zeroDouble" | "firstSingle" | "firstDouble", string>>;

function Ticket({ seats, price, note, href, active }: {
  seats: 1 | 2;
  price: string;
  note?: string;
  href?: string;
  active: boolean;
}) {
  const action = seats === 1 ? "GARANTIR 1 CADEIRA" : "GARANTIR 2 CADEIRAS";
  return <div className={styles.ticket}>
    <h4>{seats === 1 ? "Ingresso individual — 1 cadeira" : "Ingresso duplo — 2 cadeiras"}</h4>
    <strong className={styles.price}>{price}</strong>
    {note && <p>{note}</p>}
    {active && (href ? (
      <a className={`${layout.cta} ${styles.button}`} href={href}>{action}</a>
    ) : (
      <>
        <button className={`${layout.cta} ${styles.button}`} type="button" disabled>{action}</button>
        <p className={styles.checkoutStatus}>Link de compra indisponível</p>
      </>
    ))}
  </div>;
}

export default function TicketOffer({ initialTime, checkout }: { initialTime: number; checkout: Checkout }) {
  const now = useClock(initialTime);
  const beforeZero = now < zeroStarts;
  const zeroOpen = now >= zeroStarts && now < firstStarts;
  const firstOpen = now >= firstStarts && now < eventDayEnds;
  const seconds = Math.max(0, Math.ceil(((beforeZero ? zeroStarts : firstStarts) - now) / 1000));
  const days = seconds > 86400 ? Math.floor(seconds / 86400) : 0;
  const countdown = [
    [days, "DIAS"],
    [Math.floor((seconds - days * 86400) / 3600), "HRS"],
    [Math.floor(seconds / 60) % 60, "MIN"],
    [seconds % 60, "SEG"],
  ] as const;

  return (
    <div className={styles.lots}>
      <a href="#ingressos" className={`${layout.urgencyBar} ${styles.urgency}`}>
        <span className={layout.urgencyLabel}>
          {beforeZero ? "LOTE ZERO ABRE EM" : zeroOpen ? "LOTE ZERO TERMINA EM" : firstOpen ? "LOTE 01 · VER INGRESSOS" : "VENDAS ENCERRADAS"}
        </span>
        {(beforeZero || zeroOpen) && <span className={layout.timer} role="timer" aria-live="off">
          {countdown.map(([value, unit]) => <span key={unit}><b>{String(value).padStart(2, "0")}</b><small>{unit}</small></span>)}
        </span>}
      </a>
      <div className={styles.card}>
        <h3>{beforeZero ? "O lote zero abre em breve" : zeroOpen ? "Lote zero liberado!" : firstOpen ? "Lote 01 liberado!" : "Venda de ingressos encerrada"}</h3>
        {(beforeZero || zeroOpen) && <>
          <p>A melhor condição de ingresso desta edição, disponível por apenas 24 horas.</p>
          <p className={styles.eyebrow}>{beforeZero ? "Tempo restante para a abertura" : "Tempo restante para a virada de lote"}</p>
          <div className={styles.countdown} role="timer" aria-live="off">
            {countdown.map(([value, unit]) => <span key={unit}><strong>{String(value).padStart(2, "0")}</strong><small>{unit}</small></span>)}
          </div>
          <p>Condição válida até 12/12, às 19h.</p>
        </>}
      </div>
      <div id="lotes" className={styles.lotGrid}>
        <article className={`${styles.card} ${zeroOpen ? styles.activeLot : ""}`}>
          <h3>Lote zero</h3>
          <p className={styles.eyebrow}>{beforeZero ? "Bloqueado" : zeroOpen ? "● Liberado agora" : "Encerrado"}</p>
          <Ticket seats={1} price="R$ 297,00" note="Economiza R$ 200 em relação ao próximo lote." active={zeroOpen} href={checkout.zeroSingle} />
          <Ticket seats={2} price="R$ 497,00" note="Vem com teu sócio ou traz alguém da tua equipe." active={zeroOpen} href={checkout.zeroDouble} />
          <p>Disponível de 11/12, às 19h, até 12/12, às 19h.</p>
        </article>
        <article className={`${styles.card} ${firstOpen ? styles.activeLot : ""}`}>
          <h3>Lote 01</h3>
          <p className={styles.eyebrow}>{now < firstStarts ? "🔒 Bloqueado" : firstOpen ? "● Liberado agora" : "Encerrado"}</p>
          <Ticket seats={1} price="R$ 497,00" active={firstOpen} href={checkout.firstSingle} />
          <Ticket seats={2} price="R$ 597,00" active={firstOpen} href={checkout.firstDouble} />
          <p>Disponível a partir de 12/12, às 19h.</p>
        </article>
      </div>
      {now < firstStarts && <p>Após o encerramento do lote zero, os ingressos serão vendidos pelos novos valores.</p>}
      {zeroOpen && <a className={`${layout.cta} ${styles.button}`} href="#lotes">GARANTE TEU INGRESSO ANTES DA VIRADA DE LOTE</a>}
    </div>
  );
}
