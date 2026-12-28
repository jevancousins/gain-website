import { REVIEWS } from "@/lib/utils";

/**
 * Shared content for the New Year landing page variants under /new-year/*.
 * Each variant is a different design and angle on the same offer (the
 * 6-Week programme, framed for January), so the facts live here once.
 */

export const NEW_YEAR = {
  year: 2027,
  programmeName: "6-Week New Year Programme",
};

/**
 * Lead `source` for a variant. It starts with "6-week" on purpose: /api/lead
 * treats any source with that prefix as a 6-week programme enquiry (programme
 * interest in Notion, programme-specific confirmation email), and the suffix
 * tells Hallum which design the enquiry came from.
 */
export function newYearSource(variant: string) {
  return `6-week-new-year-${variant}`;
}

/** Copy shared by every variant's enquiry form. */
export const NEW_YEAR_FORM = {
  eyebrow: "Step 01 · No commitment",
  title: "Book your free New Year chat.",
  body: "Leave your details and we'll email you a link to book your free consultation, by phone or in person. No more than 30 minutes, no pressure. Prefer a callback? We'll ring you within two working days.",
  submitLabel: "Request your free consultation",
};

export const NEW_YEAR_FAQS = [
  {
    q: "I have never set foot in a gym. Is that a problem?",
    a: "No. This programme was built for exactly that. We start with the basics, at your pace, and there is no fitness test on day one. You do not need to be fit to start. You start to get fit.",
  },
  {
    q: "Won't it be packed in January?",
    a: "Never. Every session is capped at six people, whatever the month. No queues for equipment, no crowded floor, and a coach who is with you the whole time.",
  },
  {
    q: "Is this personal training or a class?",
    a: "Somewhere between the two. You train in a small group of up to six, but everyone works at their own weight and speed with a coach adjusting each exercise for you. You get the attention of personal training with the company of a small group.",
  },
  {
    q: "What if I have an injury or a health condition?",
    a: "Tell us in your consultation. We work with members managing chronic pain, post-surgical recovery, osteoarthritis, osteoporosis, type 2 diabetes and long COVID, and we will be honest about whether we are the right fit. We work alongside your GP or physio, not instead of them.",
  },
  {
    q: "What happens in the free consultation?",
    a: "No more than 30 minutes, by phone or in person if you would like to see the gym first. We ask about your goals, any injury or medical history, and what you have tried before. If we are not the right fit, we will tell you and point you somewhere better.",
  },
  {
    q: "How much does it cost?",
    a: "We cover pricing, how often you train, and payment options in your consultation. No hidden fees. You can pay in full or in instalments.",
  },
  {
    q: "What happens after the six weeks?",
    a: "That is up to you. If you want to keep training, membership is rolling monthly. No contract, no auto-enrolment. We talk through the options at your final session.",
  },
];

/** The six weeks, from first chat to re-test. Mirrors the /6-week timeline. */
export const NEW_YEAR_STAGES = [
  {
    tag: "Before you start",
    title: "Free consultation",
    body: "A call or visit of no more than 30 minutes. We learn your goals, any injury or medical history, and what you want from the six weeks.",
  },
  {
    tag: "Week 1",
    title: "One-to-one induction",
    body: "A 20 to 30 minute session on your own with your coach: a movement assessment, your baseline lift, and your nutrition-basics and at-home mobility guides.",
  },
  {
    tag: "Weeks 1 to 3",
    title: "Foundation",
    body: "Learn the core lifts and groove the movement patterns. Loads stay steady while you build technique and the habit.",
  },
  {
    tag: "Weeks 4 to 6",
    title: "Progressive strength",
    body: "Load climbs week on week, technique sharpens under weight, and we re-test your tracked lift to show the change.",
  },
];

/**
 * Reviews picked for a first-time, gym-wary January visitor. All verbatim
 * Google excerpts from REVIEWS in utils.ts.
 */
const pick = (author: string) => REVIEWS.find((r) => r.author === author)!;
export const NEW_YEAR_REVIEWS = [
  pick("Alistair W."),
  pick("Alan B."),
  pick("Julie F."),
  pick("L T"),
];

const LONDON = "Europe/London";

/**
 * Real calendar dates for "if you start next week". Returns the next Monday
 * strictly after `now` (London time) and the Sunday that closes week six.
 * Nothing here is a fixed cohort date: the programme is rolling-start, so the
 * honest framing is "start the week of X, finish by Y".
 */
export function programmeDates(now: Date = new Date()) {
  // Work in London calendar days, anchored at midday UTC to stay clear of DST.
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: LONDON,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  const today = new Date(Date.UTC(get("year"), get("month") - 1, get("day"), 12));
  const dow = today.getUTCDay(); // 0 Sun … 6 Sat
  const daysToMonday = ((8 - dow) % 7) || 7;
  const start = new Date(today);
  start.setUTCDate(today.getUTCDate() + daysToMonday);
  const weeks = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(start);
    d.setUTCDate(start.getUTCDate() + i * 7);
    return d;
  });
  const end = new Date(start);
  end.setUTCDate(start.getUTCDate() + 6 * 7 - 1);
  return { start, end, weeks };
}

/** "Monday 4 January" / "4 January" / "4 Jan" in en-GB. */
export function formatDate(d: Date, style: "long" | "day-month" | "short" = "day-month") {
  const opts: Intl.DateTimeFormatOptions =
    style === "long"
      ? { weekday: "long", day: "numeric", month: "long" }
      : style === "short"
        ? { day: "numeric", month: "short" }
        : { day: "numeric", month: "long" };
  return new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "UTC" }).format(d);
}
