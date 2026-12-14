# Decision: an integration

Whether the site connects to another service, and to which. Its reader comes later, with one
question: can I change this, and what happens if I do?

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

**Guidance.** Write in one sentence what had to be decided. Add the need of your users behind it,
or the requirement it serves, and what forces a choice now.

**Example:** Do we show a map of the way to the library, and from which service? Users who reserve
a seat need to find the building (requirement R4).

</td></tr></table>

- **The question:** Which map service should we integrate to help visitors locate DUNE Beach Club?
- **The need or requirement behind it:** Visitors planning a day at DUNE Beach Club need to understand its location on the Belgian coast. We want to provide this information directly on our Contact page.

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. No integration at all is an option too: it is the first row here. Choose your
integration from the course's suggested list (Integration Patterns: APIs and Webhooks, Your
integration project's candidates):
- a chat window (tawk.to);
- an e-mail service for confirmations (Resend);
- a booking calendar (Cal.com);
- a newsletter sign-up;
- a map (OpenStreetMap).

None of these has been tried with this starter, so check the one you choose yourself. The brief rules
out payments, so the list has no payment provider. Add a row for each further option.

**Example:** No integration: the address as text on the "Visit us" page. It costs nothing and sends
no data to anyone, but a user must look up the way in another app.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | Location information as plain text on the Contact page. Visitors would need to look up the location themselves. | Free, with no additional setup or maintenance. |
| OpenStreetMap | An interactive map showing the indicative location of DUNE Beach Club in Knokke-Heist. Visitors can explore the surrounding area without leaving our website. | No additional financial cost for our current embedded map, with minimal setup and maintenance. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose a map from OpenStreetMap on the "Visit us" page. Its code is in the page's
file, with the library's place in it. We opened the page on the live site, on a phone and on a
laptop: the map shows the marker on the library.

</td></tr></table>

- **We chose:** OpenStreetMap.
- **What we installed, and where its settings are:** We embedded an interactive OpenStreetMap map using an iframe on the Contact page in `src/app/(site)/contact/page.tsx`. The map location and display settings are configured directly in the page code. The integration was introduced in pull request #17.
- **How we checked that it does what we expected:** On 14 December 2026, we opened the Contact page on the live website and verified that the OpenStreetMap map loaded correctly and that visitors could zoom in and out.
- **Who took part in the decision:** Arvin, Arjen, Gust, Henri, Wyl.

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** The map needs no account and no key: we read OpenStreetMap's page on embedding a map.
The events coordinator told us that people phone the library to ask the way. Her answer cannot tell
us how many users would look at a map.

</td></tr></table>

- **Why we chose it:** OpenStreetMap provides an embeddable interactive map without requiring an additional account or API key for our implementation. Its official documentation describes how to embed a map using HTML. This is a simple solution that fits our educational project and its budget. The map helps visitors understand the location of DUNE Beach Club and its coastal surroundings.
- **What this evidence cannot tell us:** The documentation cannot tell us how often visitors will use the map or whether it improves their experience. Since DUNE Beach Club is fictional, the map represents an indicative location rather than an actual operating beach club.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** OpenStreetMap receives each user's internet address when the map loads, and our
privacy page says so. When the service is down, the page still shows the address as text.

</td></tr></table>

- **The accounts it needs, and its cost in money and in time:** No additional account, API key or financial cost for our current implementation. Setup and maintenance require minimal development time.
- **Who maintains it:** The releases and repository role (Arvin).
- **What we give up:** We depend on an external map service and have limited control over its appearance and availability. OpenStreetMap attribution must remain visible.
- **How we could leave the service later:** Remove the embedded iframe and external map link from the Contact page. The location information can remain as plain text, or another map service can be integrated.
- **The personal data that leaves our site, and whether it needs a cookie banner:** When the embedded map loads, the visitor's browser connects to OpenStreetMap. This may disclose the visitor's IP address and technical browser information. Reservation names and email addresses are not sent by our map integration. The integration does not intentionally use tracking cookies. Any non-essential cookies or similar storage introduced by the external service would require a consent review.
- **What happens to our site when the service is down:** The embedded map may become unavailable, but the Contact page still displays the location information as text. The reservation system does not depend on OpenStreetMap.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** OpenStreetMap's page on embedding a map, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| OpenStreetMap - Export and embedding | https://wiki.openstreetmap.org/wiki/Export | 14 December 2026 |
| OpenStreetMap Foundation - Privacy Policy | https://osmfoundation.org/wiki/Privacy_Policy | 14 December 2026 |
| OpenStreetMap - Copyright and License | https://www.openstreetmap.org/copyright | 14 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library moves, or when the map stops loading on the live site.

</td></tr></table>

We review this decision when the location changes, the embedded map stops working, the provider changes its usage or privacy policies, or we need more advanced map functionality.
