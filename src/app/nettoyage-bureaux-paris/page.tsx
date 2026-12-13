import type { Metadata } from "next";
import { ServiceLanding } from "@/components/seo/ServiceLanding";
import { bureauxLanding } from "@/lib/landings";

export const metadata: Metadata = {
  title: bureauxLanding.metaTitle,
  description: bureauxLanding.metaDescription,
  alternates: { canonical: bureauxLanding.path },
};

export default function NettoyageBureauxParisPage() {
  return <ServiceLanding landing={bureauxLanding} />;
}
