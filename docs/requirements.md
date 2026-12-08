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
| R1 | A visitor can reserve an available lounge spot for a chosen date and receive confirmation. | Visitors need certainty that their lounge spot is reserved. **Evidence to collect:** Interview five potential visitors about their reservation needs. | On the booking page, reserve an available lounge spot using made-up details. A confirmation appears and the reservation is saved in the admin area. | Not yet: not built |
| R2 | A visitor cannot reserve a lounge spot that is already booked for the chosen date. | The beach club needs to avoid double bookings. **Evidence to collect:** discuss this with the team. | On the booking page, reserve a lounge spot and try to book the same spot for the same date again. The second reservation is refused with a clear message and is not saved. | Not yet: not built |
| R3 | A visitor can see which lounge spots are available for a chosen date. | Visitors want to avoid arriving at the beach club when all lounge spots are booked. **Evidence to collect:** ask visitors about their booking experiences. | On the booking page, select a date with available and reserved lounge spots. Verify that only available spots can be selected. | Not yet: not built |
| R4 | A visitor can compare lounge spots by price, capacity and facilities. | Visitors need to find a lounge spot that suits their needs and budget. **Evidence to collect:** Ask five potential visitors what matters most to them. | Open the lounge overview and verify that each lounge option displays its price, capacity and facilities. | Not yet: not built |
| R5 | A visitor can complete a reservation using only the keyboard. | Visitors need to make a reservation without relying on a mouse. **Evidence:** the same need as R1. | On the booking page, complete a reservation using only the keyboard. The current focus is always visible and the reservation is confirmed. | Not yet: not built |
| R6 | Only authorised staff can view customer reservation details. | The beach club needs to protect reservation details. **Evidence to collect:** discuss with the team. | Open the admin area without logging in and verify that reservation details are not accessible. Log in as authorised staff and verify that reservation details are visible. | Not yet: not built |
| R7 | The homepage loads within three seconds. | Visitors want to access information quickly. **Evidence to collect:** Ask potential visitors about loading times. | Open the live homepage in Chrome. Open Developer Tools, select the Network tab, disable the cache and reload the page. Verify that the Load time is no more than three seconds. | Not yet: not built |
