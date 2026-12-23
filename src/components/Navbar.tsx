"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X, ArrowUpRight, Calculator } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useTheme } from "./ThemeProvider";
import { useSavedEstimate } from "./EstimateProvider";
import { STUDIO } from "@/data/veridian";
import { ARCHITECTURAL_EASE } from "./MotionPrimitives";

const NAV_LINKS = [
  { href: "/treatments", label: "Treatments" },
  { href: "/cases", label: "Cases" },
  { href: "/fees", label: "Fees" },
  { href: "/clinicians", label: "Clinicians" },
  { href: "/referrals", label: "Referrals" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, mounted, toggleTheme } = useTheme();
  const { savedEstimate } = useSavedEstimate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMobileOpen(false);
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKeyDown);
      };
    }
    document.body.style.overflow = "";
    return undefined;
  }, [mobileOpen]);

  const isHomeHero = pathname === "/" && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          isHomeHero
            ? "bg-transparent text-[#FAF9F6] border-b border-white/15"
            : "bg-canvas/92 text-ink backdrop-blur-md border-b border-hairline"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Lockup */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass rounded-sm"
            aria-label="Veridian Dental & Implant Studio — Home"
          >
            <BrandMark
              className={`h-7 w-7 transition-transform duration-300 group-hover:scale-105 ${
                isHomeHero ? "text-[#FAF9F6]" : "text-brand"
              }`}
            />
            <div className="flex flex-col leading-none">
              <span className="font-editorial text-[1.2rem] font-medium tracking-[0.04em]">
                VERIDIAN
              </span>
              <span
                className={`mt-0.5 text-[0.62rem] uppercase tracking-[0.2em] ${
                  isHomeHero ? "text-[#FAF9F6]/75" : "text-ink-muted"
                }`}
              >
                Dental &amp; Implant Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href + "/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 text-[0.84rem] tracking-[0.04em] transition-colors ${
                    isHomeHero
                      ? active
                        ? "text-[#FAF9F6]"
                        : "text-[#FAF9F6]/78 hover:text-[#FAF9F6]"
                      : active
                      ? "text-ink font-medium"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{
                        duration: prefersReduced ? 0 : 0.35,
                        ease: ARCHITECTURAL_EASE,
                      }}
                      className={`absolute inset-x-0 -bottom-[1px] h-[1.5px] ${
                        isHomeHero ? "bg-[#C5A670]" : "bg-brass"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            {savedEstimate && (
              <Link
                href="/fees#estimator"
                className={`inline-flex items-center gap-2 rounded-sm border px-3 py-1.5 text-[0.74rem] tabular-nums transition-colors ${
                  isHomeHero
                    ? "border-white/25 bg-white/10 text-[#FAF9F6] hover:bg-white/15"
                    : "border-hairline bg-subtle text-ink hover:border-brass"
                }`}
                title="View your saved illustrative treatment estimate"
              >
                <Calculator className="h-3.5 w-3.5 text-brass" />
                <span>Est. ${savedEstimate.total.toLocaleString()}</span>
              </Link>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted
                  ? theme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                  : "Toggle color theme"
              }
              className={`inline-flex h-10 w-10 items-center justify-center rounded-sm border transition-colors ${
                isHomeHero
                  ? "border-white/25 text-[#FAF9F6] hover:bg-white/10"
                  : "border-hairline text-ink hover:border-hairline-strong hover:bg-subtle"
              }`}
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <Link
              href="/consultation"
              className={`inline-flex h-10 items-center gap-2 rounded-sm px-5 text-[0.8rem] font-medium tracking-[0.06em] uppercase transition-colors ${
                isHomeHero
                  ? "bg-[#FAF9F6] text-[#122B2E] hover:bg-[#F2EFE9]"
                  : "bg-brand text-brand-fg hover:bg-brand-hover"
              }`}
            >
              <span>Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile & Tablet Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/consultation"
              className={`hidden md:inline-flex min-h-[44px] items-center gap-1.5 rounded-sm px-4 text-xs font-medium uppercase tracking-[0.08em] transition-colors ${
                isHomeHero
                  ? "bg-[#FAF9F6] text-[#122B2E] hover:bg-[#F2EFE9]"
                  : "bg-brand text-brand-fg hover:bg-brand-hover"
              }`}
            >
              <span>Book</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted
                  ? theme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                  : "Toggle color theme"
              }
              className={`inline-flex h-11 w-11 items-center justify-center rounded-sm border transition-colors ${
                isHomeHero
                  ? "border-white/25 text-[#FAF9F6]"
                  : "border-hairline text-ink"
              }`}
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-sm border transition-colors ${
                isHomeHero
                  ? "border-white/25 text-[#FAF9F6]"
                  : "border-hairline text-ink"
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-canvas px-6 pt-24 pb-8 lg:hidden"
          >
            <div>
              <p className="eyebrow text-brass mb-6">Navigation</p>
              <nav aria-label="Mobile Navigation" className="divide-y divide-hairline border-y border-hairline">
                {NAV_LINKS.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href + "/"));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[52px] items-center justify-between py-3 font-editorial text-2xl transition-colors ${
                        active ? "text-brand" : "text-ink"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-ink-muted" />
                    </Link>
                  );
                })}
              </nav>

              {savedEstimate && (
                <Link
                  href="/fees#estimator"
                  onClick={() => setMobileOpen(false)}
                  className="mt-5 flex items-center justify-between rounded-sm border border-hairline bg-subtle px-4 py-3 text-sm"
                >
                  <span className="flex items-center gap-2 text-ink-secondary">
                    <Calculator className="h-4 w-4 text-brass" />
                    Saved Estimate
                  </span>
                  <span className="font-medium tabular-nums text-ink">
                    ${savedEstimate.total.toLocaleString()}
                  </span>
                </Link>
              )}

              <div className="mt-6">
                <Link
                  href="/consultation"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-brand px-5 text-sm font-medium uppercase tracking-[0.08em] text-brand-fg"
                >
                  <span>Request Consultation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="mt-10 border-t border-hairline pt-6 text-xs text-ink-muted space-y-1.5">
              <p className="text-ink font-medium">{STUDIO.addressLine1}</p>
              <p>{STUDIO.addressLine2}</p>
              <p>{STUDIO.hours}</p>
              <p className="pt-1">
                <a href={STUDIO.phoneHref} className="text-ink underline underline-offset-4">
                  {STUDIO.phone}
                </a>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
