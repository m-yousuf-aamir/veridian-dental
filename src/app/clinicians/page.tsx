import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calendar, Globe2 } from "lucide-react";
import { CLINICIANS } from "@/data/veridian";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Clinicians & Leadership",
  description:
    "Meet Dr. Nathan Caldwell, DDS, MD (Oral & Maxillofacial Surgeon), Dr. Elena Marchetti, DDS, MS (Specialist Prosthodontist), and Claire Bennett (Treatment Coordinator) in Westlake Hills, Austin.",
  alternates: { canonical: "/clinicians" },
  openGraph: {
    title: "Clinicians & Leadership | Veridian Dental & Implant Studio",
    description:
      "Dual-specialist surgical implantology and prosthodontics under one roof in Westlake Hills, Austin.",
    url: "/clinicians",
    images: [{ url: "/og-veridian.jpg", width: 1200, height: 630 }],
  },
};

export default function CliniciansPage() {
  return (
    <div className="bg-canvas pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-3xl pb-14 lg:pb-20 border-b border-hairline">
          <p className="eyebrow text-brass">Specialist Team</p>
          <h1 className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-ink">
            Surgical training and prosthodontic authorship in one studio.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            Complex implant and restorative cases require close dialogue between
            the surgeon placing the fixture and the prosthodontist designing the
            bite. At Veridian, both specialists review your 3D scans together.
          </p>
        </Reveal>

        <div className="divide-y divide-hairline">
          {CLINICIANS.map((person, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <section key={person.id} className="py-16 lg:py-24">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-start">
                  {/* 4:5 Portrait — object-[50%_15%] guarantees heads/foreheads never clip */}
                  <Reveal
                    className={`lg:col-span-5 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-hairline bg-subtle">
                      <Image
                        src={person.portrait}
                        alt={person.portraitAlt}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover object-[50%_15%]"
                      />
                    </div>
                  </Reveal>

                  {/* Editorial Profile */}
                  <Reveal
                    delay={0.08}
                    className={`lg:col-span-7 space-y-7 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div>
                      <p className="eyebrow text-brass">{person.role}</p>
                      <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-ink">
                          {person.name}
                        </h2>
                        <span className="font-editorial text-2xl italic text-ink-muted">
                          {person.credentials}
                        </span>
                      </div>
                    </div>

                    {/* Schedule & Languages Strip */}
                    <div className="flex flex-wrap gap-6 border-y border-hairline py-4 text-sm text-ink-secondary">
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-brass" />
                        <span>{person.schedule}</span>
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Globe2 className="h-4 w-4 text-brass" />
                        <span>{person.languages.join(" · ")}</span>
                      </span>
                    </div>

                    {/* Biography */}
                    <div className="space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {person.fullBio.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    {/* Structured Credentials Grid */}
                    <div className="grid grid-cols-1 gap-8 pt-2 sm:grid-cols-2">
                      <div>
                        <p className="eyebrow text-ink-muted">
                          Education &amp; Training
                        </p>
                        <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                          {person.education.map((ed) => (
                            <li key={ed} className="leading-relaxed">
                              {ed}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="eyebrow text-ink-muted">
                          Board &amp; Affiliations
                        </p>
                        <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                          {person.boardAndAffiliations.map((aff) => (
                            <li key={aff} className="leading-relaxed">
                              {aff}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div>
                      <p className="eyebrow text-ink-muted">Clinical Focus</p>
                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {person.clinicalFocus.map((focus) => (
                          <div
                            key={focus}
                            className="flex items-start gap-2.5 text-sm text-ink"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                            <span>{focus}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3">
                      {person.id === "claire-bennett" ? (
                        <Link
                          href="/consultation?clinician=first-available"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-brand px-5 text-xs font-medium uppercase tracking-[0.12em] text-brand-fg hover:bg-brand-hover transition-colors"
                        >
                          <span>Coordinate Initial Consultation</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      ) : (
                        <Link
                          href={`/consultation?clinician=${person.id}`}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-brand px-5 text-xs font-medium uppercase tracking-[0.12em] text-brand-fg hover:bg-brand-hover transition-colors"
                        >
                          <span>
                            Request Consultation with{" "}
                            {person.name.startsWith("Dr. ")
                              ? `Dr. ${person.name.split(" ").slice(-1)[0]}`
                              : person.name}
                          </span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      )}
                    </div>
                  </Reveal>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
