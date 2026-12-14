# Requirements

Project: DUNE Beach Club

Team: 3

Written by: Arvin, Arjen, Gust, Henri, Wyl

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per requirement. Cover both of your user tasks first, then accessibility,
privacy and speed. The five columns:
- **Id:** R1, R2 and so on. A number is never used again.
- **Requirement:** who can do what, under which condition. It names no product.
- **Serves:** the task or the need behind it, in the words of the user or the organisation, with
  the evidence it rests on, or how you will collect it.
- **Check:** the page, the action and the exact result on the live site, so that another person can
  run the check without asking you.
- **Result:** "passed" with the date you checked it on the live site, or "not yet" with what is
  missing, for example "not yet: not built".

A requirement says what the site must do. Ask of each line: can the same outcome be reached in a
different way? "A user can see which events are full" is a requirement, because a "Full" label and
"0 seats left" both reach it. "A red Full label on the button" is one way of building it.

**Example of one row:** R1. Requirement: a user can reserve one seat at an event that still has
seats, with a name and an e-mail address, and sees a confirmation that says the reservation is
saved. Serves: reserving a seat; the events coordinator needs to know before each event how many
people are coming. Check: on `/events`, open "Meet the author" and reserve a seat with made-up
details: the confirmation says the reservation is saved, and the reservation is listed in `/admin`.
Result: not yet: the reservation is listed in `/admin`, but the confirmation does not say that it
is saved.

</td></tr></table>

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | A visitor can reserve an available lounge spot for a chosen date and receive confirmation. | Visitors need certainty that their lounge spot is reserved. Evidence to collect: ask potential visitors about their reservation needs. | On `/beach-spots`, open an available beach spot, select a time slot and complete the reservation using made-up details. Verify that a confirmation appears and that the reservation is saved in `/admin`. | Passed: 14 December 2026. The reservation was successfully completed on the live website, the confirmation appeared and the reservation was verified in /admin. |
| R2 | A visitor cannot reserve a lounge spot that is already booked for the chosen date. | The beach club needs to avoid double bookings. | On `/beach-spots`, reserve the last available spot for a time slot. Open the same beach spot again and verify that the time slot is marked as "Fully booked" and cannot be booked again. | Passed: 14 December 2026. Fully booked time slots are marked as "Fully booked" and cannot be selected on the live website. |
| R3 | A visitor can see which lounge spots are available for a chosen date. | Visitors need to know which lounge spots are available before making a reservation. | On `/beach-spots`, open a beach spot detail page and inspect the time slots. Verify that available slots display the remaining availability and fully booked slots cannot be selected. | Passed: 14 December 2026. Available time slots display the remaining availability, while fully booked time slots are marked as unavailable. |
| R4 | A visitor can compare lounge spots by price, capacity and facilities. | Visitors need to find a lounge spot that suits their needs and budget. Evidence to collect: ask potential visitors about their preferences. | On /prices and /beach-spots, compare the prices, capacities and facilities of sunbeds, Bali beds and private cabanas. | Passed: 14 December 2026. Prices, capacities and facilities are displayed on the live website. |
| R5 | A visitor can complete a reservation using only the keyboard. | Visitors need to make a reservation without relying on a mouse. | On `/beach-spots`, open a beach spot and complete a reservation using only the keyboard. Verify that keyboard focus remains visible and that the reservation is confirmed. | Passed: 14 December 2026. The reservation process can be completed using only the keyboard, with visible focus throughout. |
| R6 | Only authorised staff can view customer reservation details. | The beach club needs to protect reservation details. | Open `/admin` in a private browser window and verify that reservation details are not accessible without logging in. Log in as authorised staff and verify that reservation details are visible. | Passed: 14 December 2026. Unauthenticated visitors cannot access reservation details. Authorised staff can view bookings through the admin interface. |
| R7 | The homepage loads within three seconds. | Visitors want to access information quickly. | Open the live homepage in Chrome. Open Developer Tools, select the Network tab, disable the cache and reload the page. Verify that the Load time is no more than three seconds. | Passed: 13 December 2026. Load time: 570 ms. |
