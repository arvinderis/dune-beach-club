# Hand-over

**Written by:** Arvin, Arjen, Gust, Henri, Wyl

Everything the next owner of this site needs. Never write a
password, a secret or a connection string in this file.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## Who owns what

<table width="100%"><tr></tr><tr><td>

**Guidance.** Start with where everything is. Then fill in the first table: for each service, the
name of the account that owns it. Secrets stay in Vercel's settings and in `.env.local` on your own
computer; this file says who holds them.

**Example:** GitHub: the account `millbrook-events`, which belongs to one team member. Gap: the
repository must be transferred to the library before that member leaves.

</td></tr></table>

- **Live site:** https://dune-beach-club.vercel.app
- **Repository:** https://github.com/arvinderis/dune-beach-club
- **Admin screen:** https://dune-beach-club.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | The code and project documentation | arvinderis |
| Vercel | The live site and its settings | arvinderis (workspace: arvin-e9ba) |
| Neon | The database (neon-blue-diamond) | Managed through the Vercel workspace arvin-e9ba |
| Vercel Blob | Website images and media (dune-beach-club-blob) | arvinderis (workspace: arvin-e9ba) |


Arvin manages the technical configuration and environment variables. Production secrets are stored in Vercel's environment settings, while local secrets are stored in `.env.local`. No passwords or connection strings are included in this document.

<table width="100%"><tr></tr><tr><td>

**Guidance.** The second table has one row for each of the six responsibilities. Keep the six names
in the first column as they are:
- **Content:** the pages and the records stay right.
- **Access:** someone decides who gets an account, and removes an account that is no longer needed.
- **Updates:** someone applies security fixes to the software the site is built from.
- **Monitoring:** someone notices when the site or a form stops working.
- **Backup and restore:** a copy of the database exists, and someone has tried to put it back.
- **Ownership:** the accounts that hold the code, the live site and the database belong to the
  organisation.

In each row, write the owner as a role, who can log in to do it, and the date it was last tested, or
"never". When nobody owns it yet, write "No role yet" and name the gap. "A copy of the database
exists" is done. "The copy was restored on test data on 3 May 2026" is tested.

**Example of the row Content:** owner: the events coordinator. Who can log in: the coordinator and
one librarian, as editors in `/admin`. Last tested: 12 May 2026, when the coordinator added an event
without help.

</td></tr></table>

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | Content model and data role | Arvin through Payload Admin | 14 December 2026 |
| Access | Releases and repository role | Arvin | Never |
| Updates | Releases and repository role | Arvin through GitHub and Vercel | Never |
| Monitoring | Releases and repository role | Arvin through Vercel and Payload Admin | 14 December 2026 |
| Backup and restore | Content model and data role | Arvin through the Vercel database integration | Not verified |
| Ownership | Releases and repository role | Arvin through GitHub and Vercel | Never |

<table width="100%"><tr></tr><tr><td>

**Guidance.** One line for each of the three points below is enough.

**Example:** The events coordinator and one librarian add and change events and speakers in
`/admin`. The coordinator makes the account of a new editor. A new field or a new page needs a
developer.

</td></tr></table>

- **Who edits which content in `/admin`:** Authorised administrators can manage beach spots, facilities, time slots, bookings, media and editable page content through Payload Admin.
- **How a new editor gets an account:** The administrator creates an account and checks its access permissions before granting access.
- **What needs a developer:** Changes to the website design, navigation, hard-coded content, booking logic, database structure and integrations require a developer.

## Left out, and in which order

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list of everything that is not built: your ideas, the findings in
`docs/test-report.md` that are still open, and the requirements that still say "not yet" in
`docs/requirements.md`. Put first what users and the organisation lose most without, and add a line
for each item. Under the list, say what does not work yet, was never tested or could break, and what
to do about it.

**Example:** 1. A waiting list for full events: today a user who meets a full event cannot hear that
a seat came free. Not tested: nobody has tried the reservation form with a screen reader on a phone.
Test it before the library announces the site.

</td></tr></table>

1. Screen reader accessibility testing: visitors who rely on assistive technology may encounter difficulties that have not yet been identified.
2. Testing under slow or interrupted network conditions: visitors may be unsure whether their reservation has been saved.
3. Database backup and restore verification: booking and content data could be difficult to recover after a database failure.
4. Waiting list: visitors cannot receive a notification when a fully booked beach spot becomes available.
5. Customer accounts: visitors cannot view or manage their previous reservations through a personal account.
6. Online food and drink ordering: visitors cannot order refreshments through the website.

- **What does not work yet, or could break:** Database recovery has not been verified. Screen reader accessibility and booking behaviour under slow or interrupted network conditions remain untested. External services may become temporarily unavailable.
- **What to do about it:** Verify database backup and restore, complete the outstanding accessibility and network tests, and regularly check the availability of the live website and its integrations.

## How you will know it works

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write two or three measures, one list item each. Each measure says what is counted,
where it is read, and the number that would make the owner act. Write that number in figures.

**Example:** Seats reserved per event, read in `/admin` every week. With 0 reservations 3 days
before an event, do the reservation task yourself on the live site.

</td></tr></table>

- Reservations: Check saved bookings in Payload Admin every week. If 0 reservations are recorded over 7 days during an active testing period, perform a test reservation on the live website.
- Reservation confirmation page views: Check Vercel Analytics weekly. If 0 confirmation page views are recorded during a week with successful test reservations, investigate the analytics integration.
- Deployment failures: Check GitHub Actions and Vercel after every deployment. If 1 or more required checks fail, investigate and resolve the issue before releasing the change.

How to run, change and deploy the site safely:

<table width="100%"><tr></tr><tr><td>

**Guidance.** The lines below hold the starter's own rules and the course's default steps. Keep the
two steps "How a change goes live" and "How we go back", or change them to your own steps: who
merges, the checks that must pass, and how you go back to the version before. Vercel's **Instant
Rollback** runs no build, so go back with **Revert**.

**Example of a step of your own:** A change to the reservation form is merged only after a second
member has tried it on the preview.

</td></tr></table>

- On your own computer: `docs/guides/local-setup.md`.
- Local and production environments use separate databases and media storage. Content and media changes made locally must also be applied to the production environment when needed.
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use
  Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.
- **How a change goes live:** A change to the code goes live through a branch and a pull request
  with its preview and its AI note. Its author waits for the starter's checks, reads what they say,
  and merges it into `main`.
- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on
  GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its
  build runs. A revert leaves the database as it is: a migration that has already run stays.
