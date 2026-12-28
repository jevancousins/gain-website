import type { Metadata } from "next";
import Image from "next/image";
import { CTAButton, ScrollLink } from "@/components/cta-button";
import { LeadForm } from "@/components/lead-form";
import { SiteFooter } from "@/components/site-footer";
import { FaqSchema } from "@/components/structured-data";
import { LandingHeader } from "@/components/new-year/landing-header";
import { StickyCta } from "@/components/new-year/sticky-cta";
import { getGoogleRating } from "@/lib/google-rating";
import {
  NEW_YEAR_FAQS,
  NEW_YEAR_FORM,
  NEW_YEAR_STAGES,
  newYearSource,
} from "@/lib/new-year";
import { IMAGES, REVIEWS, SITE, TEAM, cn } from "@/lib/utils";

/**
 * New Year landing page, variant C: "Resolutions worth keeping".
 *
 * Outcome-led and proof-heavy. A light page (Gain in daylight): cream and
 * paper surfaces, ink type, flame as the single accent. The hero is a
 * resolutions list with the tired ones crossed out; the page then gives the
 * three promises from the live Meta ad one section each, in members' words.
 *
 * Flame on cream is too low-contrast for text, so flame only ever appears as a
 * block behind ink type, as a rule, or as a strike-through. Never as text on a
 * light surface.
 */

export const metadata: Metadata = {
  title: "6-Week New Year Programme | Eastbourne",
  description:
    "Starting the gym for the first time in 2027? A 6-week coached strength programme in Eastbourne, in groups of six. Book a free, no-pressure chat.",
  alternates: { canonical: `${SITE.url}/new-year/resolutions` },
  robots: { index: false, follow: false },
};

/**
 * Every quote on this page is a verbatim excerpt of a public Google review in
 * REVIEWS. This throws at render if an excerpt ever drifts from its source, so
 * a paraphrase can never ship under a member's name.
 */
function excerpt(author: string, text: string) {
  const review = REVIEWS.find((r) => r.author === author);
  if (!review || !review.text.includes(text)) {
    throw new Error(`Quote is not a verbatim excerpt of ${author}'s review`);
  }
  return { author, text };
}

const CROSSED_OUT = [
  "Go to the gym five times a week",
  "Up at 5am every day",
  "New year, new me",
];

const RESOLUTIONS = [
  {
    title: "Get stronger for everyday life",
    body: [
      "Members tell us the first thing they notice is not in the gym. It is the stairs, the shopping bags, getting up off the floor, keeping up with the grandchildren.",
      "So that is what we train: lifting, carrying, pushing, getting up and down. The movements everyday life is made of, at a weight that suits you.",
    ],
    quote: excerpt(
      "L T",
      "I've already noticed real progress and am even back doing my previous sports."
    ),
    photo: IMAGES.gymMemberDeadlift,
    alt: "A member lifting a barbell from the floor in the Gain gym, with the GAIN sign on the wall behind her",
    position: "object-[40%_85%]",
    caption: "Lifting from the floor, with the GAIN sign behind.",
  },
  {
    title: "Have more energy",
    body: [
      "It sounds backwards, but members often tell us that training leaves them with more energy, not less.",
      "Sessions are coached and paced for you, and they are varied enough that the time goes quickly. The aim is that you leave feeling better than when you walked in.",
    ],
    quote: excerpt("Julie F.", "The session flies by, and I always leave on a high."),
    photo: IMAGES.gymMemberDumbbellLunge,
    alt: "A member holding a dumbbell at her chest in a lunge on the Gain gym floor",
    position: "object-[40%_70%]",
    caption: "A member mid-session on the gym floor.",
  },
  {
    title: "Feel confident moving again",
    body: [
      "If you have not exercised in years, or an old injury has made you cautious, confidence comes back the same way strength does: a little at a time, with someone beside you who knows what they are doing.",
      "Every exercise has an easier and a harder version. We will find yours, and there is no fitness test on day one.",
    ],
    quote: excerpt(
      "Alistair W.",
      "The sessions feel private, respectful, and genuinely encouraging, which makes taking that first step far less daunting than a typical gym environment."
    ),
    photo: IMAGES.gymHallumBoxStepup,
    alt: "Hallum, in a GAIN t-shirt, steadying a member as she steps up onto a box",
    position: "object-[50%_18%]",
    caption: "Hallum coaching a step-up.",
  },
];

const STICKS = [
  {
    title: "Your sessions are booked.",
    body: "They go in the diary like any other appointment. There is nothing left to decide on a dark January evening.",
  },
  {
    title: "A coach is expecting you.",
    body: "With never more than six people, you are not a face in a crowd. Your coach knows your name, your history and where you got to last time.",
  },
  {
    title: "The same few faces notice.",
    body: "Small groups get to know each other. People ask how your weekend was, and they notice when you are not there.",
  },
];

const FEATURE_QUOTE = excerpt(
  "Alan B.",
  "Over the 6 weeks I gained strength but also confidence."
);
const FEATURE_QUOTE_LEAD = excerpt(
  "Alan B.",
  "If like me you're not a fan of typical gyms, and struggle to know which exercises to do and how, then these sessions are for you."
);

const HALLUM = TEAM[0];

// Same measure and gutters as the header and footer, so every edge lines up.
const wrap = "mx-auto max-w-[86rem] px-5 md:px-10 lg:px-16";
// The brand display style, written as utilities rather than the global
// `.display` class so line-height can be set per heading.
const display = "font-black tracking-[-0.035em] [font-feature-settings:'ss01','ss02']";
const h2 = cn(display, "text-[clamp(2.1rem,4.6vw,3.6rem)] leading-[1.04] [text-wrap:balance]");
const body = "text-[1.0625rem] md:text-[1.125rem] leading-[1.65]";

/** A photograph treated as a print: white border, soft shadow, flame tape. */
function Print({
  src,
  alt,
  position,
  sizes,
  priority,
  className,
}: {
  src: string;
  alt: string;
  position: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative bg-paper p-1.5 sm:p-2.5 shadow-[0_22px_44px_-22px_rgba(10,10,10,0.55)] ring-1 ring-ink/5",
        className
      )}
    >
      <span
        aria-hidden
        className="absolute left-1/2 -top-2.5 h-5 w-16 -translate-x-1/2 -rotate-3 bg-flame/90"
      />
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-mid">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn("object-cover", position)}
        />
      </div>
    </div>
  );
}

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

export default async function ResolutionsLandingPage() {
  const rating = await getGoogleRating();
  const stars = rating.stars.toFixed(1);

  const trust = [
    { top: `${stars} ★ Google`, bottom: `from ${rating.count} member reviews` },
    { top: "Six people, maximum", bottom: "in every session, all year" },
    { top: "MSc-qualified coach", bottom: "a master’s in sport physiology" },
    { top: "No contract", bottom: "rolling monthly if you carry on" },
  ];

  return (
    <div className="bg-cream text-ink">
      <FaqSchema faqs={NEW_YEAR_FAQS} />
      <LandingHeader tone="cream" />

      {/* HERO: the resolutions list */}
      <section className="relative overflow-hidden">
        <div className={cn(wrap, "pt-9 md:pt-12 pb-12 md:pb-16")}>
          <div className="grid lg:grid-cols-12 gap-x-12 gap-y-12 items-center">
            <div className="lg:col-span-7 anim-rise">
              <p className="text-[0.8125rem] md:text-sm font-bold uppercase tracking-[0.16em] text-ink/75">
                <span className="hidden sm:inline">6-Week </span>New Year Programme · Eastbourne
              </p>

              <ul
                aria-label="Resolutions you can cross off"
                className="mt-6 md:mt-7 space-y-1 md:space-y-1.5"
              >
                {CROSSED_OUT.map((line) => (
                  <li key={line}>
                    <del className="text-[1.2rem] sm:text-[1.4rem] md:text-[1.6rem] font-semibold tracking-[-0.01em] text-ink/60 decoration-flame decoration-[3px] md:decoration-4">
                      <span className="sr-only">Crossed out: </span>
                      {line}
                    </del>
                  </li>
                ))}
              </ul>

              <h1
                className={cn(
                  display,
                  "mt-5 md:mt-6 text-[clamp(2.2rem,10.4vw,4.75rem)] lg:text-[clamp(3.4rem,5.6vw,5.25rem)] leading-[1.12]"
                )}
              >
                <span className="block">This year, just</span>{" "}
                <span className="bg-flame px-[0.14em] -mx-[0.06em] box-decoration-clone">
                  get stronger for{" "}
                  <br />
                  everyday life.
                </span>
              </h1>

              <p className="mt-6 md:mt-7 max-w-[42rem] text-[1.125rem] md:text-[1.25rem] leading-[1.55] text-ink/85">
                Starting the gym for the first time in 2027? Our 6-week New
                Year programme is coached strength training in groups of six,
                for people who would rather not join a gym at all.
              </p>

              <div className="mt-7 md:mt-8 flex flex-col sm:flex-row sm:items-center gap-x-8 gap-y-3">
                <CTAButton href="#book" variant="solid-black" className="justify-center sm:justify-start shrink-0 whitespace-nowrap !py-[1.15rem]">
                  Book a free chat
                </CTAButton>
                <ScrollLink
                  href="#six-weeks"
                  className="inline-flex min-h-11 items-center justify-center whitespace-nowrap text-[1.0625rem] font-semibold underline decoration-flame decoration-2 underline-offset-[6px] hover:decoration-ink"
                >
                  See how the six weeks work
                </ScrollLink>
              </div>
            </div>

            {/* Prints: members at the GAIN sign */}
            <figure className="lg:col-span-5 relative">
              <span
                aria-hidden
                className="hidden lg:block absolute -top-24 -right-10 text-[15rem] font-black leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:2px_rgba(10,10,10,0.09)] select-none pointer-events-none"
              >
                2027
              </span>
              <div className="relative grid grid-cols-2 gap-3 sm:gap-5 lg:block lg:aspect-[10/11]">
                <Print
                  src={IMAGES.gainSignTwoFemaleMembers}
                  alt="Two members laughing and pointing up at the GAIN sign on the gym wall"
                  position="object-[50%_42%]"
                  sizes="(min-width: 1024px) 24vw, 46vw"
                  priority
                  className="-rotate-2 lg:absolute lg:left-0 lg:top-0 lg:w-[58%] lg:-rotate-3"
                />
                <Print
                  src={IMAGES.gainSignTwoMembers}
                  alt="Two members standing together beneath the GAIN sign"
                  position="object-[50%_30%]"
                  sizes="(min-width: 1024px) 22vw, 46vw"
                  priority
                  className="rotate-2 mt-5 lg:mt-0 lg:absolute lg:right-0 lg:top-[20%] lg:w-[54%] lg:rotate-3"
                />
                <Print
                  src={IMAGES.gainSignFemaleMember}
                  alt="A member reaching up to touch the GAIN sign"
                  position="object-[25%_30%]"
                  sizes="18vw"
                  className="hidden lg:block lg:absolute lg:left-[9%] lg:bottom-0 lg:w-[40%] lg:rotate-1"
                />
              </div>
              <figcaption className="mt-5 lg:mt-4 text-[0.9375rem] text-ink/70 lg:text-right">
                Members at the GAIN sign, Eastbourne.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Trust row */}
        <div className="border-y border-ink/15 bg-paper/60">
          <dl className={cn(wrap, "grid grid-cols-2 lg:grid-cols-4")}>
            {trust.map((t, i) => (
              <div
                key={t.top}
                className={cn(
                  "py-5 md:py-7 pr-4",
                  i % 2 === 1 && "pl-4 border-l border-ink/15",
                  i >= 2 && "border-t border-ink/15 lg:border-t-0",
                  i === 2 && "lg:pl-6 lg:border-l",
                  i > 0 && "lg:pl-6"
                )}
              >
                <dt className="text-[1.0625rem] md:text-[1.2rem] font-extrabold tracking-[-0.01em] leading-tight">
                  {t.top}
                </dt>
                <dd className="mt-1 text-[0.9375rem] md:text-base text-ink/70 leading-snug">{t.bottom}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Three resolutions worth keeping */}
      <section className="bg-paper">
        <div className={cn(wrap, "py-16 md:py-28")}>
          <div className="max-w-3xl">
            <h2 className={h2}>
              Three resolutions{" "}
              <span className="bg-flame px-[0.14em] -mx-[0.06em] box-decoration-clone">worth keeping.</span>
            </h2>
            <p className={cn(body, "mt-6 text-ink/80 max-w-2xl md:text-[1.25rem]")}>
              No punishing routines and no all-or-nothing targets. These are
              the three things our 6-week programme is built around, in the
              words of the people who train here.
            </p>
          </div>

          <ol className="mt-12 md:mt-20 space-y-16 md:space-y-28">
            {RESOLUTIONS.map((r, i) => (
              <li key={r.title} className="grid lg:grid-cols-12 gap-x-14 gap-y-7 lg:gap-y-0">
                {/* Number and title lead on a phone; on desktop they sit
                    beside the photo, which alternates sides. */}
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
                      display,
                      "mt-5 md:mt-6 text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.06] [text-wrap:balance]"
                    )}
                  >
                    {r.title}
                  </h3>
                </div>

                <figure
                  className={cn(
                    "lg:col-span-5 lg:row-start-1 lg:row-span-2 lg:self-center",
                    i % 2 === 0 ? "lg:col-start-1" : "lg:col-start-8"
                  )}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-ink-mid">
                    <Image
                      src={r.photo}
                      alt={r.alt}
                      fill
                      sizes="(min-width: 1024px) 34vw, 100vw"
                      className={cn("object-cover", r.position)}
                    />
                  </div>
                  <figcaption className="mt-3 text-[0.9375rem] text-ink/70">{r.caption}</figcaption>
                </figure>

                <div
                  className={cn(
                    "lg:col-span-7 lg:row-start-2 lg:self-start lg:mt-5",
                    i % 2 === 0 ? "lg:col-start-6" : "lg:col-start-1"
                  )}
                >
                  <div className={cn(body, "space-y-4 text-ink/80 max-w-[38rem]")}>
                    {r.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  <figure className="mt-8 border-l-4 border-flame pl-5 md:pl-6 max-w-[38rem]">
                    <blockquote className="text-[1.2rem] md:text-[1.4rem] font-semibold leading-[1.4] tracking-[-0.01em]">
                      &ldquo;{r.quote.text}&rdquo;
                    </blockquote>
                    <figcaption className="mt-3 text-base text-ink/70">
                      <span className="font-bold text-ink">{r.quote.author}</span>, Google review
                    </figcaption>
                  </figure>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-14 md:mt-20 flex flex-col sm:flex-row sm:items-center gap-x-8 gap-y-4 border-t border-ink/15 pt-10">
            <CTAButton href="#book" variant="solid-black" className="justify-center sm:justify-start shrink-0 whitespace-nowrap">
              Book a free chat
            </CTAButton>
            <p className="text-[1.0625rem] text-ink/75">
              No more than 30 minutes, by phone or in person. No pressure.
            </p>
          </div>
        </div>
      </section>

      {/* Proof band */}
      <section className="bg-flame text-ink">
        <div className={cn(wrap, "py-14 md:py-20")}>
          <figure className="grid lg:grid-cols-12 gap-x-12 gap-y-8 items-end">
            <div className="lg:col-span-8">
              <Stars className="text-ink" />
              <span className="sr-only">Five star Google review</span>
              <blockquote>
                <p className="mt-5 text-[1.125rem] md:text-[1.3rem] leading-[1.5] font-medium max-w-2xl">
                  &ldquo;{FEATURE_QUOTE_LEAD.text}&rdquo;
                </p>
                <p
                  className={cn(
                    display,
                    "mt-6 text-[clamp(2.1rem,5.2vw,4.25rem)] leading-[1.03] [text-wrap:balance]"
                  )}
                >
                  &ldquo;{FEATURE_QUOTE.text}&rdquo;
                </p>
              </blockquote>
            </div>
            <figcaption className="lg:col-span-4 lg:text-right text-[1.0625rem] leading-snug">
              <span className="block font-extrabold text-xl">{FEATURE_QUOTE.author}</span>
              <span className="block mt-1 text-ink/80">
                Google review. Rated {stars} from {rating.count} reviews.
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Why this one sticks */}
      <section className="bg-ink text-paper">
        <div className={cn(wrap, "py-16 md:py-28")}>
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-12 items-start">
            <div className="lg:col-span-7">
              <h2 className={cn(h2, "text-paper")}>
                Why this one <span className="text-flame">sticks.</span>
              </h2>
              <p className="mt-6 text-[1.3rem] md:text-[1.6rem] leading-[1.35] font-semibold tracking-[-0.01em] text-paper max-w-xl">
                Most resolutions rely on willpower. This one relies on an
                appointment.
              </p>

              <ul className="mt-10 md:mt-12 border-t border-paper/20">
                {STICKS.map((s) => (
                  <li key={s.title} className="border-b border-paper/20 py-6 md:py-7 grid sm:grid-cols-12 gap-x-6 gap-y-2">
                    <h3 className="sm:col-span-5 text-[1.25rem] md:text-[1.35rem] font-extrabold tracking-[-0.015em] leading-tight text-paper">
                      {s.title}
                    </h3>
                    <p className={cn(body, "sm:col-span-7 text-paper/80")}>{s.body}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <CTAButton href="#book" variant="primary" className="w-full sm:w-auto justify-center">
                  Book a free chat
                </CTAButton>
              </div>
            </div>

            <figure className="lg:col-span-5 lg:pt-3">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink-mid">
                <Image
                  src={IMAGES.gainSignGroup}
                  alt="Hallum and four members smiling together beneath the GAIN sign"
                  fill
                  sizes="(min-width: 1024px) 34vw, 100vw"
                  className="object-cover object-[50%_45%]"
                />
              </div>
              <figcaption className="mt-3 text-[0.9375rem] text-paper/70">
                Hallum, our head coach, with four members at the GAIN sign.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* The six weeks */}
      <section id="six-weeks" className="bg-cream scroll-mt-20">
        <div className={cn(wrap, "py-16 md:py-28")}>
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-6 items-end">
            <h2 className={cn(h2, "lg:col-span-6")}>Six weeks, start to finish.</h2>
            <p className={cn(body, "lg:col-span-6 text-ink/80 max-w-xl")}>
              Small-group strength training, never more than six per session,
              with your programme built around your body, your history and
              your goals. Here is how it unfolds.
            </p>
          </div>

          <ol className="mt-12 md:mt-16 grid gap-y-10 md:grid-cols-2 lg:grid-cols-4 md:gap-x-8 lg:gap-x-0">
            {NEW_YEAR_STAGES.map((s, i) => (
              <li
                key={s.title}
                className="relative border-t-2 border-ink pt-6 lg:pr-8"
              >
                <span
                  aria-hidden
                  className="absolute -top-px left-0 h-1.5 w-16 -translate-y-1/2 bg-flame"
                />
                <p className="flex items-center gap-3 text-[0.8125rem] md:text-sm font-bold uppercase tracking-[0.14em] text-ink/75">
                  <span className="inline-flex h-8 w-8 items-center justify-center bg-ink text-paper text-sm font-black tabular-nums tracking-normal">
                    {i + 1}
                  </span>
                  {s.tag}
                </p>
                <h3 className="mt-4 text-[1.5rem] font-extrabold tracking-[-0.02em] leading-tight lg:min-h-[3.75rem]">{s.title}</h3>
                <p className={cn("mt-3 text-[1.0625rem] leading-[1.6] text-ink/80")}>{s.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 md:mt-16 grid md:grid-cols-2 gap-5">
            <p className="bg-paper border border-ink/15 p-6 md:p-8 text-[1.2rem] md:text-[1.35rem] font-semibold leading-[1.4] tracking-[-0.01em]">
              If we are not the right fit, we will tell you and point you
              somewhere better.
            </p>
            <p className="bg-paper border border-ink/15 p-6 md:p-8 text-[1.2rem] md:text-[1.35rem] font-semibold leading-[1.4] tracking-[-0.01em]">
              No contract afterwards. If you want to carry on, membership is
              rolling monthly.
            </p>
          </div>

          <div className="mt-10">
            <CTAButton href="#book" variant="solid-black" className="w-full sm:w-auto justify-center">
              Book a free chat
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Your coach */}
      <section className="bg-paper">
        <div className={cn(wrap, "py-16 md:py-28")}>
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-10 items-center">
            <figure className="lg:col-span-4">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink-mid max-w-[13rem] sm:max-w-[18rem] lg:max-w-none">
                <Image
                  src={IMAGES.hallum}
                  alt="Hallum Cousins, founder and head coach of Gain Strength Therapy"
                  fill
                  sizes="(min-width: 1024px) 28vw, 90vw"
                  className="object-cover object-[50%_22%]"
                />
              </div>
            </figure>
            <div className="lg:col-span-8">
              <h2 className={h2}>Meet your coach.</h2>
              <figure className="mt-8">
                <blockquote className="text-[1.4rem] md:text-[1.9rem] font-semibold leading-[1.3] tracking-[-0.015em] max-w-3xl [text-wrap:pretty]">
                  &ldquo;{HALLUM.bio}&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-[1.0625rem] text-ink/75">
                  <span className="font-bold text-ink">{HALLUM.name}</span>, founder and head coach
                </figcaption>
              </figure>
              <div className={cn(body, "mt-8 space-y-4 text-ink/80 max-w-2xl")}>
                <p>
                  Hallum holds a master&rsquo;s degree in sport physiology. He
                  also knows what starting from scratch feels like: in 2020 he
                  ruptured his ACL and meniscus playing football, had surgery,
                  and had to rebuild his own strength from not being able to
                  walk.
                </p>
                <p>
                  He opened Gain for people who find big gyms intimidating.
                  Our approach is gradual, personalised and pressure-free.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-cream">
        <div className={cn(wrap, "py-16 md:py-28")}>
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-8">
            <div className="lg:col-span-4">
              <h2 className={h2}>Before you book.</h2>
              <p className={cn(body, "mt-5 text-ink/80")}>
                The questions we hear most from people who have never trained
                before.
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t-2 border-ink divide-y divide-ink/15 border-b border-b-ink/15">
                {NEW_YEAR_FAQS.map((f, i) => (
                  <details key={f.q} className="group" open={i === 0}>
                    <summary className="flex min-h-11 cursor-pointer items-start justify-between gap-6 py-5 md:py-6 list-none [&::-webkit-details-marker]:hidden">
                      <span className="text-[1.2rem] md:text-[1.4rem] font-bold tracking-[-0.015em] leading-[1.25]">
                        {f.q}
                      </span>
                      <span
                        aria-hidden
                        className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center bg-ink text-paper text-xl font-bold leading-none"
                      >
                        <span className="transition-transform group-open:rotate-45">+</span>
                      </span>
                    </summary>
                    <p className={cn(body, "pb-6 md:pb-7 pr-12 text-ink/80 max-w-2xl")}>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final form */}
      <section id="book" className="bg-ink text-paper scroll-mt-16">
        <div className={cn(wrap, "py-16 md:py-28 grid lg:grid-cols-12 gap-x-14 gap-y-10 items-start")}>
          <div className="lg:col-span-6">
            <h2 className={cn(display, "text-[clamp(2.4rem,5.6vw,4.6rem)] leading-[1.04] text-paper [text-wrap:balance]")}>
              Make this the one you <span className="text-flame">keep.</span>
            </h2>
            <p className="mt-6 text-[1.125rem] md:text-[1.3rem] leading-[1.55] text-paper/85 max-w-lg">
              It starts with a free chat, by phone or in person. No more than
              30 minutes, and no pressure to sign up.
            </p>
            <ul className={cn(body, "mt-8 space-y-3 text-paper/85 max-w-lg")}>
              {[
                "Every session is capped at six, so we can only take a few new starters at a time.",
                "If we are not the right fit, we will tell you and point you somewhere better.",
                "No contract afterwards.",
              ].map((line) => (
                <li key={line} className="flex gap-3.5">
                  <span aria-hidden className="mt-[0.6em] h-2 w-2 shrink-0 bg-flame" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-9 text-[1.0625rem] text-paper/75">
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
            <LeadForm
              source={newYearSource("resolutions")}
              eyebrow={NEW_YEAR_FORM.eyebrow}
              title={NEW_YEAR_FORM.title}
              body={NEW_YEAR_FORM.body}
              submitLabel={NEW_YEAR_FORM.submitLabel}
            />
          </div>
        </div>
      </section>

      {/* Room at the bottom on phones so the pinned bar never covers the footer's last lines. */}
      <div className="bg-ink-soft pb-20 md:pb-0">
        <SiteFooter landing />
      </div>
      <StickyCta />
    </div>
  );
}
