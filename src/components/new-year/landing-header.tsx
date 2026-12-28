import Image from "next/image";
import { Phone } from "lucide-react";
import { IMAGES, SITE, cn } from "@/lib/utils";
import { ScrollLink } from "@/components/cta-button";

/**
 * Slim header for the New Year landing pages: logo, a tap-to-call number and
 * one button. No links to other pages, so the only way forward is to enquire.
 * `tone` matches the surface the header sits on.
 */
export function LandingHeader({
  tone = "ink",
  cta = "Book a free chat",
  target = "#book",
}: {
  tone?: "ink" | "flame" | "cream";
  cta?: string;
  target?: string;
}) {
  const surface = {
    ink: "bg-ink/95 border-ink-line text-paper",
    flame: "bg-flame border-ink/15 text-ink",
    cream: "bg-cream/95 border-ink/10 text-ink",
  }[tone];
  const logo = { ink: IMAGES.logo, flame: IMAGES.logoOnFlame, cream: IMAGES.logoLight }[tone];
  const button =
    tone === "ink"
      ? "bg-flame text-ink hover:bg-flame-deep"
      : tone === "flame"
        ? "bg-ink text-paper hover:bg-ink-mid"
        : "bg-ink text-paper hover:bg-flame hover:text-ink";

  return (
    <header className={cn("sticky top-0 z-40 backdrop-blur-sm border-b", surface)}>
      <div className="mx-auto max-w-[86rem] px-5 md:px-10 lg:px-16 h-16 md:h-[72px] flex items-center justify-between gap-4">
        <span className="relative h-9 w-[5.6rem] md:h-10 md:w-[6.25rem] shrink-0">
          <Image
            src={logo}
            alt="Gain Strength Therapy"
            fill
            priority
            sizes="(min-width: 768px) 100px, 90px"
            className="object-contain object-left"
          />
        </span>
        <div className="flex items-center gap-4 md:gap-7">
          <a
            href={`tel:${SITE.phoneHref}`}
            className="hidden sm:inline-flex items-center gap-2 text-[0.95rem] font-semibold tabular-nums hover:underline underline-offset-4"
          >
            <Phone size={15} aria-hidden /> 01323 370022
          </a>
          <ScrollLink
            href={target}
            className={cn(
              "inline-flex items-center rounded-sm px-4 sm:px-5 py-2.5 text-[0.74rem] sm:text-[0.78rem] font-bold uppercase tracking-[0.16em] transition-colors",
              button
            )}
          >
            {cta}
          </ScrollLink>
        </div>
      </div>
    </header>
  );
}
