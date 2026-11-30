# Template: 4B. KAOS Goal Models + World (§1, §3.1)

Part of the WRS (grade weight 30%)

## What's asked

- KAOS goal models are required, built with a modeling tool, and placed in the matching sections of the WRS template (KAOS Tutorial p. 39).
- Do Reading Assignment 5 (the KAOS Tutorial) first. The FAQ recommends copying the style of its elevator example.
- Update the Phase I content (§1, §3.1) for the Phase II changes. Don't discard it.

## Agree with 4C first (about 30 minutes, before drawing)

- The top goal and the names of the first-level goals
- The list of agents (4C assigns them, but your leaf goals have to fit them): THEIA app, primary user, caretaker, campus police, accessibility staff, facilities, beacons, phone sensors (one per sensor, or grouped), cellular network or alert server (newlist.md, Q4), and wearables (if newlist.md Q6 puts them in)
- Naming style: Achieve [...], Maintain [...], Avoid [...]

## KAOS goal model basics

- Goals are refined top-down. AND-refinement means all sub-goals together achieve the parent. OR-refinement means alternative ways of achieving it.
- A leaf goal assigned to one software agent (THEIA) is a requirement. A leaf goal assigned to one environment agent (a user, a beacon, staff) is an expectation.
- Domain properties are facts about the world that a refinement relies on (e.g. "every room has a beacon").
- Non-functional goals (safety, usability, privacy) are modeled as goals too, refined until they can be tested.
- Each figure gets a caption, e.g. Figure 2. Goal: "User reaches an indoor destination safely and independently".

## Where the models go

- §3.1.2 Goals: the functional goal model (one tree, or one figure per main goal), next to the Goal table.
- §3.2.2 Non-functional requirements: one goal model per NFR group (safe, usable, available, private/HIPAA, feasible, and so on). 4C owns §3.2.2's tables, so place the figures there with 4C.

## Starter goal tree (edit freely)

Top: Achieve [User reaches an indoor destination safely and independently]
- Achieve [Current location known] (G1)
- Achieve [Destination and route accepted] (G2)
- Achieve [Timely walk, turn, and stop instructions] (G3)
- Avoid [Collision with known obstacles and closures] (G4)
- Achieve [Floor or building changed] (G5)
- Achieve [Off-route user recovered or helped] (G6)
- Maintain [Settings fit the user, with safety settings under caretaker control] (G7)
- Maintain [Every function usable without the screen] (G8)
- Achieve [Frequent trips started quickly] (G9)
- New goals from the Phase II decisions, e.g. Maintain [Health and location data protected] (HIPAA), Achieve [Safe evacuation when an alarm sounds], Achieve [Hazards recognized by camera on request]

## Phase I World content to update (§3.1)

Problems (P1–P8, keep them; add P9+ for Phase II)
- P1 The user can't tell where they are or which way leads to the destination
- P2 The user doesn't know how far to walk or exactly when to turn or stop (S1: Stevie)
- P3 Static obstacles and blockages aren't known in advance
- P4 Changing floors or buildings is hard (S3: Mark)
- P5 When lost or hurt, the user can't tell helpers where they are (S2: Alfred)
- P6 Users have different needs and can't adjust the app without help (S4: Elena)
- P7 Typical apps depend on the screen, and voice fails in noise
- P8 Users repeat the same trips and start each one from scratch
- Possible new ones: data privacy (health and location data), safety events beyond navigation (fire, low battery), features that today's phones can't support

Goals G1–G9: as in the tree above. New goals are G10+, each with backward (P) and forward (objective) traceability.

Objectives: IFO1–IFO8 and INFO1–INFO7 (Safety, Fast, Comfortable, Usability, Ubiquity, Customizability, Extensibility). Add IFO9+ for the new sensor features, and INFO8+ for privacy/HIPAA and feasibility.

Domain and world assumptions (ID1–ID3, WA1–WA9)
- ID1 indoor campus buildings with beacons, including mapped connectors. ID2 room to room, with public pass-through rooms only. ID3 multiple floors (the user operates the elevator or stairs).
- WA9 (sensors) must be rewritten for the Phase II sensor decision (newlist.md, Q1). Add WA10+ for new assumptions, e.g. which phone sensors exist, a barometer for floor changes, and data/cellular coverage.

Stakeholders: keep the six from Phase I. Consider adding a data or privacy role if newlist.md Q5 calls for it.

§1 Introduction: update the purpose (Phase II, KAOS), the scope (new sensors and safety features, and what is still out of scope), the objectives and success criteria, the definitions (add goal, requirement, expectation, agent, obstacle, domain property, HIPAA, and the new sensors), and the overview.

## KAOS modeling editor setup (from its README)

- Install Python and Node.js.
- `git clone https://github.com/OrdinaryHyphen/KAOS-modeling-editor`
- `cd KAOS-modeling-editor` (the README says `cd graphviz-visual-editor`, but the cloned folder is named KAOS-modeling-editor)
- `npm install`, then run `setup.bat` (it installs stanza, graphviz, flask, and flask_cors through pip; use conda if pip fails)
- Run `start.bat`. It's Windows-oriented and was tested in Chrome.
- It's built on GraphViz. The README doesn't cover export, so check early how to get an image out. Use a screenshot if there's no export option.
- If it won't run, tell the team in Discord early so we can ask the instructor about another tool.

## Done when

- [ ] A functional goal model is in §3.1.2, and the NFR goal models are in §3.2.2
- [ ] Every leaf goal can be assigned to exactly one agent (check with 4C)
- [ ] The Phase II goals are included (safety, sensors, HIPAA, feasibility)
- [ ] P, G, objectives, ID/WA, stakeholders, and §1 are updated, with new IDs continuing the Phase I numbering
- [ ] All models were built in the tool, with figure captions
