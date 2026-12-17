"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

const galleryImages = [
  {
    src: "/images/carrousel/demo-sewing-detail.jpg",
    alt: "Detailed clothing alteration work by Koko Atelier, Galway",
    caption: "Careful stitching"
  },
  {
    src: "/images/carrousel/red-ruffle-dress-detail.jpg",
    alt: "Occasion wear alteration detail by Koko Atelier, Galway",
    caption: "Ruffle detail"
  },
  {
    src: "/images/carrousel/demo-machine-work.jpg",
    alt: "Professional garment sewing at Koko Atelier, Galway",
    caption: "Precision in every seam"
  },
  {
    src: "/images/carrousel/red-evening-dress.jpg",
    alt: "Evening dress tailoring by Koko Atelier, Galway",
    caption: "Evening silhouette"
  },
  {
    src: "/images/carrousel/ivory-embellished-dress.jpg",
    alt: "Embellished dress alteration by Koko Atelier, Galway",
    caption: "Embellished bodice"
  },
  {
    src: "/images/carrousel/demo-fabric-detail.jpg",
    alt: "Fabric shaping during tailoring at Koko Atelier, Galway",
    caption: "Fabric and form"
  },
  {
    src: "/images/carrousel/cream-corduroy-trousers.webp",
    alt: "Cream corduroy trousers with waistband and pocket details on the atelier worktable",
    caption: "Corduroy details"
  },
  {
    src: "/images/carrousel/black-beaded-dress-atelier.webp",
    alt: "Black beaded dress on a mannequin beside the counter at Koko Atelier, Galway",
    caption: "Black beadwork"
  },
  {
    src: "/images/carrousel/black-rosette-trousers.webp",
    alt: "Black trousers with fabric rosette details hanging in the atelier",
    caption: "Rosette details"
  },
  {
    src: "/images/carrousel/red-satin-dress.webp",
    alt: "Red satin dress with thin straps displayed in the atelier",
    caption: "Red satin"
  },
  {
    src: "/images/carrousel/blue-gold-embellished-dress.webp",
    alt: "Pale blue dress with gold embellishment around the neckline and waist",
    caption: "Gold embellishment"
  },
  {
    src: "/images/carrousel/leather-jacket-cuff.webp",
    alt: "Close-up of a black leather jacket cuff with a zip and press stud",
    caption: "Leather cuff detail"
  },
  {
    src: "/images/carrousel/embroidered-navy-blazer.webp",
    alt: "Navy blazer with gold embroidered motifs and gold buttons on the worktable",
    caption: "Embroidered tailoring"
  },
  {
    src: "/images/carrousel/black-sequin-dress.webp",
    alt: "Black dress with large reflective sequins hanging in the fitting area",
    caption: "Sequin finish"
  },
  {
    src: "/images/carrousel/pale-blue-occasion-dress.webp",
    alt: "Pale blue ruched occasion dress displayed on a mannequin at Koko Atelier",
    caption: "Soft blue draping"
  },
  {
    src: "/images/carrousel/ivory-dress-display.webp",
    alt: "Long ivory dress hanging beside the fitting curtain in the atelier",
    caption: "Ivory silhouette"
  },
  {
    src: "/images/carrousel/pinned-jacket-lining.webp",
    alt: "Jacket sleeve lining held in place with coloured pins on the worktable",
    caption: "Pinned with care"
  },
  {
    src: "/images/carrousel/embellished-black-waistband.webp",
    alt: "Black satin garment with a waistband decorated with silver-coloured stones",
    caption: "Embellished waistband"
  },
  {
    src: "/images/carrousel/navy-jacket-worktable.webp",
    alt: "Navy jacket panels laid out on the worktable beside the Koko sign",
    caption: "At the cutting table"
  },
  {
    src: "/images/carrousel/floral-chiffon-dress.webp",
    alt: "Long chiffon dress with a blue and yellow floral print hanging in the atelier",
    caption: "Floral chiffon"
  },
  {
    src: "/images/carrousel/bridal-alteration.jpg",
    alt: "Ivory bridal gown with a full skirt photographed beside a fountain",
    caption: "Bridal silhouette"
  },
  {
    src: "/images/carrousel/tailored-jacket.jpg",
    alt: "Navy tailored jacket displayed on a mannequin",
    caption: "Tailored proportions"
  },
  {
    src: "/images/carrousel/tailoring-tools.jpg",
    alt: "Scissors, measuring tape and pattern weights beside a sewing machine",
    caption: "Tools of the craft"
  },
  {
    src: "/images/carrousel/WhatsApp%20Image%202026-12-16%20at%2007.49.28%20(10).jpeg",
    alt: "Black and silver sequin dress hanging beside the fitting curtains",
    caption: "Silver and black sequins"
  },
  {
    src: "/images/carrousel/WhatsApp%20Image%202026-12-16%20at%2007.49.28%20(9).jpeg",
    alt: "Embellished dresses displayed in the Koko Atelier shop window",
    caption: "Atelier window"
  },
  {
    src: "/images/carrousel/WhatsApp%20Image%202026-12-16%20at%2008.02.12.jpeg",
    alt: "Pale blue zip hoodie and matching shorts with white decorative patches",
    caption: "Everyday details"
  },
  {
    src: "/images/carrousel/WhatsApp%20Image%202026-12-16%20at%2008.02.121.jpeg",
    alt: "Multicoloured patterned fabric panels laid out on the cutting table",
    caption: "Pattern and colour"
  },
  {
    src: "/images/carrousel/WhatsApp%20Image%202026-12-16%20at%2008.02.34.jpeg",
    alt: "Blue jeans with green and gold patterned fabric at the hems",
    caption: "Denim with a personal touch"
  },
  {
    src: "/images/carrousel/WhatsApp%20Image%202026-12-16%20at%2008.02.35.4jpeg.jpeg",
    alt: "Red fabric marked with chalk pattern lines beside a measuring tape",
    caption: "From pattern to garment"
  }
];

export function Gallery() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState({ first: 1, last: 1, atStart: true, atEnd: false });

  useEffect(() => {
    const track = galleryRef.current;
    if (!track) return;
    let frame = 0;

    const updateRange = () => {
      frame = 0;
      const bounds = track.getBoundingClientRect();
      const visible = Array.from(track.children).flatMap((slide, index) => {
        const rect = slide.getBoundingClientRect();
        const overlap = Math.min(rect.right, bounds.right) - Math.max(rect.left, bounds.left);
        return overlap >= rect.width / 2 ? [index + 1] : [];
      });
      const next = {
        first: visible[0] ?? 1,
        last: visible.at(-1) ?? 1,
        atStart: track.scrollLeft <= 2,
        atEnd: track.scrollLeft >= track.scrollWidth - track.clientWidth - 2
      };
      setRange((current) =>
        current.first === next.first && current.last === next.last &&
        current.atStart === next.atStart && current.atEnd === next.atEnd
          ? current : next
      );
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateRange);
    };
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(track);
    track.addEventListener("scroll", scheduleUpdate, { passive: true });
    updateRange();
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      track.removeEventListener("scroll", scheduleUpdate);
    };
  }, []);

  const scrollToPhoto = (index: number) => {
    const track = galleryRef.current;
    const slide = track?.children[Math.max(0, Math.min(galleryImages.length - 1, index))] as HTMLElement | undefined;
    if (!track || !slide) return;
    track.scrollTo({
      left: slide.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  };

  const move = (direction: number) => {
    const track = galleryRef.current;
    const secondSlide = track?.children[1] as HTMLElement | undefined;
    if (!track || !secondSlide) return;
    const index = Math.round(track.scrollLeft / secondSlide.offsetLeft);
    scrollToPhoto(index + direction);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "Home") scrollToPhoto(0);
    else if (event.key === "End") scrollToPhoto(galleryImages.length - 1);
    else move(event.key === "ArrowLeft" ? -1 : 1);
  };

  const position = `${range.first}${range.last > range.first ? `–${range.last}` : ""} / ${galleryImages.length}`;

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="section-padding bg-slate-50">
      <div className="container-page">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id="gallery-heading" className="text-3xl font-semibold md:text-4xl">
              Alterations made with care
            </h2>
            <p className="mt-3 text-slate-600">
              A visual preview of the care, precision and personal craft behind
              each garment, from worktable details to finished pieces.
            </p>
          </div>
          <a
            href="https://www.instagram.com/koko_atelier_galway/"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-brand-700 underline decoration-brand-200 underline-offset-4"
          >
            Follow us on Instagram
          </a>
        </div>

        <div className="relative mt-8">
          <div
            id="gallery-track"
            ref={galleryRef}
            className="gallery-track rounded-xl"
            role="group"
            aria-roledescription="carousel"
            aria-label="Atelier photos"
            aria-describedby="gallery-help"
            tabIndex={0}
            onKeyDown={handleKeyDown}
          >
            {galleryImages.map((image, index) => (
              <figure
                key={image.src}
                className="gallery-slide"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${galleryImages.length}`}
              >
                <div className="gallery-photo">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
                <figcaption className="mt-3 text-sm font-medium text-brand-900">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <button
            type="button"
            aria-label="Previous photos"
            aria-controls="gallery-track"
            disabled={range.atStart}
            onClick={() => move(-1)}
            className="gallery-control absolute -left-3 top-1/2 z-10 -translate-y-1/2 shadow-md md:-left-5"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next photos"
            aria-controls="gallery-track"
            disabled={range.atEnd}
            onClick={() => move(1)}
            className="gallery-control absolute -right-3 top-1/2 z-10 -translate-y-1/2 shadow-md md:-right-5"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <p id="gallery-help" className="text-sm text-slate-600">
            Swipe or use the arrows to explore.
          </p>
          <p className="min-w-16 text-right text-sm tabular-nums text-brand-700" aria-live="polite" aria-atomic="true">
            {position}
          </p>
        </div>
      </div>
    </section>
  );
}
