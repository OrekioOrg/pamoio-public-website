// Le prochain webinaire : la page /webinaire et le bandeau d'annonce du site
// (components/webinar-banner.tsx) lisent ces valeurs. Pour une nouvelle
// session, changer ces valeurs, le fichier .ics de public/webinaire/ et la date
// de l'API (apps/api/src/modules/support/webinar.ts du dépôt orekio).
export const WEBINAR = {
  title: "Découvrez Pamoio en direct",
  subtitle: "Des outils pour accompagner vos patients entre deux consultations.",
  /** Date et heure de Paris, en toutes lettres. */
  date: "Lundi 18 janvier 2027",
  time: "19h00 à 19h45",
  shortDate: "18 janvier 2027",
  label: "lundi 18 janvier 2027 à 19h",
  /** Les mêmes dates pour le bandeau de la version anglaise du site. */
  labelEn: "Monday 18 January 2027, 7 pm Paris time",
  shortDateEn: "18 January 2027",
  /** Début, en heure de Paris (UTC+1 en janvier). */
  startDate: "2027-01-18T19:00:00+01:00",
  endDate: "2027-01-18T19:45:00+01:00",
  ics: "/webinaire/pamoio-webinaire-18-janvier-2027.ics",
} as const;

/** Lien « ajouter à Google Agenda » (horaires en UTC). */
export const GOOGLE_CALENDAR_URL =
  "https://calendar.google.com/calendar/render?" +
  new URLSearchParams({
    action: "TEMPLATE",
    text: "Webinaire Pamoio",
    dates: "20270118T180000Z/20270118T184500Z",
    ctz: "Europe/Paris",
    details:
      "Webinaire gratuit de 45 minutes pour les professionnels de la santé mentale. Le lien de connexion vous est envoyé par e-mail. Informations : https://pamoio.com/webinaire",
    location: "En ligne",
  }).toString();
