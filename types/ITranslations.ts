import type { ITarotCardsData } from "./ITarotCard";

export interface ITarot {
  fortune: {
    phrases: string[];
  };
  bubble: {
    messages: string[];
  };
  buttons: {
    begin: string;
    draw: string;
    drawing: string;
    reset: string;
    reveal: string;
    exit: string;
  };
  instructions: {
    clickToReveal: string;
    readYourFortune: string;
    revealPrompt: string;
    unlockPrompt: string;
  };
  categories: {
    problem: string;
    prediction: string;
    solution: string;
  };
  loading: string;
  meta: {
    title: string;
    description: string;
  };
  form: {
    title: string;
    subtitle: string;
    required: string;
    fields: {
      firstName: { label: string; placeholder: string };
      lastName: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      phone: { label: string; placeholder: string };
      jobPosition: { label: string; placeholder: string };
      company: { label: string; placeholder: string };
      companyVat: { label: string; placeholder: string };
      area: { label: string; placeholder: string };
      employeeCount: { label: string; placeholder: string };
      marketingConsent: string;
      termsAccepted: string;
      termsLink: string;
      privacyLink: string;
    };
    links: {
      privacyPolicy: string;
      terms: string;
    };
    headers: {
      personal: string;
      company: string;
    };
    errors: {
      required: string;
      invalidEmail: string;
      invalidPhone: string;
      acceptTerms: string;
      submit: string;
      minLengthName: string;
      minLengthLastname: string;
      minLengthJob: string;
      minLengthCompany: string;
      invalidVat: string;
    };
    buttons: {
      submit: string;
      submitting: string;
      open: string;
    };
  };
  results: {
    title: string;
    subtitle: string;
    share: {
      label: string;
      message: string;
      cta: string;
      url: string;
    };
    trends: string;
    restart: string;
  };
}

export interface ITranslations {
  tarot: ITarot;
  cards: ITarotCardsData;
}
