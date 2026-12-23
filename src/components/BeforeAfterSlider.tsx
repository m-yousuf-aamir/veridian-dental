"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  diagnosticImage: string;
  definitiveImage: string;
  diagnosticLabel?: string;
  definitiveLabel?: string;
  caseTitle: string;
}

export function BeforeAfterSlider({
  diagnosticImage,
  definitiveImage,
  diagnosticLabel = "Diagnostic Plan",
  definitiveLabel = "Definitive Ceramic",
  caseTitle,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(100, Math.max(0, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 1 : 5;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`Compare ${diagnosticLabel} and ${definitiveLabel} for ${caseTitle}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% ${diagnosticLabel} visible`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="group relative aspect-square w-full select-none overflow-hidden rounded-sm border border-hairline bg-subtle touch-none cursor-ew-resize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
      >
        {/* Right / Base Layer: Definitive Ceramic */}
        <Image
          src={definitiveImage}
          alt={`${caseTitle} — ${definitiveLabel}`}
          fill
          sizes="(max-width: 1024px) 100vw, 48vw"
          draggable={false}
          className="pointer-events-none object-cover"
        />

        {/* Left / Clipped Layer: Diagnostic Plan */}
        <div
          className="pointer-events-none absolute inset-0 will-change-[clip-path]"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          <Image
            src={diagnosticImage}
            alt={`${caseTitle} — ${diagnosticLabel}`}
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            draggable={false}
            className="pointer-events-none object-cover"
          />
        </div>

        {/* Vertical Curtain Divider Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-[1.5px] bg-[#FAF9F6]/90 shadow-[0_0_8px_rgba(0,0,0,0.45)] will-change-transform"
          style={{
            left: `${position}%`,
            transform: "translateX(-50%)",
          }}
        />

        {/* Draggable Center Handle */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF9F6]/80 bg-[#122B2E]/90 text-[#FAF9F6] shadow-lg backdrop-blur-sm transition-transform duration-150 ${
            dragging ? "scale-110 ring-2 ring-[#C5A670]" : "group-hover:scale-105"
          }`}
          style={{ left: `${position}%` }}
        >
          <MoveHorizontal className="h-4 w-4" />
        </div>

        {/* Bottom Labels — tucked in corners with clean separation on narrow viewports */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2">
          <span
            className={`rounded-sm bg-[#0C1618]/80 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-[#FAF9F6] backdrop-blur-sm transition-opacity duration-200 ${
              position < 18 ? "opacity-0" : "opacity-100"
            }`}
          >
            {diagnosticLabel}
          </span>
          <span
            className={`rounded-sm bg-[#0C1618]/80 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-[#FAF9F6] backdrop-blur-sm transition-opacity duration-200 ${
              position > 82 ? "opacity-0" : "opacity-100"
            }`}
          >
            {definitiveLabel}
          </span>
        </div>
      </div>

      {/* Subtle Interactive Hint Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
        <span>
          Drag curtain
          <span className="hidden sm:inline">
            {" "}
            or use Left / Right arrow keys
          </span>
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPosition(100)}
            className="inline-flex min-h-[44px] items-center rounded-sm px-2.5 hover:text-ink underline-offset-4 hover:underline transition-colors"
          >
            Diagnostic
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => setPosition(50)}
            className="inline-flex min-h-[44px] items-center rounded-sm px-2.5 hover:text-ink underline-offset-4 hover:underline transition-colors"
          >
            50%
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => setPosition(0)}
            className="inline-flex min-h-[44px] items-center rounded-sm px-2.5 hover:text-ink underline-offset-4 hover:underline transition-colors"
          >
            Definitive
          </button>
        </div>
      </div>
    </div>
  );
}
