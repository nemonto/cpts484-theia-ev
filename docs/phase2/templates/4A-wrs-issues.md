# Template: 4A. WRS Issues (§2)

Owner: James Zuniga · Part of the WRS (30%) · Follow `phase2rule.md`. Every decision matches its Part 1.

## What to do

- Keep the 18 Phase I issues, and add new ones.
- The instructor's Phase I feedback: find more issues, especially missing requirements, and more than one issue per definition item.
- Put the new issues in §2.1–§2.3. Put the issues about the four Phase II changes in a new §2.4. Move the summary to §2.5.
- The IDs continue the Phase I numbering: DI6+, FRI7+, NFRI8+.

## Format (same as Phase I)

- Original statement (or "Not stated" for a missing requirement)
- Classification: Ambiguous / Incomplete / Inconsistent / Redundant / Unsound
- Issue: 2–4 sentences
- Options: 2–3
- Decision
- Rationale
- Satisfied by: FR/NFR IDs

## Revise (keep the old decision, and add the new one)

- **DI5 Sensors:** use the sensor table in phase2rule.md Part 1.3.
- **FRI4 Camera:** reading a sign on request (FR17); always-on detection is a later release.
- **FRI1 Habit learning and NFRI5 Alerting pedestrians:** both stay out, now for privacy reasons (NFR8).

## New issues you must write

| Topic | Decision |
|---|---|
| "Safety" is vague; fire evacuation is missing | FR14 |
| "Maximal use of sensors" can't be tested, and drains the battery | Sensor table; the deferred sensors each get a reason |
| Help texts on iPhone (no silent texts), and with no signal | Phone SMS, no server (NFR9) |
| "HIPPA" (the spec's misspelling): THEIA isn't a covered entity, and student records fall under FERPA | Disclaimer plus on-phone safeguards (NFR8) |
| Low battery during a trip | FR16 |
| "Feasible" on which phones? | NFR9 |
| Guidance can't be paused | FR15 |
| The camera needs hands that are busy with a cane or a dog | Camera on request only (FR17) |

If you want more, possible issues are: an elevator out of service, a dead beacon, an out-of-date map, a lost phone, a phone call interrupting guidance, and door details. Their decisions should reuse an existing FR or defer to a later release. Don't add new features.

Send the finished issues to 4D.
