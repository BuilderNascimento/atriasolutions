import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/ui/CtaBand";
import { BreadcrumbSchema } from "@/components/seo/JsonLd";
import { arrondissements, communes } from "@/lib/locations";

export const metadata: Metadata = {
  title: "Zones d'intervention : ménage à Paris et proche couronne",
  description:
    "Atria Solutions intervient dans Paris et la proche couronne : arrondissements de Paris, Boulogne-Billancourt, Neuilly-sur-Seine, Levallois-Perret, Issy, Vincennes, Montreuil.",
  alternates: { canonical: "/nettoyage" },
};

function Group({
  title,
  items,
}: {
  title: string;
  items: { slug: string; name: string; postalCode: string; tagline: string }[];
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-primary">{title}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((l, i) => (
          <Reveal key={l.slug} delay={i * 0.04}>
            <Link
              href={`/nettoyage/${l.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-secondary/70 bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-card"
            >
              <span className="flex items-center gap-2 font-heading text-lg font-bold text-primary">
                <MapPin className="h-4 w-4 text-accent" strokeWidth={1.75} />
                {l.name}
                <span className="text-xs font-medium text-muted">{l.postalCode}</span>
              </span>
              <span className="mt-2 text-sm leading-relaxed text-muted">{l.tagline}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default function ZonesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Zones d'intervention", url: "/nettoyage" },
        ]}
      />
      <PageHeader
        eyebrow="Zones d'intervention"
        title="Ménage et nettoyage à Paris et en proche couronne"
        description="Choisissez votre arrondissement ou votre commune pour voir comment nous intervenons près de chez vous."
        breadcrumbs={[
          { name: "Accueil", href: "/" },
          { name: "Zones d'intervention", href: "/nettoyage" },
        ]}
      />
      <section className="bg-white py-20 lg:py-24">
        <div className="container-x space-y-14">
          <Group title="Arrondissements de Paris" items={arrondissements} />
          <Group title="Communes de la proche couronne" items={communes} />
          <p className="text-sm text-muted">
            Votre quartier n&apos;apparaît pas ? Nous intervenons dans tous les
            arrondissements de Paris et dans les communes voisines. Appelez-nous
            pour vérifier votre adresse.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
