"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { SITE, cn } from "@/lib/utils";
import { ScrollLink } from "@/components/cta-button";

/**
 * Mobile-only bar pinned to the bottom of the screen so the enquiry button is
 * always one thumb-tap away. Most paid traffic is on a phone, and the page is
 * long. It appears once the hero has scrolled away and hides again while any
 * enquiry form is on screen, so it never covers the fields being filled in.
 */
export function StickyCta({
  label = "Book a free chat",
  target = "#book",
  formSelector = "[data-enquiry-form]",
}: {
  label?: string;
  target?: string;
  formSelector?: string;
}) {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setFormVisible(visible.size > 0);
    });
    document.querySelectorAll(formSelector).forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [formSelector]);

  const show = pastHero && !formVisible;

  return (
    <div
      className={cn(
        "md:hidden fixed inset-x-0 bottom-0 z-50 border-t border-ink-line bg-ink/95 backdrop-blur-sm px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300",
        show ? "translate-y-0" : "translate-y-full invisible"
      )}
      inert={!show}
    >
      <div className="flex items-stretch gap-3">
        <a
          href={`tel:${SITE.phoneHref}`}
          aria-label={`Call us on ${SITE.phone}`}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-paper/40 text-paper"
        >
          <Phone size={18} />
        </a>
        <ScrollLink
          href={target}
          className="flex-1 inline-flex h-12 items-center justify-center rounded-sm bg-flame text-ink text-[0.82rem] font-bold uppercase tracking-[0.18em]"
        >
          {label}
        </ScrollLink>
      </div>
    </div>
  );
}
