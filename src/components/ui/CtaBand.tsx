import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

type Props = {
  title?: string;
  text?: string;
};

export function CtaBand({
  title = "Un projet de nettoyage ? Parlons-en.",
  text = "Décrivez votre besoin et recevez un devis clair, rapidement, sans engagement.",
}: Props) {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-white lg:py-24">
      <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="container-x relative flex flex-col items-center gap-8 text-center">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-bold text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-secondary/85">{text}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/devis" variant="accent">
              {siteConfig.brand.ctaPrimary}
            </ButtonLink>
            <ButtonLink
              href={siteConfig.contact.phoneHref}
              variant="secondary"
              className="!bg-white/10 !text-white !ring-white/25 hover:!bg-white/20"
            >
              {siteConfig.contact.phone}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
