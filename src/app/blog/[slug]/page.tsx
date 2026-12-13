import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { ArticleJsonLd, BreadcrumbSchema } from "@/components/seo/JsonLd";
import { blogPosts, formatPostDate, getPost } from "@/lib/blog";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const crumbs = [
    { name: "Accueil", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: post.category, href: path },
  ];

  return (
    <>
      <BreadcrumbSchema
        items={crumbs.map((c) => ({ name: c.name, url: c.href }))}
      />
      <ArticleJsonLd
        title={post.title}
        description={post.description}
        path={path}
        date={post.date}
      />
      <PageHeader
        eyebrow={post.category}
        title={post.title}
        description={`${formatPostDate(post.date)} · ${post.readingMinutes} min de lecture`}
        breadcrumbs={crumbs}
      />

      <article className="bg-white py-16 lg:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <p className="text-lg leading-relaxed text-primary">{post.intro}</p>

            {post.sections.map((section) => (
              <section key={section.heading} className="mt-10">
                <h2 className="text-2xl font-bold text-primary">{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="mt-4 leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
                {section.list && (
                  <ul className="mt-4 space-y-2.5">
                    {section.list.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-muted">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="mt-12 rounded-2xl border border-secondary/70 bg-secondary-100/50 p-7">
              <p className="font-heading text-lg font-bold text-primary">
                Besoin d&apos;un coup de main ?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Atria Solutions intervient à Paris et en proche couronne. Devis
                gratuit sous 24 h ouvrées, sans engagement.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={post.cta.href} variant="accent" size="md">
                  {post.cta.label}
                </ButtonLink>
                <ButtonLink href="/devis" variant="secondary" size="md">
                  Demander un devis
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="bg-secondary-100 py-16">
        <div className="container-x">
          <h2 className="text-center text-2xl font-bold text-primary">
            À lire aussi
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="rounded-2xl bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  {r.category}
                </span>
                <span className="mt-2 block font-heading font-bold leading-snug text-primary">
                  {r.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
