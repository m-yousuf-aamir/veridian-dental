import type { Metadata } from "next";
import React, { Suspense } from "react";
import { ConsultationFlowClient } from "@/components/ConsultationFlowClient";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Book a Specialist Consultation",
  description:
    "Schedule an unhurried 45-minute specialist implant or prosthodontic consultation in Westlake Hills, Austin, TX. $275 fee credited toward surgical care.",
  alternates: { canonical: "/consultation" },
  openGraph: {
    title: "Book a Specialist Consultation | Veridian Dental & Implant Studio",
    description:
      "Reserve a 45-minute diagnostic consultation in Westlake Hills, Austin. $275 credited toward surgical care.",
    url: "/consultation",
    images: [{ url: "/og-veridian.jpg", width: 1200, height: 630 }],
  },
};

export default function ConsultationPage() {
  return (
    <div className="bg-canvas pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-3xl pb-12 lg:pb-16">
          <p className="eyebrow text-brass">Specialist Intake</p>
          <h1 className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-ink">
            Reserve an unhurried 45-minute consultation.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            Select your preferred clinician and Central Time weekday slot below.
            Every consultation includes a comprehensive exam, diagnostic review,
            and an itemized written USD plan.
          </p>
        </Reveal>

        <Suspense
          fallback={
            <div className="rounded-sm border border-hairline bg-subtle p-10 text-sm text-ink-muted">
              Loading Central Time consultation schedule…
            </div>
          }
        >
          <ConsultationFlowClient />
        </Suspense>
      </div>
    </div>
  );
}
