import Image from "next/image";
import Link from "next/link";
import { Check, MapPin } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { PriceTable } from "@/components/ui/PriceTable";
import { TrustBadges } from "@/components/ui/TrustBadges";
import { ContactForm } from "@/components/contact/ContactForm";
import {
  BreadcrumbSchema,
  FaqJsonLd,
  ServiceJsonLd,
} from "@/components/seo/JsonLd";
import { locations } from "@/lib/locations";
import { siteConfig } from "@/lib/site";
import type { Landing } from "@/lib/landings";

export function ServiceLanding({ landing }: { landing: Landing }) {
  const crumbs = [
    { name: "Accueil", href: "/" },
    { name: landing.serviceName, href: landing.path },
  ];

  return (
    <>
      <BreadcrumbSchema
        items={crumbs.map((c) => ({ name: c.name, url: c.href }))}
      />
      <FaqJsonLd items={landing.faq} />
      <ServiceJsonLd
        name={landing.serviceName}
        description={landing.metaDescription}
        path={landing.path}
        areas={["Paris", "Hauts-de-Seine", "Seine-Saint-Denis", "Val-de-Marne"]}
      />

      <PageHeader
        eyebrow={landing.eyebrow}
        title={landing.h1}
        description={landing.lead}
        breadcrumbs={crumbs}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="text-2xl font-bold text-primary sm:text-3xl">
              {landing.problem.title}
            </h2>
            {landing.problem.text.map((p) => (
              <p key={p} className="mt-4 leading-relaxed text-muted">
                {p}
              </p>
            ))}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#devis" variant="accent">
                {siteConfig.brand.ctaPrimary}
              </ButtonLink>
              <ButtonLink href={siteConfig.contact.phoneHref} variant="secondary">
                {siteConfig.contact.phone}
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
              <Image
                src={landing.image}
                alt={landing.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary-100 py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Prestation" title={landing.included.title} />
          <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
            {landing.included.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-white p-5 text-sm font-medium text-primary shadow-soft"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Méthode" title={landing.stepsTitle} />
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {landing.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <li className="h-full rounded-2xl border border-secondary/70 bg-white p-6 shadow-soft">
                  <span className="font-heading text-sm font-bold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-primary">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <PriceTable id={landing.priceGroup} />

      <section className="bg-secondary-100 py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Pour qui" title="Une prestation adaptée à votre activité" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {landing.audiences.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl bg-white p-6 shadow-soft">
                  <h3 className="text-lg font-bold text-primary">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <TrustBadges className="mx-auto mt-12 max-w-4xl" />
        </div>
      </section>

      <FaqList items={landing.faq} />

      <section className="bg-white pb-6">
        <div className="container-x">
          <SectionHeading
            eyebrow="Zones"
            title="Où intervenons-nous ?"
            description="Paris et la proche couronne. Choisissez votre quartier ou votre commune."
          />
          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {locations.map((l) => (
              <Link
                key={l.slug}
                href={`/nettoyage/${l.slug}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-secondary bg-white px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-accent hover:bg-accent/5"
              >
                <MapPin className="h-4 w-4 text-accent" strokeWidth={1.75} />
                {l.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="devis" className="scroll-mt-24 bg-white py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Devis gratuit"
            title="Recevez votre devis sous 24 h ouvrées"
            description="Décrivez votre besoin. Nous vous répondons avec une proposition claire, sans engagement."
          />
          <Reveal>
            <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-secondary/70 bg-white p-6 shadow-card sm:p-8">
              <ContactForm defaultService={landing.defaultService} />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
