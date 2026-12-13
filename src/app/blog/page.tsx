import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/ui/CtaBand";
import { BreadcrumbSchema } from "@/components/seo/JsonLd";
import { blogPosts, formatPostDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog : conseils ménage, Airbnb et bureaux à Paris",
  description:
    "Checklists, guides et conseils d'Atria Solutions sur le ménage Airbnb, l'entretien de bureaux, les fins de chantier et le nettoyage à Paris.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Blog", url: "/blog" },
        ]}
      />
      <PageHeader
        eyebrow="Blog"
        title="Conseils pour un ménage soigné à Paris"
        description="Checklists, guides pratiques et réponses à vos questions sur le ménage Airbnb, les bureaux et la remise en état."
        breadcrumbs={[
          { name: "Accueil", href: "/" },
          { name: "Blog", href: "/blog" },
        ]}
      />
      <section className="bg-white py-20 lg:py-24">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.05}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-secondary/70 bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  {post.category}
                </span>
                <h2 className="mt-3 font-heading text-xl font-bold leading-snug text-primary">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {post.description}
                </p>
                <span className="mt-5 flex items-center justify-between text-xs text-muted">
                  <span>
                    {formatPostDate(post.date)} · {post.readingMinutes} min
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-accent">
                    Lire <ArrowRight className="h-4 w-4" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
