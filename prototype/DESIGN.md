# Hercules prototype design pass

These are candidates for the spec interview, not approved production designs.

## Public site: a handball event printed as a festival poster

The Factory taste draw offered **Loud and flat**, **The page is the object**, and **Colour chapters** (seed `19062027`). We kept the three prototype routes and used flat colour and large lettering across them. The blue handball becomes the Festival poster's graphic; the timeline reads like a printed programme; the ticket version puts the price and team minimum together. The live element is the team total, calculated from the chosen headcount in the signup form.

The date, venue, age limit and signup action belong on the first screen. Mauro preferred A and asked for club blue `#00BFFF` as the main field instead of pink. Lime `#B7FF00` draws attention to signup, pink `#FF3EAD` and purple `#6428FF` are small accents, and red `#FF3131` marks 18+. Use ink `#141122` or white for readable text. Use `16–32px` page gutters, a maximum content width of `70rem`, and flat buttons at least `48px` tall. The static prototype uses self-hosted Archivo Variable 5.3.0 (SIL Open Font License, included with the asset) with system body type. The approved logo and artwork can change that choice.

The initial render used three-line titles, boxed cards, hard shadows, and a floating comparison bar that covered copy at some scroll positions. The revision limits titles to two lines, makes the date prominent, replaces decorative cards and shadows with flat fields, and puts the comparison bar above the design. Keep keyboard changes instantaneous. Only pointer presses get `100ms`/`150ms` scale feedback using Emil's ease-out curve; reduced-motion users get the immediate colour state. No scroll effects, looping footage, stock photos, or invented club branding for this prototype.

## Organiser walkthrough: a desk tool, not a campaign page

The question is whether a volunteer can see whether a team is checked in and whether anything needs attention, without confusing that with the original payment. The verified payment, current headcount, follow-up flag, and check-in status must have distinct labels. Text must communicate status even without colour. Keep the history and the scenario controls secondary to the current state. The walkthrough uses mock data and is not a full organiser dashboard.

The first mobile render buried the check-in desk under two explanations and a long detail panel. The design pass puts the desk first, links straight to the scenarios, uses 16px mobile gutters and readable sentence-case labels, and reserves purple for controls and colour tints for status. No motion on this repeated-use surface.

The [TanStack Start prototype](../start/README.md) tries the actual volunteer workflow rather than exposing the simulator's state: open the check-in list, read a team's current status, mark arrival or undo it, and expand details only when needed. Keep the older walkthrough for testing decisions, not as the visual model for the organiser dashboard.

## Evidence and gaps

- Chromium measured the public variants at 320, 390, 768 and 1440px: two-line titles, exact palette, primary action within the first screen and no horizontal overflow. Clicked through the variant switcher, reduced-motion setting, 18+ and team-size validation, and pending and successful mock checkout.
- Chromium measured the organiser mock at the same four widths without horizontal overflow. The check-in desk starts 474px down at 390px width. All three guided workflows completed with the €200 original payment intact. The Factory app inspector flagged the required brand purple and the intentionally fictitious email address; it reported no other findings on that mock.
- The Factory inspector expects authentic imagery and more motion than these previews include. The official logo, campaign photographs and Instagram artwork have not been supplied. Its early-title check also selects the first `h1` even if it belongs to a hidden variant; the browser check measured the visible title. These previews are not a production design pass.
- The organiser walkthrough surfaced two spec questions: what amount or reason should accompany a **payment follow-up** flag, and how should a second payment attempt be handled if the first may still confirm? The demo shows the issue; it does not decide the answers.
