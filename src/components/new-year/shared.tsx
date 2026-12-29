import Image from "next/image";
import { IMAGES, cn } from "@/lib/utils";
import { HALLUM_STORY, NEW_YEAR_VOICES } from "@/lib/new-year";

/**
 * Pieces shared by the three New Year landing pages. Each takes a `tone` for
 * the surface it sits on, so the pages keep their own look while the words
 * (all of them Gain's own, from /6-week and /about) live in one place.
 */

type Tone = "ink" | "cream";

/**
 * A highlighter stroke behind a phrase in a title. Flame behind ink type on
 * dark and light surfaces; ink behind paper type where the surface is flame.
 * Needs a line-height of about 1.12 or more when the phrase can wrap.
 */
export function Mark({
  children,
  on = "surface",
}: {
  children: React.ReactNode;
  on?: "surface" | "flame";
}) {
  return (
    <span
      className={cn(
        "px-[0.14em] -mx-[0.06em] box-decoration-clone",
        on === "flame" ? "bg-ink text-paper" : "bg-flame text-ink"
      )}
    >
      {children}
    </span>
  );
}

/**
 * "Sound familiar?" Four things people say before they start, and our answer
 * to each. The wording is the approved copy from /6-week.
 */
export function Voices({ tone }: { tone: Tone }) {
  const dark = tone === "ink";
  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {NEW_YEAR_VOICES.map((v) => (
        <li
          key={v.says}
          className={cn("border-t-2 py-6 md:py-8", dark ? "border-paper/25" : "border-ink")}
        >
          <p
            className={cn(
              "text-[1.4rem] md:text-[1.7rem] font-extrabold leading-[1.2] tracking-[-0.02em] [text-wrap:balance]",
              dark ? "text-paper" : "text-ink"
            )}
          >
            &ldquo;{v.says}&rdquo;
          </p>
          <p
            className={cn(
              "mt-3 max-w-xl text-[1.0625rem] md:text-[1.125rem] leading-[1.6]",
              dark ? "text-paper/80" : "text-ink/80"
            )}
          >
            {v.answer}
          </p>
        </li>
      ))}
    </ul>
  );
}

/**
 * The coach, in his own words. Two photographs (today, and in hospital in
 * 2020) and three verbatim lines from /about. No paraphrase.
 */
export function CoachStory({ tone, heading }: { tone: Tone; heading: React.ReactNode }) {
  const dark = tone === "ink";
  const soft = dark ? "text-paper/75" : "text-ink/75";
  return (
    <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="grid grid-cols-5 items-end gap-3 sm:gap-4">
          <figure className="col-span-3">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink-mid">
              <Image
                src={IMAGES.hallum}
                alt="Hallum Cousins, founder and head coach of Gain Strength Therapy"
                fill
                sizes="(min-width: 1024px) 22vw, 58vw"
                className="object-cover object-[50%_22%]"
              />
            </div>
          </figure>
          <figure className="col-span-2">
            <div className="relative aspect-[3/4] overflow-hidden bg-ink-mid">
              <Image
                src={IMAGES.hallumHospital}
                alt="Hallum in a hospital bed in 2020, after surgery on his knee"
                fill
                sizes="(min-width: 1024px) 15vw, 38vw"
                className="object-cover"
              />
            </div>
            <figcaption className={cn("mt-2 text-[0.875rem] leading-snug", soft)}>
              {HALLUM_STORY.hospitalCaption}
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="lg:col-span-7">
        {heading}
        <blockquote className="mt-7">
          <p
            className={cn(
              "max-w-2xl text-[1.5rem] md:text-[2rem] font-extrabold leading-[1.2] tracking-[-0.02em] [text-wrap:balance]",
              dark ? "text-paper" : "text-ink"
            )}
          >
            &ldquo;{HALLUM_STORY.lead}&rdquo;
          </p>
          <p
            className={cn(
              "mt-6 max-w-2xl text-[1.0625rem] md:text-[1.1875rem] leading-[1.6]",
              dark ? "text-paper/85" : "text-ink/85"
            )}
          >
            &ldquo;{HALLUM_STORY.story}&rdquo;
          </p>
          <p
            className={cn(
              "mt-4 max-w-2xl text-[1.0625rem] md:text-[1.1875rem] leading-[1.6]",
              dark ? "text-paper/85" : "text-ink/85"
            )}
          >
            &ldquo;{HALLUM_STORY.close}&rdquo;
          </p>
        </blockquote>
        <p className={cn("mt-6 text-[1.0625rem] font-bold", dark ? "text-paper" : "text-ink")}>
          Hallum Cousins, founder and head coach
        </p>
        <ul className={cn("mt-2 space-y-1 text-[1rem]", soft)}>
          {HALLUM_STORY.credentials.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
