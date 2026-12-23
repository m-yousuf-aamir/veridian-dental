import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { STUDIO } from "@/data/veridian";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use and illustrative clinical content notice for Veridian Dental & Implant Studio.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="bg-canvas pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-10">
        <div className="border-b border-hairline pb-8">
          <p className="eyebrow text-brass">Legal &amp; Disclosure</p>
          <h1 className="mt-4 font-editorial text-4xl sm:text-5xl font-normal text-ink">
            Terms of Use
          </h1>
          <p className="mt-3 text-xs text-ink-muted">
            Effective Date: January 1, 2026 · {STUDIO.name}
          </p>
        </div>

        <div className="space-y-8 text-sm leading-relaxed text-ink-secondary">
          <section className="space-y-3">
            <h2 className="font-editorial text-2xl text-ink">
              1. Informational &amp; Illustrative Purpose
            </h2>
            <p>
              All clinical descriptions, case comparisons, USD fee ranges,
              estimator calculations, and clinician profiles presented on this
              site are for illustrative concept demonstration only. Nothing on
              this website constitutes medical or dental advice, diagnosis, or a
              binding treatment quotation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl text-ink">
              2. No Doctor-Patient Relationship
            </h2>
            <p>
              Submitting a consultation request, referral form, or inquiry on this
              demonstration site does not establish a doctor-patient
              relationship. For urgent dental or medical emergencies, please
              contact a licensed local healthcare provider or dial 911.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl text-ink">
              3. Intellectual Property
            </h2>
            <p>
              The Veridian Dental &amp; Implant Studio brand mark, architectural
              layout, custom typography pairing, and curated imagery are
              protected presentation assets created for this clinical showcase.
            </p>
          </section>

          <div className="border-t border-hairline pt-6">
            <Link
              href="/privacy"
              className="text-xs font-medium uppercase tracking-[0.14em] text-brand hover:text-brass transition-colors"
            >
              Read Privacy Policy →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
