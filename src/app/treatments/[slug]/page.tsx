import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Check,
  Clock,
  Shield,
  Sparkles,
} from "lucide-react";
import { TREATMENTS } from "@/data/veridian";
import { Reveal } from "@/components/MotionPrimitives";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return TREATMENTS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = TREATMENTS.find((t) => t.slug === slug);
  if (!treatment) {
    return { title: "Treatment Not Found" };
  }
  return {
    title: treatment.title,
    description: `${treatment.lead} ${treatment.feeSummary}. Planned via 3D CBCT at Veridian Dental & Implant Studio in Westlake Hills, Austin.`,
    alternates: { canonical: `/treatments/${treatment.slug}` },
    openGraph: {
      title: `${treatment.title} | Veridian Dental & Implant Studio`,
      description: `${treatment.lead} ${treatment.feeSummary}.`,
      url: `/treatments/${treatment.slug}`,
      images: [{ url: "/og-veridian.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function TreatmentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const currentIndex = TREATMENTS.findIndex((t) => t.slug === slug);
  if (currentIndex === -1) notFound();

  const treatment = TREATMENTS[currentIndex];
  const prevTreatment =
    TREATMENTS[(currentIndex - 1 + TREATMENTS.length) % TREATMENTS.length];
  const nextTreatment = TREATMENTS[(currentIndex + 1) % TREATMENTS.length];

  return (
    <div className="bg-canvas pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Back Breadcrumb */}
        <Link
          href="/treatments"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-ink-muted hover:text-ink transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Treatments</span>
        </Link>

        {/* Hero Split */}
        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <span className="eyebrow text-brass">
                {treatment.index} · {treatment.category}
              </span>
              <span className="h-3 w-px bg-hairline-strong" />
              <span className="text-xs font-medium tabular-nums text-ink">
                {treatment.feeSummary}
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-ink">
              {treatment.title}
            </h1>

            <p className="text-lg leading-relaxed text-ink-secondary">
              {treatment.lead}
            </p>

            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {treatment.clinicalSummary}
            </p>

            {/* Quick Clinical Specs */}
            <div className="grid grid-cols-1 gap-4 border-y border-hairline py-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <div>
                  <p className="eyebrow text-ink-muted">Visits &amp; Span</p>
                  <p className="mt-1.5 text-sm text-ink">{treatment.visits}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <div>
                  <p className="eyebrow text-ink-muted">Chair Time</p>
                  <p className="mt-1.5 text-sm text-ink">
                    {treatment.chairTime}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <div>
                  <p className="eyebrow text-ink-muted">Expected Longevity</p>
                  <p className="mt-1.5 text-sm text-ink">
                    {treatment.longevity}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <div>
                  <p className="eyebrow text-ink-muted">Comfort &amp; Sedation</p>
                  <p className="mt-1.5 text-sm text-ink">
                    {treatment.anesthesia}
                  </p>
                </div>
              </div>
            </div>

            {/* Fee Callout & Actions */}
            <div className="rounded-sm border border-hairline bg-subtle p-6 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="eyebrow text-brass">Illustrative Fee</span>
                <span className="font-editorial text-3xl text-ink tabular-nums">
                  {treatment.feeSummary}
                </span>
              </div>
              <p className="text-sm text-ink-secondary">{treatment.feeNote}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/consultation?treatment=${treatment.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-brand px-5 text-xs font-medium uppercase tracking-[0.12em] text-brand-fg hover:bg-brand-hover transition-colors"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/fees#estimator"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-hairline-strong px-5 text-xs font-medium uppercase tracking-[0.12em] text-ink hover:border-brass transition-colors"
                >
                  <span>Estimate Phased Cost</span>
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-hairline bg-subtle">
              <Image
                src={treatment.image}
                alt={treatment.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* Clinical Indications & Step-by-Step Protocol */}
        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-hairline pt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 space-y-8">
            <div>
              <p className="eyebrow text-brass">Clinical Indications</p>
              <h2 className="mt-3 font-editorial text-3xl font-normal text-ink">
                When this protocol is recommended
              </h2>
              <ul className="mt-6 space-y-4">
                {treatment.indications.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-hairline bg-subtle p-6">
              <p className="eyebrow text-brass">For Referring Dentists</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {treatment.referringNotes}
              </p>
              <Link
                href="/referrals"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-brand hover:text-brass transition-colors"
              >
                <span>Submit Clinician Referral</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 space-y-12">
            <div>
              <p className="eyebrow text-brass">Clinical Sequence</p>
              <h2 className="mt-3 font-editorial text-3xl font-normal text-ink">
                Step-by-step protocol
              </h2>
              <div className="mt-6 divide-y divide-hairline border-y border-hairline">
                {treatment.protocolSteps.map((step, i) => (
                  <div
                    key={step.phase}
                    className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-2 font-editorial text-2xl text-brass">
                      0{i + 1}
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="text-base font-medium text-ink">
                        {step.phase}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="eyebrow text-brass">Recovery &amp; Maintenance</p>
              <h2 className="mt-3 font-editorial text-3xl font-normal text-ink">
                Aftercare guidelines
              </h2>
              <ul className="mt-6 space-y-3.5">
                {treatment.aftercare.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Next / Previous Treatment Navigation */}
        <div className="mt-20 grid grid-cols-1 gap-4 border-t border-hairline pt-10 sm:grid-cols-2">
          <Link
            href={`/treatments/${prevTreatment.slug}`}
            className="group rounded-sm border border-hairline bg-card p-6 transition-colors hover:border-brass"
          >
            <span className="inline-flex items-center gap-1.5 eyebrow text-ink-muted">
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous Discipline
            </span>
            <p className="mt-2 font-editorial text-2xl text-ink group-hover:text-brand transition-colors">
              {prevTreatment.title}
            </p>
          </Link>

          <Link
            href={`/treatments/${nextTreatment.slug}`}
            className="group rounded-sm border border-hairline bg-card p-6 text-left sm:text-right transition-colors hover:border-brass"
          >
            <span className="inline-flex items-center gap-1.5 eyebrow text-ink-muted">
              Next Discipline
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <p className="mt-2 font-editorial text-2xl text-ink group-hover:text-brand transition-colors">
              {nextTreatment.title}
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
