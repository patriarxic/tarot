"use client";

import { useState, useEffect } from "react";
import { LOCALE } from "@/enums";

export function useLocaleDetection() {
  const [locale, setLocale] = useState<string>(LOCALE.EN);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // English-only for now — ignore path/param detection
    setLocale(LOCALE.EN);
    setIsReady(true);
  }, []);

  return { locale, setLocale, isReady };
}
