import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Clock, ShieldCheck, Stethoscope, FileText } from "lucide-react";
import {
  CLINICIANS,
  PHASED_TIMELINE,
  STUDIO,
  TREATMENTS,
} from "@/data/veridian";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";

export default function HomePage() {
  return (
    <div className="bg-canvas text-ink">
      {/* 1. FULL-BLEED ARCHITECTURAL HERO */}
      <section className="relative min-h-[100svh] sm:min-h-[92vh] w-full flex items-end overflow-hidden bg-[#0E1E20]">
        <Image
          src="/images/veridian/01-hero-suite.webp"
          alt="Veridian Dental & Implant Studio architectural surgical suite in Westlake Hills, Austin"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Calmer bottom-left editorial scrim for crisp typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C181A]/92 via-[#0C181A]/40 to-[#0C181A]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C181A]/85 via-[#0C181A]/42 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-24 pb-8 sm:pt-36 sm:pb-16 lg:pb-20">
          <div className="max-w-3xl space-y-4 sm:space-y-6">
            <Reveal delay={0.05} y={14}>
              <p className="eyebrow text-[#C5A670]">
                Westlake Hills · Austin, Texas
              </p>
            </Reveal>

            <Reveal delay={0.12} y={20}>
              <h1 className="font-editorial text-[2.45rem] leading-[1.06] font-normal text-[#FAF9F6] sm:text-6xl lg:text-[4.5rem]">
                Surgical implantology &amp; prosthodontic restraint.
              </h1>
            </Reveal>

            <Reveal delay={0.2} y={16}>
              <p className="max-w-xl text-[0.94rem] leading-relaxed text-[#FAF9F6]/85 sm:text-lg font-light">
                Oral &amp; maxillofacial surgery paired with specialist
                prosthodontics under one roof. Every restoration begins with 3D
                CBCT diagnostics and an itemized written plan.
              </p>
            </Reveal>

            <Reveal delay={0.28} y={14}>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
                <Link
                  href="/consultation"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-sm bg-[#FAF9F6] px-5 sm:px-6 text-xs font-medium uppercase tracking-[0.12em] text-[#122B2E] transition-colors hover:bg-[#EFECE4]"
                >
                  <span>Book Consultation · $275</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/treatments"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-sm border border-[#FAF9F6]/35 bg-[#0C181A]/35 px-5 sm:px-6 text-xs font-medium uppercase tracking-[0.12em] text-[#FAF9F6] backdrop-blur-sm transition-colors hover:border-[#C5A670] hover:bg-[#0C181A]/55"
                >
                  <span>Explore Treatments</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Architectural Metadata Footer Strip */}
          <Reveal delay={0.34} y={12}>
            <div className="mt-8 grid grid-cols-1 gap-2.5 border-t border-white/15 pt-5 text-xs text-[#FAF9F6]/75 sm:mt-14 sm:grid-cols-3 sm:gap-4 sm:pt-6 lg:mt-20">
              <div className="flex items-center justify-between gap-2 sm:block">
                <span className="uppercase tracking-[0.16em] text-[#C5A670]">
                  Practice Model
                </span>
                <p className="sm:mt-1 text-[0.82rem] sm:text-sm text-[#FAF9F6]">
                  Oral Surgeon + Prosthodontist
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 sm:block">
                <span className="uppercase tracking-[0.16em] text-[#C5A670]">
                  Diagnostics
                </span>
                <p className="sm:mt-1 text-[0.82rem] sm:text-sm text-[#FAF9F6]">
                  3D CBCT &amp; Optical Scanning
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 sm:block">
                <span className="uppercase tracking-[0.16em] text-[#C5A670]">
                  Studio Hours
                </span>
                <p className="sm:mt-1 text-[0.82rem] sm:text-sm text-[#FAF9F6]">{STUDIO.hours}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. DUAL ENTRY PATHS: PATIENTS vs REFERRING DENTISTS */}
      <section className="border-b border-hairline bg-canvas">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 divide-y divide-hairline lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <Reveal className="py-14 lg:py-20 lg:pr-14">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-brass">01 · For Patients</span>
                <Stethoscope className="h-4 w-4 text-ink-muted" />
              </div>
              <h2 className="mt-5 font-editorial text-3xl sm:text-4xl font-normal text-ink">
                Direct specialist care, without referral barriers.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-secondary sm:text-base">
                Whether you are replacing a single fractured tooth, exploring a
                full-arch zirconia bridge, or seeking an honest second opinion on
                an aging implant, you can schedule directly with our team.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/consultation"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-brand hover:text-brass transition-colors"
                >
                  <span>Schedule Consultation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/fees"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink-secondary hover:text-ink transition-colors"
                >
                  <span>View Transparent Fees</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="py-14 lg:py-20 lg:pl-14">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-brass">
                  02 · For Referring Dentists
                </span>
                <FileText className="h-4 w-4 text-ink-muted" />
              </div>
              <h2 className="mt-5 font-editorial text-3xl sm:text-4xl font-normal text-ink">
                Coordinated surgical &amp; prosthodontic partnership.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-secondary sm:text-base">
                Refer for guided implant placement, sinus augmentation, or
                complex occlusal rehabilitation. We return patients to your
                office for definitive restorative or maintenance care as
                requested, with written reports within 48 hours.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/referrals"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-brand hover:text-brass transition-colors"
                >
                  <span>Submit Clinician Referral</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/cases"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink-secondary hover:text-ink transition-colors"
                >
                  <span>Review Case Protocols</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SEVEN-TREATMENT EDITORIAL SHOWCASE GRID */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-hairline pb-10">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-brass">Clinical Scope</p>
              <h2 className="mt-4 font-editorial text-4xl sm:text-5xl font-normal text-ink leading-[1.08]">
                Seven focused disciplines, planned with millimeter accuracy.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/treatments"
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-brand hover:text-brass transition-colors"
              >
                <span>Compare Pathways &amp; Protocols</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <StaggerContainer
            staggerDelay={0.06}
            className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {TREATMENTS.map((treatment, idx) => (
              <StaggerItem
                key={treatment.slug}
                className={idx === 6 ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <Link
                  href={`/treatments/${treatment.slug}`}
                  className="group block h-full"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-subtle border border-hairline">
                    <Image
                      src={treatment.image}
                      alt={treatment.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
                    <span className="eyebrow text-brass">
                      {treatment.index} · {treatment.category}
                    </span>
                    <span className="text-xs font-medium tabular-nums text-ink-secondary">
                      {treatment.feeSummary}
                    </span>
                  </div>
                  <h3 className="mt-3.5 font-editorial text-2xl font-normal text-ink group-hover:text-brand transition-colors">
                    {treatment.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {treatment.lead}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-ink-muted group-hover:text-brand transition-colors">
                    <span>Protocol &amp; Fees</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. PHASED CASE TIMELINE + CBCT WORKSTATION */}
      <section className="border-y border-hairline bg-subtle py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <Reveal>
                <p className="eyebrow text-brass">Sequenced Care</p>
                <h2 className="mt-4 font-editorial text-4xl sm:text-5xl font-normal leading-[1.08] text-ink">
                  Every case follows a deliberate four-phase architecture.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  We never rush biological healing or skip provisional
                  verification. Each phase is scheduled in advance with clear
                  clinical milestones.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-hairline bg-card">
                  <Image
                    src="/images/veridian/04-cbct-workstation.webp"
                    alt="3D CBCT diagnostic planning workstation at Veridian Dental & Implant Studio"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2.5 text-xs text-ink-muted">
                  Low-dose 3D CBCT volumetric planning merged with optical
                  intraoral scans.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7 divide-y divide-hairline border-y border-hairline">
              {PHASED_TIMELINE.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 0.06} className="py-8 sm:py-10">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-3">
                      <span className="font-editorial text-3xl text-brass">
                        {item.step}
                      </span>
                      <p className="mt-1 text-xs uppercase tracking-[0.12em] text-ink-muted">
                        {item.duration}
                      </p>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. UNHURRIED CONSULTATION SPOTLIGHT ($275) */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-7 relative aspect-[4/5] overflow-hidden rounded-sm border border-hairline bg-subtle">
                  <Image
                    src="/images/veridian/02-consult-desk.webp"
                    alt="Private consultation desk with diagnostic models at Veridian"
                    fill
                    sizes="(max-width: 1024px) 60vw, 28vw"
                    className="object-cover"
                  />
                </div>
                <div className="col-span-5 pt-10">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-hairline bg-subtle">
                    <Image
                      src="/images/veridian/03-consult-lounge.webp"
                      alt="Calm architectural consultation lounge in Westlake Hills"
                      fill
                      sizes="(max-width: 1024px) 40vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 lg:pl-8 space-y-6">
              <p className="eyebrow text-brass">The Initial Consultation</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-normal leading-[1.08] text-ink">
                An unhurried hour before any clinical decision.
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                Your first visit is reserved exclusively for listening,
                examining, and explaining your biological options in plain
                language. You leave with a written, itemized USD treatment plan
                and time to review it at home.
              </p>

              <div className="grid grid-cols-1 gap-4 border-y border-hairline py-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <p className="text-sm font-medium text-ink">
                      45–60 Minutes Reserved
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      Direct examination with Dr. Caldwell or Dr. Marchetti—never
                      rushed or delegated to a salesperson.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <p className="text-sm font-medium text-ink tabular-nums">
                      $275 · Credited to Surgery
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      Applied in full toward your Phase 1 milestone if you choose
                      to proceed within 90 days.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/consultation"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-brand px-6 text-xs font-medium uppercase tracking-[0.12em] text-brand-fg hover:bg-brand-hover transition-colors"
                >
                  <span>Reserve Consultation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/fees#estimator"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-hairline-strong px-6 text-xs font-medium uppercase tracking-[0.12em] text-ink hover:border-brass transition-colors"
                >
                  <span>Interactive Fee Estimator</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. CLINICAL PHILOSOPHY PULL-QUOTE */}
      <section className="border-y border-hairline bg-subtle py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <Reveal>
            <div className="mx-auto mb-8 h-px w-14 bg-brass" />
            <blockquote className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-normal italic leading-[1.22] text-ink">
              &ldquo;A durable implant restoration is never improvised on
              surgical day. We design from the final ceramic occlusion inward,
              so bone, gingiva, and mechanics remain in quiet equilibrium for
              decades.&rdquo;
            </blockquote>
            <p className="mt-8 eyebrow text-ink-muted">
              Dr. Nathan Caldwell, DDS, MD &nbsp;·&nbsp; Dr. Elena Marchetti,
              DDS, MS
            </p>
          </Reveal>
        </div>
      </section>

      {/* 7. CLINICIAN PREVIEW */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-hairline pb-10">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-brass">The Clinical Team</p>
              <h2 className="mt-4 font-editorial text-4xl sm:text-5xl font-normal text-ink leading-[1.08]">
                Two board-certified specialties, one coordinated plan.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/clinicians"
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-brand hover:text-brass transition-colors"
              >
                <span>Full Credentials &amp; Schedules</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <StaggerContainer
            staggerDelay={0.08}
            className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3"
          >
            {CLINICIANS.map((person) => (
              <StaggerItem key={person.id}>
                <Link href="/clinicians" className="group block">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-hairline bg-subtle">
                    <Image
                      src={person.portrait}
                      alt={person.portraitAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-[50%_15%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-5 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-editorial text-2xl font-normal text-ink group-hover:text-brand transition-colors">
                        {person.name}
                      </h3>
                      <span className="text-xs font-medium text-brass">
                        {person.credentials}
                      </span>
                    </div>
                    <p className="text-xs uppercase tracking-[0.14em] text-ink-muted">
                      {person.role}
                    </p>
                    <p className="pt-2 text-sm leading-relaxed text-ink-secondary">
                      {person.shortBio}
                    </p>
                    <p className="pt-2 text-xs text-ink-muted">
                      {person.schedule} · {person.languages.join(" / ")}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 8. CLOSING EDITORIAL CTA */}
      <section className="px-5 sm:px-8 lg:px-12 pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1440px] overflow-hidden rounded-sm border border-hairline bg-[#122B2E] text-[#FAF9F6]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="eyebrow text-[#C5A670]">
                  Westlake Hills · Austin, TX
                </p>
                <h2 className="font-editorial text-4xl sm:text-5xl font-normal leading-[1.08] text-[#FAF9F6]">
                  Begin with clarity, not pressure.
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-[#FAF9F6]/78 sm:text-base">
                  Schedule a 45-minute specialist consultation, compare
                  illustrative case outcomes, or estimate your phased investment
                  in advance.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/consultation"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#FAF9F6] px-6 text-xs font-medium uppercase tracking-[0.12em] text-[#122B2E] hover:bg-[#EFECE4] transition-colors"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/cases"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-white/25 px-6 text-xs font-medium uppercase tracking-[0.12em] text-[#FAF9F6] hover:border-[#C5A670] transition-colors"
                >
                  <span>Inspect Before &amp; After Cases</span>
                </Link>
              </div>

              <div className="border-t border-white/15 pt-6 text-xs text-[#FAF9F6]/70 flex flex-wrap gap-x-8 gap-y-2">
                <span>{STUDIO.fullAddress}</span>
                <span>{STUDIO.phone}</span>
              </div>
            </div>

            <div className="relative min-h-[280px] lg:col-span-5 lg:min-h-full">
              <Image
                src="/images/veridian/05-reception-contact.webp"
                alt="Reception lounge at Veridian Dental & Implant Studio"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
