import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { CTAButton } from "@/components/ui";
import { LeadForm } from "@/components/lead-form";
import { SiteFooter } from "@/components/site-footer";
import { FaqSchema } from "@/components/structured-data";
import { LandingHeader } from "@/components/new-year/landing-header";
import { StickyCta } from "@/components/new-year/sticky-cta";
import { CoachStory, Mark } from "@/components/new-year/shared";
import { getGoogleRating } from "@/lib/google-rating";
import { IMAGES, SITE, cn } from "@/lib/utils";
import {
  NEW_YEAR,
  NEW_YEAR_FAQS,
  NEW_YEAR_FORM,
  NEW_YEAR_SHORT_REVIEWS,
  NEW_YEAR_STAGES,
  excerpt,
  newYearSource,
} from "@/lib/new-year";

/**
 * New Year landing page, variant B: "Your six weeks start when you do".
 *
 * The angle is certainty without a deadline. A first-time gym-goer's main fear
 * is not knowing what will happen, so the page maps out the six weeks and
 * then answers the practical questions (who is in the room, what to wear,
 * where to park) in the words already on /faqs and /about. The programme has
 * no set start date (people join at different times), so nothing here names a
 * date: the weeks are counted from each person's own first session.
 */

export const metadata: Metadata = {
  title: "6-Week New Year Programme | Eastbourne",
  description:
    "Starting the gym in 2027? Our 6-week New Year programme in Eastbourne is small-group personal training, never more than six per session. Book a free chat.",
  alternates: { canonical: `${SITE.url}/new-year/six-weeks` },
  robots: { index: false, follow: false },
};

const SOURCE = newYearSource("six-weeks");

const WRAP = "mx-auto max-w-[86rem] px-5 md:px-10 lg:px-16";
const LABEL = "text-[0.8125rem] font-bold uppercase tracking-[0.16em]";
// Sub-headings and pull quotes that run to several lines. The site's
// `display-tight` utility fixes line-height at 0.98, which only suits one line.
const HEAD = "font-extrabold tracking-[-0.022em]";

/** The three outcomes promised in the live Meta ad, in the ad's own words. */
const AD_OUTCOMES = [
  "Get stronger for everyday life",
  "Increase your fitness and energy levels",
  "Feel more confident in movement again",
];

/**
 * The practical questions, answered in wording already on /faqs, /about and
 * /contact. Nothing here describes a session we have not documented.
 */
const IN_THE_ROOM = [
  {
    title: "Your first session is one-to-one.",
    body: "A short session on your own with your coach to set your baseline and ease you in, then straight into coached group training.",
  },
  {
    title: "Never more than five other people.",
    body: "Up to six in a session. Enough for atmosphere, few enough that your coach sees every rep.",
  },
  {
    title: "Nothing to keep up with.",
    body: "Everyone follows the same programme structure, but at their own weight and speed.",
  },
  {
    title: "A proper strength gym.",
    body: "Power racks, free weights, cables and more, in a private space rather than a crowded gym floor.",
  },
  {
    title: "Wear what you would for a walk.",
    body: "Trainers, something comfortable. No special kit needed.",
  },
  {
    title: "Dursley Road, Eastbourne.",
    body: "About a 15-minute walk from the railway station. On-street parking only, so arrive a few minutes early.",
  },
];

const ALAN = excerpt(
  "Alan B.",
  "If like me you're not a fan of typical gyms, and struggle to know which exercises to do and how, then these sessions are for you.",
  "Over the 6 weeks I gained strength but also confidence."
);
const ALISTAIR = excerpt(
  "Alistair W.",
  "The sessions feel private, respectful, and genuinely encouraging, which makes taking that first step far less daunting than a typical gym environment."
);

function Shot({
  src,
  alt,
  caption,
  aspect,
  sizes,
  tone = "ink",
  position = "object-center",
}: {
  src: string;
  alt: string;
  caption?: string;
  aspect: string;
  sizes: string;
  tone?: "ink" | "paper";
  position?: string;
}) {
  return (
    <figure>
      <div className={cn("relative overflow-hidden bg-ink-mid", aspect)}>
        <Image src={src} alt={alt} fill sizes={sizes} className={cn("object-cover", position)} />
      </div>
      {caption && (
        <figcaption
          className={cn(
            "mt-3 text-[0.9375rem] leading-snug",
            tone === "ink" ? "text-ink/75" : "text-paper/75"
          )}
        >
          {caption}
        </figcaption>
      )}
    </figure>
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

export default async function SixWeeksPage() {
  const rating = await getGoogleRating();
  const [consultation, induction, foundation, progressive] = NEW_YEAR_STAGES;

  const phases = [
    {
      stage: foundation,
      weeksLabel: "Weeks 1 to 3",
      focus: "Learn the lifts",
      bar: "bg-flame text-ink",
      indexes: [0, 1, 2],
    },
    {
      stage: progressive,
      weeksLabel: "Weeks 4 to 6",
      focus: "Add load",
      bar: "bg-ink text-paper",
      indexes: [3, 4, 5],
    },
  ];
  // The two fixed points in the six weeks, pinned to the week they happen in.
  const milestones: Record<number, string> = { 0: "Induction", 5: "Re-test" };

  const trust = [
    { value: `${rating.stars.toFixed(1)} ★`, label: `from ${rating.count} Google reviews` },
    { value: "Six", label: "people at most in every session" },
    { value: "MSc", label: "qualified coach leading you" },
    { value: "No", label: "contract afterwards" },
  ];

  return (
    <>
      <FaqSchema faqs={NEW_YEAR_FAQS} />
      <LandingHeader tone="flame" />

      {/* ——— HERO: the poster. Ink on flame, the rolling start as the headline. ——— */}
      <section className="bg-flame text-ink">
        <div className={cn(WRAP, "pt-10 md:pt-16 pb-14 md:pb-20 grid lg:grid-cols-12 gap-x-14 gap-y-12 items-start")}>
          <div className="lg:col-span-7">
            <p className={cn(LABEL, "anim-rise d-0")}>
              {NEW_YEAR.programmeName}
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline">Eastbourne</span>
            </p>

            <h1 className="mt-7 md:mt-9 display leading-[1.14]! text-[clamp(1.75rem,8.9vw,5rem)] lg:text-[clamp(3.1rem,5.3vw,5rem)]">
              <span className="block whitespace-nowrap anim-rise d-1">Your six weeks</span>{" "}
              <span className="block whitespace-nowrap anim-rise d-2">
                <Mark on="flame">start when you do.</Mark>
              </span>
            </h1>

            <p className="mt-8 md:mt-9 max-w-xl text-[1.1875rem] md:text-[1.3125rem] leading-[1.5] font-medium text-ink anim-rise d-3">
              Starting the gym in {NEW_YEAR.year}, for the first time or after a
              long break? Our <span className="whitespace-nowrap">6-week</span> New Year programme is
              small-group personal training, never more than six per session.
              There is no start date to miss.
            </p>

            <ul className="mt-7 space-y-3 anim-rise d-4">
              {AD_OUTCOMES.map((o) => (
                <li key={o} className="flex items-start gap-3 text-[1.0625rem] md:text-lg font-semibold leading-snug">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-flame">
                    <Check size={14} strokeWidth={3.5} aria-hidden />
                  </span>
                  {o}
                </li>
              ))}
            </ul>

            <figure className="mt-8 max-w-xl border-l-4 border-ink pl-4 anim-rise d-4">
              <blockquote className="text-[1.0625rem] md:text-[1.125rem] font-semibold leading-[1.45]">
                &ldquo;Over the 6 weeks I gained strength but also confidence.&rdquo;
              </blockquote>
              <figcaption className="mt-1.5 text-[0.9375rem] font-medium text-ink/80">
                Alan B., Google review
              </figcaption>
            </figure>

            {/* On a phone the form sits just below, so offer a jump to it. On
                desktop the form is alongside and the button would be noise. */}
            <div className="mt-8 lg:hidden anim-rise d-5">
              <CTAButton href="#enquire" variant="solid-black" className="w-full justify-center sm:w-auto">
                Book a free chat
              </CTAButton>
            </div>

            <ul className="mt-10 md:mt-12 grid grid-cols-2 sm:grid-cols-4 border-t-2 border-ink anim-rise d-5">
              {trust.map((t, i) => (
                <li
                  key={t.label}
                  className={cn(
                    "py-4 pr-4",
                    i < 2 && "border-b border-ink/30 sm:border-b-0",
                    i % 2 === 1 && "pl-4 border-l border-ink/30",
                    i === 2 && "sm:pl-4 sm:border-l sm:border-ink/30"
                  )}
                >
                  <span className="block display-tight text-[1.75rem] md:text-[2rem] leading-none">{t.value}</span>
                  <span className="mt-2 block text-[0.9375rem] font-medium leading-snug text-ink/85">{t.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside id="enquire" className="lg:col-span-5 scroll-mt-20 anim-rise d-4">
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

      {/* ——— THE PLANNER: six weeks, counted from your own first session ——— */}
      <section className="bg-cream text-ink">
        <div className={cn(WRAP, "py-16 md:py-24")}>
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-5 items-end">
            <h2 className="lg:col-span-7 text-balance display text-[clamp(2.1rem,5vw,3.75rem)] leading-[1.14]!">
              Whenever you start,{" "}
              <span className="block mt-1.5">
                <Mark>here is your six weeks.</Mark>
              </span>
            </h2>
            <p className="lg:col-span-5 text-lg leading-[1.6] text-ink/80">
              People join at different times. Week 1 is simply the week you
              begin.
            </p>
          </div>

          <div className="mt-10 md:mt-14 border-t-2 border-ink">
            {/* The step before week one */}
            <div className="grid md:grid-cols-12 gap-x-8 gap-y-2 py-6 md:py-7 border-b border-ink/25">
              <p className={cn(LABEL, "md:col-span-3 md:pt-1 text-ink/75")}>
                {consultation.tag}
              </p>
              <div className="md:col-span-9">
                <h3 className={cn(HEAD, "text-2xl md:text-[1.75rem] leading-[1.15]")}>{consultation.title}</h3>
                <p className="mt-2 max-w-2xl text-[1.0625rem] leading-[1.6] text-ink/80">{consultation.body}</p>
              </div>
            </div>

            {/* The planner: two phases of three weeks. Stacked on a phone (one
                phase per row of three), side by side as six columns on desktop. */}
            <div className="grid lg:grid-cols-2 gap-y-10 pt-8 md:pt-10">
              {phases.map((p, pi) => (
                <div key={p.weeksLabel} className={cn(pi === 1 && "lg:border-l lg:border-ink/25")}>
                  <div className={cn("flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 md:px-5 py-3.5", p.bar)}>
                    <h3 className={cn(HEAD, "text-xl md:text-2xl leading-[1.15]")}>
                      {p.weeksLabel}: {p.stage.title}
                    </h3>
                    <span className="text-[0.9375rem] font-semibold">{p.focus}</span>
                  </div>

                  <ol className="grid grid-cols-3 border-b border-ink/25 border-x lg:border-x-0">
                    {p.indexes.map((wi, ci) => (
                      <li
                        key={wi}
                        className={cn(
                          "relative px-3 md:px-5 pt-4 pb-5 min-h-[6.75rem] md:min-h-[9.5rem] bg-paper/60",
                          ci > 0 && "border-l border-ink/25"
                        )}
                      >
                        <span className={cn(LABEL, "block text-ink/75")}>Week</span>
                        <span className="mt-1 block display-tight text-[2rem] md:text-[2.75rem] leading-none tabular-nums">
                          {wi + 1}
                        </span>
                        {milestones[wi] && (
                          <span className="mt-3 inline-block bg-ink text-paper px-2 py-1 text-[0.8125rem] font-bold leading-none">
                            {milestones[wi]}
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>

                  <div className={cn("pt-6 space-y-5", pi === 1 ? "lg:pl-8" : "lg:pr-8")}>
                    <p className="text-[1.0625rem] leading-[1.6] text-ink/85">{p.stage.body}</p>
                    {pi === 0 && (
                      <p className="text-[1.0625rem] leading-[1.6] text-ink/85">
                        <strong className="font-bold text-ink">Week 1, {induction.title.toLowerCase()}.</strong>{" "}
                        {induction.body}
                      </p>
                    )}
                    {pi === 1 && (
                      <p className="text-[1.0625rem] leading-[1.6] text-ink/85">
                        <strong className="font-bold text-ink">Week 6, the re-test.</strong>{" "}
                        The lift you set as your baseline in week 1, measured again.
                        Members on the 6-Week typically see strength gains of 20 to
                        50 percent in their tracked lift.
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-9">
            <CTAButton href="#book" variant="solid-black" className="w-full justify-center sm:w-auto">
              Book a free chat
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ——— IN THE ROOM: the practical questions ——— */}
      <section className="bg-ink text-paper">
        <div className={cn(WRAP, "py-16 md:py-24")}>
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-10 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <h2 className="text-balance display text-[clamp(2.1rem,5vw,3.75rem)] leading-[1.14]!">
                What to expect{" "}
                <span className="block">
                  <Mark>in the room.</Mark>
                </span>
              </h2>
              <div className="mt-8">
                <Shot
                  src={IMAGES.gymGroupClass}
                  alt="Hallum coaching four members on mats in the Gain gym"
                  caption="Hallum with four members at the start of a session."
                  aspect="aspect-[4/3]"
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  tone="paper"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid sm:grid-cols-2 gap-x-10 border-t-2 border-flame">
                {IN_THE_ROOM.map((f) => (
                  <li key={f.title} className="py-6 md:py-7 border-b border-ink-line">
                    <h3 className={cn(HEAD, "text-[1.3rem] md:text-[1.45rem] leading-[1.2]")}>{f.title}</h3>
                    <p className="mt-2.5 text-[1.0625rem] leading-[1.6] text-paper/75">{f.body}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <CTAButton href="#book" variant="primary" className="w-full justify-center sm:w-auto">
                  Book a free chat
                </CTAButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ——— REVIEWS ——— */}
      <section className="bg-cream text-ink">
        <div className={cn(WRAP, "py-16 md:py-24")}>
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-10 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-balance display text-[clamp(2.1rem,5vw,3.75rem)] leading-[1.14]!">
                Real members,{" "}
                <span className="block">
                  <Mark>real Eastbourne reviews.</Mark>
                </span>
              </h2>
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-semibold">
                <Stars className="text-ink" />
                {rating.stars.toFixed(1)} from {rating.count} Google reviews
              </p>

              <figure className="mt-10 border-t-2 border-ink pt-8">
                <blockquote>
                  <p className={cn(HEAD, "text-[1.5rem] md:text-[2.1rem] leading-[1.2] text-balance")}>
                    &ldquo;{ALAN.text}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-5 text-[1.0625rem] font-bold">
                  {ALAN.author} <span className="font-medium text-ink/70">· Google review</span>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-5">
              <Shot
                src={IMAGES.gainSignGroup}
                alt="Hallum and four members smiling in front of the GAIN sign"
                caption="Hallum, centre, with four of our members."
                aspect="aspect-[4/3]"
                sizes="(min-width: 1024px) 36vw, 100vw"
              />
            </div>
          </div>

          <div className="mt-12 md:mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
            {[ALISTAIR, ...NEW_YEAR_SHORT_REVIEWS].map((r) => (
              <figure key={r.author} className="border-t border-ink/30 pt-6 flex flex-col">
                <blockquote className="text-[1.0625rem] leading-[1.6] text-ink/90">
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

      {/* ——— YOUR COACH, IN HIS OWN WORDS + TWO PROMISES ——— */}
      <section className="bg-ink text-paper">
        <div className={cn(WRAP, "py-16 md:py-24")}>
          <CoachStory
            tone="ink"
            heading={
              <h2 className="text-balance display text-[clamp(2.1rem,5vw,3.75rem)] leading-[1.14]!">
                Meet <Mark>your coach.</Mark>
              </h2>
            }
          />

          <div className="mt-16 md:mt-24 border-t-2 border-flame pt-10 md:pt-12 grid md:grid-cols-2 gap-x-14 gap-y-10">
            <p className={cn(HEAD, "text-[1.6rem] md:text-[2.1rem] leading-[1.15] text-balance")}>
              If we are not the right fit, we will tell you and point you
              somewhere better.
            </p>
            <div className="md:border-l md:border-ink-line md:pl-14">
              <p className={cn(HEAD, "text-[1.6rem] md:text-[2.1rem] leading-[1.15] text-balance")}>
                No contract afterwards.
              </p>
              <p className="mt-4 text-[1.0625rem] md:text-lg leading-[1.6] text-paper/75">
                If you want to keep training, membership is rolling monthly.
                No auto-enrolment. We talk options at your final session.
              </p>
            </div>
          </div>
          <div className="mt-10">
            <CTAButton href="#book" variant="primary" className="w-full justify-center sm:w-auto">
              Request your free consultation
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ——— FAQs ——— */}
      <section className="bg-cream text-ink">
        <div className={cn(WRAP, "py-16 md:py-24 grid lg:grid-cols-12 gap-x-14 gap-y-8")}>
          <div className="lg:col-span-4">
            <h2 className="text-balance display text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.14]!">
              Before{" "}
              <Mark>you book.</Mark>
            </h2>
          </div>
          <div className="lg:col-span-8">
            <div className="border-t-2 border-ink">
              {NEW_YEAR_FAQS.map((f) => (
                <details key={f.q} className="group border-b border-ink/25">
                  <summary className="flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                    <span className={cn(HEAD, "text-[1.2rem] md:text-[1.5rem] leading-[1.25]")}>{f.q}</span>
                    <span
                      className="display text-3xl leading-none transition-transform group-open:rotate-45 shrink-0"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-6 -mt-1 max-w-2xl text-[1.0625rem] md:text-lg leading-[1.65] text-ink/85">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ——— FINAL FORM ——— */}
      <section id="book" className="bg-flame text-ink scroll-mt-16">
        <div className={cn(WRAP, "py-16 md:py-24 grid lg:grid-cols-12 gap-x-14 gap-y-10 items-start")}>
          <div className="lg:col-span-6">
            <h2 className="text-balance display text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.14]!">
              Your six weeks start{" "}
              <span className="block">
                <Mark on="flame">with a free chat.</Mark>
              </span>
            </h2>
            <p className="mt-7 max-w-md text-[1.1875rem] leading-[1.55] font-medium">
              By phone, or in person if you would like to see the gym first.
            </p>
            <p className="mt-6 text-[1.0625rem] font-medium">
              Rather talk now? Call us on{" "}
              <a
                href={`tel:${SITE.phoneHref}`}
                className="inline-block py-2 font-bold underline decoration-2 underline-offset-4 tabular-nums"
              >
                01323 370022
              </a>
            </p>
          </div>
          <div className="lg:col-span-6">
            <div data-enquiry-form>
              <LeadForm
                source={SOURCE}
                {...NEW_YEAR_FORM}
                className="shadow-[0_28px_60px_-24px_rgba(10,10,10,0.6)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Room at the bottom on phones so the pinned bar never covers the footer's last lines. */}
      <div className="bg-ink-soft pb-20 md:pb-0">
        <SiteFooter landing />
      </div>
      <StickyCta />
    </>
  );
}
