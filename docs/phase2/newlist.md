# Phase II: What's New and What We Need to Decide

Read this, then reply in Discord with your picks, e.g. "Q1: camera = demo, barometer = spec only" or "Q8: b". Add options if you have better ideas.

Target: decide by Wed, Dec 2. These decisions feed the Vision, the WRS, and the prototype, so we need them before anyone writes much.

Each question lists the options and a suggestion. The suggestion is only a starting point for discussion.

---

## Part 1. What's new in Phase II

### 1.1 Changes to the system (Project Specification II, Section II)

1. Safety
   - Phase I already has: safety rules in every mode, warnings 5 steps before turns and obstacles, static obstacles from the map, blockage reports and detours, off-route recovery, Help with caretaker and campus police escalation, and the 30-second fall check.
   - New: decide what else counts as "safety" (Q3), and model safety with KAOS goals and obstacles.

2. Technical feasibility
   - Phase I barely covered this. It came up only in the "use as many sensors as possible" issue (battery, privacy) and the obstacle-detection issue (a phone in a pocket can't see obstacles).
   - New: show that each feature can be built with today's phones and campus infrastructure, or state what it assumes (Q4, Q9).

3. Maximal use of sensors (temperature, accelerometer, light, microphone, camera, wearables, e.g. fall detection, object/scene recognition)
   - Phase I deliberately narrowed sensors to a defined set: Bluetooth, accelerometer, gyroscope, compass, microphone, speaker, and vibration. The camera was used only to send a photo in an emergency.
   - New: Phase II asks for maximal use, so we have to revisit that decision (Q1, Q2, Q6).

4. HIPAA ("The system shall abide by the HIPPA policies and regulations; or there must be a disclaimer.")
   - Phase I mentions privacy only for habit tracking (schedule suggestions).
   - New: decide how we handle health and location data (Q5).

### 1.2 New methods and work products

- KAOS models inside the WRS: goal and responsibility models (required), at least one obstacle model (required), and object and operation models (optional). They have to be built with a modeling tool.
- A Process Specification: an IDEF0 model of our own RE process (not the app).
- A Vision document: THEIA placed in a broader product family, with the scope of the initial release.
- A functional prototype that actually runs, with real logic or simulation behind it, plus a refined user manual.
- A final presentation and live demo over Zoom during dead week.

### 1.3 Fixes from the Phase I feedback

- Find more issues, especially missing requirements, and more than one issue per definition item.
- Add the "Functional Requirement Specification" section: every FR and NFR summarized as a description of an app feature.
- Write more informative AI logs.
- Submit PDFs.

### 1.4 Things Phase I left for Phase II

- Habit learning. Schedule suggestions use only an entered schedule and favorites. The WRS says automatic learning "can be revisited in Phase II."
- Alerting nearby pedestrians. This was left out of scope, and the WRS says it "can be revisited in Phase II."
- Low-priority items, defined in Phase I as "can wait for Phase II": schedule suggestions and extensibility.

---

## Part 2. Options for us to choose

### Q1. Which sensors, and how far do we take each one?

For each sensor, pick one: Demo (real in the prototype), Spec (in the requirements only), or Out (with a reason). "Maximal use" means every Out needs a good reason.

Already in Phase I:
- Bluetooth: beacons give the room-level location. Suggestion: Spec (simulated in the demo, see Q9).
- Accelerometer + gyroscope: step counting and fall detection. Suggestion: Demo (fall detection is easy to show).
- Compass: which way the user is facing. Suggestion: Demo or Spec.
- Microphone: voice commands. Suggestion: Demo.
- Speaker + vibration: output. Suggestion: Demo.

New candidates:
- Camera: read room-number signs, recognize doors, stairs, and obstacles, or describe the scene on request. See Q2. Suggestion: Demo one feature (e.g. read a room sign).
- Barometer: confirm a floor change by the change in air pressure, which helps S3 (Mark, elevator). Most iPhones and many Android phones have one. Suggestion: Spec, or Demo if easy.
- Microphone (new uses): detect a fire alarm sound, and raise the volume in noisy hallways (helps S4, Elena). Suggestion: Spec.
- Light sensor: detect a dark area and warn low-vision users, or turn on the flashlight for the camera. Only Android lets apps read it. Suggestion: Spec.
- Proximity sensor: detect the phone in a pocket and switch to vibration-first. Suggestion: Spec.
- Temperature: most phones have no ambient temperature sensor (only battery temperature). Possible uses: an overheating warning, or a wearable that detects heat (fire). Suggestion: Spec via a wearable, or Out with the feasibility reason.
- GPS: detect arriving at a building entrance (the outdoor-to-indoor handoff). Outdoor navigation stays out of scope. Suggestion: Spec.
- NFC tags at doors: tap to confirm a location when beacons fail. Suggestion: Spec or Out.

### Q2. How do we use the camera?

Phase I rejected camera obstacle detection because the user's hands are busy with the cane or the dog's harness. Phase II's "maximal use" pushes against that, and whatever we pick has to be written up as a revised issue.

- a. Keep it emergency-only: the user can send a photo with a help text (the Phase I decision).
- b. On request: the user holds the phone up and says "Read the sign" or "What's in front of me?". Guidance pauses while the camera runs.
- c. Always on: a chest-mounted phone or smart glasses check for obstacles continuously. This uses more battery and raises privacy issues for bystanders.

Suggestion: b in the spec and the demo, and c as a later release in the Vision.

### Q3. Which new safety features do we add? (pick any)

- a. Fire alarm detected (microphone, or a building alert): switch to evacuation mode and route to the nearest exit, never by elevator.
- b. Low battery: warn the user at 20%, and at 10% text the caretaker the last location.
- c. Camera hazard check on request (wet-floor sign, stairs ahead).
- d. A "Stop" command that freezes guidance immediately.
- e. Fail-safe wording: when THEIA isn't sure of the location, it says so instead of guessing a direction. Phase I partly covers this.
- f. Elevator out of service: reroute by stairs, or ask for help if "no stairs" is set.
- g. Wearable fall confirmation: a smartwatch's heart rate or its own fall detection confirms the phone's fall alert, so there are fewer false alarms.

Suggestion: a, b, d, f in the spec. Demo a or b if there's time.

### Q4. How are help texts and calls sent? (feasibility)

Phase I says THEIA texts the caretaker automatically after 10 s with no answer, and after a fall with no response. On an iPhone, apps can't send a text or start a call without the user tapping to confirm. Android can send texts directly, but Google Play limits which apps get that permission.

- a. Phone SMS only. Works on Android, and the WRS records iPhone as a limitation.
- b. A THEIA alert server sends the text or push notification over mobile data. Works on both, but it needs data and stores location and contacts on a server (this ties into HIPAA, Q5).
- c. Use the phone's own emergency features (iPhone Emergency SOS, Android Emergency SOS) for the police, and a or b for the caretaker.

Suggestion: b with a as the fallback, recorded as a feasibility issue. The demo can simulate the text.

### Q5. HIPAA approach

HIPAA applies to covered entities (health care providers, health plans, and clearinghouses) and their business associates. A navigation app that a user installs directly is generally not one of them, so "abide by HIPAA" may not apply as written. That alone makes a good issue. University student records are also usually covered by FERPA rather than HIPAA, which is worth checking and mentioning.

What THEIA handles: disability status, fall events, emergency contacts, location history, help texts, and camera images (if Q2 is b or c).

- a. Disclaimer only.
- b. Full HIPAA compliance, assuming THEIA is run with a covered entity (e.g. the campus health center). That means a business associate agreement, encryption, access logs, the minimum-necessary rule, and breach notification.
- c. Disclaimer plus HIPAA-style safeguards: data stays on the phone and is encrypted, location is shared only with contacts the caretaker sets and only during an alert, camera images are processed on the phone and not stored, and the user consents at setup.

Suggestion: c. A disclaimer draft to agree on (every document would use the same text):

> THEIA is a navigation aid. It is not a medical device and does not provide medical care or monitoring. THEIA is not a HIPAA covered entity or business associate. Even so, it protects the data it handles: settings, emergency contacts, location history, and fall events are stored encrypted on the phone; your location is shared only with the contacts your caretaker sets, and only during an off-route or help alert; camera images are processed on the phone and not stored. Fall detection and help alerts can fail (no signal, dead battery, a missed fall). Keep using your cane or guide dog, and call 911 directly in an emergency.

### Q6. Wearables

- a. Out of scope (phone only).
- b. In the spec as optional devices: a smartwatch (wrist vibration for turns, fall confirmation), a smart cane (ultrasonic obstacle sensing), bone-conduction headphones (keep the ears open to the surroundings).
- c. In the spec and the demo (only if someone has a smartwatch to test with).

Suggestion: b, and the Vision lists them as later releases.

### Q7. Phase I items marked "revisit in Phase II"

- Habit learning: a. keep schedule-only (privacy, predictability), or b. learn frequent trips on the phone, with consent.
- Alerting nearby pedestrians: a. keep it out of scope, or b. an optional short chime the user triggers.

Suggestion: keep both as they are, and record the decision again with Phase II reasons (privacy under Q5).

### Q8. Prototype platform

The instructor's preference order: a real phone app > a phone app in a desktop simulator > a desktop or web app. It must not be UI-only.

- a. Native Android (Kotlin) on a real phone. Full access to speech, sensors, vibration, and SMS. Needs an Android phone and Android Studio.
- b. React Native with Expo on a real phone (iPhone or Android) through Expo Go. Has sensors, text-to-speech, vibration, and the camera. Speech-to-text needs an extra module and a custom build.
- c. Flutter on a real phone or simulator.
- d. A mobile web app opened in the phone's browser. Fastest to build. Motion sensors, speech, and the camera work, but vibration doesn't work in iPhone browsers. It ranks lower on the instructor's list.

Suggestion: whatever the prototype owner can run on their own phone. If unsure, b, or d as a fallback.

### Q9. How does the prototype know where the user is?

We have no real beacons, so location has to be simulated or replaced, and we document it as an assumption.

- a. Simulated beacons: the app has a map of a real building (Spark, TFLO) as a graph, and a tester panel moves the user to the next beacon, off route, into a blocked hallway, or onto another floor.
- b. Real Bluetooth beacons: buy cheap beacons, or use a second phone as a beacon.
- c. QR codes or NFC tags placed at test "rooms".
- d. Step counting and compass from real sensors, on top of a.

Suggestion: a, plus d if time allows.

### Q10. Demo scope: the minimum for each scenario

The FAQ expects "something" for each TO-BE scenario. Proposed minimum:
- S1 Stevie: "Take me to Spark 233", then the route is found, spoken steps play with the 5-step turn warning, and arrival comes with a long buzz.
- S2 Alfred (top priority): "This way is blocked" gives a detour. A missed beacon gives 3 buzzes and the choice "Say 1 or 2". "Help" with no answer for 10 s sends a text to Bella with the location. A fall (shake the phone) starts the 30-second countdown.
- S3 Mark: "Lead me to TFLO 131 via elevator", then a buzz at the elevator, the floor change is confirmed, the map switches, and guidance continues.
- S4 Elena: "THEIA, louder" and "instructions every 10 seconds" are confirmed aloud. Comfortable mode avoids the main lobby. The caretaker PIN locks the emergency contacts.
- New: one sensor feature beyond Phase I (from Q1 or Q2).

Options:
- a. All four at the minimum level.
- b. All four at the minimum, then S2 in depth.
- c. Fewer scenarios in more depth (risky, since the FAQ wants every scenario).

Suggestion: b.

### Q11. Vision: how do we frame the product family?

The initial release is our dead-week demo. The family is where THEIA could go next.

- a. By place: THEIA Campus (initial) → THEIA Public (hospitals, airports, malls, museums) → THEIA Outdoor and Transit (between buildings, bus stops).
- b. By device: the THEIA app → THEIA Wear (watch, smart cane, glasses) → THEIA Caretaker (companion app) → THEIA Map Studio (map editor for accessibility staff).
- c. By user: blind and low-vision users → wheelchair users and older adults (accessible routes) → any visitor (general wayfinding).

Suggestion: a as the main line, with b's items as add-ons.

### Q12. Tools and where we write

- KAOS models: the KAOS modeling editor from the Spec (https://github.com/OrdinaryHyphen/KAOS-modeling-editor). Setup notes are in the 4B template.
- IDEF0: a real IDEF0 tool. Candidates: Microsoft Visio (has an IDEF0 template), EdrawMax, Visual Paradigm. Check which one has a free or student version. Plain boxes in draw.io may not count as a "professional tool".
