"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Calculator,
  RotateCcw,
} from "lucide-react";
import { CLINICIANS, STUDIO, TREATMENTS } from "@/data/veridian";
import { useSavedEstimate } from "./EstimateProvider";

const TIME_SLOTS = [
  "9:00 AM CT",
  "10:00 AM CT",
  "11:15 AM CT",
  "1:30 PM CT",
  "2:45 PM CT",
  "3:45 PM CT",
];

function formatLocalIso(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getUpcomingWeekdays(allowedDays: number[], count = 8) {
  const results: { iso: string; dayShort: string; dateLabel: string; fullLabel: string }[] = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);
  cursor.setDate(cursor.getDate() + 1); // Start tomorrow

  while (results.length < count) {
    const dow = cursor.getDay(); // 0=Sun..6=Sat
    if (allowedDays.includes(dow)) {
      const iso = formatLocalIso(cursor);
      const dayShort = cursor.toLocaleDateString("en-US", { weekday: "short" });
      const dateLabel = cursor.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      const fullLabel = cursor.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      });
      results.push({ iso, dayShort, dateLabel, fullLabel });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return results;
}

export function ConsultationFlowClient() {
  const searchParams = useSearchParams();
  const initialClinician = searchParams.get("clinician") || "dr-caldwell";
  const initialTreatment = searchParams.get("treatment") || "single-implants";

  const { savedEstimate } = useSavedEstimate();

  const selectableClinicians = useMemo(
    () => [
      ...CLINICIANS.slice(0, 2),
      {
        id: "first-available",
        name: "First Available Specialist",
        credentials: "Surgical or Prosthodontic",
        role: "Coordinated Diagnostic Intake",
        schedule: "Monday – Friday",
        scheduleDays: [1, 2, 3, 4, 5],
        portrait: "/images/veridian/08-claire-bennett.webp",
        portraitAlt: "Claire Bennett coordinating specialist intake",
      },
    ],
    []
  );

  const normalizedClinician =
    initialClinician === "claire-bennett" ? "first-available" : initialClinician;

  const validInitialClinician = selectableClinicians.some(
    (c) => c.id === normalizedClinician
  )
    ? normalizedClinician
    : "dr-caldwell";

  const [clinicianId, setClinicianId] = useState(validInitialClinician);
  const selectedClinician =
    selectableClinicians.find((c) => c.id === clinicianId) ??
    selectableClinicians[0];

  const availableDates = useMemo(
    () => getUpcomingWeekdays(selectedClinician.scheduleDays, 8),
    [selectedClinician.scheduleDays]
  );

  const [selectedDateIso, setSelectedDateIso] = useState<string>("");
  const activeDate =
    availableDates.find((d) => d.iso === selectedDateIso) ?? availableDates[0];

  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[0]);
  const [treatmentSlug, setTreatmentSlug] = useState<string>(
    TREATMENTS.some((t) => t.slug === initialTreatment)
      ? initialTreatment
      : "single-implants"
  );

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const handleClinicianChange = (id: string) => {
    setClinicianId(id);
    setSelectedDateIso("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) return;
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmationRef(`VRD-${randomCode}`);
  };

  const selectedTreatment =
    TREATMENTS.find((t) => t.slug === treatmentSlug) ?? TREATMENTS[0];

  if (confirmationRef) {
    return (
      <div className="rounded-sm border border-hairline bg-card p-8 sm:p-12 max-w-3xl mx-auto space-y-8">
        <div className="flex items-start gap-4 border-b border-hairline pb-6">
          <CheckCircle2 className="h-7 w-7 shrink-0 text-brass mt-1" />
          <div>
            <p className="eyebrow text-brass">Consultation Request Logged</p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-normal text-ink">
              Reference {confirmationRef}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Thank you, {fullName}. Your 45-minute specialist consultation
              request has been recorded with the details below.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-sm border border-hairline bg-subtle p-4">
            <p className="eyebrow text-ink-muted">Clinician</p>
            <p className="mt-1.5 font-medium text-ink">
              {selectedClinician.name}
            </p>
            <p className="text-xs text-ink-muted">
              {selectedClinician.credentials}
            </p>
          </div>
          <div className="rounded-sm border border-hairline bg-subtle p-4">
            <p className="eyebrow text-ink-muted">Requested Date &amp; Time</p>
            <p className="mt-1.5 font-medium text-ink">
              {activeDate.fullLabel}
            </p>
            <p className="text-xs text-ink-muted">
              {selectedSlot} · 45-min diagnostic visit
            </p>
          </div>
          <div className="rounded-sm border border-hairline bg-subtle p-4">
            <p className="eyebrow text-ink-muted">Primary Focus</p>
            <p className="mt-1.5 font-medium text-ink">
              {selectedTreatment.title}
            </p>
          </div>
          <div className="rounded-sm border border-hairline bg-subtle p-4">
            <p className="eyebrow text-ink-muted">Consultation Fee</p>
            <p className="mt-1.5 font-medium text-ink tabular-nums">
              $275 USD (credited toward surgical care)
            </p>
          </div>
        </div>

        {savedEstimate && (
          <div className="rounded-sm border border-hairline bg-subtle p-4 text-xs text-ink-secondary flex items-center justify-between gap-4">
            <span className="flex items-center gap-2">
              <Calculator className="h-4 w-4 text-brass shrink-0" />
              Attached session estimate: {savedEstimate.implants}{" "}
              {savedEstimate.implants === 1 ? "implant" : "implants"} +{" "}
              {savedEstimate.restorationLabel} + {savedEstimate.comfortLabel}
            </span>
            <strong className="font-medium text-ink tabular-nums">
              ${savedEstimate.total.toLocaleString()}
            </strong>
          </div>
        )}

        <div className="rounded-sm border border-brass/35 bg-brass-soft p-4 text-xs leading-relaxed text-ink-secondary">
          <strong className="font-medium text-ink">
            Illustrative Clinical Demo Disclosure:
          </strong>{" "}
          This booking confirmation is generated client-side for demonstration
          purposes. No live medical appointment has been booked and no personal
          health information has been transmitted to a server. To reschedule or
          test another time slot, use the button below.
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => setConfirmationRef(null)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-hairline-strong px-5 text-xs font-medium uppercase tracking-[0.12em] text-ink hover:border-brass transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reschedule / Modify Request</span>
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-brand px-5 text-xs font-medium uppercase tracking-[0.12em] text-brand-fg hover:bg-brand-hover transition-colors"
          >
            <span>Return to Studio Home</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-10 lg:grid-cols-12"
    >
      <p className="lg:col-span-12 rounded-sm border border-hairline/70 bg-subtle/50 px-4 py-2.5 text-xs text-ink-muted">
        Concept showcase only — please use fictional details; no real clinical appointments are scheduled.
      </p>

      {/* Left Interactive Booking Steps */}
      <div className="lg:col-span-8 space-y-10">
        {/* Step 1: Clinician Selector */}
        <div className="rounded-sm border border-hairline bg-card p-6 sm:p-8 space-y-5">
          <div>
            <p className="eyebrow text-brass">Step 01 · Select Clinician</p>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-normal text-ink">
              Who would you like to meet?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {selectableClinicians.map((person) => {
              const active = person.id === clinicianId;
              return (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => handleClinicianChange(person.id)}
                  className={`flex flex-col items-start rounded-sm border p-4 text-left transition-colors ${
                    active
                      ? "border-brand bg-subtle ring-1 ring-brand"
                      : "border-hairline bg-canvas hover:border-brass"
                  }`}
                >
                  <div className="relative h-14 w-14 overflow-hidden rounded-full border border-hairline bg-subtle">
                    <Image
                      src={person.portrait}
                      alt={person.portraitAlt}
                      fill
                      sizes="56px"
                      className="object-cover object-[50%_15%]"
                    />
                  </div>
                  <p className="mt-3 text-sm font-medium text-ink">
                    {person.name}
                  </p>
                  <p className="text-xs text-brass">{person.credentials}</p>
                  <p className="mt-2 text-[0.72rem] text-ink-muted">
                    {person.schedule}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Central Time Weekday & 45-Min Slot Picker */}
        <div className="rounded-sm border border-hairline bg-card p-6 sm:p-8 space-y-6">
          <div>
            <p className="eyebrow text-brass">
              Step 02 · Central Time Availability
            </p>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-normal text-ink">
              Choose a weekday &amp; 45-minute slot
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              Showing upcoming clinic days for {selectedClinician.name} (
              {selectedClinician.schedule})
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-brass" />
              <span>Select Date</span>
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {availableDates.map((d) => {
                const active = d.iso === activeDate.iso;
                return (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => setSelectedDateIso(d.iso)}
                    className={`min-h-[54px] rounded-sm border px-3 py-2 text-left transition-colors ${
                      active
                        ? "border-brand bg-brand text-brand-fg"
                        : "border-hairline bg-canvas text-ink hover:border-brass"
                    }`}
                  >
                    <p
                      className={`text-[0.68rem] uppercase tracking-[0.12em] ${
                        active ? "text-brand-fg/80" : "text-ink-muted"
                      }`}
                    >
                      {d.dayShort}
                    </p>
                    <p className="mt-0.5 text-sm font-medium tabular-nums">
                      {d.dateLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-brass" />
              <span>Select 45-Minute Slot (Central Time)</span>
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {TIME_SLOTS.map((slot) => {
                const active = slot === selectedSlot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`min-h-[44px] rounded-sm border px-3 text-xs font-medium tabular-nums transition-colors ${
                      active
                        ? "border-brand bg-brand text-brand-fg"
                        : "border-hairline bg-canvas text-ink hover:border-brass"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step 3: Patient Details */}
        <div className="rounded-sm border border-hairline bg-card p-6 sm:p-8 space-y-6">
          <div>
            <p className="eyebrow text-brass">Step 03 · Patient Details</p>
            <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-normal text-ink">
              Your contact information
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="patient-name"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
              >
                Full Name *
              </label>
              <input
                id="patient-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jordan Ellis"
                className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="patient-phone"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
              >
                Phone Number *
              </label>
              <input
                id="patient-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(512) 555-0148"
                className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="patient-email"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
              >
                Email Address *
              </label>
              <input
                id="patient-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan@example.com"
                className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="patient-treatment"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
              >
                Primary Clinical Interest
              </label>
              <select
                id="patient-treatment"
                value={treatmentSlug}
                onChange={(e) => setTreatmentSlug(e.target.value)}
                className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink focus:border-brass focus:outline-none"
              >
                {TREATMENTS.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="patient-notes"
              className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
            >
              Clinical Context or Questions (Optional)
            </label>
            <textarea
              id="patient-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share any relevant history, sedation preferences, or if you have recent X-rays from your general dentist."
              className="w-full rounded-sm border border-hairline bg-canvas p-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Right Sticky Summary */}
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28 rounded-sm border border-hairline bg-subtle p-6 sm:p-8 space-y-6">
          <div>
            <p className="eyebrow text-brass">Appointment Summary</p>
            <h3 className="mt-2 font-editorial text-2xl text-ink">
              Specialist Consultation
            </h3>
          </div>

          <div className="space-y-3 border-y border-hairline py-5 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-ink-muted">Clinician</span>
              <span className="text-right font-medium text-ink">
                {selectedClinician.name}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-ink-muted">Date</span>
              <span className="text-right font-medium text-ink">
                {activeDate.dateLabel} ({activeDate.dayShort})
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-ink-muted">Time</span>
              <span className="text-right font-medium tabular-nums text-ink">
                {selectedSlot}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-ink-muted">Discipline</span>
              <span className="text-right font-medium text-ink">
                {selectedTreatment.shortTitle}
              </span>
            </div>
            <div className="flex justify-between gap-4 pt-2 border-t border-hairline">
              <span className="text-ink-muted">Consultation Fee</span>
              <span className="text-right font-medium tabular-nums text-ink">
                $275 USD
              </span>
            </div>
          </div>

          {savedEstimate && (
            <div className="rounded-sm border border-hairline bg-card p-4 space-y-1.5 text-xs">
              <p className="eyebrow text-brass flex items-center gap-1.5">
                <Calculator className="h-3.5 w-3.5" />
                Saved Session Estimate
              </p>
              <p className="text-ink font-medium tabular-nums">
                ${savedEstimate.total.toLocaleString()} ({savedEstimate.implants}{" "}
                {savedEstimate.implants === 1 ? "implant" : "implants"} ·{" "}
                {savedEstimate.restorationLabel})
              </p>
              <p className="text-ink-muted">
                Included as discussion context for your visit.
              </p>
            </div>
          )}

          <button
            type="submit"
            className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-brand px-5 text-xs font-medium uppercase tracking-[0.12em] text-brand-fg hover:bg-brand-hover transition-colors"
          >
            Confirm Consultation Request
          </button>

          <p className="text-xs leading-relaxed text-ink-muted">
            The $275 fee is credited in full toward surgical care within 90
            days. Studio location: {STUDIO.fullAddress}.
          </p>
        </div>
      </div>
    </form>
  );
}
