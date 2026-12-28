import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { CTAButton } from "@/components/ui";
import { LeadForm } from "@/components/lead-form";
import { SiteFooter } from "@/components/site-footer";
import { FaqSchema } from "@/components/structured-data";
import { LandingHeader } from "@/components/new-year/landing-header";
import { StickyCta } from "@/components/new-year/sticky-cta";
import { getGoogleRating } from "@/lib/google-rating";
import { IMAGES, SITE, cn } from "@/lib/utils";
import {
  NEW_YEAR,
  NEW_YEAR_FAQS,
  NEW_YEAR_FORM,
  NEW_YEAR_REVIEWS,
  NEW_YEAR_STAGES,
  formatDate,
  newYearSource,
  programmeDates,
} from "@/lib/new-year";

/**
 * New Year landing page, variant B: "Six weeks from Monday".
 *
 * The angle is certainty. A first-time gym-goer's main fear is not knowing
 * what will happen, so the page puts real calendar dates on the six weeks and
 * walks through the first session step by step. The dates are computed from
 * today (next Monday to the Sunday that closes week six), so the page stays
 * true all January; revalidating hourly keeps them current.
 */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "6-Week New Year Programme | Eastbourne",
  description:
    "Starting the gym for the first time? Our 6-week New Year programme in Eastbourne: coached strength training in groups of six. Book a free consultation.",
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

const FIRST_SESSION = [
  {
    title: "You arrive, and your coach meets you.",
    body: "No working out where to go or what to do. There are never more than five other people in the room, and most of our members started exactly where you are.",
  },
  {
    title: "A warm-up, together.",
    body: "A few simple movements as a group to get everything moving before you lift.",
  },
  {
    title: "The main lifts, at your own weight.",
    body: "Everyone follows the same session at their own weight and speed. Your coach adjusts each exercise for you, so there is nothing to keep up with.",
  },
  {
    title: "A short finisher.",
    body: "Something a little livelier to round the session off, scaled to you like everything else.",
  },
  {
    title: "Done.",
    body: "You leave knowing what you did, how it went, and what the next session holds.",
  },
];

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
  const { start, end, weeks } = programmeDates();
  const weekEnd = (i: number) => new Date(weeks[i].getTime() + 6 * 86_400_000);

  const startDay = formatDate(start); // "4 January"
  const endDay = formatDate(end); // "14 February"

  const [consultation, induction, foundation, progressive] = NEW_YEAR_STAGES;

  const phases = [
    {
      stage: foundation,
      weeksLabel: "Weeks 1 to 3",
      range: `${formatDate(weeks[0], "short")} to ${formatDate(weekEnd(2), "short")}`,
      bar: "bg-flame text-ink",
      indexes: [0, 1, 2],
    },
    {
      stage: progressive,
      weeksLabel: "Weeks 4 to 6",
      range: `${formatDate(weeks[3], "short")} to ${formatDate(end, "short")}`,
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
    { value: "None", label: "no contract to sign" },
  ];

  const [featured, ...otherReviews] = [
    NEW_YEAR_REVIEWS.find((r) => r.author === "Alan B.")!,
    ...NEW_YEAR_REVIEWS.filter((r) => r.author !== "Alan B."),
  ];

  // Set the featured review's opening sentence large and the rest at reading
  // size. Same verbatim words, just two type sizes.
  const cut = featured.text.indexOf(". ") + 1;
  const featuredLead = featured.text.slice(0, cut);
  const featuredRest = featured.text.slice(cut + 1);

  return (
    <>
      <FaqSchema faqs={NEW_YEAR_FAQS} />
      <LandingHeader tone="flame" />

      {/* ——— HERO: the poster. Ink on flame, dates as the headline. ——— */}
      <section className="bg-flame text-ink">
        <div className={cn(WRAP, "pt-10 md:pt-16 pb-14 md:pb-20 grid lg:grid-cols-12 gap-x-14 gap-y-12 items-start")}>
          <div className="lg:col-span-7">
            <p className={cn(LABEL, "anim-rise d-0")}>
              {NEW_YEAR.programmeName}
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline">Eastbourne</span>
            </p>

            <h1 className="mt-7 md:mt-9">
              <span className="block display-italic text-[clamp(1.6rem,6.6vw,2.75rem)] anim-rise d-1">
                Start Monday
              </span>{" "}
              <span className="block display whitespace-nowrap text-[clamp(2.1rem,11.6vw,5rem)] lg:text-[clamp(3.25rem,6vw,5.5rem)] mt-1 anim-rise d-1">
                {startDay}.
              </span>{" "}
              <span className="block display-italic text-[clamp(1.6rem,6.6vw,2.75rem)] mt-5 md:mt-7 anim-rise d-2">
                Stronger by
              </span>{" "}
              <span className="block display whitespace-nowrap text-[clamp(2.1rem,11.6vw,5rem)] lg:text-[clamp(3.25rem,6vw,5.5rem)] mt-1 anim-rise d-2">
                {endDay}.
              </span>
            </h1>

            <p className="mt-8 md:mt-10 max-w-xl text-[1.1875rem] md:text-[1.3125rem] leading-[1.5] font-medium text-ink anim-rise d-3">
              Starting the gym for the first time in {NEW_YEAR.year}? Our{" "}
              <span className="whitespace-nowrap">6-week</span> New Year programme takes complete beginners from a first chat to a
              stronger tracked lift, in coached groups of six.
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

      {/* ——— THE PLANNER: six weeks with real dates ——— */}
      <section className="bg-cream text-ink">
        <div className={cn(WRAP, "py-16 md:py-24")}>
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-5 items-end">
            <h2 className="lg:col-span-7 text-balance display text-[clamp(2.1rem,5vw,3.75rem)] leading-[1]">
              Your six weeks,
              <span className="block display-italic">already in the diary.</span>
            </h2>
            <p className="lg:col-span-5 text-lg leading-[1.6] text-ink/80">
              Here is exactly what happens and when, from your first chat to the
              day we re-test your lift. Nothing to work out for yourself.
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

            {/* The calendar: two phases of three weeks. Stacked on a phone (one
                phase per row of three), side by side as six columns on desktop. */}
            <div className="grid lg:grid-cols-2 gap-y-10 pt-8 md:pt-10">
              {phases.map((p, pi) => (
                <div key={p.weeksLabel} className={cn(pi === 1 && "lg:border-l lg:border-ink/25")}>
                  <div className={cn("flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 md:px-5 py-3.5", p.bar)}>
                    <h3 className={cn(HEAD, "text-xl md:text-2xl leading-[1.15]")}>
                      {p.weeksLabel}: {p.stage.title}
                    </h3>
                    <span className="text-[0.9375rem] font-semibold tabular-nums">{p.range}</span>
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
                        <span className={cn(LABEL, "block text-ink/75")}>Week {wi + 1}</span>
                        <span className="mt-1.5 block display-tight text-xl md:text-[1.9rem] leading-none tabular-nums">
                          {formatDate(weeks[wi], "short")}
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
                        The lift you set as your baseline in week 1, measured again, so
                        you can see the change for yourself.
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-10 md:mt-12 max-w-3xl border-l-4 border-flame pl-5 text-[1.0625rem] leading-[1.6] text-ink/85">
            The programme is rolling-start, so these are your dates if you begin
            next week. Start a week later and everything moves on a week.
          </p>

          <div className="mt-9">
            <CTAButton href="#book" variant="solid-black" className="w-full justify-center sm:w-auto">
              Book a free chat
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ——— YOUR FIRST SESSION ——— */}
      <section className="bg-ink text-paper">
        <div className={cn(WRAP, "py-16 md:py-24")}>
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-10 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <h2 className="text-balance display text-[clamp(2.1rem,5vw,3.75rem)] leading-[1]">
                Your first session,
                <span className="block display-italic text-flame">step by step.</span>
              </h2>
              <p className="mt-6 text-lg leading-[1.6] text-paper/80 max-w-md">
                Not knowing what will happen is what stops most people walking
                through the door. So here it is, start to finish.
              </p>
              <div className="mt-8">
                <Shot
                  src={IMAGES.gymStretching}
                  alt="Hallum and an older member smiling as they warm up side by side"
                  caption="Hallum warming up with one of our members."
                  aspect="aspect-[4/3]"
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  tone="paper"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="border-t-2 border-flame">
                {FIRST_SESSION.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[3rem_1fr] md:grid-cols-[5.5rem_1fr] gap-x-3 py-6 md:py-8 border-b border-ink-line">
                    <span className="display text-[2.5rem] md:text-6xl text-flame tabular-nums" aria-hidden>
                      {i + 1}
                    </span>
                    <div>
                      <h3 className={cn(HEAD, "text-[1.4rem] md:text-[1.75rem] leading-[1.15]")}>{s.title}</h3>
                      <p className="mt-2.5 text-[1.0625rem] md:text-lg leading-[1.6] text-paper/75 max-w-xl">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-8 bg-ink-mid border-l-4 border-flame px-5 py-4 text-[1.0625rem] md:text-lg leading-[1.55] text-paper/90">
                <strong className="font-bold text-paper">What to bring:</strong>{" "}
                comfortable clothes and trainers. That is all.
              </p>

              <div className="mt-9">
                <CTAButton href="#book" variant="primary" className="w-full justify-center sm:w-auto">
                  Book a free chat
                </CTAButton>
              </div>
            </div>
          </div>

          <div className="mt-14 md:mt-20 grid grid-cols-2 gap-3 md:gap-5">
            <Shot
              src={IMAGES.gymGroupClass}
              alt="Hallum coaching four members through a warm-up on mats"
              caption="A warm-up together, before the lifting starts."
              aspect="aspect-[4/5] md:aspect-[16/10]"
              sizes="(min-width: 768px) 45vw, 50vw"
              tone="paper"
            />
            <Shot
              src={IMAGES.gymMemberDumbbellLunge}
              alt="A member in her sixties holding a dumbbell at her chest in a lunge"
              caption="The main lifts, at your own weight."
              aspect="aspect-[4/5] md:aspect-[16/10]"
              sizes="(min-width: 768px) 45vw, 50vw"
              tone="paper"
              position="object-[50%_35%]"
            />
          </div>
        </div>
      </section>

      {/* ——— REVIEWS ——— */}
      <section className="bg-cream text-ink">
        <div className={cn(WRAP, "py-16 md:py-24")}>
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-10 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-balance display text-[clamp(2.1rem,5vw,3.75rem)] leading-[1]">
                From people who
                <span className="block display-italic">felt the same way.</span>
              </h2>
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-semibold">
                <Stars className="text-flame-deep" />
                {rating.stars.toFixed(1)} from {rating.count} Google reviews
              </p>

              <figure className="mt-10 border-t-2 border-ink pt-8">
                <blockquote>
                  <p className={cn(HEAD, "text-[1.6rem] md:text-[2.25rem] leading-[1.18] text-balance")}>
                    &ldquo;{featuredLead}
                  </p>
                  <p className="mt-5 max-w-2xl text-lg md:text-xl leading-[1.6] text-ink/90">
                    {featuredRest}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-5 text-[1.0625rem] font-bold">
                  {featured.author} <span className="font-medium text-ink/70">· Google review</span>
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

          <div className="mt-12 md:mt-16 grid md:grid-cols-3 gap-x-10 gap-y-10">
            {otherReviews.map((r) => (
              <figure key={r.author} className="border-t border-ink/30 pt-6 flex flex-col">
                <blockquote className="text-[1.0625rem] md:text-lg leading-[1.6] text-ink/90">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-[1.0625rem] font-bold">
                  {r.author} <span className="font-medium text-ink/70">· Google review</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-12">
            <CTAButton href="#book" variant="solid-black" className="w-full justify-center sm:w-auto">
              Book a free chat
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ——— YOUR COACH + TWO PROMISES ——— */}
      <section className="bg-ink text-paper">
        <div className={cn(WRAP, "py-16 md:py-24")}>
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-10 items-center">
            <div className="lg:col-span-5">
              <Shot
                src={IMAGES.hallum}
                alt="Hallum Cousins, founder and head coach of Gain Strength Therapy"
                aspect="aspect-[4/5]"
                sizes="(min-width: 1024px) 36vw, 100vw"
                tone="paper"
              />
            </div>
            <div className="lg:col-span-7">
              <p className={cn(LABEL, "text-flame")}>Your coach</p>
              <h2 className="mt-4 text-balance display text-[clamp(2.1rem,5vw,3.75rem)] leading-[1]">
                Hallum Cousins,
                <span className="block display-italic text-flame">MSc Sport Physiology.</span>
              </h2>
              <div className="mt-7 space-y-5 text-[1.0625rem] md:text-lg leading-[1.65] text-paper/80 max-w-2xl">
                <p>
                  Your sessions are led by Hallum, our founder and head coach. In
                  2020 he ruptured his ACL and meniscus playing football, and had
                  to rebuild his strength from scratch during lockdown. He knows
                  what starting from zero feels like.
                </p>
                <p>
                  Later, working as a personal trainer in a commercial gym, he saw
                  how lost people felt there. So we built the opposite: a small,
                  private studio where the approach is gradual, personalised and
                  pressure-free.
                </p>
              </div>
              <blockquote className={cn(HEAD, "mt-8 border-l-4 border-flame pl-5 text-[1.35rem] md:text-[1.6rem] leading-[1.25] max-w-2xl")}>
                &ldquo;I wanted to create a space for people who found big gyms
                intimidating.&rdquo;
              </blockquote>
              <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[1.0625rem] font-semibold text-paper/90">
                <li>MSc Sport Physiology</li>
                <li>BSc Sports Science</li>
                <li>Qualified personal trainer</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 md:mt-24 border-t-2 border-flame pt-10 md:pt-12">
            <h2 className={cn(LABEL, "text-flame")}>Two promises before you book</h2>
            <div className="mt-7 grid md:grid-cols-2 gap-x-14 gap-y-10">
              <div>
                <p className={cn(HEAD, "text-[1.6rem] md:text-[2.1rem] leading-[1.15] text-balance")}>
                  If we are not the right fit, we will tell you and point you
                  somewhere better.
                </p>
                <p className="mt-4 text-[1.0625rem] md:text-lg leading-[1.6] text-paper/75">
                  Your consultation is a conversation about what you need. It is
                  free, and there is no obligation to join.
                </p>
              </div>
              <div className="md:border-l md:border-ink-line md:pl-14">
                <p className={cn(HEAD, "text-[1.6rem] md:text-[2.1rem] leading-[1.15] text-balance")}>
                  No contract after the six weeks.
                </p>
                <p className="mt-4 text-[1.0625rem] md:text-lg leading-[1.6] text-paper/75">
                  If you want to carry on, membership is rolling monthly, with no
                  auto-enrolment. If you do not, you stop. We talk it through at
                  your final session.
                </p>
              </div>
            </div>
            <div className="mt-10">
              <CTAButton href="#book" variant="primary" className="w-full justify-center sm:w-auto">
                Request your free consultation
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* ——— FAQs ——— */}
      <section className="bg-cream text-ink">
        <div className={cn(WRAP, "py-16 md:py-24 grid lg:grid-cols-12 gap-x-14 gap-y-8")}>
          <div className="lg:col-span-4">
            <h2 className="text-balance display text-[clamp(2.1rem,5vw,3.5rem)] leading-[1]">
              Questions people ask
              <span className="block display-italic">before they book.</span>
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
            <h2 className="text-balance display text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.98]">
              Your six weeks could start
              <span className="block display-italic">Monday {startDay.replace(" ", "\u00a0")}.</span>
            </h2>
            <p className="mt-7 max-w-md text-[1.1875rem] leading-[1.55] font-medium">
              It begins with a free chat. No more than 30 minutes, by phone or in
              person, and no pressure. Every session is capped at six people, so
              we only take on a few new starters at a time.
            </p>
            <p className="mt-6 text-[1.0625rem] font-medium">
              Prefer to talk first? Call us on{" "}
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
