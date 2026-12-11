# Template: 5. Functional Prototype + User Manual

Owner: Justus Jones · Part of the presentation and prototype grade (30%) · Follow `phase2rule.md` Part 3 §5 and §6.

## Deadlines

- **Fri, Dec 11, 2:20 PM: the demo meeting. The prototype grade is decided there.**
- Thu, Dec 10: the prototype is finished and tested on the demo phone. After that, only bug fixes.
- Sun, Dec 13: user manual v2, matching what the demo showed.

## What it must be

- It runs, and has real logic or simulation behind it, not just screens.
- It shows each of the 4 scenarios live, and each scenario shows its own function.
- Every simulated part is written down.

## Build it like this

- A mobile web app in plain HTML, CSS, and JavaScript, on GitHub Pages (free, with the HTTPS that the microphone and motion sensors need). On a free account, Pages needs a public repo.
- No framework, no backend, and no API keys.
- Demo it in Chrome on Android. On an iPhone, there's no vibration: show an on-screen buzz instead.
- Files:
  ```
  prototype/
    index.html   screens + tester panel
    style.css    large text, high contrast
    app.js       guidance, voice, vibration, sensors
    map.js       building graph (Spark, TFLO, cafeteria)
    README.md    how to open it, what is simulated
  ```
- **Map:** nodes are beacons (rooms, junctions, elevators, stairs, exits). Edges are hallways, with a length, a turn, and tags (busy, stairs, closed).
- **Routes:**
  - Fast: least time
  - Safe: no stairs, and avoids obstacles
  - Comfortable: avoids busy areas, with at most 25% extra time
  - Evacuation (FR14): the nearest exit, never the elevator
- **Guidance:** speaks each leg ("Walk ahead 10 steps, then turn left"), warns 5 steps before a turn, and gives a long buzz on arrival.
- **Browser features:**
  - speechSynthesis and SpeechRecognition (voice)
  - DeviceMotion (fall = a hard shake)
  - Microphone loudness for 3 s or more (fire alarm)
  - navigator.vibrate (buzz patterns)
- **Tester panel:**
  - Scenario buttons, "Start S1" to "Start S4", each starting its scenario in one tap
  - Event buttons: next beacon, go off route, block this hallway, change floor, lose signal, trigger a fall, and simulate a fire alarm
- A button for every voice command, as a backup.
- The help text is shown on screen (building, floor, nearest room, time, Bella). It is not really sent.
- The HIPAA disclaimer is on the first screen.
- Use the commands, buzz patterns, and timings from phase2rule.md Part 2, plus the Phase I commands in the user manual v1.1.

## What each scenario must show

From the Phase I TO-BE scenarios, plus Phase II:

| Scenario | The demo shows |
|---|---|
| S1 Stevie: basic step-by-step guidance | Enter or say the start and the destination → "Walk ahead 10 steps, then turn left" with the 5-step warning → "Stop" / "Continue" (FR15) → arrival with a long buzz |
| S2 Alfred: off-route recovery and emergency | "This way is blocked" → a new path. Missed beacon → "You may be off route" → guided back to Spark 233. "Help", or a shake (fall) → 30 s countdown → the SMS to Bella with his location on screen → campus police offered |
| S3 Mark: multiple floors by elevator | "THEIA, lead me to TFLO 131 via elevator" (from TFLO 239) → audio cues to the elevator → a buzz on arrival → on floor 1 the map switches → guidance continues |
| S4 Elena: settings and modes | "I'm heading to lunch at the cafeteria" + double-tap to confirm → "THEIA, louder", "instructions every 10 seconds", each confirmed aloud → the route avoids the busy main lobby → the caretaker's emergency contacts stay locked |
| New: fire alarm (FR14) | A loud sound, or the tester button → strong buzz, "Do not use the elevator" → route to the exit, or to the stairwell landing if "no stairs" is set → caretaker text on screen → "Cancel" returns to the route |

**Match the WRS goals (Jindo's 4B update, Dec 8):** G10 (evacuated safely when a fire alarm sounds) is the FR14 demo. G12 (health and location data protected) is the disclaimer, plus S4's locked contacts. G13 (feasible on a standard phone) is why the prototype is browser-only. G11 (help lost to a dead battery) is FR16, spec only: not in the demo, because iPhone browsers can't read the battery level. Wearables are not agents, so don't show or mention a watch.

Vibe-coding tip: give the AI phase2rule.md Parts 1–2 and this table as the spec. Build one scenario at a time, and test each one on the phone. Log your prompts in your AI log.

## User Manual v2

- Keep the v1.1 sections, and add: how to open the prototype (the link, and the microphone and motion permissions), the fire alarm, Stop/Continue, the tester panel, the disclaimer, and the limits (simulated beacons; on an iPhone, no vibration; no low-battery alert yet, FR16).
- Write it for a screen reader: numbered steps, never "look at the screen", and say what the user hears or feels at each step.
- Save it as `5-UserManual.pdf`.
