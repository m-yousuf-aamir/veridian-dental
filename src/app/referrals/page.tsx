import type { Metadata } from "next";
import React from "react";
import { ReferralFormClient } from "@/components/ReferralFormClient";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "For Referring Dentists",
  description:
    "Submit a surgical implant, sinus augmentation, or complex prosthodontic referral to Veridian Dental & Implant Studio in Westlake Hills, Austin. 48-hour report turnaround.",
  alternates: { canonical: "/referrals" },
  openGraph: {
    title: "For Referring Dentists | Veridian Dental & Implant Studio",
    description:
      "Coordinated surgical implantology and prosthodontic referrals with 48-hour written reports and restorative return.",
    url: "/referrals",
    images: [{ url: "/og-veridian.jpg", width: 1200, height: 630 }],
  },
};

const TURNAROUND_STEPS = [
  {
    step: "01",
    title: "Same-Day Intake Acknowledgment",
    detail:
      "Claire Bennett confirms receipt of your referral and attached radiographs within one business day.",
  },
  {
    step: "02",
    title: "Direct Patient Scheduling",
    detail:
      "We reach out directly to your patient with priority consultation slots aligned to your clinical urgency.",
  },
  {
    step: "03",
    title: "48-Hour Surgical & CBCT Report",
    detail:
      "Written findings, fixture torque logs, multi-unit abutment specs, and implant passports delivered within 48 hours.",
  },
  {
    step: "04",
    title: "Collaborative Restorative Return",
    detail:
      "Patients referred for surgical placement return cleanly to your office for definitive crown delivery and recall.",
  },
];

export default function ReferralsPage() {
  return (
    <div className="bg-canvas pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16 lg:space-y-20">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-brass">Clinician Partnership</p>
          <h1 className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-ink">
            For referring general dentists &amp; specialists.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            We treat every referral as an extension of your practice—respecting
            your restorative preferences, communicating clearly at each
            milestone, and returning patients cleanly for ongoing care.
          </p>
        </Reveal>

        {/* 4-Step Turnaround Promise */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TURNAROUND_STEPS.map((item, idx) => (
            <Reveal
              key={item.step}
              delay={idx * 0.05}
              className="rounded-sm border border-hairline bg-subtle p-6"
            >
              <span className="font-editorial text-3xl text-brass">
                {item.step}
              </span>
              <h2 className="mt-3 text-base font-medium text-ink">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {item.detail}
              </p>
            </Reveal>
          ))}
        </section>

        {/* Structured Referral Form */}
        <ReferralFormClient />
      </div>
    </div>
  );
}
