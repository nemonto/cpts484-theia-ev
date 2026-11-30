# Template: 4C. KAOS Responsibility + Obstacle Models + RS (§3.2)

Part of the WRS (grade weight 30%)

## What's asked

- KAOS responsibility models are required.
- At least one obstacle model is required (KAOS Tutorial p. 34).
- Object and operation models are optional.
- All of them must be built with a modeling tool and placed in the matching WRS sections (KAOS Tutorial p. 39).
- Add new or updated FRs and NFRs for the Phase II decisions (newlist.md).

## Agree with 4B first

- Use the same goal names and the same agent list (see the 4B template). Every leaf goal in 4B's models should appear in exactly one of your responsibility models.

## KAOS basics

- Responsibility model: an agent is linked to the requirements or expectations it is responsible for. Each leaf goal has exactly one responsible agent. A software agent (THEIA) gets requirements, and an environment agent (a person, beacon, or sensor) gets expectations.
- Obstacle model: an obstacle is a condition that obstructs a goal. Obstacles can be refined with AND/OR. Each obstacle gets a resolution: a new or changed goal that avoids, reduces, or mitigates it.
- Optional object model: the entities (Route, Beacon, BuildingMap, Segment, HelpAlert, Setting, ...) and how they relate. Optional operation model: the operations that carry out each requirement.

## Where the models go

- §3.2.1 Functional requirements: the responsibility models. Group them however reads well, e.g. one per agent (THEIA, user, caretaker, beacons and sensors, staff) or one per FR group (navigation, recovery and help, settings). Captions look like Figure n. Responsibility: "Off-route user recovered or helped".
- Obstacle models go in the Functional Requirement Specification section (§3.2.3, owned by 4D), near the specs that resolve them. Send the figures to 4D.

## Ready-made obstacle candidates (the Phase I top-priority "what-ifs")

These obstruct Achieve [Off-route user recovered or helped] in S2 (Alfred):
- No beacon nearby. Resolution: announce the last confirmed location, and guide along the nearest wall until a beacon is found.
- An unresponsive fall. Resolution: a 30-second countdown, then text the caretaker and call the first emergency contact.
- A false alarm. Resolution: the user says "Cancel" within the countdown.
- The caretaker doesn't respond within 2 minutes. Resolution: offer to call campus police.
- No cellular signal. Resolution: tell the user, retry every 30 s, and send as soon as the phone connects.

Other candidates: a dead beacon or an out-of-date map, low battery, a fire alarm (elevator unusable), the camera misreading a sign, voice not recognized in noise (resolved by gestures), and an iPhone not allowing silent texts (newlist.md, Q4).

## Phase I requirements to keep and update

FR1–FR13
- FR1 Where am I
- FR2 Destination and starting point input
- FR3 Route options
- FR4 Step-by-step guidance
- FR5 Arrival
- FR6 Static obstacle warning
- FR7 Blockage report and reroute
- FR8 Floor and building change
- FR9 Off-route detection and recovery
- FR10 Help and emergency
- FR11 Two-level settings
- FR12 Navigation modes
- FR13 Schedule-based suggestion

NFR1–NFR7: Safety, Fastest route (definition), Comfort, Usability for blind users, Ubiquity/availability, Customizability, Extensibility.

New ones continue the numbering: FR14+ and NFR8+. Examples, depending on the newlist.md decisions:
- FRs: read a room sign by camera; fire alarm evacuation mode; low-battery alert; floor confirmation by barometer; wearable input
- NFRs: privacy/HIPAA safeguards; battery use; feasibility on standard phones

## Requirement formats (the same as Phase I)

FR table
- Description
- Specifications (FSn.1, FSn.2, ...)
- Satisfies Issue
- Satisfies Objectives
- Scenario / Prototype
- Priority (High / Medium / Low)

NFR table
- Description
- Acceptance criterion (testable)
- Operationalized FRs
- Satisfies Issue
- Satisfies Objective
- Constrains
- Scenario / Prototype
- Priority

## Numbers to keep consistent (from Phase I)

- 5-step warning before a turn or obstacle
- Up to 3 routes, with a 10 s auto-pick
- Off route = an unexpected beacon, or the expected beacon is 30 s late; 3 buzzes
- 2 minutes of failed recovery, then offer to text the caretaker
- Help: auto-text after 10 s with no answer
- Fall check: 30 s countdown
- Caretaker gets 2 minutes, then THEIA offers campus police
- No signal: retry every 30 s
- Detour within 3 s
- "Location unknown" after 10 s without a beacon
- Answers within 2 s
- Fast mode: 5 s per turn and 60 s per elevator wait. Comfortable mode: at most 25% extra time.

## Done when

- [ ] Responsibility models cover every leaf goal, with exactly one agent each
- [ ] At least one obstacle model, with resolutions, has been sent to 4D
- [ ] New FRs and NFRs for the Phase II decisions, each with a priority and traceability
- [ ] The Phase I FRs and NFRs are updated where the Phase II decisions change them
- [ ] All models were built in the tool, with figure captions
