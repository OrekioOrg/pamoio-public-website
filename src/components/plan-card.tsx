import { BlurredPrices } from "@/components/blurred-prices";
import type { PricingPlan } from "@/i18n/dictionaries/fr";
import { SIGNUP_URL } from "@/site";

// Une seule offre depuis OrekioOrg/Orekio#2960 : le lien d'inscription présélectionne sa clé
// dans l'app.
const SIGNUP_OFFER = "large_practice";

function Check() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      className="shrink-0 text-primary"
    >
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * La carte de /tarifs, dessinée comme celle de l'étape « Offre » de l'inscription
 * (OrekioOrg/pamoio-public-website#157) : le nom, le prix en grand (le tarif public barré devant
 * pendant l'offre Fondateurs), les deux coches, l'encart Fondateurs, le bouton.
 */
export function PlanCard({
  plan,
  ctaLabel,
  publicPriceLabel,
}: {
  plan: PricingPlan;
  ctaLabel: string;
  publicPriceLabel: string;
}) {
  return (
    <article className="flex min-w-0 flex-col rounded-3xl border border-ink bg-surface px-6 py-6 shadow-[0_16px_32px_-20px_rgba(18,63,58,0.45)] lg:px-7">
      <h2 className="text-[18px] font-medium text-on-primary-container">
        {plan.name}
      </h2>

      <p className="mt-2 flex flex-wrap items-baseline gap-x-2 leading-none text-on-primary-container">
        {plan.publicPrice ? (
          <s className="text-[20px] text-on-surface-variant">
            <span className="sr-only">{publicPriceLabel} </span>
            <BlurredPrices text={plan.publicPrice} />
          </s>
        ) : null}
        <span className="text-[48px] font-medium tracking-[-1px] lg:text-[56px]">
          <BlurredPrices text={plan.price} />
        </span>
        <span className="text-[15px] text-on-surface-variant">
          {plan.period}
        </span>
      </p>

      <ul className="mt-5 flex flex-col gap-2 text-[15px] text-on-surface">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2.5">
            <Check />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {plan.note ? (
        <p className="mt-4 rounded-xl bg-primary-container px-3 py-2 text-[14px] leading-[1.45] text-pretty text-on-primary-container">
          <strong className="font-semibold">{plan.note.label}</strong>{" "}
          <BlurredPrices text={plan.note.text} />
        </p>
      ) : null}

      <a
        href={`${SIGNUP_URL}?offre=${SIGNUP_OFFER}`}
        data-umami-event="inscription"
        className="mt-5 flex min-h-12 items-center justify-center rounded-xl bg-primary text-center text-[15px] font-semibold text-on-primary transition-opacity hover:opacity-90"
      >
        {ctaLabel}
      </a>
    </article>
  );
}
