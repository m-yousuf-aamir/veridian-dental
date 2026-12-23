import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CLINICAL_CASES } from "@/data/veridian";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Clinical Cases — Diagnostic vs. Definitive Ceramic",
  description:
    "Interactive before-and-after clinical case comparisons from Veridian Dental & Implant Studio: full-arch zirconia, single anterior implant, worn dentition rehabilitation, and mandibular overdenture.",
  alternates: { canonical: "/cases" },
  openGraph: {
    title: "Clinical Cases | Veridian Dental & Implant Studio",
    description:
      "Compare 3D diagnostic blueprints against definitive ceramic outcomes across four illustrative clinical cases.",
    url: "/cases",
    images: [{ url: "/og-veridian.jpg", width: 1200, height: 630 }],
  },
};

export default function CasesPage() {
  return (
    <div className="bg-canvas pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-3xl pb-14 lg:pb-20 border-b border-hairline">
          <p className="eyebrow text-brass">Illustrative Case Archive</p>
          <h1 className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-ink">
            From 3D diagnostic architecture to definitive ceramic.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            Inspect four representative clinical sequences below. Drag the
            curtain across each square study to compare the preoperative
            diagnostic blueprint against the completed prosthetic outcome.
          </p>
        </Reveal>

        <div className="divide-y divide-hairline">
          {CLINICAL_CASES.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <section key={item.id} className="py-16 lg:py-24">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 lg:items-center">
                  {/* Slider Column */}
                  <Reveal
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <BeforeAfterSlider
                      diagnosticImage={item.diagnosticImage}
                      definitiveImage={item.definitiveImage}
                      diagnosticLabel={item.diagnosticLabel}
                      definitiveLabel={item.definitiveLabel}
                      caseTitle={item.title}
                    />
                  </Reveal>

                  {/* Narrative Column */}
                  <Reveal
                    delay={0.08}
                    className={`lg:col-span-6 space-y-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="eyebrow text-brass">
                        {item.code} · {item.category}
                      </span>
                      <span className="h-3 w-px bg-hairline-strong" />
                      <span className="text-xs text-ink-muted">
                        {item.duration}
                      </span>
                    </div>

                    <h2 className="font-editorial text-3xl sm:text-4xl font-normal leading-[1.1] text-ink">
                      {item.title}
                    </h2>

                    <div className="grid grid-cols-3 gap-3 border-y border-hairline py-5">
                      {item.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="text-[0.68rem] uppercase tracking-[0.12em] text-ink-muted">
                            {metric.label}
                          </p>
                          <p className="mt-1 text-sm font-medium tabular-nums text-ink">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4 text-sm leading-relaxed text-ink-secondary">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink">
                          Presenting Condition
                        </p>
                        <p className="mt-1">{item.presenting}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink">
                          Surgical &amp; Prosthetic Protocol
                        </p>
                        <p className="mt-1">{item.protocol}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink">
                          Clinical Outcome
                        </p>
                        <p className="mt-1">{item.outcome}</p>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-hairline">
                      <span className="text-xs text-ink-muted">
                        Lead Clinicians: <strong className="font-medium text-ink">{item.clinicians}</strong>
                      </span>
                      <Link
                        href="/consultation"
                        className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-brand hover:text-brass transition-colors"
                      >
                        <span>Discuss Similar Case</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </Reveal>
                </div>
              </section>
            );
          })}
        </div>

        {/* Clinical Disclaimer */}
        <Reveal className="mt-6 rounded-sm border border-hairline bg-subtle p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-xs leading-relaxed text-ink-muted">
            Clinical Note: Case studies and USD fee figures above are
            illustrative clinical demonstrations. Individual timelines, grafting
            requirements, and definitive fees are determined solely after
            in-person examination and 3D CBCT evaluation.
          </p>
          <Link
            href="/fees#estimator"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-sm bg-brand px-5 text-xs font-medium uppercase tracking-[0.12em] text-brand-fg hover:bg-brand-hover transition-colors"
          >
            <span>Open Fee Estimator</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
