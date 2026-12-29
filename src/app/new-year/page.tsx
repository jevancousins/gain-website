import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { CTAButton } from "@/components/ui";
import { LeadForm } from "@/components/lead-form";
import { SiteFooter } from "@/components/site-footer";
import { FaqSchema } from "@/components/structured-data";
import { LandingHeader } from "@/components/new-year/landing-header";
import { StickyCta } from "@/components/new-year/sticky-cta";
import { Mark } from "@/components/new-year/shared";
import { getGoogleRating } from "@/lib/google-rating";
import { IMAGES, SITE, cn } from "@/lib/utils";
import {
  NEW_YEAR,
  NEW_YEAR_FAQS,
  NEW_YEAR_FORM,
  excerpt,
  newYearSource,
} from "@/lib/new-year";

/**
 * The New Year landing page, built to the structure Hallum asked for after
 * reviewing the three earlier variants:
 *
 *   programme name, headline, sub-heading, button, the ad's three benefits,
 *   one short review; then the benefits in members' words, more reviews, a
 *   few bullets on how we work, questions, and the form.
 *
 * It is about benefits and reviews. It deliberately says nothing about how a
 * session or the six weeks are structured (no phases, no tracked lifts): that
 * is for the consultation, not the landing page.
 */

export const metadata: Metadata = {
  title: "6-Week New Year Programme | Eastbourne",
  description:
    "Starting the gym in 2027? Our 6-week New Year programme in Eastbourne is small-group personal training, never more than six per session. Have a chat with us.",
  alternates: { canonical: `${SITE.url}/new-year` },
  robots: { index: false, follow: false },
};

const SOURCE = newYearSource("main");
const CTA = "Have a chat with us";

const WRAP = "mx-auto max-w-[86rem] px-5 md:px-10 lg:px-16";
const LABEL = "text-[0.8125rem] font-bold uppercase tracking-[0.16em]";
// The brand display style as utilities rather than the global `.display`
// class, so line-height can be set per heading (highlighted titles need room).
const DISPLAY = "font-black tracking-[-0.035em] [font-feature-settings:'ss01','ss02']";
const H2 = cn(DISPLAY, "text-[clamp(2.1rem,4.6vw,3.6rem)] leading-[1.14] [text-wrap:balance]");
const HEAD = "font-extrabold tracking-[-0.022em]";

/** The three benefits promised in the live Meta ad, in the ad's own words. */
const BENEFITS = [
  {
    title: "Get stronger for everyday life",
    quote: excerpt(
      "Felicity W.",
      "I needed to focus on flexibility and mobility to continue my recovery from a hip injury and build greater strength. Having regular sessions tailored specifically to my needs has enabled me to take huge leaps forwards."
    ),
    photo: IMAGES.gymMemberDeadlift,
    alt: "A member lifting a barbell from the floor in the Gain gym, with the GAIN sign on the wall behind her",
    position: "object-[40%_85%]",
  },
  {
    title: "Increase your fitness and energy levels",
    quote: excerpt(
      "Julie F.",
      "At 72, and a professional fitness trainer for over 48 years, I am very hard to please.",
      "The session flies by, and I always leave on a high."
    ),
    photo: IMAGES.gymMemberDumbbellLunge,
    alt: "A member holding a dumbbell at her chest in a lunge on the Gain gym floor",
    position: "object-[40%_70%]",
  },
  {
    title: "Feel more confident in movement again",
    quote: excerpt(
      "L T",
      "After a period of illness, I was looking for some structured support to ease myself back into the gym and rebuild my fitness and strength.",
      "I've already noticed real progress and am even back doing my previous sports."
    ),
    photo: IMAGES.gymHallumBoxStepup,
    alt: "Hallum, in a GAIN t-shirt, steadying a member as she steps up onto a box",
    position: "object-[50%_18%]",
  },
];

/** The short review that sits with the benefits at the top of the page. */
const HERO_REVIEW = excerpt("Alan B.", "Over the 6 weeks I gained strength but also confidence.");

/** The review list. With the three above, every review we have appears once. */
const LEAD_REVIEW = excerpt(
  "Alan B.",
  "If like me you're not a fan of typical gyms, and struggle to know which exercises to do and how, then these sessions are for you."
);
const MORE_REVIEWS = [
  excerpt(
    "Alistair W.",
    "Walking into a gym can be intimidating, especially if you're dealing with health challenges or haven't felt confident about exercising in a while.",
    "The sessions feel private, respectful, and genuinely encouraging, which makes taking that first step far less daunting than a typical gym environment."
  ),
  excerpt(
    "Dan H.",
    "My strength, conditioning and mobility have come on leaps and bounds. Sessions fly by, which is not something I ever expected to say about a workout."
  ),
];

/** How we work, in four short lines. Each is wording already on the site. */
const HOW_WE_WORK = [
  { title: "Small groups.", body: "Never more than six per session." },
  { title: "Coach-led.", body: "A coach with you every step." },
  { title: "At your pace.", body: "We start with the basics and build from there. There is nothing to keep up with." },
  { title: "Start when you are ready.", body: "There is no set start date, and no contract afterwards." },
];

function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5", className)} aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7-6.3-3.8L5.7 21.2l1.7-7L2 9.5l7.1-.6L12 2z" />
        </svg>
      ))}
    </span>
  );
}

export default async function NewYearPage() {
  const rating = await getGoogleRating();
  const stars = rating.stars.toFixed(1);

  return (
    <>
      <FaqSchema faqs={NEW_YEAR_FAQS} />
      <LandingHeader tone="flame" cta={CTA} />

      {/* ——— HERO: programme name, headline, sub-heading, button, benefits, one review ——— */}
      <section className="bg-flame text-ink">
        <div className={cn(WRAP, "pt-7 md:pt-16 pb-12 md:pb-20 grid lg:grid-cols-12 gap-x-14 gap-y-12 items-start")}>
          <div className="lg:col-span-7">
            <p className={cn(LABEL, "anim-rise d-0")}>
              {NEW_YEAR.programmeName}
              <span className="hidden sm:inline"> · Eastbourne</span>
            </p>

            {/* Two phrases, each on its own line or lines. The first is sized
                to fit one line on a phone. */}
            <h1
              className={cn(
                DISPLAY,
                "mt-4 md:mt-8 text-[clamp(1.5rem,7.5vw,4.4rem)] lg:text-[clamp(2.3rem,3.9vw,3.6rem)] leading-[1.16]"
              )}
            >
              <span className="block anim-rise d-1">Stronger in six weeks.</span>{" "}
              <span className="block [text-wrap:balance] anim-rise d-2">
                <Mark on="flame">No gym experience needed.</Mark>
              </span>
            </h1>

            <p className="mt-4 md:mt-8 max-w-xl text-[1.0625rem] md:text-[1.3125rem] leading-[1.5] font-medium anim-rise d-3">
              Starting the gym in {NEW_YEAR.year}, for the first time or after a
              long break? Our <span className="whitespace-nowrap">6-week</span> New Year programme is
              designed to help you.
            </p>

            {/* The button comes before the benefits so it is on screen as soon
                as the page opens on a phone. On desktop the form is alongside. */}
            <div className="mt-5 lg:hidden anim-rise d-3">
              <CTAButton href="#book" variant="solid-black" className="w-full justify-center sm:w-auto">
                {CTA}
              </CTAButton>
            </div>

            <ul className="mt-7 md:mt-8 space-y-3 anim-rise d-4">
              {BENEFITS.map((b) => (
                <li key={b.title} className="flex items-start gap-3 text-[1.0625rem] md:text-lg font-semibold leading-snug">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-flame">
                    <Check size={14} strokeWidth={3.5} aria-hidden />
                  </span>
                  {b.title}
                </li>
              ))}
            </ul>

            <figure className="mt-7 md:mt-8 max-w-xl border-l-4 border-ink pl-4 anim-rise d-4">
              <blockquote className="text-[1.0625rem] md:text-[1.125rem] font-semibold leading-[1.45]">
                &ldquo;{HERO_REVIEW.text}&rdquo;
              </blockquote>
              <figcaption className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem] font-medium text-ink/85">
                <span>{HERO_REVIEW.author}, Google review</span>
                <span className="inline-flex items-center gap-1.5">
                  <Stars className="text-ink" />
                  <span className="sr-only">Rated</span> {stars} from {rating.count} reviews
                </span>
              </figcaption>
            </figure>
          </div>

          <aside className="hidden lg:block lg:col-span-5">
            <div data-enquiry-form>
              <LeadForm
                source={SOURCE}
                {...NEW_YEAR_FORM}
                className="shadow-[0_28px_60px_-24px_rgba(10,10,10,0.6)]"
              />
            </div>
          </aside>
        </div>
      </section>

      {/* ——— THE BENEFITS, IN MEMBERS' WORDS ——— */}
      <section className="bg-cream text-ink">
        <div className={cn(WRAP, "py-14 md:py-24")}>
          <h2 className={cn(H2, "max-w-3xl")}>
            Three resolutions <Mark>worth keeping.</Mark>
          </h2>

          <ol className="mt-10 md:mt-16 space-y-14 md:space-y-24">
            {BENEFITS.map((b, i) => (
              <li key={b.title} className="grid lg:grid-cols-12 gap-x-14 gap-y-6 lg:gap-y-0">
                <div
                  className={cn(
                    "lg:col-span-7 lg:row-start-1 lg:self-end",
                    i % 2 === 0 ? "lg:col-start-6" : "lg:col-start-1"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden
                      className="inline-flex h-12 w-12 md:h-14 md:w-14 shrink-0 items-center justify-center bg-ink text-paper text-xl md:text-2xl font-black tabular-nums"
                    >
                      {i + 1}
                    </span>
                    <span aria-hidden className="h-0.5 flex-1 bg-ink/15" />
                  </div>
                  <h3
                    className={cn(
                      DISPLAY,
                      "mt-5 md:mt-6 text-[clamp(1.75rem,3.4vw,2.85rem)] leading-[1.08] [text-wrap:balance]"
                    )}
                  >
                    {b.title}
                  </h3>
                </div>

                <div
                  className={cn(
                    "relative aspect-[4/5] overflow-hidden bg-ink-mid lg:col-span-5 lg:row-start-1 lg:row-span-2 lg:self-center",
                    i % 2 === 0 ? "lg:col-start-1" : "lg:col-start-8"
                  )}
                >
                  <Image
                    src={b.photo}
                    alt={b.alt}
                    fill
                    sizes="(min-width: 1024px) 34vw, 100vw"
                    className={cn("object-cover", b.position)}
                  />
                </div>

                <figure
                  className={cn(
                    "border-l-4 border-flame pl-5 md:pl-6 max-w-[38rem] lg:col-span-7 lg:row-start-2 lg:self-start lg:mt-6",
                    i % 2 === 0 ? "lg:col-start-6" : "lg:col-start-1"
                  )}
                >
                  <blockquote className="text-[1.2rem] md:text-[1.4rem] font-semibold leading-[1.4] tracking-[-0.01em]">
                    &ldquo;{b.quote.text}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-base text-ink/70">
                    <span className="font-bold text-ink">{b.quote.author}</span>, Google review
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>

          <div className="mt-12 md:mt-20 flex flex-col sm:flex-row sm:items-center gap-x-8 gap-y-4 border-t border-ink/15 pt-9">
            <CTAButton href="#book" variant="solid-black" className="justify-center sm:justify-start shrink-0 whitespace-nowrap">
              {CTA}
            </CTAButton>
            <p className="text-[0.9375rem] text-ink/65">
              Photographs show Gain members in session, not the reviewers quoted.
            </p>
          </div>
        </div>
      </section>

      {/* ——— REVIEWS ——— */}
      <section className="bg-paper text-ink">
        <div className={cn(WRAP, "py-14 md:py-24")}>
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-9 items-start">
            <div className="lg:col-span-7">
              <h2 className={H2}>
                Real members, <Mark>real Eastbourne reviews.</Mark>
              </h2>
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-semibold">
                <Stars className="text-ink" />
                {stars} from {rating.count} Google reviews
              </p>

              <figure className="mt-9 border-t-2 border-ink pt-8">
                <blockquote>
                  <p className={cn(HEAD, "text-[1.5rem] md:text-[2.1rem] leading-[1.2] text-balance")}>
                    &ldquo;{LEAD_REVIEW.text}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-5 text-[1.0625rem] font-bold">
                  {LEAD_REVIEW.author} <span className="font-medium text-ink/70">· Google review</span>
                </figcaption>
              </figure>
            </div>

            <figure className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-mid">
                <Image
                  src={IMAGES.gainSignGroup}
                  alt="Hallum and four members smiling in front of the GAIN sign"
                  fill
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[0.9375rem] leading-snug text-ink/75">
                Hallum, centre, with four of our members.
              </figcaption>
            </figure>
          </div>

          <div className="mt-10 md:mt-14 grid md:grid-cols-2 gap-x-14 gap-y-9">
            {MORE_REVIEWS.map((r) => (
              <figure key={r.author} className="border-t border-ink/30 pt-6">
                <blockquote className="text-[1.0625rem] md:text-[1.125rem] leading-[1.6] text-ink/90">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-[1.0625rem] font-bold">
                  {r.author} <span className="font-medium text-ink/70">· Google review</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ——— HOW WE WORK: four short lines ——— */}
      <section className="bg-ink text-paper">
        <div className={cn(WRAP, "py-14 md:py-24 grid lg:grid-cols-12 gap-x-14 gap-y-9 items-center")}>
          <div className="lg:col-span-6">
            <h2 className={H2}>
              How <Mark>we work.</Mark>
            </h2>
            <ul className="mt-8 md:mt-10 border-t-2 border-flame">
              {HOW_WE_WORK.map((h) => (
                <li key={h.title} className="flex gap-4 border-b border-ink-line py-5">
                  <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-flame text-ink">
                    <Check size={14} strokeWidth={3.5} aria-hidden />
                  </span>
                  <p className="text-[1.125rem] md:text-[1.25rem] leading-[1.45]">
                    <span className="font-extrabold">{h.title}</span>{" "}
                    <span className="text-paper/80">{h.body}</span>
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CTAButton href="#book" variant="primary" className="w-full justify-center sm:w-auto">
                {CTA}
              </CTAButton>
            </div>
          </div>

          <figure className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden bg-ink-mid">
              <Image
                src={IMAGES.gymGroupClass}
                alt="Hallum coaching four members on mats in the Gain gym"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[0.9375rem] leading-snug text-paper/70">
              Hallum with four members at the start of a session.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ——— QUESTIONS ——— */}
      <section className="bg-cream text-ink">
        <div className={cn(WRAP, "py-14 md:py-24 grid lg:grid-cols-12 gap-x-14 gap-y-8")}>
          <div className="lg:col-span-4">
            <h2 className={H2}>
              Before <Mark>you book.</Mark>
            </h2>
          </div>
          <div className="lg:col-span-8 border-t-2 border-ink">
            {NEW_YEAR_FAQS.map((f) => (
              <details key={f.q} className="group border-b border-ink/25">
                <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                  <span className={cn(HEAD, "text-[1.2rem] md:text-[1.4rem] leading-[1.25]")}>{f.q}</span>
                  <span
                    aria-hidden
                    className="mt-0.5 shrink-0 text-[1.75rem] font-black leading-none transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-[1.0625rem] md:text-[1.125rem] leading-[1.65] text-ink/85">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ——— FORM ——— */}
      <section id="book" className="bg-ink text-paper scroll-mt-16">
        <div className={cn(WRAP, "py-14 md:py-24 grid lg:grid-cols-12 gap-x-14 gap-y-9 items-start")}>
          <div className="lg:col-span-6">
            <h2 className={cn(DISPLAY, "text-[clamp(2.4rem,5.6vw,4.4rem)] leading-[1.14] [text-wrap:balance]")}>
              Have a chat <Mark>with us.</Mark>
            </h2>
            <p className="mt-6 max-w-lg text-[1.125rem] md:text-[1.3rem] leading-[1.55] text-paper/85">
              By phone, or in person if you would like to see the gym first.
            </p>
            <p className="mt-7 text-[1.0625rem] text-paper/75">
              Rather talk now? Call us on{" "}
              <a
                href={`tel:${SITE.phoneHref}`}
                className="inline-flex min-h-11 items-center font-bold text-paper underline decoration-flame decoration-2 underline-offset-[6px] tabular-nums"
              >
                01323 370022
              </a>
            </p>
          </div>
          <div className="lg:col-span-6" data-enquiry-form>
            <LeadForm source={SOURCE} {...NEW_YEAR_FORM} className="!bg-ink-soft" />
          </div>
        </div>
      </section>

      {/* Room at the bottom on phones so the pinned bar never covers the footer's last lines. */}
      <div className="bg-ink-soft pb-20 md:pb-0">
        <SiteFooter landing />
      </div>
      <StickyCta label={CTA} />
    </>
  );
}
