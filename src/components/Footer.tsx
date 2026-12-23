import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { STUDIO } from "@/data/veridian";

function NeuroCardioMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <g opacity="0.5" stroke="currentColor">
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
        <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
        <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
      </g>
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" strokeWidth={2.5} />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-subtle text-ink">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-16 pb-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Studio Identity */}
          <div className="lg:col-span-5 space-y-5">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-3"
            >
              <BrandMark className="h-7 w-7 text-brand" />
              <div className="flex flex-col leading-none">
                <span className="font-editorial text-[1.25rem] font-medium tracking-[0.04em]">
                  VERIDIAN
                </span>
                <span className="mt-0.5 text-[0.62rem] uppercase tracking-[0.2em] text-ink-muted">
                  Dental &amp; Implant Studio
                </span>
              </div>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
              Specialist surgical implantology and prosthodontic reconstruction
              under one roof in Westlake Hills, Austin. Every treatment begins
              with 3D CBCT diagnostics and an itemized written plan.
            </p>

            <div className="pt-2 space-y-1 text-sm text-ink-secondary">
              <p className="text-ink font-medium">{STUDIO.addressLine1}</p>
              <p>{STUDIO.addressLine2}</p>
              <p className="pt-2 text-ink-muted">{STUDIO.hours}</p>
              <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-1">
                <a
                  href={STUDIO.phoneHref}
                  className="inline-flex min-h-[44px] sm:min-h-0 sm:py-1 items-center text-ink hover:text-brass transition-colors"
                >
                  {STUDIO.phone}
                </a>
                <a
                  href={`mailto:${STUDIO.email}`}
                  className="inline-flex min-h-[44px] sm:min-h-0 sm:py-1 items-center text-ink-secondary hover:text-brass transition-colors"
                >
                  {STUDIO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Clinical Links */}
          <div className="lg:col-span-2 space-y-3">
            <p className="eyebrow text-brass">Clinical</p>
            <ul className="space-y-0.5 sm:space-y-2 text-sm text-ink-secondary">
              <li>
                <Link
                  href="/treatments"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-ink transition-colors"
                >
                  All Treatments
                </Link>
              </li>
              <li>
                <Link
                  href="/treatments/single-implants"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-ink transition-colors"
                >
                  Single Implants
                </Link>
              </li>
              <li>
                <Link
                  href="/treatments/full-arch"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-ink transition-colors"
                >
                  Full-Arch Bridges
                </Link>
              </li>
              <li>
                <Link
                  href="/treatments/worn-teeth"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-ink transition-colors"
                >
                  Worn Dentition
                </Link>
              </li>
              <li>
                <Link
                  href="/treatments/failing-implants"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-ink transition-colors"
                >
                  Failing Implants
                </Link>
              </li>
            </ul>
          </div>

          {/* Practice Links */}
          <div className="lg:col-span-2 space-y-3">
            <p className="eyebrow text-brass">Studio</p>
            <ul className="space-y-0.5 sm:space-y-2 text-sm text-ink-secondary">
              <li>
                <Link
                  href="/cases"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-ink transition-colors"
                >
                  Clinical Cases
                </Link>
              </li>
              <li>
                <Link
                  href="/fees"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-ink transition-colors"
                >
                  Fees &amp; Estimator
                </Link>
              </li>
              <li>
                <Link
                  href="/clinicians"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-ink transition-colors"
                >
                  Clinicians
                </Link>
              </li>
              <li>
                <Link
                  href="/referrals"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-ink transition-colors"
                >
                  Referring Dentists
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-ink transition-colors"
                >
                  Location &amp; Access
                </Link>
              </li>
            </ul>
          </div>

          {/* Appointment & Legal */}
          <div className="lg:col-span-3 space-y-5">
            <p className="eyebrow text-brass">Begin Care</p>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Unhurried 45–60 minute specialist consultations are $275 and
              credited toward surgical treatment.
            </p>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href="/consultation"
                className="inline-flex min-h-[44px] items-center justify-between rounded-sm bg-brand px-4 text-xs font-medium uppercase tracking-[0.1em] text-brand-fg hover:bg-brand-hover transition-colors"
              >
                <span>Schedule Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/referrals"
                className="inline-flex min-h-[44px] items-center justify-between rounded-sm border border-hairline-strong px-4 text-xs font-medium uppercase tracking-[0.1em] text-ink hover:border-brass transition-colors"
              >
                <span>Refer a Patient</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="pt-1 flex items-center gap-5 text-xs text-ink-muted">
              <Link
                href="/privacy"
                className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-ink transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-ink transition-colors"
              >
                Terms of Use
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Monochrome Credit Bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Veridian Dental &amp; Implant Studio · Illustrative Clinical
            Demo
          </p>
          <a
            href="https://neurocardio.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 text-ink opacity-70 hover:opacity-100 transition-opacity"
          >
            <NeuroCardioMark />
            <span>Engineered by NeuroCardio</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
