import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FEE_SCHEDULE } from "@/data/veridian";
import {
  FeeEstimatorClient,
  FeeFaqAccordion,
} from "@/components/FeeEstimatorClient";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Transparent USD Fees & Treatment Estimator",
  description:
    "Itemized USD fee schedule, 30/40/30 phased milestone payment structure, insurance & HSA/FSA FAQ, and interactive implant fee estimator at Veridian Dental & Implant Studio.",
  alternates: { canonical: "/fees" },
  openGraph: {
    title: "Transparent USD Fees & Estimator | Veridian Dental & Implant Studio",
    description:
      "Itemized USD fee schedule, 30/40/30 milestone structure, and real-time surgical & restorative fee estimator.",
    url: "/fees",
    images: [{ url: "/og-veridian.jpg", width: 1200, height: 630 }],
  },
};

export default function FeesPage() {
  return (
    <div className="bg-canvas pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20 lg:space-y-28">
        {/* Header */}
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-brass">Financial Transparency</p>
          <h1 className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-ink">
            Itemized USD fees, presented before treatment begins.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            Specialist implant and prosthodontic care should never involve
            ambiguous bundled quotes or unexpected laboratory add-ons. Every
            patient receives a written itemized plan at consultation.
          </p>
        </Reveal>

        {/* Live Interactive Fee Estimator */}
        <FeeEstimatorClient />

        {/* 30% / 40% / 30% Phased Milestone Visual */}
        <section className="space-y-8">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-brass">Phased Milestone Billing</p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-normal text-ink">
              Structured around your clinical timeline: 30% · 40% · 30%
            </h2>
          </Reveal>

          {/* Proportional Architectural Bar */}
          <Reveal delay={0.08} className="space-y-4">
            <div className="flex h-3 w-full overflow-hidden rounded-sm border border-hairline">
              <div className="w-[30%] bg-brand" aria-label="Phase 1: 30%" />
              <div
                className="w-[40%] bg-brass border-x border-canvas"
                aria-label="Phase 2: 40%"
              />
              <div className="w-[30%] bg-brand/55" aria-label="Phase 3: 30%" />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-sm border border-hairline bg-card p-6">
                <div className="flex items-baseline justify-between">
                  <span className="eyebrow text-brass">Milestone 01</span>
                  <span className="font-editorial text-3xl text-ink tabular-nums">
                    30%
                  </span>
                </div>
                <h3 className="mt-4 text-base font-medium text-ink">
                  Diagnostic Approval &amp; Surgical Scheduling
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Initiates 3D surgical guide fabrication, laboratory
                  provisional design, and reserves your surgical suite. Your
                  $275 consultation fee is credited here.
                </p>
              </div>

              <div className="rounded-sm border border-hairline bg-card p-6">
                <div className="flex items-baseline justify-between">
                  <span className="eyebrow text-brass">Milestone 02</span>
                  <span className="font-editorial text-3xl text-ink tabular-nums">
                    40%
                  </span>
                </div>
                <h3 className="mt-4 text-base font-medium text-ink">
                  Surgical Placement or Preparation Day
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Covers guided implant placement, grafting materials, sedation
                  monitoring, and immediate fixed provisionalization where
                  indicated.
                </p>
              </div>

              <div className="rounded-sm border border-hairline bg-card p-6">
                <div className="flex items-baseline justify-between">
                  <span className="eyebrow text-brass">Milestone 03</span>
                  <span className="font-editorial text-3xl text-ink tabular-nums">
                    30%
                  </span>
                </div>
                <h3 className="mt-4 text-base font-medium text-ink">
                  Definitive Ceramic Delivery
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Due only once healing is complete, try-in verification is
                  approved, and your final ceramic or zirconia restoration is
                  delivered.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Structured USD Fee Schedule */}
        <section className="space-y-8">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-brass">Reference Fee Schedule</p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-normal text-ink">
                Representative clinical procedures (USD)
              </h2>
            </div>
            <p className="text-xs text-ink-muted">
              ADA CDT codes provided for out-of-network PPO reimbursement
            </p>
          </Reveal>

          <div className="overflow-x-auto rounded-sm border border-hairline bg-card">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="border-b border-hairline bg-subtle text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                  <th className="py-4 px-5 font-medium">Category</th>
                  <th className="py-4 px-5 font-medium">Procedure</th>
                  <th className="py-4 px-5 font-medium">CDT Code</th>
                  <th className="py-4 px-5 font-medium text-right">Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline text-sm">
                {FEE_SCHEDULE.map((row) => (
                  <tr
                    key={row.procedure}
                    className="hover:bg-subtle/60 transition-colors"
                  >
                    <td className="py-4 px-5 align-top text-xs uppercase tracking-[0.1em] text-brass">
                      {row.category}
                    </td>
                    <td className="py-4 px-5 align-top">
                      <p className="font-medium text-ink">{row.procedure}</p>
                      <p className="mt-1 text-xs text-ink-muted">{row.notes}</p>
                    </td>
                    <td className="py-4 px-5 align-top font-mono text-xs text-ink-muted">
                      {row.code}
                    </td>
                    <td className="py-4 px-5 align-top text-right font-medium tabular-nums text-ink whitespace-nowrap">
                      {row.fee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Insurance & Fee FAQ Accordion */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4 space-y-4">
            <p className="eyebrow text-brass">Insurance &amp; Policy FAQ</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-ink">
              Common financial questions
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Claire Bennett prepares every written estimate and coordinates
              electronic out-of-network PPO claim submissions on your behalf.
            </p>
            <div className="pt-2">
              <Link
                href="/consultation"
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-brand hover:text-brass transition-colors"
              >
                <span>Schedule Consultation ($275)</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="lg:col-span-8">
            <FeeFaqAccordion />
          </div>
        </section>
      </div>
    </div>
  );
}
