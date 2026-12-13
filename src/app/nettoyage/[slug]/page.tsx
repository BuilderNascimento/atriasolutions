import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { TrustBadges } from "@/components/ui/TrustBadges";
import { ContactForm } from "@/components/contact/ContactForm";
import {
  BreadcrumbSchema,
  FaqJsonLd,
  ServiceJsonLd,
} from "@/components/seo/JsonLd";
import { getLocation, locations } from "@/lib/locations";
import { processSteps, services } from "@/lib/content";
import { siteConfig } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) return {};
  return {
    title: `Ménage et nettoyage à ${loc.name} (${loc.postalCode})`,
    description: `Ménage, nettoyage d'appartement, de bureaux et rotations Airbnb à ${loc.name} (${loc.postalCode}). Équipe soignée, devis gratuit sous 24 h ouvrées. Atria Solutions.`,
    alternates: { canonical: `/nettoyage/${loc.slug}` },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) notFound();

  const path = `/nettoyage/${loc.slug}`;
  const nearby = loc.nearby
    .map((s) => getLocation(s))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const faq = [
    {
      question: `Intervenez-vous à ${loc.name} ?`,
      answer: `Oui. Atria Solutions intervient à ${loc.name} (${loc.postalCode}) pour le ménage d'appartements et de maisons, le nettoyage de bureaux, les fins de chantier et les rotations Airbnb. Appelez-nous au ${siteConfig.contact.phone} pour confirmer votre adresse.`,
    },
    {
      question: `Comment obtenir un devis de ménage à ${loc.name} ?`,
      answer:
        "Remplissez le formulaire de cette page ou appelez-nous. Indiquez le type de logement ou de local, la surface approximative et la fréquence souhaitée : nous vous répondons sous 24 h ouvrées avec un devis clair, sans engagement.",
    },
    {
      question: `Proposez-vous le ménage Airbnb à ${loc.name} ?`,
      answer:
        "Oui. Nous préparons les logements entre chaque séjour : vérification après départ, ménage complet, linge en option et signalement des anomalies.",
    },
  ];

  const crumbs = [
    { name: "Accueil", href: "/" },
    { name: "Zones d'intervention", href: "/nettoyage" },
    { name: loc.name, href: path },
  ];

  return (
    <>
      <BreadcrumbSchema
        items={crumbs.map((c) => ({ name: c.name, url: c.href }))}
      />
      <FaqJsonLd items={faq} />
      <ServiceJsonLd
        name={`Ménage et nettoyage à ${loc.name}`}
        description={loc.tagline}
        path={path}
        areas={[loc.fullName]}
      />

      <PageHeader
        eyebrow={`${loc.name} · ${loc.postalCode}`}
        title={`Ménage et nettoyage à ${loc.name}`}
        description={loc.tagline}
        breadcrumbs={crumbs}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="text-2xl font-bold text-primary sm:text-3xl">
              Une équipe de nettoyage pour {loc.name}
            </h2>
            <p className="mt-4 leading-relaxed text-muted">{loc.intro}</p>
            <p className="mt-4 leading-relaxed text-muted">{loc.housing}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-secondary/70 bg-secondary-100/50 p-7">
              <h3 className="font-heading text-lg font-bold text-primary">
                Ce que nous faisons le plus souvent ici
              </h3>
              <ul className="mt-5 space-y-3">
                {loc.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm font-medium text-primary">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
                <Link href="/menage-airbnb-paris" className="inline-flex min-h-11 items-center gap-1 text-accent hover:underline">
                  Ménage Airbnb <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/nettoyage-bureaux-paris" className="inline-flex min-h-11 items-center gap-1 text-accent hover:underline">
                  Nettoyage de bureaux <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary-100 py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Services"
            title={`Nos prestations à ${loc.name}`}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.slug} delay={i * 0.05}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="group flex h-full flex-col rounded-2xl bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-primary">{s.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.short}</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Méthode" title="Cinq étapes, simples et claires" />
          <ol className="mt-12 grid gap-4 md:grid-cols-5">
            {processSteps.map((s) => (
              <li key={s.number} className="rounded-2xl border border-secondary/70 p-5">
                <span className="font-heading text-sm font-bold text-accent">{s.number}</span>
                <h3 className="mt-2 font-bold text-primary">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.description}</p>
              </li>
            ))}
          </ol>
          <TrustBadges className="mx-auto mt-12 max-w-4xl" />
        </div>
      </section>

      <FaqList items={faq} title={`Questions sur le ménage à ${loc.name}`} />

      <section className="bg-white pb-6">
        <div className="container-x">
          <p className="text-center text-sm font-medium text-muted">
            Nous intervenons aussi à proximité :
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {nearby.map((n) => (
              <Link
                key={n.slug}
                href={`/nettoyage/${n.slug}`}
                className="inline-flex min-h-11 items-center rounded-full border border-secondary px-5 text-sm font-medium text-primary transition-colors hover:border-accent hover:bg-accent/5"
              >
                Ménage à {n.name}
              </Link>
            ))}
            <Link
              href="/nettoyage"
              className="inline-flex min-h-11 items-center rounded-full px-5 text-sm font-medium text-accent hover:underline"
            >
              Toutes nos zones
            </Link>
          </div>
        </div>
      </section>

      <section id="devis" className="scroll-mt-24 bg-white py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Devis gratuit"
            title={`Votre devis pour ${loc.name}`}
            description="Décrivez votre besoin : nous vous répondons sous 24 h ouvrées, sans engagement."
          />
          <Reveal>
            <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-secondary/70 bg-white p-6 shadow-card sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
