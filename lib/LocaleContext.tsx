"use client";

import React, { createContext, useContext, useEffect, useMemo } from "react";
import { createTranslator, useLocaleDetection } from "@/lib";
import { ILocale, ITranslations } from "@/types";

interface LocaleContextType {
  locale: ILocale;
  t: (key: string) => string;
  tarot: ITranslations["tarot"];
  cardsData: ITranslations["cards"];
  isReady: boolean;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { locale, isReady } = useLocaleDetection();
  const translator = useMemo(
    () => createTranslator(locale as ILocale),
    [locale],
  );

  useEffect(() => {
    if (isReady && typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale, isReady]);

  return (
    <LocaleContext.Provider
      value={{
        locale: locale as ILocale,
        t: translator.t,
        tarot: translator.tarot,
        cardsData: translator.cardsData,
        isReady,
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (context === undefined) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
};
