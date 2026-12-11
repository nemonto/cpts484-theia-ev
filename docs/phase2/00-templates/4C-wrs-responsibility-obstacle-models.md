# Template: 4C. KAOS Responsibility + Obstacle Models + RS (§3.2)

Owner: Austin Aragon · Part of the WRS (30%) · Follow `phase2rule.md`.

## What to do

- **Responsibility models** (required), in §3.2.1. Each leaf goal from 4B has exactly one agent. THEIA gets requirements; people, beacons, sensors, and the network get expectations. Agree on the goal names and the agents with 4B first.
- **At least one obstacle model** (required). Send it to 4D for §3.2.3.
- Object and operation models are optional. Skip them.
- Build everything in the KAOS modeling editor, and give each figure a caption.

## Obstacle models (suggested)

1. **Obstacles to G6, Achieve [Off-route user recovered or helped]** (from the Phase I S2 what-if cases):

   | Obstacle | Resolution |
   |---|---|
   | No beacon nearby | Announce the last confirmed location, and guide along the nearest wall |
   | Unresponsive fall | A 30 s countdown, then an SMS to the caretaker |
   | False alarm | The user says "Cancel" |
   | Caretaker doesn't respond | Offer campus police |
   | No signal | Retry every 30 s |

2. **Fire alarm during navigation:**

   | Obstacle | Resolution |
   |---|---|
   | The elevator is unusable | Evacuation mode never uses elevators (FR14) |
   | The user can't use stairs | Guide them to the stairwell landing, text the caretaker, and offer campus police |
   | The loud noise isn't an alarm | The user says "Cancel" |

## Requirements

- Keep FR1–FR13 and NFR1–NFR7. Two updates:
  - FR12 Navigation modes: add Evacuation mode.
  - FR10 Help and emergency: note that the prototype uses the real accelerometer.
- Add FR14–FR18 and NFR8–NFR9 exactly as described in phase2rule.md Part 1.2, with the same priorities.
- Use the Phase I table format:
  - FR: Description, Specifications (FSn.m), Satisfies Issue, Satisfies Objectives, Scenario/Prototype, Priority
  - NFR: Description, Acceptance criterion, Operationalized FRs, Satisfies Issue, Satisfies Objective, Constrains, Scenario/Prototype, Priority
- All the numbers come from phase2rule.md Part 2.3.
