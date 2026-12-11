import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import FacebookPixel from "@/components/FacebookPixel";
import TicketOffer from "./TicketOffer";
import styles from "./oap.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "OAP Experience — Segunda Edição | Diego Mensor",
  description: "Um dia inteiro de gestão aplicada à vida real da oficina. 30 de janeiro de 2027, em Blumenau/SC.",
  alternates: { canonical: "https://www.mensortreinamentos.com.br/oapexperience" },
};

const benefits = [
  "Aprender como ter mais controle da tua equipe e da produtividade.",
  "Entender como implementar processos que realmente funcionam dentro da oficina.",
  "Aprender quais indicadores precisa acompanhar para tomar melhores decisões.",
  "Identificar oportunidades de aumentar os resultados com a estrutura que tu já tem.",
];

const problems = [
  "Tua oficina cresceu, mas tu sente que perdeu o controle da empresa.",
  "Tem funcionários, mas ainda precisa resolver tudo.",
  "Já tentou implementar processos, mas a equipe não segue.",
  "Fatura mais de R$ 100 mil por mês, mas não está satisfeito com o dinheiro que sobra.",
  "Não sabe se tua equipe está produzindo tudo o que poderia.",
  "Não consegue se ausentar da oficina sem que o telefone toque.",
];

const topics = [
  ["Gestão de equipe", "Como acompanhar, direcionar e cobrar resultados da tua equipe."],
  ["Gestão de processos", "Como organizar a operação e fazer a equipe seguir os processos definidos."],
  ["Gestão financeira e precificação", "Como identificar onde tua oficina está perdendo dinheiro e onde pode melhorar seus resultados."],
  ["Indicadores de gestão", "Como acompanhar os números da empresa e tomar decisões sem depender do achismo."],
];

const audience = [
  "Já construiu uma oficina e quer evoluir como empresário.",
  "Tem uma equipe, mas ainda carrega a operação nas costas.",
  "Quer aumentar a produtividade e a lucratividade da empresa.",
  "Precisa organizar os processos e ter mais controle dos resultados.",
  "Quer que a oficina continue crescendo sem que tudo dependa de ti.",
];

const faqs = [
  ["O evento é presencial?", "Sim. O OAP Experience é 100% presencial, no sábado, 30 de janeiro de 2027."],
  ["Qual é o local do evento?", "O evento será em Blumenau/SC. O endereço será informado pela organização."],
  ["Qual será o horário?", "A imersão ocupa um dia inteiro. Os horários serão divulgados pela organização."],
  ["Preciso ser aluno do OAP?", "Consulta a equipe para confirmar os requisitos de participação."],
  ["Posso levar meu sócio?", "Sim. O ingresso duplo dá direito a duas cadeiras."],
  ["O ingresso inclui alimentação?", "Consulta a equipe para confirmar as informações sobre alimentação."],
  ["Como recebo meu ingresso?", "Consulta a equipe para confirmar como será feita a entrega do ingresso."],
];

function BuyLink({ children }: { children: string }) {
  return <a className={styles.button} href="#ingressos">{children} <span aria-hidden="true">→</span></a>;
}

function Checklist({ items, negative = false }: { items: string[]; negative?: boolean }) {
  return <ul className={styles.checklist}>{items.map(item => (
    <li key={item}><span aria-hidden="true">{negative ? "×" : "✓"}</span>{item}</li>
  ))}</ul>;
}

export default function OapExperiencePage() {
  return (
    <div className={styles.page}>
      <FacebookPixel />
      <header className={styles.masthead}>
        <a className={styles.brand} href="#inicio">OAP <span>Experience</span></a>
        <nav aria-label="Navegação do evento">
          <a className={styles.navProgram} href="#programa">Programação</a>
          <a className={styles.navTicket} href="#ingressos">Ingressos <span aria-hidden="true">↗</span></a>
        </nav>
      </header>
      <main>
        <section id="inicio" className={styles.hero}>
          <div className={styles.stage}>
            <p className={styles.edition}>Segunda <strong>edição</strong></p>
            <h1 className={styles.wordmark}><strong>OAP</strong><span>Experience</span></h1>
            <Image className={styles.stagePortrait} src="/oapexperience/diego-palco.webp" width={850} height={1231} sizes="(max-width: 840px) 70vw, 480px" priority alt="Diego Mensor com óculos, microfone e luz de palco ciano" />
            <div className={styles.stageCaption}>Com Diego Mensor</div>
          </div>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Vagas limitadas • Evento presencial</p>
            <p className={styles.promise}><span>Um dia inteiro de gestão aplicada à <strong>vida real</strong> da oficina,</span> para aprender a administrar a estrutura que tu já construiu, aumentar teus resultados e reduzir a dependência da operação em ti.</p>
            <p className={styles.date}><time dateTime="2027-01-30">30 JAN <b>2027</b></time><span>Blumenau/SC</span><small>Sábado • 100% presencial</small></p>
            <BuyLink>QUERO GARANTIR MEU INGRESSO</BuyLink>
          </div>
        </section>

        <section className={`${styles.section} ${styles.blueSection}`}>
          <div className={styles.narrow}>
            <h2>Durante a imersão tu vai</h2>
            <Checklist items={benefits} />
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.narrow}>
            <h2>Tua oficina funciona assim?</h2>
            <Checklist items={problems} negative />
            <p>O problema é que a tua oficina cresceu, mas talvez a tua gestão não tenha acompanhado esse crescimento.</p>
            <BuyLink>QUERO TER MAIS CONTROLE DA MINHA OFICINA</BuyLink>
          </div>
        </section>

        <section id="programa" className={`${styles.section} ${styles.blueSection}`}>
          <div className={styles.container}>
            <h2>Durante a imersão tu vai aprender</h2>
            <ol className={styles.topics}>
              {topics.map(([title, description], index) => <li className={styles.card} key={title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3><p>{description}</p>
              </li>)}
            </ol>
            <BuyLink>QUERO PARTICIPAR DA IMERSÃO</BuyLink>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`${styles.narrow} ${styles.card} ${styles.social}`}>
            <h2>Olha o que aconteceu na primeira edição do OAP Experience</h2>
            <p>Vídeo, fotos e depoimentos da primeira edição serão publicados aqui.</p>
          </div>
        </section>

        <section className={`${styles.section} ${styles.blueSection}`}>
          <div className={`${styles.container} ${styles.keynote}`}>
            <div className={styles.keynoteTitle}>
              <p className={styles.eyebrow}>🚨 Atenção</p>
              <h2>Não é teoria. É gestão que funciona dentro de uma <em>oficina de verdade.</em></h2>
            </div>
            <div>
              <p>Durante um dia inteiro, vou compartilhar contigo conhecimentos de gestão que fazem sentido na rotina da oficina.</p>
              <p>Além disso, teremos especialistas convidados e a oportunidade de trocar experiências com outros empresários do setor.</p>
              <BuyLink>QUERO VIVER ESSA EXPERIÊNCIA</BuyLink>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.narrow}>
            <h2>Essa imersão é para ti que</h2>
            <Checklist items={audience} />
          </div>
        </section>

        <section className={`${styles.section} ${styles.blueSection}`}>
          <div className={`${styles.container} ${styles.split}`}>
            <Image className={styles.media} src="/diego.jpeg" width={800} height={800} sizes="(max-width: 760px) 100vw, 480px" alt="Diego Mensor" />
            <div>
              <h2>Eu vou te ensinar.</h2>
              <p>Sou <strong>DIEGO MENSOR</strong>, trabalho há mais de 24 anos dentro de oficina e há 14 anos sou dono dela.</p>
              <p>Hoje, além de administrar duas oficinas, ajudo outros donos de oficina a organizarem a gestão, os processos e a equipe.</p>
              <p>No dia 30 de janeiro, quero estar <strong>CARA A CARA</strong> contigo, compartilhando tudo isso.</p>
              <BuyLink>QUERO PARTICIPAR DA IMERSÃO</BuyLink>
            </div>
          </div>
        </section>

        <section id="ingressos" className={`${styles.section} ${styles.offer}`}>
          <div className={styles.container}>
            <header className={styles.offerIntro}>
              <h2>2027 não é ano pra amador.</h2>
              <p>Tu já aprendeu a construir uma oficina. Agora precisa aprender a administrar uma empresa.</p>
              <h3>Garante teu ingresso</h3>
              <p className={styles.eyebrow}>OAP Experience — Segunda edição</p>
              <p>30 de janeiro de 2027 • Blumenau/SC • 100% presencial</p>
            </header>
            <TicketOffer initialTime={Date.now()} checkout={{
              zeroSingle: process.env.OAP_CHECKOUT_ZERO_INDIVIDUAL,
              zeroDouble: process.env.OAP_CHECKOUT_ZERO_DUPLO,
              firstSingle: process.env.OAP_CHECKOUT_LOTE_01_INDIVIDUAL,
              firstDouble: process.env.OAP_CHECKOUT_LOTE_01_DUPLO,
            }} />
            <div className={styles.narrow}>
              <h3>O que está incluso no teu ingresso?</h3>
              <Checklist items={["Um dia inteiro de imersão presencial.", "Conteúdo de gestão aplicado à oficina.", "Especialistas convidados.", "Networking com donos de oficina."]} />
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.narrow}>
            <h2>Perguntas frequentes</h2>
            <div className={styles.faq}>
              {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
              <details><summary>Como entro em contato com a equipe?</summary><p>Escreve para <a href="mailto:mensortreinamentos@gmail.com">mensortreinamentos@gmail.com</a>.</p></details>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.final}`}>
          <div className={styles.narrow}>
            <p className={styles.eyebrow}>OAP Experience — Segunda edição</p>
            <h2>Tua oficina cresceu. Agora é a tua vez de evoluir como empresário.</h2>
            <p>30.01.2027 | BLUMENAU/SC</p>
            <BuyLink>QUERO PARTICIPAR</BuyLink>
          </div>
        </section>
      </main>
      <Footer instagram="oapexperiencie" />
    </div>
  );
}
