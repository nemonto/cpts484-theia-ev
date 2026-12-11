# Template: 4B. KAOS Goal Models + World (§1, §3.1)

Owner: Young Kim · Part of the WRS (30%) · Follow `phase2rule.md`.

## What to do

- Read the KAOS Tutorial, and copy its elevator example's style.
- Build the goal models in the KAOS modeling editor. Put the functional goal model in §3.1.2, and the NFR goal models in §3.2.2 (together with 4C).
- Update §1 and §3.1. Don't replace the Phase I content.
- **Agree with 4C first** on the goal names and the agents. Post them in Discord.
  - Agents: THEIA, the user, the caretaker, campus police, accessibility staff, facilities, beacons, phone sensors, and the cellular network.
  - Wearables are not agents.

## Goal tree (edit freely)

Top: Achieve [User reaches an indoor destination safely and independently]
- G1 Achieve [Current location known]
- G2 Achieve [Destination and route accepted]
- G3 Achieve [Timely walk, turn, and stop instructions]
  - Leaf: Achieve [Guidance stopped and resumed on request] (FR15)
  - Leaf: Achieve [Room sign read on request] (FR17)
- G4 Avoid [Collision with known obstacles and closures]
- G5 Achieve [Floor or building changed]
  - Leaf: Achieve [Floor change confirmed by air pressure] (FR18)
- G6 Achieve [Off-route user recovered or helped]
- G7 Maintain [Settings fit the user, with safety settings under caretaker control]
- G8 Maintain [Every function usable without the screen]
- G9 Achieve [Frequent trips started quickly]
- **New:**
  - G10 Achieve [User evacuated safely when a fire alarm sounds] (FR14)
  - G11 Avoid [Help lost to a dead battery] (FR16)
  - G12 Maintain [Health and location data protected] (NFR8)
  - G13 Maintain [Every feature feasible on a standard phone] (NFR9)

## World updates (§3.1)

- **Problems:** keep P1–P8. Add:
  - P9: in a fire alarm, the user can't find the exit, or heads for the elevator
  - P10: a dead battery cuts off help
  - P11: data could be exposed
  - P12: some features need hardware that ordinary phones don't have
- **Objectives:** add IFO9+ (for FR14–FR18), INFO8 (privacy), and INFO9 (feasibility).
- **Assumptions:**
  - Rewrite WA9 (sensors) from the sensor table in phase2rule.md Part 1.3.
  - Add WA10+ from the NFR9 limits: simulated beacons; on an iPhone, a tap is needed to send a text; not every phone has a barometer; the signal may drop.
- **Stakeholders:** keep the six. No new data role, because the data stays on the phone.
- **§1:** update the purpose, the scope (FR14–FR18, NFR8–NFR9), and the definitions (goal, agent, obstacle, expectation, HIPAA, Evacuation mode).

## KAOS editor setup

1. `git clone https://github.com/OrdinaryHyphen/KAOS-modeling-editor`
2. `cd KAOS-modeling-editor`
3. `npm install`
4. `setup.bat`
5. `start.bat`

- It needs Python and Node.js, and it was tested in Chrome.
- If there's no export option, use screenshots.
- If it won't run, tell the team in Discord early.

Send the finished sections to 4D.
