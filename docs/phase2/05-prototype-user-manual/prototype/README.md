# THEIA functional prototype (Phase II)

A mobile web app that guides a blind user through Spark and TFLO by voice and vibration. The page opens as the phone screen. The Tester button in the bottom-right corner opens a tester panel that simulates the world (beacons, falls, the fire alarm). There is real logic behind it: a building map stored as a graph, a route engine with three modes, a guidance loop, and a voice-command parser.

Platform: plain HTML, CSS and JavaScript (phase2rule.md, Q8). No build step, no dependencies, no API keys. The font is Atkinson Hyperlegible Next, made by the Braille Institute for low-vision readers. It loads from Google Fonts; offline, the page uses the system font.

| File | What it is |
|---|---|
| `index.html` | The phone screen, the settings screen, and the tester panel |
| `app.js` | Speech, vibration, gestures, the guidance loop, and the simulator |
| `engine.js` | Route search, turn-by-turn wording, and voice-command parsing |
| `map.js` | The Spark (floor 2) and TFLO (floors 1–3) maps; every node is a beacon |
| `test.js` | Checks the engine against S1–S4 and the fire evacuation |

## How to run it

On a laptop (this is what the Zoom demo uses):

1. Open a terminal in this folder.
2. Run `python -m http.server 8484`
3. Open http://localhost:8484 in Chrome or Edge. Firefox has no speech recognition, so use the typed commands there.
4. Allow the microphone the first time you tap the phone to talk.

On a phone: voice input and the motion sensors only work on an HTTPS page, so serve the folder over HTTPS (for example GitHub Pages on a fork) and open that address. Vibration works in Android Chrome; iPhone browsers have no vibration, so the phone frame shakes and the header shows "Vibration: short" (or long, three, strong) instead.

Run the logic checks with Node: `node test.js` prints "All checks passed."

## The phone screen

The screen backs up the voice for low-vision users and for anyone watching. Each screen has one large item and one band.

- **Navigation:** the big number counts the steps left, the arrow above it is the next turn, and the bar under it fills as you walk.
- **The band** across the screen says what to do now. Its colour is the state: yellow-green while guiding, silver when stopped or the location is unknown, white while listening, red during a fire evacuation.
- **Off route** (Phase I Screen 3): the screen splits in two. The top half shows option 1, the bottom half option 2.
- **Help and the fall check** (Screen 4): the whole screen turns red and lists what you can say.
- **Under the band:** the last thing THEIA said.
- **Settings** (Screen 5): hold the sliders button at the top right for 2 seconds, or say "open settings". It fills in yellow-green while you hold it, and sliding your finger off cancels. A quick tap only tells you how.

### Why nothing on the screen can be tapped by accident

The whole phone is one big **Talk to THEIA** button. Route choices, help answers, and the off-route halves show what you can say; you answer by voice. A stray touch can only start listening. It can never pick a route, call campus police, or cancel a fall alert.

This changes Phase I's off-route screen, where tapping the top or bottom half chose the option. We made the change because THEIA's users are blind, and a hand brushing the glass would otherwise answer for them.

**Screen readers (VoiceOver, TalkBack).** Most blind users have one on. Touching the screen then reads "Talk to THEIA", and double-tapping starts listening, as in any app. The screen reader keeps double-tap and two-finger gestures for itself, and a web page can't take them back. With a screen reader on, say "yes", "repeat", "where am I", and "help" instead of using those gestures.

## Using the tester panel

Click **Tester** in the bottom-right corner to open it, and the X to close it. On a phone it slides up from the bottom.

- **Load a scenario:** each button resets the app, puts that scenario's user at their start room, and fills the "What the user says" lines.
- **What the user says:** tap a line, type a command and press Say, or tap the phone screen and speak.
- **Gestures:** buttons for double-tap, two-finger double-tap, and two-finger hold. On a touch screen you can also do them on the phone screen itself.
- **Simulate the world:**
  - Walking runs on its own at 2 steps a second. Pause walking stops it; Next beacon jumps ahead to the next beacon.
  - Wrong turn: the user walks into a side hallway (an unexpected beacon).
  - Miss next beacon: the expected beacon is not detected for 30 seconds.
  - Lose signal: no beacon for 10 seconds, so THEIA says "Location unknown". Press it again to bring the signal back.
  - Fall, Fire alarm, Bella replies, and No reply (2 min) do what they say.
  - At an elevator, "Doors open on floor N" buttons pick the floor where the doors open.
- **Map:** the current floor. The route is black, the user is the yellow-green dot, a blocked hallway is red and dashed, and the busy main lobby is brown.
- **Event log:** everything THEIA says, every buzz, and every simulated text and call, newest first.

## The four scenarios

Each one starts by loading its preset. The lines in quotes are what the user says.

**S1 Stevie: step-by-step guidance.** "Take me to Spark 233", "Yes", "1". THEIA says "Walk about 20 steps, then turn left", warns about a bench 5 steps ahead, says "In 5 steps, turn left", then "Stop. Turn left now." It finishes with "Spark 233 is on your right. You have arrived." and a long buzz.

**S2 Alfred: off route and emergency help (top priority).**
1. "Take me to the Spark elevator", "Yes", "1".
2. After "Passing Spark 233", press Miss next beacon. Three buzzes, then "Say 1 to find a new route, or 2 to go back to Spark 233." Say "2".
3. Back at Spark 233, THEIA asks to continue. Say "Yes", then "This way is blocked". THEIA reports the blockage and gives a detour within 2 seconds.
4. Say "Help". If no one answers for 10 seconds, THEIA texts Bella the building, floor, nearest room, time, and a map link. "Text caretaker" sends it at once. Press No reply (2 min), then say "Yes" to call campus police.
5. Press Fall: "Are you OK? I will text Bella in 30 seconds. Say Cancel to stop."

**S3 Mark: elevator.** "Lead me to TFLO 131 via elevator", "Yes", "1". At the elevator: a short buzz and "The call button is on your right. Go to floor 1." Press "Doors open on floor 3" to show the wrong-floor warning, then "floor 1". THEIA confirms the floor, the map switches to floor 1, and guidance continues to "TFLO 131 is on your left."

**S4 Elena: settings and modes.** Her caretaker set Comfortable mode. "I'm heading to lunch at the cafeteria", "Yes": route 1 skips the main lobby, and route 2 is named as going through it. During the walk, "THEIA, louder" and "Instructions every 10 seconds" are confirmed aloud. "Remove Bella from my contacts" is refused: contacts are caretaker settings behind the PIN. Say "Open settings" (or hold the sliders button, top right, for 2 seconds) to see the settings screen; the demo PIN is 1234.

**Phase II safety features:** fire alarm evacuation (never the elevator; a user with "No stairs" set, like Mark, is taken to the stairwell landing, and THEIA texts the caretaker and offers campus police), the "Stop" and "Continue" commands, fall detection with the phone's real accelerometer, the "Location unknown" warning, and the HIPAA disclaimer on the settings screen.

## Assumptions and simulated parts

- **Beacons are simulated** (phase2rule.md, Q9). Each map node stands for one Bluetooth beacon, and the tester panel decides which beacon the phone "hears".
- **The maps are made up.** Spark floor 2 and TFLO floors 1–3 are simplified layouts built for the scenarios, not the real floor plans. Coordinates are in meters.
- **Walking is simulated** at 2 steps a second with a 0.7 m step (the Phase I default). Route times assume 1 m/s, plus 5 s per turn, 60 s per elevator wait, and 20 s per flight of stairs.
- **Texts and calls are simulated.** They appear in the event log with the full message. Bella's number, (509) 555-0142, is fake.
- **The elevator floor is picked by the tester.** In a real release, the beacon at the elevator door (or the barometer) would tell THEIA the floor.
- **The fire alarm is a button.** A real release would get it from the building's alert system or hear it with the microphone.
- **Fall detection is real on a phone:** an impact over 25 m/s² (about 2.5 g) on the accelerometer starts the 30-second check, at most once every 10 seconds. A real release would also check for a free fall first and stillness after. On a laptop, use the Fall button.
- **Voice input uses the browser's speech recognition.** In Chrome this sends audio to Google's servers, which breaks the "data stays on the phone" promise in the disclaimer (Q5). A real release would use on-device recognition.
- **Vibration** uses the browser's Vibration API (Android only). The phone's header shows "Vibration: …" for every buzz, for the demo.
- **Settings reset when the page reloads.** Nothing is saved, and the PIN is in the code (1234).

## Not built

- Camera features (reading signs, describing the scene)
- The barometer floor check, low-battery warnings, and wearables
- Guidance along a wall when no beacon is nearby, and asking to text the caretaker after 2 minutes of failed off-route recovery (the help flow covers texting)
- Retrying texts and calls when there is no signal
- Hearing a fire alarm with the microphone, going back to the earlier route after "Cancel", and offering a call when there is no exit route
- The short buzz on "Stop"
- Creating a PIN, step-length calibration, favorites, and class reminders
- Real SMS, calls, or a caretaker app
- Saving settings between sessions
