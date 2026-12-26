import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { BlurredPrices } from "@/components/blurred-prices";
import { PlanCard } from "@/components/plan-card";
import { SegmentText } from "@/components/segment-text";
import { pageMetadata } from "@/seo";
import { PRICES_FINAL, routes } from "@/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang).pricing;
  return pageMetadata({
    lang,
    suffix: routes.pricing,
    title: dict.pageTitle,
    description: PRICES_FINAL
      ? dict.metaDescription
      : dict.metaDescriptionProvisional,
  });
}

export default async function TarifsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang).pricing;

  return (
    <>
    {/* Seul titre de la page, lu par les lecteurs d'écran et les moteurs de
        recherche, sans bandeau visible : la page s'ouvre sur l'offre. */}
    <h1 className="sr-only">{dict.eyebrow}</h1>

    {/* Une seule offre depuis OrekioOrg/Orekio#2960, puis la ligne des
        établissements, plus discrète que l'offre (OrekioOrg/pamoio-public-website#157). */}
    <section className="bg-primary-container">
      <div className="mx-auto grid max-w-[460px] gap-6 px-6 pt-12 pb-14">
        {dict.plans.map((plan) => (
          <PlanCard
            key={plan.name}
            plan={plan}
            ctaLabel={dict.subscribeButton}
            publicPriceLabel={dict.publicPriceLabel}
          />
        ))}
        <div className="rounded-2xl border border-primary/20 bg-surface/60 px-5 py-4 text-center text-[14px] leading-relaxed text-on-surface">
          <p className="font-semibold text-on-primary-container">
            {dict.facilities.title}
          </p>
          <p className="mt-1 text-pretty">
            {dict.facilities.text.map((segment, index) => (
              <SegmentText key={index} segment={segment} />
            ))}
          </p>
        </div>
      </div>
    </section>

    {/* Un seul produit : tout ce qui est inclus vit ici, une fois.
        Une ligne separee par des points medians sur grand ecran, une liste sur
        mobile. */}
    <section>
    <div className="mx-auto max-w-6xl px-6 py-14">
      <div>
        <h2 className="text-[16px] font-medium text-on-surface-strong">
          {dict.included.title}
        </h2>
        <ul className="mt-3 flex flex-col gap-y-1 text-[15px] text-on-surface-variant md:flex-row md:flex-wrap md:items-center">
          {dict.included.items.map((item, index) => (
            <li key={item} className="flex items-center">
              {item}
              {index < dict.included.items.length - 1 ? (
                <span aria-hidden="true" className="mx-3 hidden md:inline">
                  ·
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </div>

      <dl className="mt-10 max-w-3xl space-y-4 text-[15px] leading-relaxed text-on-surface-variant">
        {dict.details.map((detail) => (
          <div key={detail.label}>
            <dt className="inline font-medium text-on-surface-strong">
              {detail.label}.{" "}
            </dt>
            <dd className="inline">
              <BlurredPrices text={detail.text} />
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-10 max-w-2xl text-[14px] leading-relaxed text-on-surface-variant">
        {dict.footerNote.map((segment, index) => (
          typeof segment === "string" ? (
            <BlurredPrices key={index} text={segment} />
          ) : (
            <SegmentText key={index} segment={segment} />
          )
        ))}
      </p>
    </div>
    </section>
    </>
  );
}
