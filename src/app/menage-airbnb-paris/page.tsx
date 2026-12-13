import type { Metadata } from "next";
import { ServiceLanding } from "@/components/seo/ServiceLanding";
import { airbnbLanding } from "@/lib/landings";

export const metadata: Metadata = {
  title: airbnbLanding.metaTitle,
  description: airbnbLanding.metaDescription,
  alternates: { canonical: airbnbLanding.path },
};

export default function MenageAirbnbParisPage() {
  return <ServiceLanding landing={airbnbLanding} />;
}
