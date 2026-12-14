import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import FacebookPixel from "@/components/FacebookPixel";
import { ArrowRight, Calendar, Check } from "@/components/icons";
import DestraveFaq from "@/components/destrave/DestraveFaq";
import ScrollOpening from "@/components/oficina-organizada/ScrollOpening";
import layout from "@/components/oficina-organizada/oficina-organizada.module.css";
import TicketOffer from "./TicketOffer";
import EventTicker from "./EventTicker";
import FirstEditionGallery from "./FirstEditionGallery";
import StageLighting from "./StageLighting";
import { PageMotion } from "@/components/oficina-organizada/Experience";
import styles from "./oap.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "OAP Experience — Segunda Edição | Diego Mensor",
  description: "Um dia inteiro de gestão aplicada à vida real da oficina. 30 de janeiro de 2027, em Blumenau/SC.",
  alternates: { canonical: "https://www.mensortreinamentos.com.br/oapexperience" },
};

const problems = [
  "Tua oficina cresceu, mas tu sente que perdeu o controle da empresa.",
  "Tem funcionários, mas ainda precisa resolver tudo.",
  "Já tentou implementar processos, mas a equipe não segue.",
  "Fatura mais de R$ 100 mil por mês, mas não está satisfeito com o dinheiro que sobra.",
  "Não sabe se tua equipe está produzindo tudo o que poderia.",
  "Não consegue se ausentar da oficina sem que o telefone toque.",
];

const topics = [
  ["Gestão de equipe", "Tem mais controle da produtividade aprendendo a acompanhar, direcionar e cobrar resultados da tua equipe."],
  ["Gestão de processos", "Organiza a operação e implementa processos que funcionam na rotina da oficina e que tua equipe consegue seguir."],
  ["Gestão financeira e precificação", "Identifica onde tua oficina perde dinheiro e onde tu pode aumentar os resultados com a estrutura que já tem."],
  ["Indicadores de gestão", "Descobre quais números acompanhar pra tomar decisões sem depender do achismo."],
];

const audience = [
  "Já construiu uma oficina e quer evoluir como empresário.",
  "Tem uma equipe, mas ainda carrega a operação nas costas.",
  "Quer aumentar a produtividade e a lucratividade da empresa.",
  "Precisa organizar os processos e ter mais controle dos resultados.",
  "Quer que a oficina continue crescendo sem que tudo dependa de ti.",
];

const inclusions = [
  "Um dia inteiro de imersão presencial.",
  "Conteúdos de gestão aplicado à oficina.",
  "Aulas com especialistas convidados.",
  "Networking com donos de oficina.",
];

const bonuses = [
  { title: "Pack de documentos para oficina", image: "bonus-documentos", alt: "Kit com ordem de serviço, checklist de recepção e controle de qualidade" },
  { title: "Pack de WhatsApp para atendimento", image: "bonus-whatsapp", alt: "Capa do pack com mensagens prontas para atendimento no WhatsApp" },
];

const managementAction = "Quero gestão pra minha oficina em 2027";
const defaultCheckout = "https://payfast.greenn.com.br/pre-checkout/212568?o_wbJNpw=1";
const checkoutChannels = [
  ["whatsapp", "grupo"],
  ["meta", "trafego_pago"],
  ["instagram", "stories"],
  ["whatsapp", "direto"],
  ["manychat", "automacao"],
];

const openingPhotos = [
  { file: "diego-com-a-turma", alt: "Diego Mensor ao lado do quadro, diante dos participantes" },
  { file: "caderno-de-anotacoes", alt: "Caderno de anotações de um participante da imersão", inverted: true },
  { file: "diego-no-treinamento", alt: "Diego Mensor explicando processos de oficina", inverted: true },
  { file: "materiais-da-imersao", alt: "Cadernos e materiais nas cadeiras dos participantes", inverted: true },
  { file: "aula-na-oficina", alt: "Diego Mensor falando com os participantes na oficina", inverted: true },
  { file: "diego-apresentando", alt: "Diego Mensor apresentando para a turma na oficina" },
];

const faqs = [
  { q: "O evento é presencial?", a: "Sim. O OAP Experience é 100% presencial e acontece no sábado, 30 de janeiro de 2027." },
  { q: "Qual é o local do evento?", a: "O evento será em Blumenau, Santa Catarina. A equipe vai confirmar o endereço completo até 30 de dezembro de 2026." },
  { q: "Qual será o horário?", a: "A imersão vai das 8h30 às 18h30." },
  { q: "Preciso ser aluno do OAP?", a: "Não. Se tu é dono de oficina e quer organizar a gestão da tua empresa em 2027, pode participar." },
  { q: "Posso levar meu sócio?", a: "Sim, e a gente recomenda. O ingresso duplo dá direito a duas cadeiras e custa menos do que comprar dois ingressos individuais. Tu pode trazer teu sócio ou alguém da equipe que vai ajudar a aplicar o que vocês aprenderem na oficina." },
  { q: "O ingresso inclui alimentação?", a: "A alimentação é por tua conta. Mais perto do evento, a equipe vai enviar um guia com o endereço completo, indicações de onde comer e sugestões de hospedagem pra tu poder se organizar." },
  { q: "Como recebo meu ingresso?", a: "Tu recebe o ingresso no e-mail informado na compra. Se comprar dois ingressos ou mais, pode cadastrar o nome de cada participante no ingresso correspondente." },
  {
    q: "Como entro em contato com a equipe?",
    a: <>Fala com a equipe pelo <a className={styles.faqLink} href="https://wa.me/554797858032">WhatsApp +55 47 9785-8032</a>.</>,
  },
];

function BuyLink({ children, href }: { children: string; href: string }) {
  return <a className={`${layout.cta} ${styles.button}`} href={href}>{children}<ArrowRight className={layout.ctaArrow} aria-hidden="true" /></a>;
}

function Checklist({ items }: { items: string[] }) {
  return <ul className={`${layout.checkList} ${styles.checklist}`}>
    {items.map(item => <li key={item}><Check aria-hidden="true" /><span>{item}</span></li>)}
  </ul>;
}

export default async function OapExperiencePage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { utm_source, utm_medium, utm_campaign } = await searchParams;
  const channel = checkoutChannels.find(([source, medium]) => source === utm_source && medium === utm_medium);
  const campaignCheckout = channel && utm_campaign === "destrave_dezembro"
    ? `${defaultCheckout}&utm_source=${channel[0]}&utm_medium=${channel[1]}&utm_campaign=${utm_campaign}`
    : undefined;
  const purchaseLink = campaignCheckout ?? defaultCheckout;

  return (
    <div id="oap-experience" className={`destrave-theme ${layout.page} ${styles.theme}`}>
      <FacebookPixel />
      <main>
        <section className={`${layout.hero} ${styles.hero}`}>
          <ScrollOpening
            className={styles.mosaicOpening}
            artwork={
              <div className={styles.artwork}>
                <div className={styles.photoMosaic}>
                  {openingPhotos.map(({ file, alt, inverted }, index) => (
                    <div className={styles.mosaicTile} key={file}>
                      <Image
                        className={styles.openingImage}
                        data-inverted={inverted || undefined}
                        src={`/oapexperience/mosaico/${file}.webp`}
                        fill
                        sizes="(max-width: 767px) 33vw, 17vw"
                        priority={index === 0}
                        loading={index === 0 ? undefined : "eager"}
                        alt={alt}
                      />
                    </div>
                  ))}
                </div>
              </div>
            }
            brand={
              <h1 className={styles.brand}>
                <Image src="/oapexperience/logo-oap-experience.webp" width={960} height={640} sizes="(max-width: 767px) 75vw, 390px" alt="OAP Experience — Segunda edição" />
              </h1>
            }
          >
            <div id="promessa" className={layout.heroCopy}>
              <h2 className={styles.promise}>Um dia inteiro de gestão aplicada à <em>VIDA REAL</em> da oficina</h2>
              <p className={styles.promiseSubtitle}>para aprender a administrar a estrutura que tu já construiu, aumentar teus resultados e reduzir a dependência da operação em ti.</p>
              <div className={`${layout.eventDate} ${styles.eventDate}`}>
                <span><Calendar aria-hidden="true" /><time dateTime="2027-01-30">30 de janeiro de 2027</time></span>
                <span>Blumenau/SC</span>
              </div>
              <p className={`${layout.eventFormat} ${styles.eventFormat}`}>SÁBADO • 100% PRESENCIAL</p>
            </div>
          </ScrollOpening>
        </section>
        <EventTicker />
        <section id="programa" className={`${layout.section} ${styles.light} ${styles.program}`}>
          <div id="conteudo-imersao" className={layout.container} data-motion>
            <h2>Durante a imersão tu vai <em>aprender:</em></h2>
          </div>
          <div className={layout.lessonGrid}>
            {topics.map(([title, description], index) => (
              <article key={title} className={`${layout.lesson} ${styles.lesson}`} data-motion data-stage-light>
                <div className={`${layout.lessonTitle} ${styles.lessonTitle}`}><span aria-hidden="true">0{index + 1} —</span><h3>{title}</h3></div>
                <p className={`${layout.lessonDescription} ${styles.lessonDescription}`}>{description}</p>
              </article>
            ))}
          </div>
          <div className={layout.action}><BuyLink href={purchaseLink}>QUERO GARANTIR MEU INGRESSO</BuyLink></div>
        </section>

        <section className={`${layout.section} ${styles.dark}`}>
          <div className={layout.narrow} data-motion>
            <h2>TUA OFICINA FUNCIONA <em>ASSIM?</em></h2>
            <ul className={`${layout.problemList} ${styles.problems}`}>
              {problems.map(item => <li key={item}><span aria-hidden="true">×</span><strong>{item}</strong></li>)}
            </ul>
            <p className={`${layout.problemConclusion} ${styles.conclusion}`}>O problema é que a tua oficina cresceu, mas talvez a tua gestão não tenha acompanhado esse crescimento.</p>
            <BuyLink href={purchaseLink}>{managementAction}</BuyLink>
          </div>
        </section>


        <section className={`${layout.section} ${styles.dark}`}>
          <div className={layout.narrow} data-motion>
            <h2>Olha o que aconteceu na <em>primeira edição do OAP EXPERIENCE:</em></h2>
          </div>
          <FirstEditionGallery />
        </section>

        <section id="convidados" className={`${layout.section} ${styles.panel}`}>
          <div className={layout.container} data-motion>
            <p className={styles.attention}><span aria-hidden="true">!</span> ATENÇÃO</p>
            <h2>NÃO É TEORIA. É GESTÃO QUE FUNCIONA DENTRO DE UMA <em>OFICINA DE VERDADE.</em></h2>
            <p className={`${layout.practiceIntro} ${styles.copy}`}>Durante um dia inteiro, vou compartilhar contigo conhecimentos de gestão que fazem sentido na rotina da oficina.</p>
          </div>
          <div className={layout.narrow} data-motion>
            <p className={`${layout.otherOptions} ${styles.callout}`}>Além disso, teremos especialistas convidados e a oportunidade de trocar experiências com outros empresários do setor.</p>
          </div>
          <div className={styles.guestPhotos} role="group" aria-label="Especialistas convidados" data-motion>
            {[1, 2, 3].map(guest => (
              <details className={styles.guestPhoto} key={guest} name="convidados-oap">
                <summary className={styles.guestCover} aria-label={`Especialista convidado ${guest}`}>
                  <span className={styles.guestSilhouette} aria-hidden="true"><span /></span>
                  <span className={styles.guestToggle} aria-hidden="true" />
                </summary>
                <span className={styles.guestCaption}>Nome em breve</span>
              </details>
            ))}
          </div>
          <div className={layout.action}>
            <BuyLink href={purchaseLink}>QUERO VIVER ESSA EXPERIÊNCIA</BuyLink>
          </div>
        </section>

        <section className={`${layout.section} ${layout.audience} ${styles.dark}`}>
          <div className={layout.narrow} data-motion>
            <h2>ESSA IMERSÃO É PARA <em>TI QUE:</em></h2>
            <Checklist items={audience} />
          </div>
        </section>

        <section className={`${layout.section} ${styles.panel}`}>
          <div className={layout.author} data-motion>
            <div className={`${layout.authorPhoto} ${styles.authorPhoto}`}>
              <Image src="/oapexperience/diego-na-oficina.webp" width={941} height={1672} sizes="(max-width: 767px) calc(100vw - 40px), 520px" alt="Diego Mensor falando ao microfone dentro da oficina" />
            </div>
            <div className={layout.authorCopy}>
              <h2>Eu vou te ensinar.</h2>
              <p>Sou <strong>DIEGO MENSOR</strong>, tenho mais de 24 anos de experiência dentro de oficina e há 14 anos vivo os desafios de ser dono de uma.</p>
              <p>Hoje, além de estar à frente de duas oficinas, ajudo outros empresários a organizarem seus processos, terem controle sobre suas equipes e construírem empresas mais lucrativas, que não dependam deles pra tudo.</p>
              <p>E no dia <strong>30 de janeiro, em Blumenau</strong>, quero estar <strong>CARA A CARA</strong> contigo pra compartilhar o que aprendi e aplico todos os dias dentro das minhas oficinas.</p>
              <p className={styles.authorStatement}><strong>Sem teoria bonita. Gestão de verdade, pra quem vive a realidade de uma oficina.</strong></p>
              <BuyLink href={purchaseLink}>QUERO PARTICIPAR DA IMERSÃO</BuyLink>
            </div>
          </div>
        </section>

        <section className={`${layout.section} ${styles.manifesto}`}>
          <div className={layout.container} data-motion>
            <h2><em>2027</em> NÃO É ANO PRA AMADOR.</h2>
            <div className={layout.action}><BuyLink href={purchaseLink}>{managementAction}</BuyLink></div>
          </div>
        </section>

        <section id="ingressos" className={`${layout.section} ${styles.light} ${styles.offer}`}>
          <div className={layout.narrow} data-motion>
            <h2 className={styles.offerLead}>Tu já aprendeu a tocar uma oficina. <em>Agora precisa aprender a administrar uma empresa.</em></h2>
            <p className={styles.eyebrow}>OAP EXPERIENCE — SEGUNDA EDIÇÃO</p>
            <div className={`${layout.eventDate} ${styles.eventDate}`}>
              <span><Calendar aria-hidden="true" />30 de janeiro de 2027</span><span>Blumenau/SC</span>
            </div>
            <p className={`${layout.eventFormat} ${styles.eventFormat}`}>100% PRESENCIAL</p>
          </div>
          <TicketOffer initialTime={Date.now()} purchaseLink={purchaseLink} checkout={{
            zeroSingle: campaignCheckout ?? (process.env.OAP_CHECKOUT_ZERO_INDIVIDUAL?.trim() || defaultCheckout),
            zeroDouble: campaignCheckout ?? (process.env.OAP_CHECKOUT_ZERO_DUPLO?.trim() || defaultCheckout),
            firstSingle: campaignCheckout ?? (process.env.OAP_CHECKOUT_LOTE_01_INDIVIDUAL?.trim() || defaultCheckout),
            firstDouble: campaignCheckout ?? (process.env.OAP_CHECKOUT_LOTE_01_DUPLO?.trim() || defaultCheckout),
          }}>
            <div className={styles.inclusions} data-motion>
              <h3>O QUE ESTÁ INCLUSO NO TEU INGRESSO?</h3>
              <Checklist items={inclusions} />
              <div className={styles.bonuses}>
                <h3>BÔNUS</h3>
                <div className={styles.bonusGrid}>
                  {bonuses.map(({ title, image, alt }) => (
                    <figure className={styles.bonusCard} key={image}>
                      <Image src={`/oapexperience/${image}.webp`} alt={alt} width={960} height={960} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 970px) 46vw, 455px" />
                      <figcaption>{title}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </TicketOffer>
        </section>

        <div className={`${layout.faq} ${styles.faq}`}>
          <DestraveFaq heading="PERGUNTAS FREQUENTES" items={faqs} />
        </div>

        <section className={`${layout.section} ${layout.final} ${styles.dark}`}>
          <div className={layout.container} data-motion>
            <p className={styles.eyebrow}>OAP EXPERIENCE — SEGUNDA EDIÇÃO</p>
            <h2>TUA OFICINA CRESCEU. AGORA É A TUA VEZ DE <em>EVOLUIR COMO EMPRESÁRIO.</em></h2>
            <p className={styles.finalDate}>30.01.2027 | BLUMENAU/SC</p>
            <BuyLink href={purchaseLink}>QUERO PARTICIPAR</BuyLink>
          </div>
        </section>
      </main>
      <Footer instagram="oapexperiencie" />
      <PageMotion rootId="oap-experience" />
      <StageLighting />
    </div>
  );
}
