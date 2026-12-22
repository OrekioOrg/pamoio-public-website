import { BlurredPrices } from "@/components/blurred-prices";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { SIGNUP_URL } from "@/site";

// La mise en avant de l'offre Fondateurs sur l'accueil : la limite de places,
// seul fait réel, se voit d'abord (pastille), dite calmement, sans compte à
// rebours ni compteur. Fond menthe : le vert profond est déjà pris par le
// haut de page (la charte n'en admet qu'un par page).
export function FoundersOffer({ copy }: { copy: Dictionary["home"]["founders"] }) {
  return (
    <section id="fondateurs" className="bg-primary-container">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-24">
        <div>
          {/* Deux parties : sur téléphone, la coupure se fait au point médian
              (une ligne chacune) plutôt qu'au hasard du dernier mot. */}
          <p className="inline-block rounded-2xl bg-primary px-4 py-1.5 text-[14px] font-medium text-on-primary sm:rounded-full">
            {copy.seatsPill.lead}
            <span className="hidden sm:inline"> · </span>
            <br className="sm:hidden" />
            {copy.seatsPill.detail}
          </p>
          <h2 className="mt-4 text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] text-ink md:text-[44px]">
            {copy.title}
          </h2>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-on-surface">
            {copy.text}
          </p>
          <ul className="mt-7 space-y-3 text-[16px] text-on-surface-strong">
            {copy.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  className="mt-0.5 shrink-0"
                  fill="none"
                  stroke="var(--color-primary)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <strong className="font-semibold">
                  <BlurredPrices text={point} />
                </strong>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[20px] border-2 border-ink bg-surface p-7 shadow-[0_12px_40px_rgba(18,63,58,0.12)] md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-[20px] font-semibold text-ink">{copy.cardTitle}</h3>
            <span className="rounded-full bg-ink px-3 py-1 text-[13px] font-medium text-on-ink">
              {copy.badge}
            </span>
          </div>
          <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-[52px] font-semibold leading-none text-ink md:text-[60px]">
              <BlurredPrices text={copy.price} />
            </span>
            <span className="text-[17px] text-on-surface">{copy.period}</span>
            <span className="text-[17px] text-on-surface-variant">
              <span className="sr-only">{copy.publicPriceLabel} </span>
              <s>
                <BlurredPrices text={copy.publicPrice} />
              </s>
            </span>
          </p>
          <p className="mt-3 text-[15px] text-on-surface-variant">
            <BlurredPrices text={copy.annual} />
          </p>
          <a
            href={SIGNUP_URL}
            data-umami-event="inscription-fondateurs"
            className="mt-8 block rounded-lg bg-ink px-6 py-4 text-center text-[16px] font-semibold text-on-ink transition-opacity hover:opacity-90"
          >
            {copy.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
