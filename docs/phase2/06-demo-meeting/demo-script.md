# Phase II demo script (task 6)

Live over Zoom, Fri Dec 11, 2:20 PM. About 10 minutes in total.

Order:
1. Slides 1–4 of `THEIA Phase II Scenario Reminder.pptx`: title, the 4 AS-IS/TO-BE scenarios, the scorecard, and how we ran Phase II (with the credit to Justus).
2. The live demo: S1, S2, S3, S4.
3. Slide 5, "What the prototype adds since Phase I", then the live safety features.
4. Closing.

Driver: Justus Jones built the prototype, the manual, and this script. He may not be able to attend, so Zichuo Wang drives. The prototype and how it works are in `docs/phase2/05-prototype-user-manual/prototype/README.md`.

## Before the call (15 minutes ahead)

1. In `docs/phase2/05-prototype-user-manual/prototype`, run `python -m http.server 8484`.
2. Open http://localhost:8484 in Chrome. Close every other tab.
3. Click **Tester** in the bottom-right corner to open the tester panel. Leave it open for the whole demo.
4. Tap the phone screen once and allow the microphone, so voice works later.
5. Turn the laptop volume up. THEIA's voice is the demo.
6. In Zoom, choose Share Screen, pick the Chrome window, and tick **Share sound**. Without it, nobody hears THEIA. Share the PowerPoint window for the slides, then switch to Chrome.
7. Run S1 once to warm up, then reload the page and open the tester panel again.

Tips while presenting:
- Wait for THEIA to finish a sentence before clicking the next line. Speech queues up otherwise.
- Next beacon skips ahead when the walk takes too long.
- If voice input fails, click the line in "What the user says" instead. It does the same thing.

## Opening (30 seconds)

> "THEIA guides blind students through campus buildings by voice and vibration. This is our prototype: a mobile web app. On the left is the phone, on the right a tester panel that plays the world: beacons, falls, the fire alarm. The route engine, guidance, voice commands, and help flow are real code. Beacons, texts, and calls are simulated, and the panel's log shows every text THEIA would send."

## S1 Stevie: basic step-by-step guidance (1.5 minutes)

Recap:
- AS-IS: Stevie knows he has to turn left at a corner, but without a distance cue he turns too early and hits the corner.
- TO-BE: THEIA counts the steps for him, so he turns at the right place.

Do: click **S1 Stevie**. Then click or say: "Take me to Spark 233", "Yes", "1".

They hear:
- "Spark 233. Is that right?", then three route options.
- "Walk about 20 steps, then turn left."
- "Bench on your right in 5 steps, keep left."
- "In 5 steps, turn left." Then a buzz and "Stop. Turn left now."
- "Spark 233 is on your right. You have arrived." with a long buzz.

Point out three things on the phone: the big number counts the steps, the arrow is the next turn, and the yellow-green band says what to do now. Its colour is the state, so a low-vision user can tell what is happening at a glance. Also point out the yellow-green dot moving on the map and "Vibration: short" in the phone's header for each buzz.

## S2 Alfred: off route and emergency help (3 minutes, top priority)

Recap:
- AS-IS: construction blocks Alfred's path. After a detour he is lost on an empty floor. He can only tell Bella he is "somewhere on the floor", so she has to search it.
- TO-BE: "This way is blocked" gives a detour, a missed beacon brings him back to Spark 233, and "Help" or a fall texts Bella his exact location, with campus police as backup.

Do:
1. Click **S2 Alfred**. Then: "Take me to the Spark elevator", "Yes", "1".
2. Click **Next beacon** until THEIA says "Passing Spark 233 on your left" (about 3 clicks).
3. Click **Miss next beacon**. They hear three buzzes and "You may be off route. Say 1 to find a new route, or 2 to go back to Spark 233."
4. Say "2". THEIA says "Going back to Spark 233. Turn around…" and walks him back (click Next beacon to hurry it). Back at 233, it asks to continue. Say "Yes".
5. Say "This way is blocked." They hear "OK. Finding a detour." The map shows the hallway in red, and the log shows the report to accessibility services. The detour starts with "Turn around."
6. Say "Help". They hear "Do you need help?…". Say "Text caretaker". Show the SMS line in the log: building, floor, nearest room, time, and map link.
7. Click **No reply (2 min)**. THEIA offers campus police. Say "Yes", and THEIA reads out his location for the call. Say "Cancel".
8. Click **Fall**. They hear "Are you OK? I will text Bella in 30 seconds. Say Cancel to stop." The countdown shows on the phone. Say "Cancel".

Line to say: "On a real phone the fall check uses the accelerometer: a hard impact starts the same countdown."

Line to say, with the help screen up: "Notice none of these options are buttons. THEIA's users are blind, so a hand brushing the screen can't call campus police or cancel a fall alert. A tap only starts listening, and you answer by voice."

## S3 Mark: elevator (1.5 minutes)

Recap:
- AS-IS: Mark is carrying heavy equipment and can't take the stairs. With no audio cues to the elevator he makes 3 wrong turns and arrives 10 minutes late.
- TO-BE: "Lead me to TFLO 131 via elevator", a buzz at the elevator, and the floor map switches on floor 1.

Do:
1. Click **S3 Mark**. Then: "Lead me to TFLO 131 via elevator", "Yes", "1".
2. Click **Next beacon** twice. They hear a buzz and "Stop. You are at the elevator. The call button is on your right. Go to floor 1."
3. Click **Doors open on floor 3** to show a mistake: three buzzes and "You are on floor 3, not floor 1. Stay in the elevator…".
4. Click **Doors open on floor 1**. They hear "You are on floor 1", and the map switches to floor 1.
5. Let it walk to "TFLO 131 is on your left. You have arrived."

Line to say: "Fast mode alone would take the stairs, which is quicker. 'Via elevator' removes the stairs from every route. Mark's caretaker has also set No stairs, which matters in the fire alarm at the end."

## S4 Elena: settings and modes (1.5 minutes)

Recap:
- AS-IS: Elena's cues come every 3 seconds and get lost in the noise, and she can't change the settings without her caretaker.
- TO-BE: she changes volume and timing by voice, the route avoids the busy main lobby, and the caretaker's contacts stay locked.

Do:
1. Click **S4 Elena** (her caretaker set Comfortable mode). Then: "I'm heading to lunch at the cafeteria", "Yes".
2. They hear two routes. Route 2 is named "through TFLO main lobby, a busy area". Say "1".
3. While she walks: "THEIA, louder" ("Volume 90 percent") and "Instructions every 10 seconds" (confirmed aloud, then reminders every 10 seconds).
4. Say "Remove Bella from my contacts". THEIA refuses: the contacts are locked with the caretaker's PIN.
5. Click the button that looks like sliders (top right of the phone) once. THEIA says "To open settings, hold this button for 2 seconds…". Then hold the mouse down on it for 2 seconds. It fills in yellow-green and Screen 5 opens. If holding feels awkward live, click "Open settings" in What the user says instead. The caretaker fields are greyed out. Type 1234, click Unlock, and they become editable. Scroll down to the HIPAA disclaimer at the bottom, then click Done, which locks the caretaker settings again.

## Phase II safety features (1.5 minutes)

Line to say first: "In a fire, THEIA never uses the elevator (FR14). Mark can't take the stairs, so FR14 says THEIA takes him to the stairwell landing, texts his caretaker, and offers campus police."

The walk to the landing is only about 43 steps (20 seconds), so do steps 2 and 3 as soon as guidance starts. If you need more time, click **Pause walking**.

1. Click **S3 Mark**, then **Fire alarm**. They hear a strong buzz and "Fire alarm. Evacuation mode. Do not use the elevator. You have no stairs set, so I will take you to the stairwell landing to wait for help." The band turns red.
2. Say "Stop" ("Stopped. Say continue when you are ready."), then "Continue".
3. Click **Lose signal**. They hear "Location unknown. Please stop and wait." Click it again: "Signal found. Continuing."
4. At the landing: a long buzz, then "You are at the stairwell landing. Stay here. Rescuers check stairwell landings first. I have texted Bella your location. Do you want me to call campus police?" Show the SMS line in the log. Say "Yes": THEIA calls campus police and reads out where he is. Say "Cancel".

## Closing (20 seconds)

> "All four scenarios run, plus fire evacuation, Stop, accelerometer fall detection, and the location-unknown warning. Simulated: the beacons, the building maps, texts and calls, and the elevator floor. A real release needs real beacons, an alert server for the texts, and on-phone speech recognition."

## Likely questions

- **Is the location real?** No. Each map node stands for a Bluetooth beacon, and the tester panel picks which one the phone hears (phase2rule.md, Q9).
- **Why a web app and not a native app?** It was the fastest to build and runs anywhere, including on this Zoom call. Speech, the microphone, the accelerometer, and vibration (on Android) all work in a phone browser (phase2rule.md, Q8).
- **Are the maps the real buildings?** No. They are simplified Spark and TFLO layouts built for the scenarios. Alfred's Phase I AS-IS story says the 3rd floor, but the map puts him on Spark floor 2, where room 233 is.
- **Does it really send texts?** No, the log shows the exact text it would send. On iPhone, apps can't send a text without a tap (Q4), so a real release would use an alert server.
- **What about HIPAA?** The agreed disclaimer is on the settings screen and in the user manual (phase2rule.md, Q5). One gap: Chrome's speech recognition sends audio to Google. That's in the limitations.
- **What about a user who can take the stairs?** THEIA leads them down the stairs to the exit ("Stop. Stairs ahead. Take the stairs down to floor 1. Hold the handrail."). To show it: open settings, type 1234, Unlock, untick No stairs, click Done, then click Fire alarm again.
- **Is it tested?** `node test.js` checks the route engine against all four scenarios and the fire evacuation.

## Backup recording

Before the call, record one full run in case the live demo fails. Start a Zoom meeting by yourself, share the Chrome window with Share sound on, click Record, and go through this script. Put the link in the Phase II README (task 7).

`Screen Recording 2026-12-10 011528.mp4` is not a valid backup. It shows an older build, recorded before the fire alarm took "No stairs" users to the stairwell landing.
