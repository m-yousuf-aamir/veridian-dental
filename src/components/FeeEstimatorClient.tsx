"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BookmarkCheck,
  ChevronDown,
  Info,
  Minus,
  Plus,
  RotateCcw,
} from "lucide-react";
import { ESTIMATOR_CONFIG, FEE_FAQS } from "@/data/veridian";
import { useSavedEstimate } from "./EstimateProvider";
import { ARCHITECTURAL_EASE } from "./MotionPrimitives";

function AnimatedDollarValue({ value }: { value: number }) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const currentRef = useRef(value);

  useEffect(() => {
    if (prefersReduced) {
      currentRef.current = value;
      setDisplay(value);
      return;
    }
    const start = currentRef.current;
    const diff = value - start;
    if (diff === 0) return;

    let frameId = 0;
    const duration = 320;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(start + diff * eased);
      currentRef.current = next;
      setDisplay(next);
      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, prefersReduced]);

  return (
    <span className="lining-nums tabular-nums">${display.toLocaleString()}</span>
  );
}

export function FeeEstimatorClient() {
  const { savedEstimate, saveEstimate, clearEstimate } = useSavedEstimate();
  const [implants, setImplants] = useState<number>(1);
  const [restorationId, setRestorationId] = useState<string>(
    ESTIMATOR_CONFIG.restorations[0].id
  );
  const [comfortId, setComfortId] = useState<string>(
    ESTIMATOR_CONFIG.comfortOptions[0].id
  );
  const [justSaved, setJustSaved] = useState(false);
  const [clinicalNotice, setClinicalNotice] = useState<string | null>(null);
  const hydratedRef = useRef(false);

  // Hydrate controls once from a previously saved session estimate
  useEffect(() => {
    if (savedEstimate && !hydratedRef.current) {
      hydratedRef.current = true;
      setImplants(savedEstimate.implants);
      setRestorationId(savedEstimate.restorationId);
      setComfortId(savedEstimate.comfortId);
    }
  }, [savedEstimate]);

  const isFullArch = restorationId === "full-arch-zirconia";
  const minImplants = isFullArch ? 4 : 1;

  const handleSelectRestoration = (nextId: string) => {
    setRestorationId(nextId);
    if (nextId === "full-arch-zirconia" && implants < 4) {
      setImplants(4);
      setClinicalNotice(
        "Fixed full-arch zirconia bridges require 4–6 implants; fixture count was adjusted to 4."
      );
    } else {
      setClinicalNotice(null);
    }
  };

  const handleSetImplants = (nextCount: number) => {
    const clamped = Math.min(6, Math.max(minImplants, nextCount));
    setImplants(clamped);
    if (isFullArch && nextCount < 4) {
      setClinicalNotice(
        "Fixed full-arch zirconia requires at least 4 supporting implants."
      );
    } else {
      setClinicalNotice(null);
    }
  };

  const selectedRestoration =
    ESTIMATOR_CONFIG.restorations.find((r) => r.id === restorationId) ??
    ESTIMATOR_CONFIG.restorations[0];
  const selectedComfort =
    ESTIMATOR_CONFIG.comfortOptions.find((c) => c.id === comfortId) ??
    ESTIMATOR_CONFIG.comfortOptions[0];

  const implantsSubtotal = implants * ESTIMATOR_CONFIG.perImplantFee;
  const total =
    implantsSubtotal + selectedRestoration.price + selectedComfort.price;

  const phase1 = Math.round(total * 0.3);
  const phase2 = Math.round(total * 0.4);
  const phase3 = total - phase1 - phase2;

  const lowRange = Math.round((total * 0.94) / 50) * 50;
  const highRange = Math.round((total * 1.08) / 50) * 50;

  const handleSave = () => {
    saveEstimate({
      implants,
      restorationId: selectedRestoration.id,
      restorationLabel: selectedRestoration.label,
      restorationPrice: selectedRestoration.price,
      comfortId: selectedComfort.id,
      comfortLabel: selectedComfort.label,
      comfortPrice: selectedComfort.price,
      total,
      lowRange,
      highRange,
      savedAt: new Date().toISOString(),
    });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2600);
  };

  return (
    <section
      id="estimator"
      className="scroll-mt-28 rounded-sm border border-hairline bg-card p-5 sm:p-10 lg:p-12"
    >
      <div className="border-b border-hairline pb-8">
        <p className="eyebrow text-brass">Interactive Fee Estimator</p>
        <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-normal text-ink">
          Model your illustrative surgical &amp; restorative investment.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          Configure implant count, definitive prosthetic tier, and imaging or
          sedation preference to preview an itemized USD total and 30 / 40 / 30
          milestone schedule.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="lg:col-span-7 space-y-10">
          {/* 1. Integer Implant Count Selector (1 to 6) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <label
                  htmlFor="implant-count-range"
                  className="text-xs font-medium uppercase tracking-[0.14em] text-ink"
                >
                  01 · Implant Fixtures
                </label>
                <p className="mt-1 text-xs text-ink-muted">
                  $2,200 per guided titanium or zirconia fixture
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleSetImplants(implants - 1)}
                  disabled={implants <= minImplants}
                  aria-label="Decrease implant count"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline text-ink hover:border-brass disabled:opacity-40 transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[2.75rem] text-center font-editorial text-3xl lining-nums tabular-nums text-ink">
                  {implants}
                </span>
                <button
                  type="button"
                  onClick={() => handleSetImplants(implants + 1)}
                  disabled={implants >= 6}
                  aria-label="Increase implant count"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline text-ink hover:border-brass disabled:opacity-40 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <input
              id="implant-count-range"
              type="range"
              min={minImplants}
              max={6}
              step={1}
              value={implants}
              onChange={(e) => handleSetImplants(parseInt(e.target.value, 10))}
              className="veridian-range w-full"
              aria-valuetext={`${implants} ${implants === 1 ? "implant" : "implants"}`}
            />

            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {[1, 2, 3, 4, 5, 6].map((num) => {
                const disabled = num < minImplants;
                return (
                  <button
                    key={num}
                    type="button"
                    disabled={disabled}
                    onClick={() => handleSetImplants(num)}
                    className={`min-h-[44px] rounded-sm border px-2 text-xs font-medium lining-nums tabular-nums whitespace-nowrap transition-colors ${
                      implants === num
                        ? "border-brand bg-brand text-brand-fg"
                        : disabled
                        ? "border-hairline bg-subtle/40 text-ink-muted/45 cursor-not-allowed"
                        : "border-hairline bg-subtle text-ink-secondary hover:border-brass hover:text-ink"
                    }`}
                  >
                    {num} {num === 1 ? "Implant" : "Implants"}
                  </button>
                );
              })}
            </div>

            {clinicalNotice && (
              <p className="flex items-start gap-2 rounded-sm border border-hairline bg-subtle px-3.5 py-2.5 text-xs text-ink-secondary">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass" />
                <span>{clinicalNotice}</span>
              </p>
            )}
          </div>

          {/* 2. Definitive Restoration Tier */}
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink">
                02 · Definitive Restoration Tier
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Custom laboratory ceramics calibrated for your occlusion
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {ESTIMATOR_CONFIG.restorations.map((tier) => {
                const active = tier.id === restorationId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => handleSelectRestoration(tier.id)}
                    className={`flex min-h-[44px] flex-col justify-between rounded-sm border p-4 text-left transition-colors ${
                      active
                        ? "border-brand bg-subtle ring-1 ring-brand"
                        : "border-hairline bg-canvas hover:border-brass"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-ink">
                        {tier.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        {tier.detail}
                      </p>
                    </div>
                    <p className="mt-4 text-sm font-medium lining-nums tabular-nums text-brand">
                      ${tier.price.toLocaleString()}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Comfort & Imaging Option */}
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink">
                03 · 3D Imaging &amp; Comfort Protocol
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Continuous monitoring with board-certified surgical supervision
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {ESTIMATOR_CONFIG.comfortOptions.map((opt) => {
                const active = opt.id === comfortId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setComfortId(opt.id)}
                    className={`flex min-h-[44px] flex-col justify-between rounded-sm border p-4 text-left transition-colors ${
                      active
                        ? "border-brand bg-subtle ring-1 ring-brand"
                        : "border-hairline bg-canvas hover:border-brass"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-ink">
                        {opt.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        {opt.detail}
                      </p>
                    </div>
                    <p className="mt-4 text-sm font-medium lining-nums tabular-nums text-brand">
                      +${opt.price.toLocaleString()}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Live Summary Card */}
        <div className="lg:col-span-5">
          <div className="rounded-sm border border-hairline bg-subtle p-6 sm:p-8 space-y-6">
            <div>
              <p className="eyebrow text-brass">Illustrative Estimate</p>
              <div className="mt-3 font-editorial text-5xl sm:text-6xl font-normal lining-nums tabular-nums text-ink">
                <AnimatedDollarValue value={total} />
              </div>
              <p className="mt-2 text-xs text-ink-muted lining-nums tabular-nums">
                Typical clinical range: ${lowRange.toLocaleString()} – $
                {highRange.toLocaleString()} USD
              </p>
            </div>

            {/* Line Item Breakdown */}
            <div className="space-y-3 border-y border-hairline py-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-ink-secondary">
                  {implants}{" "}
                  {implants === 1 ? "Implant Fixture" : "Implant Fixtures"} (×
                  $2,200)
                </span>
                <span className="font-medium lining-nums tabular-nums text-ink">
                  ${implantsSubtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-ink-secondary">
                  {selectedRestoration.label}
                </span>
                <span className="font-medium lining-nums tabular-nums text-ink">
                  ${selectedRestoration.price.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-ink-secondary">
                  {selectedComfort.label}
                </span>
                <span className="font-medium lining-nums tabular-nums text-ink">
                  ${selectedComfort.price.toLocaleString()}
                </span>
              </div>
            </div>

            {/* 30 / 40 / 30 Phased Milestones */}
            <div className="space-y-2.5">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink">
                30% / 40% / 30% Milestone Schedule
              </p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-sm border border-hairline bg-card p-3">
                  <p className="text-[0.65rem] uppercase tracking-[0.1em] text-ink-muted">
                    Phase 1 · 30%
                  </p>
                  <p className="mt-1 text-sm font-medium lining-nums tabular-nums text-ink">
                    ${phase1.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-sm border border-hairline bg-card p-3">
                  <p className="text-[0.65rem] uppercase tracking-[0.1em] text-ink-muted">
                    Phase 2 · 40%
                  </p>
                  <p className="mt-1 text-sm font-medium lining-nums tabular-nums text-ink">
                    ${phase2.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-sm border border-hairline bg-card p-3">
                  <p className="text-[0.65rem] uppercase tracking-[0.1em] text-ink-muted">
                    Phase 3 · 30%
                  </p>
                  <p className="mt-1 text-sm font-medium lining-nums tabular-nums text-ink">
                    ${phase3.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleSave}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-brand px-5 text-xs font-medium uppercase tracking-[0.12em] text-brand-fg hover:bg-brand-hover transition-colors"
              >
                <BookmarkCheck className="h-4 w-4" />
                <span>
                  {justSaved
                    ? "Saved to Your Session"
                    : "Save Estimate to Session"}
                </span>
              </button>

              <Link
                href="/consultation"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-hairline-strong px-5 text-xs font-medium uppercase tracking-[0.12em] text-ink hover:border-brass transition-colors"
              >
                <span>Bring Estimate to Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {savedEstimate && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3 text-xs text-ink-muted">
                <span>
                  Saved in session:{" "}
                  <strong className="font-medium text-ink lining-nums tabular-nums">
                    ${savedEstimate.total.toLocaleString()}
                  </strong>{" "}
                  ({savedEstimate.implants}{" "}
                  {savedEstimate.implants === 1 ? "implant" : "implants"} ·{" "}
                  {savedEstimate.restorationLabel})
                </span>
                <button
                  type="button"
                  onClick={clearEstimate}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm px-2.5 text-ink-muted hover:text-ink transition-colors"
                  title="Clear saved estimate"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeeFaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {FEE_FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex min-h-[60px] w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span className="font-editorial text-xl sm:text-2xl font-normal text-ink">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-brass transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-8 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
