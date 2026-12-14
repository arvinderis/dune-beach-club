For teams; a learner working alone can delete this file.

# Design rationale

**Written by:** Arvin, Arjen, Gust, Henri, Wyl

Why your site looks and behaves the way it does. It is read by whoever changes the design later, so
they know what each choice protects.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

## Sketches

<table width="100%"><tr></tr><tr><td>

**Guidance.** Show your first sketches of the main pages, at phone width and at laptop width, and
say in a few lines what you changed between them. Photos of paper sketches are fine.

Upload each picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Home page sketched at phone width](sketch-home-phone.jpg)`. Give the file
a name without spaces, and write that name with the same capitals. Keep faces and names out of the
photos.

**Example:** In the first sketch the reservation form was on a page of its own. In the second it is
on the event's page, under the seats left, so that the user sees both at once.

</td></tr></table>

- **Our sketches:**

  ![DUNE Beach Club laptop and phone sketches](design-sketches.jpg)

- **What we changed between them:** We developed the original sketches into a more editorial, photography-led design. On laptop, the homepage uses a full-width photographic hero, three beach spot cards and spacious two-column sections. On mobile, the content is stacked vertically, the navigation collapses into a menu and the booking form adapts to the available screen width.


## Palette and type

<table width="100%"><tr></tr><tr><td>

**Guidance.** Define each colour once, as a custom property (a CSS variable) in
`src/app/(site)/globals.css`, and write one row per colour. Then write one row per pair of text
colour and background colour, with the contrast ratio you measured. Normal text needs at least 4.5:1,
and large text at least 3:1. Add rows as you need them.

**Example:** Text `#1d3557` on the page background `#f8f5ee`: 11.35:1, measured with WebAIM's
Contrast Checker. We chose a warm background because the library's own posters use one.

</td></tr></table>

| Colour (its name and value) | What it is used for |
| --- | --- |
| Deep teal `#173f43` | Headings, body text, buttons and brand accents |
| Muted teal `#526565` | Secondary text |
| Warm white `#fffcf7` | Cards and content surfaces |
| Soft beige `#d8cbb9` | Borders and separators |
| Ocean teal `#236b6b` | Links and keyboard focus |
| Pale blue `#e8f2f0` | Hero, footer and information backgrounds |
| Warm sand `#f5efe6` | Main page background |
| Sea green `#6ca89b` | Decorative accents |
| Pale sea green `#c8dfd8` | Tinted backgrounds |
| Muted blue-green `#d4e2df` | Tinted backgrounds |
| Pale grey-green `#f0f5f3` | Light accent backgrounds |
| Golden sand `#c4a47c` | Decorative shadows |
| Light sand `#e5d5bf` | Badge backgrounds |
| Cream `#f7efe5` | Light accent backgrounds |
| Muted gold `#d9bf91` | Decorative accents |
| Pale gold `#ecdfc5` | Tinted backgrounds |
| Light cream `#faf4e8` | Warning backgrounds |
| Green `#39836b` | Success indicators |
| Amber `#d9a441` | Warning indicators |
| Red `#c94b4b` | Error indicators |
| Pale red `#fff0f0` | Error backgrounds |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| Deep teal `#173f43` | Warm sand `#f5efe6` | 10.05:1 | WCAG contrast formula |
| Deep teal `#173f43` | Warm white `#fffcf7` | 11.22:1 | WCAG contrast formula |
| Deep teal `#173f43` | Pale blue `#e8f2f0` | 10.06:1 | WCAG contrast formula |
| Deep teal `#173f43` | Light sand `#e5d5bf` | 7.99:1 | WCAG contrast formula |
| White `#ffffff` | Deep teal `#173f43` | 11.48:1 | WCAG contrast formula |
| Muted teal `#526565` | Warm sand `#f5efe6` | 5.39:1 | WCAG contrast formula |
| Muted teal `#526565` | Warm white `#fffcf7` | 6.02:1 | WCAG contrast formula |
| Muted teal `#526565` | Pale blue `#e8f2f0` | 5.40:1 | WCAG contrast formula |
| Ocean teal `#236b6b` | Warm sand `#f5efe6` | 5.42:1 | WCAG contrast formula |
| Ocean teal `#236b6b` | Warm white `#fffcf7` | 6.06:1 | WCAG contrast formula |
| Ocean teal `#236b6b` | Pale blue `#e8f2f0` | 5.43:1 | WCAG contrast formula |

- **Our fonts and sizes:** Hanken Grotesk is the default typeface for body text, navigation, form labels and standard headings. The redesigned pages use serif display headings to create a more refined editorial identity. Responsive font sizes maintain a clear visual hierarchy across phone and laptop widths.

- **Why these colours and fonts fit our users:** Warm sand, cream and deep teal reflect the natural colours of the Belgian coast. The serif headings give DUNE a refined beach club identity, while the sans-serif body text keeps practical information and reservation instructions easy to read.


## Layout at phone and laptop width

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per main page: how it is laid out at each width. The starter's checks
look at both widths.

**Example:** On a phone, the events are one column of cards and the filters open from a button. On a
laptop, the cards are three in a row and the filters stay visible on the left.

</td></tr></table>

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | Full-width photographic hero, stacked beach spot cards and vertically arranged content sections. | Large photographic hero, three beach spot cards side by side and two-column editorial sections. |
| Beach spots | Beach spot cards arranged in a single column. | Beach spot cards arranged in a wider grid with facility filtering. |
| Beach spot detail | Photography, practical information, facilities and reservation form stacked vertically. | Spacious layout with larger photography, practical information and a wider reservation form. |
| Experience | Photography and editorial text stacked vertically. | Large photographic hero and alternating image and text sections. |
| Rates | Three pricing cards stacked vertically. | Three pricing cards side by side for easy comparison. |
| About | Photography and introductory text stacked vertically. | Two-column editorial layout with photography and text. |
| FAQ | Expandable questions arranged in a single column. | Centred accordion layout with generous spacing. |
| Contact | Contact information followed by the map. | Contact information and map displayed side by side. |
| Facility detail | Facility information followed by related beach spots. | Wider content layout with links to related beach spots. |

## The principles we applied

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name three to five design principles, each with the place on your site where it shows.
Four principles to start from:
- **Visibility of system status** (Nielsen's first heuristic): the site shows what is happening.
- **Error prevention** (also one of Nielsen's ten heuristics): the design stops the most common
  mistake before a user makes it.
- **Fitts's Law:** a large target close to the finger or the pointer is easy to hit.
- **Signifiers:** a button looks like a button, and colour is never the only signal.

The course's module on user experience teaches more: visual perception, the other heuristics of
Nielsen's ten, and UX patterns with their trade-offs.

**Example:** Visibility of system status: each event says how many seats are left. It shows on the
events list and on each event's page.

</td></tr></table>

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | Displayed remaining availability and clearly marked fully booked time slots. | Beach spot detail pages and reservation form. |
| Error prevention | Disabled fully booked time slots and distinguished required from optional fields. | Reservation form. |
| Fitts's Law | Used large buttons and input fields for easier interaction. | Homepage, Rates page and reservation form. |
| Signifiers | Used recognisable buttons, underlined links and visible navigation states. | Navigation, facility links and reservation buttons. |
| Visual hierarchy | Combined large serif headings, photography, whitespace and clear calls to action. | Homepage, Experience, Rates and About pages. |

## Forms and feedback

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each form, write what the user sees in each of the seven states. Where a state
cannot happen on a form, say so. Copy the two parts below for each further form. The states:
- **Empty:** what is required and what is optional.
- **Pending:** the request is on its way.
- **Invalid:** an answer is missing or wrong.
- **Full:** a rule refused the request, for example because the last seat was taken.
- **Failed:** the request did not get through, or no answer came back.
- **Repeated:** the same request was sent twice.
- **Saved:** the confirmation, which says honestly what happened.

**Example:** Full: the last seat was taken while the user was typing. The message says that the
event is full, the event now shows "Full", and the name and e-mail address stay in the form.

</td></tr></table>

**Form:** Beach spot reservation form on the beach spot detail page.

| State | What the user sees |
| --- | --- |
| Empty | The time slot, name and email address are required. Group size and note are optional. |
| Pending | The form indicates that the reservation is being processed. |
| Invalid | The user receives feedback about missing or incorrect information. |
| Full | The user is informed that the selected beach spot is no longer available. |
| Failed | The user receives feedback when the reservation cannot be completed. |
| Repeated | Duplicate requests should not create multiple reservations. |
| Saved | A confirmation page informs the user that the reservation has been saved. |


## What makes it our own

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what differs from the starter beyond its colours: layout, fonts, images, words.
For a choice you kept from the starter, say why it fits your users.

**Example:** Every event card starts with its date in large type, because users look for a day
first. We kept the starter's form layout, because most of our users reserve on a phone.

</td></tr></table>

- **What differs from the starter:** We created a distinct coastal identity for DUNE Beach Club through a custom wordmark, warm sand and deep teal colours, editorial serif typography and carefully selected beach photography. We redesigned the homepage with a full-width photographic hero, three beach spot cards and spacious editorial sections. The Experience, Rates, About, FAQ and Contact pages follow the same visual identity. We also redesigned the reservation flow, pricing cards, navigation and footer, creating a consistent experience throughout the website.

- **What we kept from the starter, and why it fits our users:** We retained the responsive foundations, content management system, accessible form structure and reservation logic. These provide a reliable foundation for finding information, checking availability and making reservations without unnecessary complexity.


