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

/**
 * FAQs. Every answer is wording already approved on /6-week or /faqs, cut down
 * to what a first-time visitor needs. Nothing here is new copy except the
 * start-date answer, which states the rolling start plainly.
 */
export const NEW_YEAR_FAQS = [
  {
    q: "I have never set foot in a gym. Is that a problem?",
    a: "No. Plenty of our members had never set foot in one either. We start with the basics and build from there. No fitness test on day one.",
  },
  {
    q: "When does the programme start?",
    a: "Whenever you are ready. There is no set start date. People join at different times, so your six weeks begin with your own first session.",
  },
  {
    q: "Will I be the oldest person there?",
    a: "Almost certainly not. Most of our members are somewhere in their 30s to 60s, a mix of still-working and retired.",
  },
  {
    q: "What if I have an injury or a health condition?",
    a: "Tell us in your consultation. We work with members managing chronic pain, post-surgical recovery, osteoarthritis, osteoporosis, type 2 diabetes and long COVID, and we will be honest about whether we are the right fit.",
  },
  {
    q: "How much does it cost?",
    a: "We cover pricing, how often you train, and payment options in your consultation. No hidden fees. You can pay in full or in instalments.",
  },
  {
    q: "What happens after the six weeks?",
    a: "Monthly rolling membership if you want it. No auto-enrolment, no contract. We talk options at your final session.",
  },
];

/**
 * "Sound familiar?" Four things people say to us before they start, each with
 * the answer already used on /6-week. One for each kind of person Gain was
 * built for: the beginner, the person managing a health condition, the person
 * put off by big gyms, and the person just discharged from physio.
 */
export const NEW_YEAR_VOICES = [
  {
    says: "I haven’t exercised in years.",
    answer: "Most of our members hadn’t either. We start with the basics and build from there. No fitness test on day one.",
  },
  {
    says: "I don’t want a big gym.",
    answer: "Six people maximum per session, in a calm private studio. No queues for equipment, no rushing, and a coach with you every step.",
  },
  {
    says: "I’m not sure my body can handle it.",
    answer: "We work with post-surgical recovery, chronic pain, osteoarthritis, osteoporosis, type 2 diabetes and long COVID. Your history shapes your programme, not the other way around.",
  },
  {
    says: "I’ve been discharged from physio but I’m not strong yet.",
    answer: "We pick up where your physio left off. Every programme starts with what they said you can and can’t do.",
  },
];

/**
 * Hallum's story in his own words. Every line is verbatim from /about, so the
 * coach section never paraphrases him.
 */
export const HALLUM_STORY = {
  lead: "I wanted to create a space for people who found big gyms intimidating.",
  story:
    "In 2020, I ruptured my ACL and meniscus playing football. I got surgery one month before the first lockdown, but with no gyms open, I had to rehabilitate completely on my own.",
  close: "That’s what Gain is. A place where someone actually cares whether you get better.",
  credentials: ["MSc Sport Physiology, University of Brighton", "BSc Sports Science, University of Bath"],
  hospitalCaption: "Hallum in 2020, after knee surgery.",
};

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

/**
 * A verbatim quote from a public Google review in REVIEWS. Pass one or more
 * passages; where more than one is given they are joined with an ellipsis to
 * show the cut. Throws at render if a passage ever drifts from its source, so
 * a paraphrase can never ship under a member's name.
 */
export function excerpt(author: string, ...passages: string[]) {
  const review = REVIEWS.find((r) => r.author === author);
  if (!review || passages.some((t) => !review.text.includes(t))) {
    throw new Error(`Quote is not a verbatim excerpt of ${author}'s review`);
  }
  return { author, text: passages.join(" \u2026 ") };
}

/** Short excerpts for review cards, one for each kind of visitor. */
export const NEW_YEAR_SHORT_REVIEWS = [
  excerpt(
    "Julie F.",
    "At 72, and a professional fitness trainer for over 48 years, I am very hard to please.",
    "The session flies by, and I always leave on a high."
  ),
  excerpt(
    "L T",
    "After a period of illness, I was looking for some structured support to ease myself back into the gym and rebuild my fitness and strength.",
    "I've already noticed real progress and am even back doing my previous sports."
  ),
  excerpt(
    "Felicity W.",
    "I needed to focus on flexibility and mobility to continue my recovery from a hip injury and build greater strength. Having regular sessions tailored specifically to my needs has enabled me to take huge leaps forwards."
  ),
];
export const NEW_YEAR_REVIEWS = [
  pick("Alistair W."),
  pick("Alan B."),
  pick("Julie F."),
  pick("L T"),
];
