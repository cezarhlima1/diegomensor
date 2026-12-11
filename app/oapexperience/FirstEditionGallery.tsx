"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./oap.module.css";

const photos = [
  { src: "primeira-edicao/dsc0915", alt: "Foto em grupo da primeira edição", wide: true },
  { src: "primeira-edicao/img_2348", alt: "Diego à frente da turma na oficina" },
  { src: "mosaico/caderno-de-anotacoes", alt: "Anotações de um participante durante a imersão" },
  { src: "mosaico/diego-no-treinamento", alt: "Diego explicando processos da oficina", inverted: true },
  { src: "primeira-edicao/dsc0431", alt: "Participantes acompanhando a aula sobre contratação", inverted: true },
  { src: "mosaico/diego-com-a-turma", alt: "Diego ao lado do quadro e da turma" },
  { src: "primeira-edicao/dsc0390", alt: "Crachá da primeira edição da imersão", inverted: true },
  { src: "mosaico/aula-na-oficina", alt: "Diego apresentando o fluxo de trabalho de uma oficina", inverted: true },
  { src: "primeira-edicao/dsc0815", alt: "Apresentação sendo gravada durante o evento", inverted: true },
  { src: "mosaico/materiais-da-imersao", alt: "Materiais de estudo nas cadeiras dos participantes", inverted: true },
  { src: "primeira-edicao/dsc0122", alt: "Diego explicando um processo no quadro", inverted: true },
  { src: "primeira-edicao/dsc0077", alt: "Aula sobre orçamento e atendimento", inverted: true },
  { src: "primeira-edicao/dsc0153", alt: "Caderno com anotações da imersão" },
  { src: "primeira-edicao/dsc0366", alt: "Diego mostrando um documento à turma", inverted: true },
  { src: "mosaico/diego-apresentando", alt: "Diego apresentando para os donos de oficina" },
  { src: "diego-na-oficina", alt: "Diego conversando com os participantes na oficina" },
];

export default function FirstEditionGallery() {
  const gallery = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [nearby, setNearby] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = gallery.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setLoaded(true);
      setNearby(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setNearby(entry.isIntersecting);
      if (entry.isIntersecting) setLoaded(true);
    }, { rootMargin: "180px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.editionGallery} ref={gallery} data-moving={nearby && !paused}>
      <div className={styles.galleryViewport} role="group" aria-label="Fotos da primeira edição do OAP Experience">
        {loaded ? (
          <div className={styles.galleryTrack}>
            {[false, true].map(duplicate => (
              <ul key={String(duplicate)} className={styles.galleryStrip} aria-hidden={duplicate || undefined}>
                {photos.map(({ src, alt, inverted, wide }) => (
                  <li key={src} className={styles.galleryFrame} data-wide={wide || undefined}>
                    <Image
                      src={`/oapexperience/${src}.webp`}
                      alt={duplicate ? "" : alt}
                      data-inverted={inverted || undefined}
                      fill
                      sizes={wide ? "(max-width: 767px) 274px, 370px" : "(max-width: 767px) 164px, 230px"}
                      loading="lazy"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ) : <div className={styles.galleryPlaceholder} aria-hidden="true" />}
      </div>
      <button type="button" className={styles.galleryPause} onClick={() => setPaused(!paused)}>
        <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
        {paused ? "Retomar fotos" : "Pausar fotos"}
      </button>
    </div>
  );
}
