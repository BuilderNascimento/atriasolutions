declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
export const CONSENT_KEY = "atria-cookie-consent";
export const CONSENT_EVENT = "atria-consent";

/** Envoie un évènement GA4 (sans effet si GA n'est pas chargé ou non consenti). */
export function track(event: string, params?: Record<string, string | number>) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", event, params);
}
