For teams; a learner working alone can delete this file.

# Content and structure
**Written by:** Arvin, Arjen, Gust, Henri, Wyl

What content your site holds and how it is organised. It is read by everyone who adds a page or a
field, so the site keeps one structure.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

The collection your transactional task saves into is also named in `src/course-check.config.ts`,
with the text field that names a record: the course's checks read them there. Fill it in when your
own task replaces the booking example.

## Content inventory

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per piece of content the site needs, and add a row for each further
piece. Start with the content each user task needs. The columns:
- **Content:** the piece of content, with anything you do not know about it yet.
- **User question:** what the user needs to decide or do.
- **Source:** the evidence you can check the content against.
- **Kept up to date by:** the role you propose for it.
- **Pages:** the pages that show it.
- **Status:** to write, written or checked.

**Example:** Event dates, times and seats. User question: when is it, and is there room? Source: the
library's events calendar. Kept up to date by: the events coordinator, in `/admin`. Pages: the events
list and each event's page. Status: checked.

</td></tr></table>

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Beach spot types and descriptions | What can I reserve? | Beach spot records | Informational task | Home, Beach spots, detail pages | Checked |
| Capacity | How many people can fit? | Beach spot records | Content model and data | Rates, detail pages | Checked |
| Facilities | What is included? | Facility records | Informational task | Rates, detail pages, facility pages | Checked |
| Prices per day | How much does it cost? | Beach club price list | Informational task | Rates | Checked |
| Dates and opening hours | When can I visit? | Beach spot and time slot records | Content model and data | Rates, Contact, detail pages | Checked |
| Availability | Is my preferred beach spot available? | Time slots and bookings | Transactional task | Detail pages | Checked |
| Reservation details | What information must I provide? | Booking form | Transactional task | Detail pages | Checked |
| Booking confirmation | Was my reservation successful? | Booking confirmation page | Transactional task | Confirmation page | Checked |
| Location and contact details | Where is the beach club? | Site facts and OpenStreetMap | Informational task | Contact | Checked |
| Beach club experience | What can I expect during my visit? | Project content and photography | Informational task | Home, Experience, About | Checked |
| Frequently asked questions | What should I know before visiting? | Project information and booking rules | Informational task | FAQ | Checked |
| Photography | What does the beach club experience look like? | Unsplash photography | Design and accessibility | Home, Rates, Experience, About, detail pages | Checked |
| Privacy information | What happens to my personal details? | Booking fields and privacy policy | Content model and data | Privacy | Written |

## Content model

<table width="100%"><tr></tr><tr><td>

**Guidance.** Draw the model before you build it. Then write here:
- each collection with its fields. Your model has at least four collections of your own topic;
  users, media and pages do not count;
- each relation between two collections: one-to-many or many-to-many;
- your one many-to-many relation, and the page that shows it from each side;
- a picture of your drawing. A photo of a paper drawing is fine.

Upload the picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Our content model](content-model.jpg)`. Give the file a name without
spaces, and write that name with the same capitals. Keep faces and names out of the photo.

**Example:** Events: title, date, start time, seats, age group. Speakers: name, short biography.
Rooms: name, floor. Reservations: name, e-mail address. Each event takes place in one room, and
each reservation is for one event (both one-to-many). Events and speakers are many-to-many: each
event's page lists its speakers, and each speaker's page lists their events.

</td></tr></table>

| Collection | Its fields |
| --- | --- |
| Beach spots | Name, slug, day, start time, end time, summary, capacity, facilities, time slots (reverse relationship) |
| Time slots | Beach spot, start date and time, places, label (calculated), bookings (reverse relationship) |
| Bookings | Time slot, name, email, note, group size, member (optional), request ID |
| Facilities | Name, slug, description, beach spots (reverse relationship) |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Beach spots and time slots | One-to-many |
| Time slots and bookings | One-to-many |
| Beach spots and facilities | Many-to-many |

- **Our many-to-many:** A beach spot can offer several facilities, and a facility can belong to several beach spots. Each beach spot detail page (`/beach-spots/<slug>`) links to its facilities. Each facility detail page (`/facilities/<slug>`) lists and links to the beach spots that offer it.
- **Our drawing:** ![Our content model](content-model.jpg)

## Sitemap

<table width="100%"><tr></tr><tr><td>

**Guidance.** List your 6 to 9 pages in the first table, one row each. A page counts when a user can
reach it from the home page through links. A page that shows one record, such as each event's own
page, counts once. The three pages in the second table do not count towards the 6 to 9: give their
addresses.

**Example:** Events (`/events`): the list of coming events, with its filters. It leads to each
event's page (`/events/<slug>`), which shows the seats left and the reservation form.

</td></tr></table>

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Introduces DUNE Beach Club and its beach spots | Beach spots, Rates, Experience |
| Beach spots | `/beach-spots` | Shows the beach spot types and allows visitors to filter by facility | Beach spot detail |
| Beach spot detail | `/beach-spots/<slug>` | Shows capacity, facilities, availability and the reservation form | Facility detail, confirmation |
| Facility detail | `/facilities/<slug>` | Describes a facility and shows the beach spots that offer it | Beach spot detail |
| Experience | `/experience` | Presents the atmosphere and experience of a day at DUNE | Beach spots |
| Rates | `/prices` | Compares daily prices, capacities and included facilities | Beach spot detail |
| About | `/about` | Introduces the beach club, its identity and location | Contact |
| FAQ | `/faq` | Answers common questions about visiting and reservations | Contact, Beach spots |
| Contact | `/contact` | Provides contact information, opening hours and an interactive map | FAQ, Beach spots |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/beach-spots/<slug>/booked` |
| The privacy page | `/privacy` |
| The not-found page | Any address that does not exist |
## Navigation labels

<table width="100%"><tr></tr><tr><td>

**Guidance.** List the words in your main menu, in the order they appear. Choose the words your
users use, and give your reason where a choice was not obvious.

**Example:** "Home", "What's on", "Speakers", "Visit us", "About". We chose "What's on" over
"Events" because users ask the library's desk "what's on this week?".

</td></tr></table>

- **The words in our main menu:** Home, Beach spots, Experience, Rates, About, FAQ, Contact.
- **Why users will understand these words:** We chose short, familiar and descriptive labels. "Beach spots" refers to the sunbeds, Bali beds and private cabanas that visitors can reserve. "Rates" makes pricing easy to find, while "Experience" introduces the atmosphere of the beach club. "About", "FAQ" and "Contact" provide practical and background information.
## Each user task, step by step
<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list per task, and add a line for each step. Each step names the
page, what the user does and what they see next. The last step is the outcome of the task. Use the
words your buttons and links show: someone who has never seen your site must be able to follow the
steps on the live site without asking you.

**Example:** Task 1: reserve a seat.
1. On the home page, the user chooses "What's on" in the menu.
2. The events list shows the coming events. The user opens "Meet the author".
3. The event's page shows "12 seats left" and the reservation form.
4. The user fills in a name and an e-mail address, and chooses **Reserve my seat**.
5. The confirmation says: "Your seat is reserved. This is a practice project: use made-up details."

</td></tr></table>

**Task 1:** Reserve a beach spot for a selected date (primary, transactional).

1. On the home page, the user selects "Reserve your spot".
2. The Beach spots page opens, where the user chooses a preferred beach spot, such as a Bali bed.
3. On the beach spot detail page, the user scrolls to "Book a time slot" and selects an available date and time under "Choose a time".
4. The user enters fictional details in "Your name" and "Your e-mail address". The fields "How many people" and "Note" are optional.
5. The user clicks **Book this slot**.
6. The confirmation page informs the user that the reservation was successful.

**Task 2:** Compare beach spots and find a suitable option (secondary, informational).

1. On the home page, the user selects "Rates" in the main menu.
2. The Rates page presents the daily prices, capacities and included facilities of sunbeds, Bali beds and private cabanas.
3. The user compares the three options based on their budget, group size and preferred facilities.
4. The user opens the preferred beach spot to view further details and availability.
5. The user identifies a beach spot that suits their needs and knows its daily price.
