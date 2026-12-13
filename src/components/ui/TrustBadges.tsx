import { BadgeCheck, FileText, ShieldCheck } from "lucide-react";
import { trust } from "@/lib/trust";

/** Affiche uniquement les informations de confiance renseignées dans lib/trust.ts */
export function TrustBadges({ className = "" }: { className?: string }) {
  const items = [
    trust.insurer
      ? {
          icon: ShieldCheck,
          title: "Assurance RC Pro",
          text: `Couvert par ${trust.insurer}`,
        }
      : null,
    trust.guarantee
      ? { icon: BadgeCheck, title: "Garantie de résultat", text: trust.guarantee }
      : null,
    trust.siret
      ? { icon: FileText, title: "Entreprise déclarée", text: `SIRET ${trust.siret}` }
      : null,
  ].filter((i): i is NonNullable<typeof i> => i !== null);

  if (items.length === 0) return null;

  return (
    <ul className={`grid gap-4 sm:grid-cols-3 ${className}`}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <li
            key={item.title}
            className="flex items-start gap-4 rounded-2xl border border-secondary/70 bg-white p-5 shadow-soft"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Icon className="h-5 w-5" strokeWidth={1.6} />
            </span>
            <span>
              <span className="block font-bold text-primary">{item.title}</span>
              <span className="mt-0.5 block text-sm text-muted">{item.text}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
