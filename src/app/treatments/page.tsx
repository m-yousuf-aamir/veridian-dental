import type { Metadata } from "next";
import React from "react";
import { TreatmentsCatalogClient } from "@/components/TreatmentsCatalogClient";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Treatments & Clinical Protocols",
  description:
    "Explore Veridian Dental & Implant Studio's seven surgical and prosthodontic disciplines—from single-tooth implants and full-arch zirconia bridges to worn dentition rehabilitation.",
  alternates: { canonical: "/treatments" },
  openGraph: {
    title: "Treatments & Clinical Protocols | Veridian Dental & Implant Studio",
    description:
      "Seven focused implantology and prosthodontic disciplines planned via 3D CBCT imaging in Westlake Hills, Austin.",
    url: "/treatments",
    images: [{ url: "/og-veridian.jpg", width: 1200, height: 630 }],
  },
};

export default function TreatmentsPage() {
  return (
    <div className="bg-canvas pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-3xl pb-12 lg:pb-16">
          <p className="eyebrow text-brass">Clinical Catalogue</p>
          <h1 className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-ink">
            Surgical implantology &amp; prosthodontic protocols.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            Every procedure below is planned digitally with 3D CBCT imaging and
            quoted transparently in USD before treatment begins. Filter by
            discipline or compare major pathways below.
          </p>
        </Reveal>

        <TreatmentsCatalogClient />
      </div>
    </div>
  );
}
