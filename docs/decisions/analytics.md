# Decision: analytics

Whether the site measures how it is used, and with which tool. Its reader comes later, with one
question: can I change this, and what happens if I do? The starter's
analytics are off until `NEXT_PUBLIC_ANALYTICS` names a tool; see `src/lib/analytics.ts`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## The question

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write in one sentence what had to be decided. Add the need or the requirement behind
it, and what you want the numbers to tell you.

**Example:** Do we measure how the site is used, and with which tool? The library wants to know how
many people who open an event's page go on to reserve a seat (requirement R1).

</td></tr></table>

- **The question:** Which analytics tool should we use to understand how visitors use DUNE Beach Club?
- **The need or requirement behind it:** We want to understand which pages visitors explore and whether they reach the reservation confirmation page after completing our primary user task (R1).


## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. One of them is the simplest thing, which is the first row here. The other usual options
for analytics are Vercel Web Analytics, which the starter can switch on, and Matomo, only if someone
already hosts it for you. Add a row for each further option.

**Example:** No analytics: it costs nothing and collects nothing, but we cannot see whether anyone
opens an event's page.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | No visitor tracking or usage statistics. | Free, with no additional setup or maintenance. |
| Vercel Web Analytics | Visitor statistics, page views, popular pages and device information through the existing Vercel dashboard. | Free within the Hobby plan limit of 50,000 events per month, with minimal setup and maintenance. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose Vercel Web Analytics. It is switched on with `NEXT_PUBLIC_ANALYTICS=vercel` in
Vercel's settings and with **Enable** on the project's Analytics tab. We opened the live site with
the browser's Network tab open, and saw the request named `view` that records a page view.

</td></tr></table>

- **We chose:** Vercel Web Analytics.
- **What we installed, and where its settings are:** We integrated the `@vercel/analytics` package into `src/app/(site)/layout.tsx`. Analytics can be managed through the Analytics section of our Vercel project. The integration was introduced in pull request #16.
- **How we checked that it does what we expected:** On 14 December 2026, we completed a successful Bali bed reservation on the live website. We then checked the Vercel Analytics dashboard and confirmed that the reservation confirmation page (`/beach-spots/bali-bed/booked`) had recorded one visitor and one page view.
- **Who took part in the decision:** Arvin, Arjen, Gust, Henri, Wyl.

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** It needs no second account, because the site already runs on Vercel. We read Vercel's
pricing page: the free plan includes page views. That page cannot tell us whether page views alone
will answer our question.

</td></tr></table>

- **Why we chose it:** Our website is already hosted on Vercel, so no additional platform or hosting account is required. Vercel's official documentation confirms that the Hobby plan includes basic website analytics without additional costs within its usage limits. Its privacy-focused approach also fits our fictional educational project.
- **What this evidence cannot tell us:** Page views alone cannot explain why visitors abandon a reservation or prove that every confirmation page view represents a unique saved booking.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** On the free plan we see page views only, so we cannot count saved reservations. To
leave the tool, we remove the setting and switch Analytics off in Vercel.

</td></tr></table>

- **Its cost in money and in time:** No additional financial cost within the Hobby plan limits. The integration requires minimal setup and occasional monitoring.
- **Who maintains it:** The releases and repository role (Arvin).
- **What we give up:** The Hobby plan does not include custom events and has a reporting window of one month. Confirmation page views provide an indication of completed reservations, but the booking database remains the authoritative source.
- **How we could leave the tool later:** Remove the Analytics component and its import from the site layout, remove the package if it is no longer needed, and disable Web Analytics in the Vercel dashboard.
- **The data it collects about our users, and whether it needs a cookie banner:** Vercel collects anonymous website usage statistics, including page views, referrers, approximate location, browser and device information. It does not use analytics cookies, so this integration does not itself require a cookie consent banner. Reservation names and email addresses are not intentionally sent to analytics.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** Vercel's pricing page for Web Analytics, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| Vercel Web Analytics | https://vercel.com/docs/analytics | 14 December 2026 |
| Pricing for Web Analytics | https://vercel.com/docs/analytics/limits-and-pricing | 14 December 2026 |
| Privacy and Compliance | https://vercel.com/docs/analytics/privacy-policy | 14 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library asks how many reservations come from each event's page,
because the free plan cannot answer that.

</td></tr></table>

We review this decision when we need more detailed reservation conversion statistics, longer reporting periods or when the website approaches the free plan usage limit.
