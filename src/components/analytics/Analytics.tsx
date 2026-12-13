"use client";

import { useEffect } from "react";
import { CONSENT_EVENT, CONSENT_KEY, GA_ID, track } from "@/lib/analytics";

function loadGa() {
  if (!GA_ID || typeof window.gtag === "function") return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js attend l'objet `arguments`, pas un tableau
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { anonymize_ip: true });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function onClick(e: MouseEvent) {
  const link = (e.target as Element | null)?.closest?.("a");
  const href = link?.getAttribute("href") ?? "";
  if (href.startsWith("tel:")) track("click_phone");
  else if (href.includes("wa.me")) track("click_whatsapp");
  else if (href.startsWith("mailto:")) track("click_email");
}

/**
 * Google Analytics 4, chargé uniquement si NEXT_PUBLIC_GA_ID est défini
 * et si le visiteur a accepté les cookies.
 */
export function Analytics() {
  useEffect(() => {
    const consented = () => localStorage.getItem(CONSENT_KEY) === "accepted";
    if (consented()) loadGa();

    const onConsent = () => {
      if (consented()) loadGa();
    };
    window.addEventListener(CONSENT_EVENT, onConsent);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener(CONSENT_EVENT, onConsent);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
