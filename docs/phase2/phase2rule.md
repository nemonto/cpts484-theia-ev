# Phase II Rules — Team EV (THEIA)

Everyone follows this file while working on their part, so the documents, the models, and the prototype all say the same thing.

- If you want to change a decision, post it in Discord first. Once the team agrees, the change goes into this file, and only then into your work.
- **Updated Dec 12, after the demo:** the requirements are the same. Lines marked "Prototype (Dec 11)" say where the prototype we showed differs from a requirement. In the documents, describe the prototype as it was shown.

---

## Part 0. Ground rules

1. **Keep it simple.** Do the minimum the spec and the FAQ ask for, and do it well. No paid services, no extra hardware, no features nobody asked for.
2. **Choose the easy option.** When there are two ways to do something, pick the one the other members can follow and repeat without help.
3. **The prototype is a mobile web app.** It runs in the phone's browser. There is no native app and no app store.
4. **The new safety feature is fire alarm detection.** Everything else new in Phase II is small, or lives in the spec only.
5. **Update the Phase I content; don't rewrite it.** Keep the Phase I IDs, names, and numbers, and add to them.
6. **Use the shared names, IDs, and numbers below exactly as written.** Don't invent your own.

---

## Part 1. New features in Phase II

### 1.1 What is new (summary)

| # | Feature | Where it appears | In the demo? |
|---|---|---|---|
| FR14 | Fire alarm detection and evacuation mode | WRS, Vision, prototype, manual | **Yes** |
| FR15 | "Stop" and "Continue" voice commands | WRS, prototype, manual | **Yes** |
| FR16 | Low-battery alert | WRS only | No |
| FR17 | Read a room sign with the camera, on request | WRS, Vision | No |
| FR18 | Confirm a floor change with the barometer | WRS, Vision | No |
| NFR8 | Privacy and data protection (HIPAA disclaimer) | WRS, Vision, manual, prototype | Disclaimer on the settings screen |
| NFR9 | Technical feasibility on standard phones | WRS, Vision | No |

Phase I already covers these, and they stay as they are: fall detection (30-second check), Help with caretaker and campus police escalation, off-route recovery, blockage reports and detours, and the 5-step warnings.

### 1.2 Feature details

**FR14. Fire alarm detection and evacuation mode** (the new safety feature)
- How it detects: the microphone hears a loud, continuous sound (an alarm) for 3 seconds or more. A building fire alert, if the building has one, is listed as a later release in the Vision.
- What THEIA does, within 3 s:
  1. A strong continuous buzz, then it says: "Fire alarm detected. Do not use the elevator. I will take you to the nearest exit. Say Cancel if this is not a fire alarm."
  2. It switches to evacuation mode and routes to the nearest exit. Elevators are never used.
  3. If the user has "no stairs" set (for example, Mark), THEIA guides them to the nearest stairwell landing, texts the caretaker, and offers to call campus police.
  4. If the user says "Cancel", THEIA goes back to the previous route. Prototype (Dec 11): "Cancel" ends the evacuation and asks for a destination again; going back to the route is a later release.
- Priority: High.
- Prototype (Dec 11): the "Fire alarm" button in the tester panel starts the alarm. Hearing the alarm with the microphone is not built; the Vision lists it as a later release. The spoken warning is also shorter than the one above.

**FR15. "Stop" and "Continue"**
- "Stop" freezes guidance at once: no more instructions, and a short buzz. "Continue" resumes from the current location.
- Prototype (Dec 11): "Stop" freezes guidance and answers by voice, but the short buzz is not built.
- Priority: High. It's in the demo.

**FR16. Low-battery alert** (spec only)
- At 20%: "Battery is at 20 percent."
- At 10%: THEIA texts the caretaker that the battery is low. The text has no location, because the disclaimer (NFR8) allows sharing it only during an off-route or help alert.
- Priority: Medium. It isn't in the demo, because iPhone browsers can't read the battery level. Record that as a feasibility limit.

**FR17. Read a room sign with the camera** (spec only)
- The user holds the phone up and says "Read the sign". Guidance pauses while the camera runs. Images are processed on the phone and never stored.
- Always-on camera obstacle detection is **not** in this release. The Vision lists it as a later release (battery use, bystander privacy, and the user's hands are busy with a cane or a dog).
- Priority: Low.

**FR18. Floor change confirmed by the barometer** (spec only)
- A change in air pressure confirms the user has reached the new floor (this helps S3, Mark). If the phone has no barometer, THEIA uses the beacons only.
- Priority: Low.

**NFR8. Privacy and data protection**
- Approach: a disclaimer, plus simple safeguards. All data stays on the phone. There is no THEIA server.
- Location is shared only with the contacts the caretaker sets, and only during a help, fall, fire, or off-route alert.
- Use this disclaimer text, word for word, everywhere it appears (Vision, WRS, user manual, and the prototype's settings screen):

> THEIA is a navigation aid. It is not a medical device and does not provide medical care or monitoring. THEIA is not a HIPAA covered entity or business associate. Even so, it protects the data it handles: settings, emergency contacts, location history, and fall events are stored encrypted on the phone; your location is shared only with the contacts your caretaker sets, and only during an off-route or help alert; camera images are processed on the phone and not stored. Fall detection and help alerts can fail (no signal, dead battery, a missed fall). Keep using your cane or guide dog, and call 911 directly in an emergency.

**NFR9. Technical feasibility**
- Every feature works on an ordinary smartphone plus Bluetooth beacons installed in the building. No other hardware is needed.
- Known limits, written in the WRS as assumptions:
  - Indoor location needs beacons. The prototype simulates them.
  - On an iPhone, a text can't be sent without the user tapping Send. The prototype shows the help text on screen instead of sending it.
  - Vibration doesn't work in iPhone browsers. The prototype shows an on-screen "buzz" indicator instead.
  - Battery level can't be read on an iPhone (FR16).

### 1.3 Sensor decisions

| Sensor | Decision | Use |
|---|---|---|
| Bluetooth beacons | Spec; simulated in the demo | Room-level location |
| Accelerometer | **Demo** | Fall detection (shake the phone; on a laptop, the "Fall" tester button) |
| Gyroscope | Spec only | Fall detection |
| Microphone | **Demo** (voice commands) | Voice commands; fire alarm detection (FR14) is spec only |
| Speaker + vibration | **Demo** | Spoken guidance, buzz patterns |
| Camera | Spec only | Emergency photo (Phase I); read a sign (FR17) |
| Barometer | Spec only | Floor confirmation (FR18) |
| Compass | Spec only | Which way the user is facing |
| Light, proximity, GPS, NFC | Later release (Vision) | One WRS issue explains why they wait |
| Temperature | Out | Most phones have no air temperature sensor; a wearable is a later release |
| Wearables (watch, smart cane) | Later release (Vision) | Not in the initial release |

### 1.4 Other decisions

| Question | Decision |
|---|---|
| Q4. Sending help texts | Use the phone's own SMS. No server. iPhone needs a tap to send: record it as a feasibility issue. In the demo, the text is shown on screen. |
| Q5. HIPAA | Disclaimer plus on-phone safeguards (NFR8). |
| Q6. Wearables | Vision only, as a later release. |
| Q7. Habit learning, alerting pedestrians | Keep both as in Phase I (out of scope), and re-record the decision with Phase II reasons (privacy). |
| Q8. Prototype platform | Mobile web app (see work product 5). |
| Q9. Location in the prototype | Simulated beacons, plus a tester panel. |
| Q10. Demo scope | All 4 scenarios at the minimum level, plus FR14 and FR15. |
| Q11. Vision product family | By place: THEIA Campus (initial release) → THEIA Public (hospitals, airports, malls) → THEIA Outdoor and Transit. Wearables and a caretaker companion app are add-ons. |
| Q12. Tools | KAOS: the KAOS modeling editor from the spec. IDEF0: the IDEF0 Diagram Creator (https://gageu.github.io/IDEF0-Diagram-Creator/), which the instructor recommends. |

---

## Part 2. Shared names, IDs, and numbers

### 2.1 Names
- Product: **THEIA**. Team: **Team EV**.
- Scenarios (keep the Phase I wording):
  - **S1 Stevie**: go to a room (Spark 233)
  - **S2 Alfred**: lost, blocked, help, and fall (top priority); his caretaker is **Bella**
  - **S3 Mark**: change floors by elevator (TFLO 239 → TFLO 131)
  - **S4 Elena**: settings and Comfortable mode (going to the cafeteria)
- Roles: **user**, **caretaker**, **campus police**, **building staff**.
- Modes: **Fast**, **Safe**, **Comfortable**, and the new **Evacuation** mode (FR14).

### 2.2 IDs
- Phase I keeps FR1–FR13 and NFR1–NFR7. New ones are FR14–FR18 and NFR8–NFR9 (Part 1). Ask in Discord before adding another ID, so two people never use the same number.
- Specifications under each FR: FS14.1, FS14.2, and so on.
- Issues continue the Phase I numbering.
- KAOS goal names are agreed by 4B and 4C, and used the same way everywhere (WRS, traceability, slides).

### 2.3 Numbers (from Phase I, keep them identical everywhere)
- 5-step warning before a turn or obstacle; default step length 0.7 m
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
- Fast mode: 5 s per turn, 60 s per elevator wait. Comfortable mode: at most 25% extra time.
- New: fire alarm = loud sound for 3 s or more, response within 3 s; battery warnings at 20% and 10%.

### 2.4 Vibration patterns
- 1 short buzz: turn now, a confirmation, arrived at the elevator, or "Stop"
- 1 long buzz: arrived
- 3 buzzes: off route
- Strong continuous buzz: Help, fall check, or fire alarm

---

## Part 3. What each work product should look like

- **AI log:** for each use, write the tool, what you asked, what it gave back, what you kept or changed, and why. A single sentence like "Used ChatGPT to help write" is not enough (Phase I feedback).
- The detailed checklists are in `00-templates/`. Use them for the specifics.

### 1. Final Project Plan — Zichuo Wang
- The Phase I plan, updated with the Phase II activities, owners, and schedule.
- A table of each task, its owner, its helper, its due date, and its status, plus the demo meeting date.
- Each member's share of the work (about 20% each).

### 2. Process Specification (IDEF0) — James Zuniga
- An A-0 context diagram, then the A0 decomposition (3–6 activities) with ICOM arrows (inputs, controls, outputs, mechanisms).
- It models **our RE process**, not the app: elicitation → issues → goal models → requirements → prototype → demo → final documents.
- It shows how the Phase I outputs (scenarios, FRs, issues) feed Phase II.
- A short paragraph for each activity.
- Built with an IDEF0 tool (Part 1.4, Q12).

### 3. Vision Document — Young Kim
- Use Template A or B. Pick one and keep its section headings.
- The product family by place (Part 1.4, Q11).
- The scope of the initial release is **exactly what the demo shows**: S1–S4 at the minimum, plus FR14 and FR15. Everything else (camera, barometer, wearables, building fire alert, other buildings) is listed as a later release.
- Mention safety, feasibility, sensors, and the HIPAA disclaimer (word for word).

### 4. WRS, Phase II version
Same template as Phase I. Update the Phase I content, and mark what is new in Phase II. All models are built in the KAOS modeling editor. The four parts are merged into one document, with IDs and numbers that match Part 2, and exported as a PDF.

**4A. Issues (§2) — James Zuniga**
- The Phase I issues are kept, and revised where a Phase II decision changes them (for example, the camera and sensor issues).
- New issues, at least one for each of: safety (fire alarm), the sensors that wait for a later release, sending texts on iPhone, HIPAA, low battery, and the prototype's simulated location.
- More than one issue per definition item, and look for missing requirements (Phase I feedback).
- The same format as Phase I: the issue, options with tradeoffs, the decision, and the rationale. Each decision matches Part 1 of this file.

**4B. Goal models + World (§1, §3.1) — Young Kim**
- KAOS goal models for the FR and NFR goals, including a safety goal tree that has FR14 under it.
- Updated problems, goals, assumptions (from NFR9's limits), and stakeholders.
- Agree on goal names and agents with 4C **before** drawing.

**4C. Responsibility + Obstacle models + RS (§3.2) — Austin Aragon**
- Responsibility models: every leaf goal has exactly one agent.
- At least one obstacle model. Suggested: the obstacles to Achieve [Off-route user recovered or helped], plus "Fire alarm during navigation".
- FR14–FR18 and NFR8–NFR9 written in the Phase I table format. Phase I FRs and NFRs updated where needed.

**4D. Functional Requirement Specification + traceability — Austin Aragon**
- A new section, "Functional Requirement Specification": each FR and NFR written as a description of an app feature (what the user does, what THEIA does, what they hear and feel). This was the part missing in Phase I.
- Traceability: issue → goal → FR/NFR → scenario → prototype feature. Matched to the real prototype after the demo.

### 5. Functional Prototype + User Manual — Justus Jones
**Zoom Meeting: Dec 11 14:20PM**.

**Prototype (keep it simple):**
- A mobile web app: **plain HTML, CSS, and JavaScript**. No framework, no build step, no backend, no paid APIs, no API keys.
- Run from a local web server (`python -m http.server 8484`) and opened in Chrome on a laptop, as in the Dec 11 demo. It is not hosted on GitHub Pages. On a phone, the microphone and motion sensor need an HTTPS address, so it would have to be hosted first.
- On an Android phone, vibration works. On an iPhone or a laptop, the on-screen buzz indicator shows instead.
- Browser features used: the Web Speech API (spoken output and voice input), DeviceMotion (fall detection), and the Vibration API.
- Inside the app:
  - A small map of Spark, TFLO, and the cafeteria, stored as a graph in one JS file (nodes = beacons, edges = hallways).
  - A route engine for Fast, Safe, Comfortable, and Evacuation.
  - A guidance loop, the 5-step warning, and the Phase I commands.
  - A button for every voice command, as a backup.
- A **tester panel** with:
  - Scenario buttons, "Start S1" to "Start S4". Each sets the user, the starting point, and the settings, so a scenario starts with one tap in the meeting.
  - Event buttons: next beacon, wrong turn, miss next beacon, lose signal, fall, and fire alarm, plus "Doors open on floor N" at an elevator. A blocked hallway has no button; the user says "This way is blocked".
- The help text is shown on screen with the building, floor, nearest room, time, and contact (Bella). It is not really sent.
- It must show every row of the demo table in §6. Each scenario shows its own function, not the same flow four times.
- The disclaimer is on the settings screen. A list of assumptions and simulated parts goes in the README.

**User Manual v2** (due Dec 13, written to match what the demo actually showed):
- The Phase I sections (v1.1), plus: how to open the prototype (the link, and the permissions to allow), fire alarm and Stop, the tester panel, and the disclaimer.
- Written to be read aloud by a screen reader: use numbered steps, never say "look at the screen", and say what the user hears or feels at each step.

### 6. Demo Meeting with the Instructor — Justus Jones (everyone attends)
What the instructor asked for:
- **A live demo.** The prototype demo grade is decided in this meeting.
- **Slides are not required.** Bring one short reminder of the 4 AS-IS/TO-BE pairs (after the Phase I feedback): one slide or one page, shared on screen.
- The prototype has to address at least some part of **each** of the 4 scenarios.
- The 4 scenarios must be **reasonably different**: different functions, used by different users. Our four already are. Make that obvious by saying, for each scenario, one sentence on who the user is and which function it shows.

Agenda (20 min):

| Time | What |
|---|---|
| 0–3 min | Scenario reminder: for each pair, the user, the AS-IS problem, and what THEIA does in the TO-BE |
| 3–6 min | Demo S1 |
| 6–10 min | Demo S2 (top priority) |
| 10–13 min | Demo S3 |
| 13–16 min | Demo S4 |
| 16–17 min | Demo the new Phase II safety feature (FR14) |
| 17–20 min | Questions |

What each demo shows (the minimum; each row is a different user and a different function):

| Scenario | User | Function | The demo shows |
|---|---|---|---|
| S1 | Stevie | Basic step-by-step guidance | "Take me to Spark 233" → confirm → spoken steps with the 5-step turn warning → "Stop" and "Continue" (FR15) → arrival with a long buzz |
| S2 | Alfred, caretaker Bella | Off-route recovery and emergency help | "This way is blocked" → detour. Missed beacon → 3 buzzes → "Say 1 or 2". "Help" → help text to Bella on screen. Shake the phone → 30 s fall countdown |
| S3 | Mark | Changing floors by elevator | "Lead me to TFLO 131 via elevator" → buzz at the elevator → floor change → the map switches → guidance continues |
| S4 | Elena, caretaker | Personal settings and modes | "THEIA, louder" and "instructions every 10 seconds" confirmed aloud → the Comfortable route avoids the main lobby → the emergency contacts stay locked behind the caretaker PIN |
| New | Mark's settings ("no stairs") | Fire alarm safety (FR14) | A loud sound, or the tester button → strong buzz, "Do not use the elevator" → route to the stairwell landing → caretaker text on screen |

For each demo, say what is real and what is simulated (for example, the beacons are simulated and the voice is real).

As shown on Dec 11: the demo ran on a laptop, so the fire alarm came from the tester button, not from a loud sound.

Before the meeting:
- [ ] The prototype is frozen on Thu, Dec 10 (Part 3, §5)
- [ ] The Zoom setup is tested: the phone screen is visible (screen mirroring, or a camera pointed at the phone), and the phone's audio can be heard
- [ ] A backup screen recording of the whole demo is made

After the meeting: post in Discord what worked and what didn't. 4D (traceability), 3 (initial release scope), and 5 (user manual) use that list.

### 7. Repo + Submission — Zichuo Wang
- The `Phase II/` folder in the repo, with all the PDFs and the prototype code (or a link to it). The AI logs stay in `docs/phase2/07-ai-log/`.
- `Phase II/README.md`: a list of the documents, the prototype link and run steps, and links to any cloud docs.
- Submit the repo URL and the commit hash on Canvas.