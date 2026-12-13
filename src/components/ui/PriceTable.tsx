import { getPriceGroup, type PriceGroup } from "@/lib/pricing";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Tableau de prix « à partir de ». N'affiche rien tant que lib/pricing.ts est vide. */
export function PriceTable({ id }: { id: PriceGroup["id"] }) {
  const group = getPriceGroup(id);
  if (!group) return null;

  return (
    <section className="bg-secondary-100 py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Tarifs"
          title={group.title}
          description={group.note}
        />
        <Reveal>
          <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-secondary/70 bg-white shadow-card">
            <ul className="divide-y divide-secondary/60">
              {group.rows.map((row) => (
                <li
                  key={row.label}
                  className="flex items-center justify-between gap-4 px-6 py-5"
                >
                  <span>
                    <span className="block font-bold text-primary">{row.label}</span>
                    {row.detail && (
                      <span className="mt-0.5 block text-sm text-muted">{row.detail}</span>
                    )}
                  </span>
                  <span className="shrink-0 font-heading text-lg font-bold text-accent">
                    {row.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 text-center text-sm text-muted">
            Prix indicatifs. Le devis final dépend de la surface, de l&apos;état du
            logement et de la fréquence.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
