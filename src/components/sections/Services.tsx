"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { SERVICES } from "@/lib/site";
import s from "./Services.module.css";

const TONES = [
  { card: s.teal, button: "btn-lime" },
  { card: s.grey, button: "btn-white" },
  { card: s.lime, button: "btn-dark" },
];

export function Services() {
  const [viewport, embla] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", skipSnaps: true, duration: 26 });
  const [edges, setEdges] = useState({ ready: false, prev: false, next: true });

  useEffect(() => {
    if (!embla) return;
    const sync = () => setEdges({ ready: true, prev: embla.canScrollPrev(), next: embla.canScrollNext() });
    // The Services menu links to a card by its slug, which may be off screen in the carousel.
    const toHash = () => {
      const index = SERVICES.findIndex((service) => `#${service.slug}` === window.location.hash);
      if (index < 0) return;
      embla.scrollTo(index);
      document.getElementById("services")?.scrollIntoView();
    };
    embla.on("select", sync).on("reInit", sync).on("init", sync);
    const frame = requestAnimationFrame(() => {
      embla.rootNode().scrollLeft = 0;
      sync();
      toHash();
    });
    window.addEventListener("hashchange", toHash);
    return () => {
      cancelAnimationFrame(frame);
      embla.off("select", sync).off("reInit", sync).off("init", sync);
      window.removeEventListener("hashchange", toHash);
    };
  }, [embla]);

  return (
    <section id="services" className={`section ${s.services}`}>
      <div className={`wrap ${s.head}`}>
        <h2 className="h-section" data-reveal>
          Everything your hotel
          <br className="hidden sm:block" /> needs to perform better.
        </h2>
        <div className={s.controls}>
          <button type="button" className={s.arrowBtn} aria-label="Previous services" disabled={!edges.prev} onClick={() => embla?.scrollPrev()}>
            <ArrowLeft size={22} aria-hidden="true" />
          </button>
          <button type="button" className={s.arrowBtn} aria-label="Next services" disabled={!edges.next} onClick={() => embla?.scrollNext()}>
            <ArrowRight size={22} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div ref={viewport} className={s.viewport} data-ready={edges.ready} role="group" aria-roledescription="carousel" aria-label="Services">
        <ul className={s.track}>
          {SERVICES.map((service, index) => {
            const tone = TONES[index % TONES.length];
            return (
              <li key={service.slug} id={service.slug} className={`${s.card} ${tone.card}`}>
                <h3 className="h-card">{service.title}</h3>
                <p>{service.text}</p>
                <div className={s.art}>
                  <Image
                    src={service.art}
                    alt=""
                    width={service.width}
                    height={service.height}
                    quality={90}
                    sizes="(min-width: 48rem) 400px, 300px"
                    unoptimized={service.art.endsWith(".svg")}
                    draggable={false}
                  />
                </div>
                <a href="#snapshot" className={`btn ${tone.button} ${s.cta}`} draggable={false}>
                  {service.cta} <Arrow />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
