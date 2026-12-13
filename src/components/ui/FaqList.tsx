import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Item = { question: string; answer: string };

/** FAQ simple (balises <details>, sans JS) pour les pages SEO. */
export function FaqList({
  items,
  title = "Questions fréquentes",
}: {
  items: Item[];
  title?: string;
}) {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading eyebrow="FAQ" title={title} />
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {items.map((item) => (
            <Reveal key={item.question}>
              <details className="group rounded-2xl border border-secondary/70 bg-white p-5 shadow-soft open:shadow-card">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-primary">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="text-xl text-accent transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{item.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
