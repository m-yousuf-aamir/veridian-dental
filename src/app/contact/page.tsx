import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import { Accessibility, Car, Clock, Mail, MapPin, Phone } from "lucide-react";
import { STUDIO } from "@/data/veridian";
import { ContactFormClient } from "@/components/ContactFormClient";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact, Location & Access",
  description:
    "Visit Veridian Dental & Implant Studio at 3801 Bee Cave Road, Suite 210, Westlake Hills, Austin, TX 78746. Hours, ADA elevator access, covered parking, and direct inquiries.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact, Location & Access | Veridian Dental & Implant Studio",
    description:
      "3801 Bee Cave Road, Suite 210, Westlake Hills, Austin, TX. Complimentary covered parking and step-free ADA elevator access.",
    url: "/contact",
    images: [{ url: "/og-veridian.jpg", width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  return (
    <div className="bg-canvas pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16 lg:space-y-20">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-brass">Westlake Hills · Austin</p>
          <h1 className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-ink">
            Studio location, access &amp; direct contact.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            Located five minutes west of Mopac along Bee Cave Road with
            complimentary covered parking and private elevator access for
            post-sedation discharge.
          </p>
        </Reveal>

        {/* Studio Info + Architectural Reception Photography */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="rounded-sm border border-hairline bg-subtle p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <div>
                  <p className="eyebrow text-ink-muted">Address</p>
                  <p className="mt-1.5 text-sm font-medium text-ink">
                    {STUDIO.addressLine1}
                  </p>
                  <p className="text-sm text-ink-secondary">
                    {STUDIO.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <div>
                  <p className="eyebrow text-ink-muted">Studio Hours</p>
                  <p className="mt-1.5 text-sm text-ink">{STUDIO.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-2.5 h-4 w-4 shrink-0 text-brass" />
                <div>
                  <p className="eyebrow text-ink-muted">Telephone</p>
                  <a
                    href={STUDIO.phoneHref}
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink hover:text-brass transition-colors"
                  >
                    {STUDIO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-2.5 h-4 w-4 shrink-0 text-brass" />
                <div>
                  <p className="eyebrow text-ink-muted">Coordinator Desk</p>
                  <a
                    href={`mailto:${STUDIO.email}`}
                    className="inline-flex min-h-[44px] items-center text-sm text-ink hover:text-brass transition-colors"
                  >
                    {STUDIO.email}
                  </a>
                </div>
              </div>

              <div className="border-t border-hairline pt-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <Car className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <p className="text-sm font-medium text-ink">
                      Parking &amp; Discreet Escort Departure
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      Complimentary covered garage parking on Level P1 with a
                      dedicated patient drop-off lane for IV sedation escorts.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Accessibility className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <div>
                    <p className="text-sm font-medium text-ink">
                      ADA &amp; Mobility Access
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      Step-free entry from P1 via wide-cab elevator directly to
                      Suite 210, with accessible restrooms and wide-aisle
                      imaging and surgical suites.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-hairline bg-subtle">
              <Image
                src="/images/veridian/05b-reception-auth-backdrop.webp"
                alt="Architectural stone and timber reception detail at Veridian Dental & Implant Studio"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 space-y-8">
            <ContactFormClient />

            {/* Interactive Embedded Map — Westlake Hills, Austin, TX */}
            <div className="overflow-hidden rounded-sm border border-hairline bg-subtle">
              <div className="flex items-center justify-between border-b border-hairline px-5 py-3 text-xs text-ink-muted">
                <span>Interactive Map · 3801 Bee Cave Rd, Westlake Hills</span>
                <a
                  href="https://www.openstreetmap.org/?mlat=30.2896&mlon=-97.8108#map=15/30.2896/-97.8108"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:text-brass transition-colors"
                >
                  Open Larger Map
                </a>
              </div>
              <iframe
                title="Map showing Veridian Dental & Implant Studio in Westlake Hills, Austin, Texas"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-97.832%2C30.278%2C-97.790%2C30.301&layer=mapnik&marker=30.2896%2C-97.8108"
                className="h-[340px] w-full border-0 transition-[filter] duration-300 dark:invert-[0.9] dark:hue-rotate-180 dark:brightness-[0.88] dark:contrast-[0.92]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
