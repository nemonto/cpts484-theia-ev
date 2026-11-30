# Template: 6. Final Presentation + Demo

Part of the presentation and prototype grade (30%). Over Zoom during dead week (Dec 7–11). Everyone attends.

## What the spec and FAQ ask for

There are two parts:
1. A brief slide presentation that recaps the TO-BE scenarios from Phase I (revised based on the instructor's feedback), and assesses how well the prototype handles each one.
2. A demo of the "somewhat" functioning prototype. The expectation is that it can do "something" for each TO-BE scenario.

The Phase I feedback on the scenarios was "Very good", so keep the four pairs and update them only for the new Phase II features.

## Suggested slide outline

1. Title: Project THEIA, Team EV, and all five member names
2. What changed since Phase I: one slide on safety, feasibility, sensors, and HIPAA, and what we added
3. Prototype overview: the platform, what is real, and what is simulated (e.g. beacons)
4–7. One slide per scenario. Each one has:
   - Feature and user group
   - The TO-BE recap (3 bullets)
   - Assessment: works / partly / simulated / not done, each with one line
8. Top-priority scenario (S2) in more depth: the what-if cases and which ones the prototype handles
9. Limitations and next steps (what a real release would need)
10. Q&A

## Scenarios to recap

- S1 Stevie: basic step-by-step guidance (primary user). "Walk ahead 10 steps, then turn left", so he no longer turns too early.
- S2 Alfred: off-route recovery and emergency escalation (primary user, caretaker Bella, campus police). Top priority. "This way is blocked" gives a detour; a missed beacon gives "may be off route"; then a reroute or going back to Spark 233; "Help" or an unresponsive fall sends a text to Bella with his location; campus police are offered.
- S3 Mark: multi-floor navigation by elevator (primary user). "THEIA, lead me to TFLO 131 via elevator"; audio guides him to the elevator, with a buzz on arrival; the floor map switches on floor 1.
- S4 Elena: personal settings and navigation modes (primary user, caretaker). "I'm heading to lunch at the cafeteria"; "THEIA, louder" and "instructions every 10 seconds"; the route avoids the busy main lobby; the caretaker's emergency contacts stay locked.

Add a Phase II line to each scenario where a new feature fits, e.g. a camera sign check for Stevie, a barometer floor check for Mark, or real accelerometer fall detection for Alfred.

## Demo plan

- Run the demo in the same order as the scenario slides. Write a short script per scenario: what to say or tap, and what the audience should hear or see.
- Test sharing the phone screen in Zoom beforehand (screen mirroring, or a camera pointed at the phone). Make sure the phone's audio is heard over Zoom.
- Record a backup video of the full demo in case the live demo fails.
- Rehearse once with the full team, and time it (confirm the time limit with the instructor).
- Decide who presents which slide and who drives the demo.

## Done when

- [ ] Slides cover the four TO-BE scenarios, with an honest assessment of each
- [ ] The demo script is written, and the demo has been rehearsed once
- [ ] The backup recording is made
- [ ] The slides (.pptx and PDF) are in the repo
