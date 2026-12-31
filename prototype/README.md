# First-pass prototypes — disposable

No production code, accounts, payment provider, mailing service, database, or real attendee data. The event logo and Instagram artwork were not available. The lettering and graphics are placeholders, not new branding.

For the shareable comparison use `/designs` on the preview site. The three
layouts and their licensed font live in `start/public/designs/`. The `landing.html`
and `assets` links here keep the original local URLs working.
From the repository root, run `python3 -m http.server 4173 --bind 127.0.0.1 --directory prototype`.

- [Festival](http://127.0.0.1:4173/landing.html?variant=A): atmosphere first, then a bold programme panel.
- [Tournament poster](http://127.0.0.1:4173/landing.html?variant=B): type-led poster, then a chronological programme.
- [Ticket first](http://127.0.0.1:4173/landing.html?variant=C): price and minimum team total beside the introduction.
- [Organiser walkthrough](http://127.0.0.1:4173/organiser.html): compare the original payment, current headcount, payment follow-up, and check-in status as they change. This file also opens directly without a server.

The three public variants share the same mock signup. Try **Vul demo in**, tick the age declaration, and select a simulated outcome at checkout. Use the arrows above the page to compare layouts. See [the design pass](DESIGN.md) for decisions and open visual questions.

The [TanStack Start prototype](../start/README.md) follows the selected blue Festival direction and replaces the organiser simulator's visible state with a check-in list and a separate all-registrations view.

Questions for review:

1. Which version would make you want to share the link with your team? Is the minimum team price clear before you reach the form?
2. In the organiser walkthrough, can the check-in desk tell what changed and what still needs attention? What information would they need in the overview rather than the team details?

Record the answers in the spec, not in the prototype code.
