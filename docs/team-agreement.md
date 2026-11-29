# Team agreement

How your team works together. Every member reads it at the start, and you read it again when something
goes wrong.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## Members, roles and pairs

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a member next to each of the six roles, and the member they work in a pair with.
Use first names or GitHub usernames only, because your repository is public. A role means that you
make sure the work happens. Every member still writes code and documents.

The default for each team size:
- **Six members:** each member holds one role. There are three pairs: one for each of your two user
  tasks, and one for the content model with releases.
- **Five members:** one member holds both *releases and repository* and *content model and data*,
  and works as the third pair alone.
- **Four members:** the same, and the member with *design and accessibility* also holds *research
  and testing*. Each task role pairs with one of the two members who hold two roles.

In a team of five or four, the same name stands in two rows. In a team of five, the member with two
roles writes "alone" in the last column. Your team may share the roles differently. Then write how,
and why, in the last line.

**Example:** Aya (the transactional task) and Ben (design and accessibility) are the pair for our
first task: reserve a seat at an event.

</td></tr></table>

| Role | Member | Works in a pair with |
| --- | --- | --- |
| Releases and repository | Arvin | Alone |
| Content model and data | Arvin | Alone |
| The informational task | Wyl | Henri |
| The transactional task | Arjen | Gust |
| Design and accessibility | Gust | Arjen |
| Research and testing | Henri | Wyl |

- **How we share the roles:** As the course's default for our team size.

## How we communicate

<table width="100%"><tr></tr><tr><td>

**Guidance.** One line for each of the four points below is enough. Use one channel for the whole
team.

**Example:** We use one team chat for everything about the project, and we answer a teammate within
one working day. We meet for 30 minutes every Monday. Ben writes three lines of notes in the team
chat.

</td></tr></table>

- **Where we talk:** One group chat for all project communication (WhatsApp).
- **How quickly we answer a teammate:** Within one day.
- **When and how long we meet:** Once a week for 30 minutes.
- **Where we write down what we agreed:** In the group chat.

## How we decide

<table width="100%"><tr></tr><tr><td>

**Guidance.** One line for each of the four points below is enough.

**Example:** Inside a role, the role holder decides and tells the team. A change to the content
model needs the content-model pair. A change to a user task's steps, or to the brief, needs the whole
team. If we cannot agree in one meeting, the role holder decides and writes a decision record.

</td></tr></table>

- **What a role holder decides alone:** Decisions within their own role that do not affect others.
- **What needs the pair:** Changes to their assigned user task.
- **What needs the whole team:** Changes to the project brief, requirements or role distribution.
- **How we settle a disagreement, and when we write a decision record:** We discuss disagreements as a team and vote if necessary. Important decisions are recorded in D5.

## When a pull request is done

<table width="100%"><tr></tr><tr><td>

**Guidance.** A pull request changes the code. A document such as this one needs no pull request:
you commit it straight to `main`. The list below is the course's default. Keep it or change it, and
add your own rules. A teammate's review is optional, so the list says when your team asks for one.

**Example of a rule of your own:** A change to the reservation form is tried once with a full event
before it is merged, because a full event must never accept a reservation.

</td></tr></table>

The author of a pull request merges it when all of this is true:

- The author tried the change on its preview, at a narrow width too when something visible changed.
- Its AI note is filled in.
- The starter's checks have finished. The author read what they say, and fixed what a red check found
  when that was possible.
- A change to the content model has its migration. Only the content model and data role holder creates migrations.
- Changes to the reservation system are tested to prevent double bookings.

We ask a teammate for a review when the author is not sure of a change.



## The AI note

<table width="100%"><tr></tr><tr><td>

**Guidance.** The first paragraph below is the course's rule: keep it. Then say how your team checks
what an AI tool wrote before you use it. A pull request made with GitHub's **Revert** button needs no
note.

**Example of a note:** *What I asked AI:* how to show "Full" on an event with no seats left. *What I
checked:* on the preview, I reserved the last seat with made-up details. The event then showed
"Full", and the form refused a second reservation.

</td></tr></table>

Every pull request has the section *AI note: what I asked AI, and what I checked*, under that exact
heading. The note is one or two lines and has two parts: *What I asked AI* and *What I checked*. When
no AI tool was used, the note says "No AI used".

- **How we check what an AI tool wrote before we use it:** We read and understand the AI-generated code and test the changes before merging.

## When someone stops contributing

<table width="100%"><tr></tr><tr><td>

**Guidance.** Agree this now, while everyone is calm. One line for each of the three points below is
enough. The last line is the course's default: keep it or change it.

**Example:** If a member does not answer for three working days, their pair partner contacts them
directly. If a task is still open a week after its date, we agree a new date at the weekly meeting
and, if needed, a smaller task. If it happens a second time, we share that member's tasks out again
and update this agreement.

</td></tr></table>

- **What counts as stopping for us:** Not responding for three days.
- **What the pair does first:** Contact the team member directly and ask what happened.
- **What the whole team does next:** Agree on a new deadline or redistribute the work if necessary.
- **How we record what happened:** We update the team agreement when roles or responsibilities change.

## Agreed by

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per member: their first name or GitHub username, and the date they
agreed. The date of the meeting where you wrote the agreement is fine. Add a row for each further
member. Update the agreement when a member leaves or joins, or when the roles change.

**Example:** Aya, 2 March 2026.

</td></tr></table>

| Member | Date |
| --- | --- |
| Arvin | 29 November 2026 |
| Arjen | 29 November 2026 |
| Gust | 29 November 2026 |
| Henri | 29 November 2026 |
| Wyl | 29 November 2026 |

