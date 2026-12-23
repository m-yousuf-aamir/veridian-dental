import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { STUDIO } from "@/data/veridian";

export const metadata: Metadata = {
  title: "Privacy Policy & Demo Disclosure",
  description:
    "Privacy policy and illustrative clinical showcase disclosure for Veridian Dental & Implant Studio.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="bg-canvas pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-10">
        <div className="border-b border-hairline pb-8">
          <p className="eyebrow text-brass">Legal &amp; Disclosure</p>
          <h1 className="mt-4 font-editorial text-4xl sm:text-5xl font-normal text-ink">
            Privacy Policy
          </h1>
          <p className="mt-3 text-xs text-ink-muted">
            Effective Date: January 1, 2026 · {STUDIO.name}
          </p>
        </div>

        <div className="space-y-8 text-sm leading-relaxed text-ink-secondary">
          <section className="space-y-3">
            <h2 className="font-editorial text-2xl text-ink">
              1. Concept Showcase &amp; Illustrative Clinical Demo Notice
            </h2>
            <p>
              This website is an illustrative clinical portfolio demonstration
              for {STUDIO.name}. No real dental or medical services are rendered
              through this site, and interactive forms—including consultation
              requests, clinician referrals, and contact inquiries—operate
              entirely client-side without transmitting personal health
              information (PHI) to external servers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl text-ink">
              2. Local Browser Storage
            </h2>
            <p>
              To support a refined user experience, this site stores only two
              non-sensitive preferences in your browser&apos;s{" "}
              <code className="text-ink">localStorage</code>: your light/dark
              color theme selection and any illustrative fee estimate you choose
              to save from the Fee Estimator. You may clear these at any time
              from your browser settings or via the Clear button on the Fees
              page.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl text-ink">
              3. Third-Party Embeds
            </h2>
            <p>
              The Contact page embeds an interactive OpenStreetMap viewport
              showing Westlake Hills, Austin, TX. Loading that map tile view is
              subject to OpenStreetMap&apos;s standard privacy practices.
            </p>
          </section>

          <div className="border-t border-hairline pt-6">
            <Link
              href="/terms"
              className="text-xs font-medium uppercase tracking-[0.14em] text-brand hover:text-brass transition-colors"
            >
              Read Terms of Use →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
