"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type KeyboardEvent, type MouseEvent as ClickEvent } from "react";
import { EnquiryLink } from "@/components/EnquiryLink";
import { Arrow } from "@/components/ui/Arrow";
import type { EnquiryService } from "@/lib/enquiry";
import { servicePath, SERVICES } from "@/lib/site";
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
    // Service links in the header and footer point at a card, which may be off screen in either direction.
    const showCard = (hash: string) => {
      const index = SERVICES.findIndex((service) => `#${service.slug}` === hash);
      if (index < 0) return false;
      embla.scrollTo(index);
      embla.rootNode().scrollIntoView();
      return true;
    };
    const onHash = () => void showCard(location.hash);
    // Choosing the same service twice does not change the address, so there is no hashchange to listen for.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      if (link && link.hash === location.hash && link.pathname === location.pathname && showCard(link.hash)) event.preventDefault();
    };
    embla.on("select", sync).on("reInit", sync).on("init", sync);
    const frame = requestAnimationFrame(() => {
      embla.rootNode().scrollLeft = 0;
      sync();
      onHash();
    });
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      embla.off("select", sync).off("reInit", sync).off("init", sync);
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [embla]);

  const move = (event: ClickEvent<HTMLButtonElement>, by: 1 | -1) => {
    // Safari does not focus a clicked button. With focus here, the arrow keys keep working after a click.
    event.currentTarget.focus({ preventScroll: true });
    if (by === 1) embla?.scrollNext();
    else embla?.scrollPrev();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    if (event.key === "ArrowRight") embla?.scrollNext();
    else embla?.scrollPrev();
  };

  return (
    <section id="services" className={`section ${s.services}`} onKeyDown={onKeyDown}>
      <div className={`wrap ${s.head}`}>
        <h2 className="h-section" data-reveal>
          Everything your hotel
          <br className="hidden sm:block" /> needs to perform better.
        </h2>
        <div className={s.controls}>
          <button type="button" className={s.arrowBtn} aria-label="Previous services" aria-disabled={!edges.prev} onClick={(e) => move(e, -1)}>
            <ArrowLeft size={22} aria-hidden="true" />
          </button>
          <button type="button" className={s.arrowBtn} aria-label="Next services" aria-disabled={!edges.next} onClick={(e) => move(e, 1)}>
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
                <Link href={servicePath(service.slug)} className={s.more} draggable={false}>
                  Learn more<span className="sr-only"> about {service.title}</span>
                </Link>
                <div className={s.art}>
                  <Image
                    src={service.art}
                    alt=""
                    width={service.width}
                    height={service.height}
                    quality={90}
                    sizes="(min-width: 48rem) 360px, 260px"
                    unoptimized={service.art.endsWith(".svg")}
                    draggable={false}
                  />
                </div>
                <EnquiryLink service={service.slug as EnquiryService} className={`btn ${tone.button} ${s.cta}`} draggable={false}>
                  {service.cta} <Arrow />
                </EnquiryLink>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
