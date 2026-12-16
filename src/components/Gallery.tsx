"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

const galleryImages = [
  {
    src: "/images/demo-dressmaker.jpg",
    alt: "Garment alteration at a sewing machine by Koko Atelier, Galway",
    caption: "At the worktable"
  },
  {
    src: "/images/demo-sewing-detail.jpg",
    alt: "Detailed clothing alteration work by Koko Atelier, Galway",
    caption: "Careful stitching"
  },
  {
    src: "/images/red-ruffle-dress-detail.jpg",
    alt: "Occasion wear alteration detail by Koko Atelier, Galway",
    caption: "Ruffle detail"
  },
  {
    src: "/images/white-flower-girl-dress-front.jpg",
    alt: "Bridal and occasion dress tailoring by Koko Atelier, Galway",
    caption: "Sculptural florals"
  },
  {
    src: "/images/white-bow-dress-back.jpg",
    alt: "Dress alteration with organza bow detail by Koko Atelier, Galway",
    caption: "Organza volume"
  },
  {
    src: "/images/demo-vintage-atelier.jpg",
    alt: "Tailor fitting a garment at Koko Atelier, Galway",
    caption: "A personal craft"
  },
  {
    src: "/images/white-rosette-dress-back.jpg",
    alt: "Bridal dress alteration finish by Koko Atelier, Galway",
    caption: "Rosette finish"
  },
  {
    src: "/images/demo-machine-work.jpg",
    alt: "Professional garment sewing at Koko Atelier, Galway",
    caption: "Precision in every seam"
  },
  {
    src: "/images/red-evening-dress.jpg",
    alt: "Evening dress tailoring by Koko Atelier, Galway",
    caption: "Evening silhouette"
  },
  {
    src: "/images/ivory-embellished-dress.jpg",
    alt: "Embellished dress alteration by Koko Atelier, Galway",
    caption: "Embellished bodice"
  },
  {
    src: "/images/demo-fabric-detail.jpg",
    alt: "Fabric shaping during tailoring at Koko Atelier, Galway",
    caption: "Fabric and form"
  },
  {
    src: "/images/cream-corduroy-trousers.webp",
    alt: "Cream corduroy trousers with waistband and pocket details on the atelier worktable",
    caption: "Corduroy details"
  },
  {
    src: "/images/black-beaded-dress-atelier.webp",
    alt: "Black beaded dress on a mannequin beside the counter at Koko Atelier, Galway",
    caption: "Black beadwork"
  },
  {
    src: "/images/atelier/black-rosette-trousers.webp",
    alt: "Black trousers with fabric rosette details hanging in the atelier",
    caption: "Rosette details"
  },
  {
    src: "/images/atelier/red-satin-dress.webp",
    alt: "Red satin dress with thin straps displayed in the atelier",
    caption: "Red satin"
  },
  {
    src: "/images/atelier/blue-gold-embellished-dress.webp",
    alt: "Pale blue dress with gold embellishment around the neckline and waist",
    caption: "Gold embellishment"
  },
  {
    src: "/images/atelier/leather-jacket-cuff.webp",
    alt: "Close-up of a black leather jacket cuff with a zip and press stud",
    caption: "Leather cuff detail"
  },
  {
    src: "/images/atelier/embroidered-navy-blazer.webp",
    alt: "Navy blazer with gold embroidered motifs and gold buttons on the worktable",
    caption: "Embroidered tailoring"
  },
  {
    src: "/images/atelier/black-sequin-dress.webp",
    alt: "Black dress with large reflective sequins hanging in the fitting area",
    caption: "Sequin finish"
  },
  {
    src: "/images/atelier/pale-blue-occasion-dress.webp",
    alt: "Pale blue ruched occasion dress displayed on a mannequin at Koko Atelier",
    caption: "Soft blue draping"
  },
  {
    src: "/images/atelier/ivory-dress-display.webp",
    alt: "Long ivory dress hanging beside the fitting curtain in the atelier",
    caption: "Ivory silhouette"
  },
  {
    src: "/images/atelier/pinned-jacket-lining.webp",
    alt: "Jacket sleeve lining held in place with coloured pins on the worktable",
    caption: "Pinned with care"
  },
  {
    src: "/images/atelier/embellished-black-waistband.webp",
    alt: "Black satin garment with a waistband decorated with silver-coloured stones",
    caption: "Embellished waistband"
  },
  {
    src: "/images/atelier/navy-jacket-worktable.webp",
    alt: "Navy jacket panels laid out on the worktable beside the Koko sign",
    caption: "At the cutting table"
  },
  {
    src: "/images/atelier/floral-chiffon-dress.webp",
    alt: "Long chiffon dress with a blue and yellow floral print hanging in the atelier",
    caption: "Floral chiffon"
  },
  {
    src: "/images/creative-team.jpg",
    alt: "Creative garment tailoring project by Koko Atelier, Galway",
    caption: "Made together"
  },
  {
    src: "/images/hero-video-poster.jpg",
    alt: "Clothing alterations and machine sewing at Koko Atelier, Galway",
    caption: "In the making"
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
