import { LOCALE } from "@/enums";
import { ILocale, ITranslations, ITarotCardsData } from "@/types";
import enTarot from "@/locales/en/tarot.json";
import enCards from "@/locales/en/cards.json";

export type TarotITranslations = typeof enTarot;
export type CardsData = typeof enCards;

const translationRegistry: Record<string, ITranslations> = {
  [LOCALE.EN]: {
    tarot: enTarot,
    cards: enCards as unknown as ITarotCardsData,
  },
};

export function getITranslations(locale: ILocale): ITranslations {
  return translationRegistry[locale] || translationRegistry[LOCALE.EN];
}

export function hasITranslations(locale: string): boolean {
  return locale in translationRegistry;
}

export function getNamespace<K extends keyof ITranslations>(
  locale: ILocale,
  namespace: K
): ITranslations[K] {
  const ITranslations = getITranslations(locale);
  return ITranslations[namespace];
}

export function createTranslator(locale: ILocale) {
  const ITranslations = getITranslations(locale);

  /**
   * Get a translation by key path
   * Example: t('buttons.draw') or t('fortune.phrases.0')
   */
  const t = (key: string): string => {
    const keys = key.split(".");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let value: any = ITranslations.tarot;

    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }

    return typeof value === "string" ? value : key;
  };

  return {
    t,
    locale,
    tarot: ITranslations.tarot,
    cardsData: ITranslations.cards,
    ITranslations,
  };
}

export async function loadITranslations(
  locale: ILocale
): Promise<ITranslations> {
  return getITranslations(locale);
}
