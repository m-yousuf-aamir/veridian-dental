"use client";

import React, { useRef, useState } from "react";
import {
  CheckCircle2,
  FileUp,
  RotateCcw,
  Trash2,
} from "lucide-react";

const REFERRAL_SCOPES = [
  "Single-Tooth Implant Placement",
  "Full-Arch Implant Rehabilitation",
  "Bone Grafting / Sinus Augmentation",
  "Worn Dentition / Complex Prosthodontics",
  "Failing Implant / Peri-Implantitis Evaluation",
  "3D CBCT Imaging & Report Only",
];

const URGENCY_LEVELS = [
  { id: "routine", label: "Routine (2–3 Weeks)" },
  { id: "priority", label: "Priority (Within 7 Days)" },
  { id: "urgent", label: "Urgent (Within 48 Hours)" },
];

export function ReferralFormClient() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [doctorName, setDoctorName] = useState("");
  const [practiceName, setPracticeName] = useState("");
  const [licenseOrNpi, setLicenseOrNpi] = useState("");
  const [doctorEmail, setDoctorEmail] = useState("");
  const [doctorPhone, setDoctorPhone] = useState("");

  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [urgency, setUrgency] = useState("routine");
  const [restorativeReturn, setRestorativeReturn] = useState("return-to-referring");
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    REFERRAL_SCOPES[0],
  ]);
  const [scopeError, setScopeError] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [clinicalNotes, setClinicalNotes] = useState("");
  const [files, setFiles] = useState<{ name: string; sizeKb: number }[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [referralCode, setReferralCode] = useState<string | null>(null);

  const toggleScope = (scope: string) => {
    setScopeError(null);
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  const addFileList = (list: FileList | null) => {
    if (!list) return;
    setFileError(null);
    const maxBytes = 25 * 1024 * 1024;
    const valid: { name: string; sizeKb: number }[] = [];
    for (const f of Array.from(list)) {
      if (f.size > maxBytes) {
        setFileError(`"${f.name}" exceeds the 25 MB illustrative attachment limit.`);
        continue;
      }
      valid.push({
        name: f.name,
        sizeKb: Math.max(1, Math.round(f.size / 1024)),
      });
    }
    setFiles((prev) => [...prev, ...valid].slice(0, 6));
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    addFileList(e.dataTransfer.files);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctorName.trim() || !patientName.trim()) return;
    if (selectedScopes.length === 0) {
      setScopeError("Please select at least one requested clinical scope.");
      return;
    }
    const code = Math.floor(1000 + Math.random() * 9000);
    setReferralCode(`REF-${code}`);
  };

  if (referralCode) {
    return (
      <div className="rounded-sm border border-hairline bg-card p-8 sm:p-12 space-y-6">
        <div className="flex items-start gap-4 border-b border-hairline pb-6">
          <CheckCircle2 className="h-7 w-7 shrink-0 text-brass mt-1" />
          <div>
            <p className="eyebrow text-brass">Clinician Referral Logged</p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-normal text-ink">
              Case Reference {referralCode}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Thank you, {doctorName}. Claire Bennett&apos;s intake queue has
              logged your referral for{" "}
              <strong className="font-medium text-ink">{patientName}</strong>.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-sm">
          <div className="rounded-sm border border-hairline bg-subtle p-4">
            <p className="eyebrow text-ink-muted">Referring Practice</p>
            <p className="mt-1.5 font-medium text-ink">
              {practiceName || "Direct Clinician Referral"}
            </p>
            <p className="text-xs text-ink-muted">
              License / NPI: {licenseOrNpi || "Provided on follow-up"}
            </p>
          </div>
          <div className="rounded-sm border border-hairline bg-subtle p-4">
            <p className="eyebrow text-ink-muted">Urgency &amp; Scope</p>
            <p className="mt-1.5 font-medium text-ink">
              {URGENCY_LEVELS.find((u) => u.id === urgency)?.label}
            </p>
            <p className="text-xs text-ink-muted">
              {selectedScopes.length} clinical item(s) selected
            </p>
          </div>
          <div className="rounded-sm border border-hairline bg-subtle p-4">
            <p className="eyebrow text-ink-muted">Restorative Preference</p>
            <p className="mt-1.5 font-medium text-ink">
              {restorativeReturn === "return-to-referring"
                ? "Return to Referring Office"
                : "Complete Surgical + Prosthetic at Veridian"}
            </p>
          </div>
        </div>

        <div className="rounded-sm border border-brass/35 bg-brass-soft p-4 text-xs leading-relaxed text-ink-secondary">
          <strong className="font-medium text-ink">
            Illustrative Clinical Demo Disclosure:
          </strong>{" "}
          This referral form operates locally in your browser for showcase
          purposes. No PHI, radiographs, or DICOM files were transmitted.
        </div>

        <button
          type="button"
          onClick={() => {
            setReferralCode(null);
            setPatientName("");
            setPatientPhone("");
            setClinicalNotes("");
            setFiles([]);
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-hairline-strong px-5 text-xs font-medium uppercase tracking-[0.12em] text-ink hover:border-brass transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Submit Another Referral</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-hairline bg-card p-6 sm:p-10 space-y-10"
    >
      <p className="rounded-sm border border-hairline/70 bg-subtle/50 px-4 py-2.5 text-xs text-ink-muted">
        Concept showcase only — please use fictional details; no real clinical appointments are scheduled.
      </p>

      {/* Section 1: Referring Clinician */}
      <div className="space-y-5">
        <p className="eyebrow text-brass">01 · Referring Clinician</p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <label
              htmlFor="ref-doctor"
              className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
            >
              Doctor Name *
            </label>
            <input
              id="ref-doctor"
              type="text"
              required
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              placeholder="Dr. Hannah Alvarez, DDS"
              className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="ref-practice"
              className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
            >
              Practice Name *
            </label>
            <input
              id="ref-practice"
              type="text"
              required
              value={practiceName}
              onChange={(e) => setPracticeName(e.target.value)}
              placeholder="Barton Creek Family Dentistry"
              className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="ref-npi"
              className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
            >
              TX Dental License or NPI *
            </label>
            <input
              id="ref-npi"
              type="text"
              required
              value={licenseOrNpi}
              onChange={(e) => setLicenseOrNpi(e.target.value)}
              placeholder="TX-29481 / NPI 1234567890"
              className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="ref-email"
              className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
            >
              Practice Email *
            </label>
            <input
              id="ref-email"
              type="email"
              required
              value={doctorEmail}
              onChange={(e) => setDoctorEmail(e.target.value)}
              placeholder="referrals@practice.example"
              className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="ref-phone"
              className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
            >
              Direct Office Phone *
            </label>
            <input
              id="ref-phone"
              type="tel"
              required
              value={doctorPhone}
              onChange={(e) => setDoctorPhone(e.target.value)}
              placeholder="(512) 555-0122"
              className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Section 2: Patient & Clinical Scope */}
      <div className="space-y-5 border-t border-hairline pt-8">
        <p className="eyebrow text-brass">02 · Patient &amp; Clinical Scope</p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="ref-patient-name"
              className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
            >
              Patient Full Name *
            </label>
            <input
              id="ref-patient-name"
              type="text"
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Patient name"
              className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="ref-patient-phone"
              className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
            >
              Patient Phone *
            </label>
            <input
              id="ref-patient-phone"
              type="tel"
              required
              value={patientPhone}
              onChange={(e) => setPatientPhone(e.target.value)}
              placeholder="(512) 555-0199"
              className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 pt-2 lg:grid-cols-2">
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary">
              Urgency
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {URGENCY_LEVELS.map((level) => {
                const active = urgency === level.id;
                return (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => setUrgency(level.id)}
                    className={`min-h-[44px] rounded-sm border px-3 text-xs font-medium transition-colors ${
                      active
                        ? "border-brand bg-brand text-brand-fg"
                        : "border-hairline bg-canvas text-ink hover:border-brass"
                    }`}
                  >
                    {level.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary">
              Restorative Coordination
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setRestorativeReturn("return-to-referring")}
                className={`min-h-[44px] rounded-sm border px-3 text-xs font-medium transition-colors ${
                  restorativeReturn === "return-to-referring"
                    ? "border-brand bg-brand text-brand-fg"
                    : "border-hairline bg-canvas text-ink hover:border-brass"
                }`}
              >
                Surgical Only — Return for Crown
              </button>
              <button
                type="button"
                onClick={() => setRestorativeReturn("complete-at-veridian")}
                className={`min-h-[44px] rounded-sm border px-3 text-xs font-medium transition-colors ${
                  restorativeReturn === "complete-at-veridian"
                    ? "border-brand bg-brand text-brand-fg"
                    : "border-hairline bg-canvas text-ink hover:border-brass"
                }`}
              >
                Complete Care at Veridian
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary">
            Requested Clinical Scope
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {REFERRAL_SCOPES.map((scope) => {
              const checked = selectedScopes.includes(scope);
              return (
                <button
                  key={scope}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => toggleScope(scope)}
                  className={`min-h-[44px] rounded-sm border px-3.5 py-2.5 text-left text-xs transition-colors ${
                    checked
                      ? "border-brand bg-subtle text-ink font-medium ring-1 ring-brand"
                      : "border-hairline bg-canvas text-ink-secondary hover:border-brass"
                  }`}
                >
                  {scope}
                </button>
              );
            })}
          </div>
          {scopeError && (
            <p role="alert" className="text-xs font-medium text-brass">
              {scopeError}
            </p>
          )}
        </div>
      </div>

      {/* Section 3: Radiograph / DICOM Dropzone */}
      <div className="space-y-4 border-t border-hairline pt-8">
        <p className="eyebrow text-brass">
          03 · Radiographs, DICOM &amp; STL Scans (Optional)
        </p>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          className={`flex flex-col items-center justify-center rounded-sm border border-dashed p-8 text-center transition-colors cursor-pointer ${
            dragActive
              ? "border-brass bg-brass-soft"
              : "border-hairline-strong bg-subtle hover:border-brass"
          }`}
        >
          <FileUp className="h-6 w-6 text-brass" />
          <p className="mt-3 text-sm font-medium text-ink">
            Drop PA / Panoramic radiographs, CBCT DICOM (.dcm), or intraoral STL
            files
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Or click to browse local files (illustrative client-side intake UI)
          </p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".dcm,.stl,.pdf,.jpg,.jpeg,.png,.webp,.zip"
            className="hidden"
            onChange={(e) => addFileList(e.target.files)}
          />
        </div>

        {fileError && (
          <p role="alert" className="text-xs font-medium text-brass">
            {fileError}
          </p>
        )}

        {files.length > 0 && (
          <ul className="divide-y divide-hairline rounded-sm border border-hairline bg-canvas">
            {files.map((file, i) => (
              <li
                key={`${file.name}-${i}`}
                className="flex items-center justify-between gap-4 px-4 py-3 text-xs"
              >
                <span className="truncate text-ink font-medium">
                  {file.name}
                </span>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="tabular-nums text-ink-muted">
                    {file.sizeKb} KB
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setFiles((prev) => prev.filter((_, idx) => idx !== i))
                    }
                    aria-label={`Remove ${file.name}`}
                    className="text-ink-muted hover:text-ink transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="space-y-2 pt-2">
          <label
            htmlFor="ref-notes"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
          >
            Tooth Numbers, Medical Alerts &amp; Restorative Notes
          </label>
          <textarea
            id="ref-notes"
            rows={4}
            value={clinicalNotes}
            onChange={(e) => setClinicalNotes(e.target.value)}
            placeholder="Example: Tooth #14 vertical root fracture, intact buccal plate on PA; please place implant and return for custom screw-retained crown."
            className="w-full rounded-sm border border-hairline bg-canvas p-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
        <p className="text-xs text-ink-muted">
          Urgent surgical consults? Call our doctor line directly at (512)
          555-0194.
        </p>
        <button
          type="submit"
          className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-brand px-7 text-xs font-medium uppercase tracking-[0.12em] text-brand-fg hover:bg-brand-hover transition-colors"
        >
          Transmit Clinician Referral
        </button>
      </div>
    </form>
  );
}
