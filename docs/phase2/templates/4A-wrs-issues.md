# Template: 4A. WRS Issues (§2)

Part of the WRS (grade weight 30%)

## What's asked

- As in Phase I: discuss the issues (incompleteness, inconsistency, ambiguity, redundancy, unsoundness) found in this second round of analysis, and for each one give the options considered, the tradeoffs, and the decision.
- The issues must cover the new Phase II definition: safety, technical feasibility, maximal use of sensors, and HIPAA.
- From the Phase I feedback: find more issues, especially missing requirements the definition never states. Go beyond one issue per definition item.
- Keep all 18 Phase I issues. Update them only if a Phase II decision changes them.

## Where it goes

- §2.1 Domain / Stakeholders / Objectives (DI), §2.2 Functional (FRI), §2.3 Non-functional (NFRI): add new issues to these.
- New §2.4 "Issues with the Phase II changes to the Preliminary Definition", for the four new items.
- The Summary of Issues moves to §2.5, with updated counts.
- New IDs continue the Phase I numbering: DI6+, FRI7+, NFRI8+. For the §2.4 issues, use a new prefix such as PII1+ (agree on it with 4D).

## Issue format (the same as Phase I)

- Original statement: a quote from the Preliminary Definition, the Masterlist, or Project Specification II §II. For missing requirements, write "Not stated" and name the related statement.
- Classification: Ambiguous / Incomplete / Inconsistent / Redundant / Unsound
- Issue: what's wrong, in 2–4 sentences
- Options: 2 or 3 real choices
- Decision: one option
- Rationale: why, including the tradeoff
- Satisfied by: the IDs that resolve it (fill in with 4B and 4C)

## Phase I issues (keep these; revise them if Phase II changes them)

- DI1 Stakeholder roles, DI2 Connected buildings, DI3 Destinations inside shared spaces, DI4 Navigating between floors, DI5 "Use as many sensors as possible"
- FRI1 Next action from schedule or habit, FRI2 Emergency calls when location is lost, FRI3 Distance and direction instructions, FRI4 Detecting obstacles, FRI5 Presenting route options, FRI6 Missing "Where am I?"
- NFRI1 "Ubiquitous", NFRI2 "Fastest route", NFRI3 Safe, fast, and comfortable, NFRI4 Who customizes the app, NFRI5 Alerting nearby pedestrians, NFRI6 "Usable for blind people", NFRI7 "Easily extensible"

These are likely to change because of Phase II:
- DI5 and FRI4: Phase I limited the sensors and rejected camera obstacle detection. "Maximal use of sensors" reopens both. Write it up as "Revised in Phase II": keep the old decision visible, and add the new decision with its reason (newlist.md, Q1 and Q2).
- FRI1 and NFRI5: Phase I said these "can be revisited in Phase II" (newlist.md, Q7).

## Starter ideas for new issues (check each one, and keep the real ones)

Phase II items
- "Maximal utilization of sensors": Ambiguous and Unsound. "Maximal" isn't testable; running every sensor drains the battery and raises privacy issues; most phones have no temperature sensor.
- "Safety": Ambiguous. Safety of what? Navigation errors, falls, fire evacuation, data?
- "Technical feasibility": Incomplete. Feasible on which phones, with which campus infrastructure?
- "Abide by the HIPPA policies": Unsound or Ambiguous. THEIA is probably not a HIPAA covered entity, and student records are usually under FERPA. Note that the spec spells it "HIPPA".
- Sensor conflicts: Inconsistent. The camera needs the phone held up, but the hands are busy with a cane or dog.

Missing requirements (Incomplete)
- Low battery and phone shutdown during a trip
- Fire alarm or evacuation (elevators unusable)
- Elevator out of service
- A beacon that is dead or moved, or a map that is out of date
- Location and health data: what is stored, for how long, and who can see it
- Consent before sharing location with a caretaker
- Help texts and calls on iPhone (no silent texts) and with no data or cellular signal
- A phone call or other audio interrupting guidance
- Door details (which side, push or pull, automatic doors)
- Choosing an accessible or all-gender restroom
- A remote caretaker changing settings
- A lost or stolen phone (PIN, data on the device)
- Tools for accessibility staff to edit maps and closures
- How requirements will be tested with real blind users

More than one issue per definition item
- Go through every statement of the Preliminary Definition. Any statement with only one issue so far (e.g. "the caretaker comes to help", "use voice recognition", "customizable to every user") gets a second look: what's missing, what could conflict, what can't be tested?

## Done when

- [ ] Every Phase II item (safety, feasibility, sensors, HIPAA) has at least one issue
- [ ] There are clearly more issues than in Phase I, including missing-requirement issues
- [ ] Every issue has options, a decision, and a rationale
- [ ] Revised Phase I issues show both the old and the new decision
- [ ] The Summary of Issues counts are updated
- [ ] The "Satisfied by" IDs are checked with 4B and 4C
