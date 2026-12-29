import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import { CTAButton, ScrollLink } from "@/components/ui";
import { LeadForm } from "@/components/lead-form";
import { SiteFooter } from "@/components/site-footer";
import { FaqSchema } from "@/components/structured-data";
import { LandingHeader } from "@/components/new-year/landing-header";
import { StickyCta } from "@/components/new-year/sticky-cta";
import { CoachStory, Mark, Voices } from "@/components/new-year/shared";
import { getGoogleRating } from "@/lib/google-rating";
import { IMAGES, SITE } from "@/lib/utils";
import {
  NEW_YEAR_FAQS,
  NEW_YEAR_FORM,
  NEW_YEAR_REVIEWS,
  NEW_YEAR_SHORT_REVIEWS,
  NEW_YEAR_STAGES,
  newYearSource,
} from "@/lib/new-year";

/**
 * New Year landing page, variant A: "No new you required".
 *
 * Identity-led. The visitor has clicked an ad about starting the gym in 2027,
 * and the page's argument is that they do not have to become a different
 * person to do it. Its core is "Sound familiar?": four things people say to us
 * before they start, with the answers already used on /6-week. Dark hero, the
 * closest of the three variants to the existing brand.
 */

const VARIANT = "no-new-you";

export const metadata: Metadata = {
  title: "6-Week New Year Programme | Eastbourne",
  description:
    "Starting the gym in 2027? Our 6-week New Year programme in Eastbourne is small-group personal training, never more than six per session. Book a free chat.",
  alternates: { canonical: `${SITE.url}/new-year/${VARIANT}` },
  robots: { index: false, follow: false },
};

function Stars({ size = 16 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-flame" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7-6.3-3.8L5.7 21.2l1.7-7L2 9.5l7.1-.6L12 2z" />
        </svg>
      ))}
    </span>
  );
}

const container = "mx-auto max-w-[86rem] px-5 md:px-10 lg:px-16";
// Heavy, tight-tracked text for anything that can wrap. (.display-tight fixes
// its own line-height at 0.98, which is too tight past one line.)
const tight = "font-extrabold tracking-[-0.025em]";
const body = "text-pretty text-[1.0625rem] md:text-[1.125rem] leading-[1.65] text-paper/80";

export default async function NoNewYouPage() {
  const rating = await getGoogleRating();
  // Alistair's review leads the reviews section, whole. The first sentence of
  // Alan's sits with the hero photograph.
  const leadReview = NEW_YEAR_REVIEWS.find((r) => r.author === "Alistair W.")!;
  const alan = NEW_YEAR_REVIEWS.find((r) => r.author === "Alan B.")!;
  const heroQuote = alan.text.split(". ")[0] + ".";

  return (
    <>
      <FaqSchema faqs={NEW_YEAR_FAQS} />
      <LandingHeader tone="ink" />

      {/* ——— HERO ——— */}
      <section className="relative overflow-hidden bg-ink">
        {/* Outlined year, set behind everything as a quiet backdrop */}
        <span
          aria-hidden
          className="display pointer-events-none select-none absolute top-[4.25rem] right-[-0.05em] text-[clamp(9.5rem,26vw,24rem)] leading-none text-transparent md:-top-[0.04em]"
          style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.07)" }}
        >
          2027
        </span>
        {/* Warm glow behind the photograph */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 82% 62%, rgba(252,131,44,0.16) 0%, rgba(252,131,44,0) 70%)",
          }}
        />

        <div
          className={`${container} relative grid items-center gap-10 pt-10 pb-14 md:pt-16 md:pb-20 lg:grid-cols-12 lg:gap-14 lg:pt-20 lg:pb-24`}
        >
          <div className="lg:col-span-7">
            <p className="anim-rise d-0 text-[0.8125rem] font-bold uppercase tracking-[0.16em] text-flame">
              6-Week New Year Programme
              <span className="whitespace-nowrap"> · Eastbourne</span>
            </p>
            <h1
              className="display mt-5 text-[clamp(3rem,8.2vw,6.4rem)] text-paper md:mt-7"
              style={{ lineHeight: 1.1 }}
            >
              <span className="anim-rise d-1 block">New year.</span>{" "}
              <span className="anim-rise d-2 block">
                <Mark>No new you</Mark>
              </span>{" "}
              <span className="anim-rise d-3 block">required.</span>
            </h1>
            <p className="anim-rise d-4 lede mt-7 max-w-[34rem] text-pretty text-[1.1875rem] text-paper/85 md:mt-9 md:text-[1.375rem]">
              Starting the gym in 2027, for the first time or after a long
              break? Our <span className="whitespace-nowrap">6-week</span> New
              Year programme is small-group personal training, never more than
              six per session, built around your body, your history and your
              goals.
            </p>

            <div className="anim-rise d-5 mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7 md:mt-10">
              <CTAButton href="#book" variant="primary" className="justify-center px-7 py-[1.125rem] text-[0.875rem]">
                Book a free chat
              </CTAButton>
              <ScrollLink
                href="#six-weeks"
                className="inline-flex min-h-11 items-center justify-center text-[1.0625rem] font-semibold text-paper underline decoration-flame decoration-2 underline-offset-[6px] hover:text-flame"
              >
                See how the six weeks work
              </ScrollLink>
            </div>

            {/* Trust row */}
            <dl className="anim-rise d-6 mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-paper/15 pt-7 md:mt-12 md:grid-cols-4 md:gap-x-8">
              <div>
                <dt className="flex items-center gap-2">
                  <span className="display-tight text-[1.75rem] leading-none text-paper tabular-nums">
                    {rating.stars.toFixed(1)}
                  </span>
                  <Stars size={15} />
                </dt>
                <dd className="mt-2 text-[0.9375rem] leading-snug text-paper/75">
                  from {rating.count} Google reviews
                </dd>
              </div>
              <div>
                <dt className="display-tight text-[1.75rem] leading-none text-paper">Six</dt>
                <dd className="mt-2 text-[0.9375rem] leading-snug text-paper/75">
                  people at most, every session
                </dd>
              </div>
              <div>
                <dt className="display-tight text-[1.75rem] leading-none text-paper">MSc</dt>
                <dd className="mt-2 text-[0.9375rem] leading-snug text-paper/75">
                  qualified coach
                </dd>
              </div>
              <div>
                <dt className="display-tight text-[1.75rem] leading-none text-paper">No</dt>
                <dd className="mt-2 text-[0.9375rem] leading-snug text-paper/75">
                  contract afterwards
                </dd>
              </div>
            </dl>
          </div>

          {/* Photograph with a member's own words over it */}
          <figure className="anim-rise d-4 relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink-mid">
              <Image
                src={IMAGES.gainSignGroup}
                alt="Hallum and four members, most of them in their sixties, standing together and smiling under the GAIN sign in the gym"
                fill
                priority
                sizes="(min-width: 1024px) 36vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 hidden h-[45%] bg-gradient-to-t from-ink via-ink/75 to-transparent xl:block"
              />
            </div>
            <figcaption className="mt-5 xl:absolute xl:inset-x-0 xl:bottom-0 xl:mt-0 xl:p-7">
              <blockquote className="border-l-2 border-flame pl-4">
                <p className="text-pretty text-[1.125rem] font-semibold leading-snug text-paper xl:text-[1.1875rem]">
                  &ldquo;{heroQuote}&rdquo;
                </p>
                <footer className="mt-2 text-[0.9375rem] text-paper/80">
                  {alan.author}, member, on Google
                </footer>
              </blockquote>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ——— SOUND FAMILIAR? ——— */}
      <section className="bg-cream text-ink">
        <div className={`${container} py-16 md:py-24`}>
          <div className="grid items-end gap-x-14 gap-y-5 lg:grid-cols-12">
            <h2
              className="display text-[clamp(2.4rem,5.4vw,4.25rem)] lg:col-span-6"
              style={{ lineHeight: 1.14 }}
            >
              Sound <Mark>familiar?</Mark>
            </h2>
            <p className="text-[1.1875rem] font-medium leading-[1.5] text-ink/85 md:text-[1.3125rem] lg:col-span-6">
              Built for people most gyms were not built for.
            </p>
          </div>

          <div className="mt-10 md:mt-14">
            <Voices tone="cream" />
          </div>

          <div className="mt-8 md:mt-10">
            <CTAButton href="#book" variant="solid-black" className="w-full justify-center sm:w-auto">
              Tell us about you
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ——— REVIEWS ——— */}
      <section className="bg-ink-soft border-y border-ink-line">
        <div className={`${container} py-16 md:py-24`}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2
                className="display text-balance text-[clamp(2.25rem,5vw,4rem)] text-paper"
                style={{ lineHeight: 1.14 }}
              >
                Same you. <Mark>Just stronger.</Mark>
              </h2>
              <figure className="mt-9">
                <blockquote className="text-pretty text-[1.375rem] font-bold leading-[1.32] tracking-[-0.015em] text-paper md:text-[2rem] md:leading-[1.25]">
                  &ldquo;{leadReview.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4 text-[1.0625rem] text-paper/80">
                  <Stars />
                  <span>
                    <span className="font-semibold text-paper">{leadReview.author}</span>, on Google
                  </span>
                </figcaption>
              </figure>
            </div>
            <div className="lg:col-span-5 lg:self-center">
              <a
                href={rating.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border border-paper/20 p-6 transition-colors hover:border-flame md:p-7"
              >
                <span className="flex items-baseline gap-3">
                  <span className="display text-[3.5rem] leading-none text-paper tabular-nums">
                    {rating.stars.toFixed(1)}
                  </span>
                  <Stars size={20} />
                </span>
                <span className="mt-3 block text-[1.0625rem] leading-relaxed text-paper/80">
                  from {rating.count} Google reviews.{" "}
                  <span className="font-semibold text-paper underline decoration-flame decoration-2 underline-offset-4 group-hover:text-flame">
                    Read them on Google
                  </span>
                </span>
              </a>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3">
            {NEW_YEAR_SHORT_REVIEWS.map((r) => (
              <figure key={r.author} className="flex h-full flex-col border-t-2 border-flame bg-ink p-6 md:p-7">
                <Stars size={14} />
                <blockquote className="mt-4 text-[1.0625rem] leading-[1.6] text-paper/85">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-auto pt-5 text-[1rem] font-semibold text-paper">
                  {r.author}
                  <span className="font-normal text-paper/70">, on Google</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 md:mt-12">
            <CTAButton href="#book" variant="primary" className="w-full justify-center sm:w-auto">
              Book a free chat
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ——— THE SIX WEEKS ——— */}
      <section id="six-weeks" className="bg-ink scroll-mt-20">
        <div className={`${container} py-16 md:py-24`}>
          <div className="max-w-3xl">
            <h2
              className="display text-balance text-[clamp(2.25rem,5vw,4rem)] text-paper"
              style={{ lineHeight: 1.14 }}
            >
              Six weeks, <Mark>in two clear phases.</Mark>
            </h2>
            <p className={`${body} mt-6 max-w-2xl`}>
              Your first session is one-to-one with your coach, so you never
              walk into a group cold. There is no set start date.
            </p>
          </div>

          <ol className="relative mt-12 md:mt-16 md:grid md:grid-cols-4 md:gap-8">
            {/* Connector: vertical on mobile, horizontal on desktop */}
            <span
              aria-hidden
              className="absolute left-[1.3125rem] top-3 bottom-3 w-0.5 bg-flame/30 md:left-[2.5%] md:right-[2.5%] md:top-[1.3125rem] md:bottom-auto md:h-0.5 md:w-auto"
            />
            {NEW_YEAR_STAGES.map((s, i) => (
              <li key={s.title} className="relative flex gap-5 pb-10 last:pb-0 md:block md:pb-0">
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-flame bg-ink text-[1.0625rem] font-extrabold text-flame tabular-nums">
                  {i + 1}
                </span>
                <div className="md:mt-6">
                  <p className="text-[0.8125rem] font-bold uppercase tracking-[0.14em] text-flame">
                    {s.tag}
                  </p>
                  <h3 className={`${tight} mt-2 text-[1.5rem] leading-[1.15] text-paper`}>
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[1.0625rem] leading-[1.6] text-paper/80">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 md:mt-14">
            <CTAButton href="#book" variant="primary" className="w-full justify-center sm:w-auto">
              Start with a free chat
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ——— YOUR COACH, IN HIS OWN WORDS ——— */}
      <section className="bg-ink-soft border-y border-ink-line">
        <div className={`${container} py-16 md:py-24`}>
          <CoachStory
            tone="ink"
            heading={
              <h2
                className="display text-balance text-[clamp(2.25rem,5vw,4rem)] text-paper"
                style={{ lineHeight: 1.14 }}
              >
                He has started <Mark>from scratch, too.</Mark>
              </h2>
            }
          />
        </div>
      </section>

      {/* ——— FAQS ——— */}
      <section className="bg-cream text-ink">
        <div className={`${container} grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-4">
            <h2
              className="display text-[clamp(2.25rem,3.6vw,3.1rem)]"
              style={{ lineHeight: 1.14 }}
            >
              Questions <Mark>we hear.</Mark>
            </h2>
          </div>
          <div className="lg:col-span-8">
            <div className="border-t-2 border-ink">
              {NEW_YEAR_FAQS.map((f) => (
                <details key={f.q} className="group border-b border-ink/25">
                  <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-6 py-5 md:py-6 [&::-webkit-details-marker]:hidden">
                    <span className={`${tight} text-[1.25rem] leading-[1.25] md:text-[1.5rem]`}>
                      {f.q}
                    </span>
                    <span
                      aria-hidden
                      className="display mt-0.5 shrink-0 text-[1.75rem] leading-none transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 text-pretty text-[1.0625rem] leading-[1.65] text-ink/85 md:pb-7 md:text-[1.125rem]">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ——— FINAL FORM ——— */}
      <section id="book" className="relative overflow-hidden bg-ink-soft border-t border-ink-line scroll-mt-16">
        <span
          aria-hidden
          className="display pointer-events-none select-none absolute -bottom-[0.14em] left-[-0.04em] text-[clamp(9rem,26vw,24rem)] leading-none text-transparent"
          style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.06)" }}
        >
          2027
        </span>
        <div className={`${container} relative grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-10`}>
          {/* On a phone the form comes straight after the heading, so the
              sticky button never drops a visitor above a wall of text. */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1">
            <h2
              className="display text-[clamp(2.5rem,5.2vw,4.5rem)] text-paper"
              style={{ lineHeight: 1.14 }}
            >
              <span className="block">Start 2027</span>{" "}
              <span className="block">
                <Mark>with a free chat.</Mark>
              </span>
            </h2>
            <p className="mt-7 max-w-xl text-pretty text-[1.25rem] font-semibold leading-[1.4] tracking-[-0.01em] text-paper md:text-[1.4rem]">
              If we are not the right fit, we will tell you and point you
              somewhere better.
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1" data-enquiry-form>
            <LeadForm
              source={newYearSource(VARIANT)}
              eyebrow={NEW_YEAR_FORM.eyebrow}
              title={NEW_YEAR_FORM.title}
              body={NEW_YEAR_FORM.body}
              submitLabel={NEW_YEAR_FORM.submitLabel}
              className="!bg-ink"
            />
          </div>

          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2">
            <p className="text-[1.0625rem] text-paper/80">
              Rather talk now?{" "}
              <a
                href={`tel:${SITE.phoneHref}`}
                className="inline-flex min-h-11 items-center gap-2 font-bold text-paper underline decoration-flame decoration-2 underline-offset-[6px] hover:text-flame tabular-nums"
              >
                <Phone size={16} aria-hidden /> 01323 370022
              </a>
            </p>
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
