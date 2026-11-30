# Template: 5. Functional Prototype + User Manual

Part of the presentation and prototype grade (30%)

## What the spec and FAQ ask for

- The prototype must run, and be functional in some way, even if it's incomplete.
- It must address at least some aspects of each of the 4 TO-BE scenarios. It doesn't need to be fully functional.
- Preferred format, in order: a real phone app > a phone app in a desktop simulator > a desktop or web app.
- It should not be UI-only. Some backend logic or simulation has to happen.
- Document every assumption (e.g. "beacons are simulated").
- Vibe coding is allowed and encouraged. Give the AI our requirements and understanding, not just "build a navigation app".
- It comes with a refined user manual, updated from the Phase I manual (v1.1).

## Decide first (newlist.md)

- Platform: Q8
- Location method: Q9
- Demo scope: Q10
- Which new sensors to demo: Q1 and Q2

## Suggested design

- A building map stored as a graph: nodes are beacons (rooms, junctions, elevators, stairs), and edges are hallway segments with a length, turn direction, obstacles, closed or open, and tags (busy, stairs).
- A route engine: up to 3 routes, ranked by mode.
  - Fast: least time, at 5 s per turn and 60 s per elevator wait
  - Safe: no stairs, avoids obstacle segments
  - Comfortable: fewest turns, avoids busy areas, at most 25% extra time
- A guidance loop: speaks each leg ("Walk about 20 steps, then turn left"), warns 5 steps before a turn, says "Stop. Turn left now", and announces arrival.
- A simulator or tester panel, with buttons for:
  - next beacon
  - go off route
  - block this hallway
  - change floor
  - lose signal
  - trigger a fall (or use the real accelerometer)
- Voice input, with gestures and buttons as a backup. Spoken output, plus vibration.
- Fake contacts (Bella as caretaker). The help text can be simulated (shown on screen or in a log) if real SMS isn't possible.

## Behavior to keep (from Phase I)

Voice commands
- "Take me to ___" / "I'm heading to ___"
- "Start from ___"
- "Yes" / "No"
- "1", "2", "3"
- "Where am I?"
- "Repeat"
- "This way is blocked"
- "Help"
- "Cancel"
- "Louder" / "Quieter"
- "Speak faster" / "Speak slower"
- "Instructions every ___ seconds"
- "Fast mode" / "Safe mode" / "Comfortable mode"
- "Lead me to ___ via elevator"

Gestures
- Tap anywhere: talk
- Double-tap: yes, or repeat
- Two-finger double-tap: Where am I
- Two-finger hold for 2 s: Help
- On the off-route screen, tap the top or bottom half: option 1 or 2

Vibrations
- 1 short buzz: turn now, a confirmation, or arrived at the elevator
- 1 long buzz: arrived
- 3 buzzes: off route
- Strong continuous buzz: Help or fall check

Timings
- 5-step warnings before turns and obstacles
- 10 s route auto-pick
- Off route = an unexpected beacon, or the expected beacon is 30 s late
- 2 minutes of failed recovery, then ask to text the caretaker
- Help with no answer for 10 s: auto-text
- Fall: "Are you OK? I will text Bella in 30 seconds. Say Cancel to stop."
- Caretaker gets 2 minutes, then THEIA offers campus police
- Detour within 3 s
- "Location unknown" after 10 s without a beacon
- Default step length 0.7 m

Settings
- User settings: volume, speech rate (0.5×–2×), instruction interval (5–30 s, or turns only), vibration strength (off/low/high), mode
- Caretaker settings, behind a PIN: emergency contacts, fall detection, default mode, "no stairs"

Help text contents
- Building, floor, nearest room, the last update time, and a map link

## What each scenario must show (minimum)

- S1 Stevie: "Take me to Spark 233" → confirm → spoken steps with the 5-step turn warning → arrival with a long buzz
- S2 Alfred (top priority): "This way is blocked" → detour. Missed beacon → 3 buzzes → "Say 1 to find a new route, or 2 to go back to Spark 233". "Help" → help options → auto-text to Bella with the location. Fall → 30-second countdown.
- S3 Mark: "Lead me to TFLO 131 via elevator" (from TFLO 239) → buzz at the elevator, "Call button on your right. Go to floor 1" → floor confirmed → map switches → guidance continues
- S4 Elena: "I'm heading to lunch at the cafeteria" → "THEIA, louder" and "instructions every 10 seconds" confirmed aloud → Comfortable route avoids the main lobby → the caretaker PIN keeps the contacts locked
- New: at least one Phase II sensor or safety feature (from newlist.md)

## Vibe-coding tips

- Paste in the behavior list above, plus the agreed new features, as the AI's spec.
- Ask for the simulator panel explicitly, so the demo can run anywhere.
- Build one scenario at a time, and test it on a phone after each one.
- Log your prompts and what you rejected in your AI log.
- Never commit API keys.

## User manual v2 (update from v1.1)

- Keep the Phase I sections:
  1. About THEIA
  2. First-time setup (caretaker)
  3. Basic controls
  4. Going to a room (S1)
  5. Changing floors by elevator (S3)
  6. If you are lost or need help (S2)
  7. Settings and navigation modes (S4)
  8. Quick reference
  9. Limitations
- Add:
  - How to install and run the prototype
  - The new sensor and safety features
  - The tester or simulator panel (for the demo)
  - The HIPAA disclaimer (agreed text in newlist.md, Q5)
- Style: written to be read aloud by a screen reader. Use numbered steps, never "look at the screen", and say what the user will hear or feel at each step.
- Export to PDF.

## Done when

- [ ] It runs (on a phone, if possible), and can be shown over Zoom
- [ ] Each of S1–S4 works at least at the minimum above
- [ ] At least one new Phase II sensor or safety feature works
- [ ] A list of assumptions and simulated parts is written
- [ ] The code (or a link to it) and run instructions are in the repo
- [ ] User manual v2 PDF
