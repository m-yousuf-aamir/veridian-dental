"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  PATHWAY_COMPARISONS,
  TREATMENTS,
  type TreatmentCategory,
} from "@/data/veridian";
import { ARCHITECTURAL_EASE } from "./MotionPrimitives";

const CATEGORIES: TreatmentCategory[] = [
  "All",
  "Implants",
  "Rehabilitation",
  "Surgical",
  "Revision",
];

export function TreatmentsCatalogClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<TreatmentCategory>("All");
  const [activePathwayId, setActivePathwayId] = useState<string>(
    PATHWAY_COMPARISONS[0].id
  );
  const prefersReduced = useReducedMotion();

  const filtered =
    selectedCategory === "All"
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === selectedCategory);

  const activePathway =
    PATHWAY_COMPARISONS.find((p) => p.id === activePathwayId) ??
    PATHWAY_COMPARISONS[0];

  return (
    <div className="space-y-24">
      {/* Filterable 7-Treatment Catalogue */}
      <section>
        <div className="flex flex-wrap items-center gap-2 border-b border-hairline pb-6">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative min-h-[44px] rounded-sm px-4 text-xs uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "text-brand-fg"
                    : "text-ink-secondary hover:text-ink border border-hairline"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="treatment-category-pill"
                    transition={{
                      duration: prefersReduced ? 0 : 0.3,
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className="absolute inset-0 rounded-sm bg-brand"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
          <span className="ml-auto text-xs tabular-nums text-ink-muted">
            Showing {filtered.length} of {TREATMENTS.length} procedures
          </span>
        </div>

        <motion.div
          layout={!prefersReduced}
          className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((treatment) => (
              <motion.article
                key={treatment.slug}
                layout={!prefersReduced}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
              >
                <Link
                  href={`/treatments/${treatment.slug}`}
                  className="group block h-full"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-hairline bg-subtle">
                    <Image
                      src={treatment.image}
                      alt={treatment.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-3 border-b border-hairline pb-3">
                    <span className="eyebrow text-brass">
                      {treatment.index} · {treatment.category}
                    </span>
                    <span className="text-xs font-medium tabular-nums text-ink-secondary">
                      {treatment.feeSummary}
                    </span>
                  </div>
                  <h2 className="mt-3.5 font-editorial text-2xl font-normal text-ink group-hover:text-brand transition-colors">
                    {treatment.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {treatment.lead}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs text-ink-muted">
                    <span>{treatment.visits}</span>
                    <span className="inline-flex items-center gap-1 uppercase tracking-[0.12em] text-brand">
                      Details
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Animated Pathway Comparison Tabs */}
      <section className="rounded-sm border border-hairline bg-subtle p-6 sm:p-10 lg:p-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-hairline pb-8">
          <div className="max-w-xl">
            <p className="eyebrow text-brass">Pathway Comparison</p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-normal text-ink">
              Compare clinical timelines, materials, and fee ranges.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Treatment Pathway Comparison"
            className="flex flex-wrap gap-2"
          >
            {PATHWAY_COMPARISONS.map((pathway) => {
              const active = pathway.id === activePathway.id;
              return (
                <button
                  key={pathway.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActivePathwayId(pathway.id)}
                  className={`relative min-h-[44px] rounded-sm px-4 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? "text-brand-fg"
                      : "text-ink-secondary hover:text-ink border border-hairline bg-card"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pathway-active-tab"
                      transition={{
                        duration: prefersReduced ? 0 : 0.32,
                        ease: ARCHITECTURAL_EASE,
                      }}
                      className="absolute inset-0 rounded-sm bg-brand"
                    />
                  )}
                  <span className="relative z-10">{pathway.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePathway.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
            className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-editorial text-3xl font-normal text-ink">
                  {activePathway.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {activePathway.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/treatments/${activePathway.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-brand px-5 text-xs font-medium uppercase tracking-[0.12em] text-brand-fg hover:bg-brand-hover transition-colors"
                >
                  <span>Read Full Protocol</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/consultation"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-hairline-strong px-5 text-xs font-medium uppercase tracking-[0.12em] text-ink hover:border-brass transition-colors"
                >
                  <span>Book Evaluation</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { label: "Typical Timeline", value: activePathway.timeline },
                { label: "Clinical Visits", value: activePathway.visits },
                { label: "Illustrative Fee Range", value: activePathway.feeRange },
                { label: "Primary Material", value: activePathway.material },
                { label: "Anesthesia / Sedation", value: activePathway.sedation },
                { label: "Long-Term Maintenance", value: activePathway.maintenance },
              ].map((row) => (
                <div
                  key={row.label}
                  className="rounded-sm border border-hairline bg-card p-5"
                >
                  <p className="eyebrow text-brass">{row.label}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink tabular-nums">
                    {row.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
