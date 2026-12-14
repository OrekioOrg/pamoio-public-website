import { Bagel_Fat_One } from "next/font/google";
import { BlurredPrices } from "@/components/blurred-prices";
import type { PricingPlan } from "@/i18n/dictionaries/fr";
import { SIGNUP_URL } from "@/site";

// Chargee ici plutot que dans le layout : seule la page Tarifs l'utilise.
const bagelFatOne = Bagel_Fat_One({
  subsets: ["latin"],
  weight: "400",
});

// Une seule offre depuis OrekioOrg/Orekio#2960 : la carte garde la teinte sombre de l'ancienne
// offre sans plafond, et le lien d'inscription présélectionne sa clé dans l'app.
const themes = {
  pamoio: {
    card: "border-accent bg-ink shadow-[0_16px_32px_-20px_rgba(18,63,58,0.45)]",
    title: "plan-title--pamoio",
    price: "text-on-ink",
    secondary: "text-[#b7ddd9]",
    divider: "bg-on-ink/18",
    features: "text-[#e4f2f0]",
    strong: "text-on-ink",
    check: { circle: "#6bc9bf", path: "#123f3a" },
    note: "border-[1.5px] border-dashed border-accent/60 text-[#e4f2f0]",
    noteLabel: "text-accent",
    offer: "large_practice",
    cta: "bg-accent text-[#0b2926] shadow-[0_3px_0_var(--color-primary)]",
  },
};

function Check({ circle, path }: { circle: string; path: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      className="shrink-0"
    >
      <circle cx="12" cy="12" r="12" fill={circle} />
      <path
        d="M7.5 12.5l3 3 6-6.5"
        fill="none"
        stroke={path}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlanCard({
  plan,
  ctaLabel,
}: {
  plan: PricingPlan;
  ctaLabel: string;
}) {
  const theme = themes[plan.theme];

  return (
    <article
      className={`relative flex min-w-0 flex-col rounded-3xl border-2 px-6 pb-7 lg:px-8 ${theme.card}`}
    >
      {/* Pose en absolu sur la bordure : un vrai <legend> couperait le trait. */}
      <h2 className={`plan-title ${theme.title} ${bagelFatOne.className}`}>
        {plan.name}
      </h2>

      <div className="flex flex-1 flex-col pt-7">
        <p
          className={`mt-5 flex flex-wrap items-baseline gap-x-2 text-[40px] font-semibold leading-none tracking-[-1px] lg:text-[44px] ${theme.price}`}
        >
          <span>
            <BlurredPrices text={plan.price} />
          </span>
          <span
            className={`text-[15px] font-medium tracking-normal ${theme.secondary}`}
          >
            {plan.period}
          </span>
        </p>

        <div className={`my-5 h-px ${theme.divider}`} />

        <ul
          className={`flex flex-col gap-2.5 text-[15px] ${theme.features}`}
        >
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2.5">
              <Check {...theme.check} />
              <span>
                {/* Le nombre de patients ressort en gras. */}
                {feature.split(/(\d+)/).map((part, index) =>
                  index % 2 === 1 ? (
                    <strong
                      key={index}
                      className={`font-semibold ${theme.strong}`}
                    >
                      {part}
                    </strong>
                  ) : (
                    part
                  ),
                )}
              </span>
            </li>
          ))}
        </ul>

        <p
          className={`mt-5 rounded-2xl px-4 py-3 text-[14px] leading-[1.45] text-pretty ${theme.note}`}
        >
          <strong className={`font-semibold ${theme.noteLabel}`}>
            {plan.note.label}
          </strong>{" "}
          <BlurredPrices text={plan.note.text} />
        </p>

        {/* mt-auto : le bouton se pose en bas de la carte. */}
        <div className="mt-auto pt-5">
          <a
            href={`${SIGNUP_URL}?offre=${theme.offer}`}
            data-umami-event="inscription"
            className={`flex min-h-11 items-center justify-center rounded-full text-center text-[15px] font-semibold transition-opacity hover:opacity-90 ${theme.cta}`}
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </article>
  );
}
