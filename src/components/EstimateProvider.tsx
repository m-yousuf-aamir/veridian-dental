"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface SavedEstimate {
  implants: number;
  restorationId: string;
  restorationLabel: string;
  restorationPrice: number;
  comfortId: string;
  comfortLabel: string;
  comfortPrice: number;
  total: number;
  lowRange: number;
  highRange: number;
  savedAt: string;
}

interface EstimateContextValue {
  savedEstimate: SavedEstimate | null;
  saveEstimate: (estimate: SavedEstimate) => void;
  clearEstimate: () => void;
}

const EstimateContext = createContext<EstimateContextValue>({
  savedEstimate: null,
  saveEstimate: () => {},
  clearEstimate: () => {},
});

const STORAGE_KEY = "veridian-saved-estimate-v1";

export function EstimateProvider({ children }: { children: React.ReactNode }) {
  const [savedEstimate, setSavedEstimate] = useState<SavedEstimate | null>(
    null
  );

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedEstimate;
        if (parsed && typeof parsed.total === "number") {
          setSavedEstimate(parsed);
        }
      }
    } catch {
      // Ignore invalid or restricted storage.
    }
  }, []);

  const saveEstimate = (estimate: SavedEstimate) => {
    setSavedEstimate(estimate);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(estimate));
    } catch {
      // Ignore storage write errors.
    }
  };

  const clearEstimate = () => {
    setSavedEstimate(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage write errors.
    }
  };

  return (
    <EstimateContext.Provider
      value={{ savedEstimate, saveEstimate, clearEstimate }}
    >
      {children}
    </EstimateContext.Provider>
  );
}

export function useSavedEstimate() {
  return useContext(EstimateContext);
}
