"use client";

import { useSyncExternalStore } from "react";
import { basePath } from "@/base-path";
import { CalendarIcon } from "@/components/calendar-icon";
import { WEBINAR } from "@/webinar";

const END = new Date(WEBINAR.endDate).getTime();

// L'heure ne change pas l'affichage tant que la page reste ouverte : pas
// d'abonnement à suivre.
const subscribe = () => () => {};
const isUpcoming = () => Date.now() < END;
// Le site est exporté en statique : la page générée montre le bandeau, le
// navigateur le retire une fois le webinaire terminé, sans attendre une
// nouvelle publication.
const isUpcomingOnServer = () => true;

/**
 * Bandeau d'annonce du prochain webinaire, au-dessus de l'en-tête de toutes
 * les pages du site. Il mène à la page d'inscription pamoio.com/webinaire.
 */
export function WebinarBanner({
  text,
  short,
  cta,
}: {
  text: string;
  /** Version courte, sur une ligne, pour les petits écrans. */
  short: string;
  cta: string;
}) {
  const upcoming = useSyncExternalStore(subscribe, isUpcoming, isUpcomingOnServer);
  if (!upcoming) return null;

  return (
    <a
      href={`${basePath}/webinaire`}
      data-umami-event="webinaire-bandeau"
      className="block bg-primary text-on-primary transition-opacity hover:opacity-90"
    >
      <span className="mx-auto flex max-w-6xl items-center justify-center gap-x-3 px-6 py-2.5 text-center text-[14px] leading-snug">
        <CalendarIcon className="hidden h-4 w-4 shrink-0 sm:block" />
        <span className="sm:hidden">{short}</span>
        <span className="hidden sm:inline">{text}</span>
        <span className="shrink-0 font-medium underline underline-offset-2">
          {cta}
        </span>
      </span>
    </a>
  );
}
