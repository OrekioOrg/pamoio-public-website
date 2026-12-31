"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PhoneFrame } from "@/components/product-frames";

export interface GalleryItem {
  /** Fichier dans public/product/, capture réelle en 720 × 1468. */
  src: string;
  name: string;
  family: string;
  alt: string;
}

/*
 * Galerie des modules ouverts : une rangée d'écrans qui défile au doigt, et
 * avec deux flèches aux bords de la rangée sur ordinateur. Jamais de défilement automatique : le
 * visiteur avance quand il le décide. Un module ouvert s'ajoute au
 * dictionnaire, la galerie suit sans autre changement.
 */
export function ModuleGallery({
  items,
  previousLabel,
  nextLabel,
}: {
  items: readonly GalleryItem[];
  previousLabel: string;
  nextLabel: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const step = useCallback((direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    // Chaque écran est un point d'arrêt : on vise le suivant ou le précédent
    // par rapport à la position courante, pour ne jamais en sauter un.
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    const stops = Array.from(
      el.children,
      (li) => (li as HTMLElement).offsetLeft - el.offsetLeft - pad,
    );
    const here = el.scrollLeft;
    const target =
      direction === 1
        ? stops.find((x) => x > here + 4)
        : [...stops].reverse().find((x) => x < here - 4);
    el.scrollTo({ left: target ?? (direction === 1 ? el.scrollWidth : 0), behavior: "smooth" });
  }, []);

  return (
    <div className="relative">
      <ul
        ref={track}
        onScroll={measure}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-8 overflow-x-auto scroll-smooth px-6 pb-4 [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li key={item.src} className="flex shrink-0 snap-start flex-col items-center">
            <PhoneFrame src={item.src} alt={item.alt} width={220} intrinsic={[720, 1468]} />
            <p className="mt-5 text-[16px] font-medium text-on-surface-strong">{item.name}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-secondary">
              {item.family}
            </p>
          </li>
        ))}
      </ul>
      <ArrowButton side="start" label={previousLabel} hidden={edges.start} onClick={() => step(-1)} />
      <ArrowButton side="end" label={nextLabel} hidden={edges.end} onClick={() => step(1)} />
    </div>
  );
}

/*
 * Une flèche posée sur le bord de la rangée, à mi-hauteur des téléphones
 * (cadre de 220 px : 438 px de haut, d'où 219 px). Elle déborde de moitié
 * dans la marge de la page (22 px sur 24) et s'efface au bout de la rangée,
 * où elle n'aurait plus rien à faire défiler.
 */
function ArrowButton({
  side,
  label,
  hidden,
  onClick,
}: {
  side: "start" | "end";
  label: string;
  hidden: boolean;
  onClick: () => void;
}) {
  const position = side === "start" ? "left-0 -translate-x-1/2" : "right-0 translate-x-1/2";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={hidden}
      aria-label={label}
      className={`absolute top-[219px] z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-outline bg-surface text-on-surface-strong shadow-[0_6px_18px_-8px_rgba(18,63,58,0.45)] transition-[background-color,opacity] hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-0 md:flex ${position}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={side === "start" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}
