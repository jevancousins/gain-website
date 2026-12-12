import type { OnboardingMember } from "@/lib/notion-members";
import type { MembershipSummary } from "@/lib/teamup-memberships";
import {
  DRIP_MAX_LATE_DAYS,
  DRIP_MAX_SENDABLE_INDEX,
  DRIP_MIN_SENDABLE_INDEX,
  DRIP_SCHEDULE_DAYS,
} from "@/lib/onboarding-emails";

/**
 * Which sequence email (1-5) is due for a member, and what to do with it.
 *
 * Lives here rather than in the cron route so it can be exercised directly:
 * the interesting cases are dated (a member whose training starts a week after
 * their billing does) and cannot be reached by calling the endpoint today. The
 * mid-programme planner `planEmail6` already sits in @/lib for the same reason.
 */

/** Whole days from a YYYY-MM-DD to another, both read as calendar dates (UTC noon). */
export function daysBetweenYmd(from: string, to: string): number {
  const a = Date.parse(`${from}T12:00:00Z`);
  const b = Date.parse(`${to}T12:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.round((b - a) / 86_400_000);
}

/**
 * The one drip email due for a member on this run, or null.
 *
 * At most ONE email per member per run, always the lowest unsent index that is
 * due. A member recovering from a gap therefore catches up at one email a day
 * rather than receiving the whole sequence in a single burst.
 *
 * `action` is "send" normally, "mark_unattended" when the step requires the
 * member to have trained and they have had no group session
 * DRIP_MAX_WAIT_FOR_FIRST_SESSION_DAYS after their billing anchor (before that the
 * step simply waits and no plan is returned at all, so a member whose training
 * start lags their membership start keeps the email rather than losing it),
 * "mark_stale" when the email is more
 * than DRIP_MAX_LATE_DAYS past due, or "mark_retired" for a step below
 * DRIP_MIN_SENDABLE_INDEX that another system now owns (email 1, the welcome,
 * which TeamUp sends at purchase). In both mark_* cases the flag is ticked
 * without sending, so the member moves on through the sequence instead of
 * getting stale or duplicate mail, and the index is also recorded in
 * ONBOARDING_SKIPPED_EMAILS, so "we sent this" and "we deliberately did not"
 * never look the same in Notion afterwards.
 */
export type DripPlan = {
  email: string;
  firstName: string;
  pageId: string;
  emailIndex: number;
  dueDay: number;
  /** What the schedule is measured from, and why. */
  anchorDate: string;
  anchorSource:
    | "programme_start"
    | "upcoming_programme_start"
    | "membership_start"
    | "joined"
    | "first_group_session";
  daysSinceAnchor: number;
  action: "send" | "mark_stale" | "mark_retired" | "mark_unattended";
};

/**
 * Emails whose copy asserts the member has already trained, and which must
 * therefore be checked against attendance rather than sent on a date alone.
 *
 * Email 4 asks "How's the first week going?". Sent on day 7 regardless, it
 * asks that of someone who may never have walked in, which is both wrong and
 * aimed at exactly the member you least want to misjudge. Found 12 Aug 2026 in
 * the trigger audit that followed the induction-prep fault, which was the same
 * mistake in a worse form: an email describing an event the system had not
 * checked had happened.
 *
 * The test is a group session ON OR AFTER the drip anchor, not merely "has ever
 * attended", so a returning member's history from a previous programme cannot
 * satisfy it. The cron reads attendance live from TeamUp each run.
 *
 * Email 3 (the mobility guide) was excluded from this set on 12 Aug 2026 on the
 * grounds that it "offers a resource and claims nothing". That was wrong, and
 * nobody checked it against the live copy, which opens "Now that you have had
 * your induction and your first session", says "Try it on a rest day this week",
 * and closes "I can tweak the routine based on what we found at your induction".
 * Three unverified assertions, so by the rule below it always belonged here. It
 * went out on 15 Aug 2026 to Melanie Beard, five days into a membership she had
 * not started training on, telling her to use it between sessions she had not had.
 *
 * The rule to keep: a date trigger is only wrong when the copy asserts a fact the
 * system has not verified, and whether it does is settled by READING THE TEMPLATE
 * rather than by recalling what the email is for. The copy lives in
 * "AI for SMBs/onboarding-flow/onboarding-emails.md".
 */
export const REQUIRES_ATTENDANCE = new Set([3, 4]);

/**
 * The date the sequence is measured from: the member's programme start where they
 * have one (including a programme that has not begun yet), then the start of any
 * other membership they hold, and only then the Notion Joined date.
 *
 * Joined records the day they BOUGHT, which is not the day they START. Karen
 * Marshall bought on 26 Jul 2026 to start on 10 Aug; anchored to the purchase she
 * would have been asked how her first week went a fortnight before her first
 * session.
 *
 * The `membership_start` step exists because the two programme fields above are
 * gated on programmeLengthDays(), which only recognises "6 week" and "12 week".
 * Every other membership fell straight through to Joined and inherited exactly the
 * purchase-vs-start bug the programme anchor was added to fix: Lisa Gillette bought
 * the 30-Day Strength Programme on 19 Jul 2026 to start on 4 Aug, and on day 5 of
 * her programme the sequence read as 21 days old, so emails 1-3 were past
 * DRIP_MAX_LATE_DAYS and were skipped without ever being sent.
 *
 * Only members with no membership row at all now fall back to Joined.
 *
 * NOTE: every anchor here is a BILLING date. The attendance-gated steps are
 * re-timed from the first group session on or after it: see planDripEmail.
 */
export function dripAnchor(
  m: OnboardingMember,
  summary: MembershipSummary | null,
): { date: string; source: Exclude<DripPlan["anchorSource"], "first_group_session"> } | null {
  if (summary?.programme?.startDate) {
    return { date: summary.programme.startDate, source: "programme_start" };
  }
  if (summary?.upcomingProgrammeStart) {
    return { date: summary.upcomingProgrammeStart, source: "upcoming_programme_start" };
  }
  if (summary?.membershipStart) {
    return { date: summary.membershipStart, source: "membership_start" };
  }
  return m.joined ? { date: m.joined, source: "joined" } : null;
}

/**
 * How long after the billing anchor an attendance-gated step waits for the
 * member's first group session before it is written off as unattended. Six
 * weeks, the length of the programme: members often pay weeks before they start,
 * and a shorter wait would close the mobility guide and the week-1 check-in
 * before their first class.
 */
export const DRIP_MAX_WAIT_FOR_FIRST_SESSION_DAYS = 42;

/**
 * What is known about the member's training. `firstGroupSession` is the first
 * group class on or after their billing anchor, or null if they have not had one.
 * `known: false` means the live attendance read failed, so gated steps hold.
 */
export type TrainingStart = { known: boolean; firstGroupSession: (anchorDate: string) => string | null };

export function planDripEmail(
  m: OnboardingMember,
  summary: MembershipSummary | null,
  todayYmd: string,
  dripStartDate: string,
  training: TrainingStart,
): DripPlan | null {
  if (!m.joined || m.joined < dripStartDate) return null;
  const anchor = dripAnchor(m, summary);
  if (!anchor) return null;
  const daysSinceAnchor = daysBetweenYmd(anchor.date, todayYmd);
  if (daysSinceAnchor < 0) return null; // programme has not started; nothing due yet

  for (let i = 1; i <= DRIP_MAX_SENDABLE_INDEX; i += 1) {
    if (m.sent[i - 1]) continue;
    const dueDay = DRIP_SCHEDULE_DAYS[i];
    if (dueDay == null) return null;
    const base = {
      email: m.email,
      firstName: m.firstName,
      pageId: m.pageId,
      emailIndex: i,
      dueDay,
    };

    // Attendance-gated steps are timed from the member's FIRST GROUP SESSION, not
    // from the billing date. Hallum, 10 Nov 2026: members who paid weeks ahead and
    // started training the week before were already being told they were halfway,
    // because every anchor above is the day they bought. The copy of emails 3 and 4
    // ("Now that you have had your induction and your first session", "How's the
    // first week going?") describes the first week of training, so that is the
    // clock. The 1-to-1 induction does not start it: Hallum asked for "their first
    // booked group session".
    if (REQUIRES_ATTENDANCE.has(i)) {
      if (!training.known) return null; // attendance read failed: hold, retry tomorrow
      const first = training.firstGroupSession(anchor.date);
      if (!first) {
        // Not started yet. Wait, rather than consuming the step, until it is
        // clear they are not coming; then record it as deliberately not sent.
        if (daysSinceAnchor <= DRIP_MAX_WAIT_FOR_FIRST_SESSION_DAYS) return null;
        return {
          ...base,
          anchorDate: anchor.date,
          anchorSource: anchor.source,
          daysSinceAnchor,
          action: "mark_unattended",
        };
      }
      const daysSinceFirst = daysBetweenYmd(first, todayYmd);
      if (daysSinceFirst < dueDay) return null; // later ones cannot be due either
      return {
        ...base,
        anchorDate: first,
        anchorSource: "first_group_session",
        daysSinceAnchor: daysSinceFirst,
        action: daysSinceFirst - dueDay > DRIP_MAX_LATE_DAYS ? "mark_stale" : "send",
      };
    }

    if (daysSinceAnchor < dueDay) return null; // not due; later ones cannot be either
    return {
      ...base,
      anchorDate: anchor.date,
      anchorSource: anchor.source,
      daysSinceAnchor,
      action:
        i < DRIP_MIN_SENDABLE_INDEX
          ? "mark_retired"
          : daysSinceAnchor - dueDay > DRIP_MAX_LATE_DAYS
            ? "mark_stale"
            : "send",
    };
  }
  return null;
}


/** Lower-cased, whitespace-collapsed full name; "" when there is no usable name. */
export function personKey(fullName: string): string {
  const k = fullName.trim().toLowerCase().replace(/\s+/g, " ");
  // A first name alone is too weak to join two people on.
  return k.includes(" ") ? k : "";
}

/**
 * Share the sequence sent-flags between Members rows that are the same person.
 *
 * WHY: dedup is one "Onboarding Email N Sent" checkbox per Members row, and a row
 * is one TeamUp customer. A member who finishes the 6-week programme and comes
 * back on a monthly membership under a NEW TeamUp profile (a new email address)
 * gets a fresh row with every flag clear, so the drip treats them as a stranger
 * and sends the mobility guide and the week-1 check-in a second time. Lynda
 * Sorrell-Fleet: programme from 14 Sept 2026 as lyndasorrellflee@aol.com, monthly
 * from 29 Oct as livvyfitcoaching@outlook.com, emails 3 and 4 re-sent on 4 and 5
 * Nov. Hallum spotted it on 6 Nov.
 *
 * The join is the full name, case- and spacing-insensitive, because nothing else
 * survives a new profile. The cost of a false join (two different people with an
 * identical full name) is a skipped guide; the cost of no join is a duplicate the
 * member notices. Only flags are shared: a returning member still gets any step
 * neither row has had.
 *
 * Only DELIVERED emails are shared. Skipping a step (stale, unattended, retired)
 * ticks the same checkbox and records the index in onboardingSkippedIndexes, so a
 * ticked flag alone does not mean the person received it. A row keeps its own
 * skipped flags; they just do not silence the same step on the person's new row.
 */
export function shareSentAcrossSamePerson<
  T extends { email: string; fullName: string; sent: boolean[]; onboardingSkippedIndexes: number[] },
>(
  members: T[],
): { members: T[]; joined: string[] } {
  const byKey = new Map<string, boolean[]>();
  const counts = new Map<string, number>();
  for (const m of members) {
    const k = personKey(m.fullName);
    if (!k) continue;
    counts.set(k, (counts.get(k) ?? 0) + 1);
    const acc = byKey.get(k) ?? m.sent.map(() => false);
    m.sent.forEach((v, i) => {
      // Skipped indexes are 1-based; sent[] is 0-based.
      if (v && !m.onboardingSkippedIndexes.includes(i + 1)) acc[i] = true;
    });
    byKey.set(k, acc);
  }
  const joined: string[] = [];
  const out = members.map((m) => {
    const k = personKey(m.fullName);
    if (!k || (counts.get(k) ?? 0) < 2) return m;
    const shared = byKey.get(k)!;
    const sent = m.sent.map((v, i) => v || Boolean(shared[i]));
    if (sent.some((v, i) => v !== m.sent[i])) joined.push(m.email);
    return { ...m, sent };
  });
  return { members: out, joined };
}
