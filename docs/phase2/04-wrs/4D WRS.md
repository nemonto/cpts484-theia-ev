# 4D. Functional Requirement Specification + Traceability

> This is the working draft of part 4D. The final text is in the merged WRS v2.0, `Team_EV_WRS_Phase2.docx`.

**Owner:** Austin Aragon  
**Part of:** WRS Phase II, v2.0  
**Status:** Phase I, 4A issues, and 4B goals/objectives are incorporated. The Dec 11 demo was successful; no additional notes were given. The privacy scope is resolved, and FS14.7 specifies whom to call when there is no exit route.

## 1. New 3.2.3 Functional Requirement Specification

### F1 — Location and “Where am I”

**Name:** Location and “Where am I”  
**Description:** The user asks “Where am I?” or double-taps with two fingers at any time. THEIA announces the building, floor, nearest room or landmark, and facing direction within 2 s. If no beacon has been heard for 10 s, THEIA says “Location unknown” and reports the last known location and age. The user hears an answer and receives normal vibration feedback when confirmation is needed.  
**FRs:** FR1, FR9  
**NFRs:** NFR4, NFR5, NFR8  
**Objectives:** IFO1, IFO6 / G1, G6  
**Scenario:** S2 (top priority) and location recovery  
**Prototype feature:** Voice or button-equivalent location query; beacon signals simulated.

### F2 — Route choice

**Name:** Route choice  
**Description:** The user says a destination or chooses a favorite. THEIA repeats the destination and waits for confirmation. It then reads up to 3 routes with estimated time, turns, and floor changes, and the user says “1,” “2,” or “3.” If no answer arrives within 10 s, THEIA starts the best route for the selected mode.  
**FRs:** FR2, FR3, FR12  
**NFRs:** NFR2, NFR3, NFR4  
**Objectives:** IFO2, IFO7 / G2, G7  
**Scenario:** S1, S3, S4  
**Prototype feature:** Voice Home, route selection, and the S1/S3/S4 scenario buttons.

### F3 — Guidance, arrival, and Stop/Continue

**Name:** Guidance, arrival, and Stop/Continue  
**Description:** THEIA gives step and approximate-second instructions, warns 5 steps before a turn, and says “Stop. Turn left now” at the turn. A short buzz confirms a turn or Stop. At arrival THEIA identifies the door side and gives one long buzz. The user may say “Stop” to freeze guidance at once or “Continue” to resume from the current location.  
**FRs:** FR4, FR5, FR15  
**NFRs:** NFR1, NFR4  
**Objectives:** IFO3 / G3  
**Scenario:** S1; S1 demo uses Stop and Continue  
**Prototype feature:** 5-step guidance loop, voice and button backups, short/long buzz and Android vibration. The short buzz on “Stop” is not built.

### F4 — Obstacles and blockages

**Name:** Obstacles and blockages  
**Description:** The user hears a warning 5 steps before a mapped static obstacle and is told which side to pass. If a hallway is blocked, the user says “This way is blocked.” THEIA marks the segment closed for the trip, starts a detour within 3 s, and reports the blockage to accessibility staff.  
**FRs:** FR6, FR7  
**NFRs:** NFR1, NFR4  
**Objectives:** IFO4 / G4  
**Scenario:** S1 and S2  
**Prototype feature:** The voice command “This way is blocked” and an active reroute. There is no tester button for it.

### F5 — Floor changes

**Name:** Floor changes  
**Description:** The user asks THEIA to lead them to a destination by elevator or stairs. THEIA gives audio guidance to the elevator or stairs, buzzes on arrival, names the target floor, and confirms the floor after arrival. If an available barometer confirms a pressure change, it can supplement beacon confirmation; otherwise beacons are the source.  
**FRs:** FR8, FR18  
**NFRs:** NFR5, NFR9  
**Objectives:** IFO5 / G5  
**Scenario:** S3; S3 demo ends at TFLO 131  
**Prototype feature:** Change-floor tester event, floor-map switch, elevator guidance; barometer is spec only.

### F6 — Off-route recovery

**Name:** Off-route recovery  
**Description:** When THEIA detects an unexpected beacon or a beacon 30 s late, it gives 3 buzzes and says the user may be off route. The user says “1” to reroute or “2” to return to the last location. If no beacon is found, THEIA describes the last confirmed location and guides along the nearest wall. It offers caretaker text after 2 minutes of failed recovery.  
**FRs:** FR9  
**NFRs:** NFR1, NFR4, NFR5  
**Objectives:** IFO6 / G6  
**Scenario:** S2  
**Prototype feature:** Go-off-route and next-beacon tester events.

### F7 — Help and falls

**Name:** Help and falls  
**Description:** The user says “Help” or presses the help control. THEIA opens a strong-buzz help prompt; if unanswered for 10 s, it prepares a text to the caretaker. A fall trigger starts a 30 s check. If the user is unresponsive, THEIA texts the caretaker, offers campus police after 2 minutes of no response, and retries calls/texts every 30 s if no signal. The user says “Cancel” or taps Cancel to stop countdowns.  
**FRs:** FR10  
**NFRs:** NFR1, NFR4, NFR5, NFR8  
**Objectives:** IFO6 / G6  
**Scenario:** S2  
**Prototype feature:** Help text displayed on screen, “Fall” tester button (used in the laptop demo), accelerometer on a phone, no real text sending on iPhone or the prototype.

### F8 — Settings and modes

**Name:** Settings and modes  
**Description:** The caretaker unlocks emergency contacts and safety settings behind a PIN. The user changes volume, speech rate, instruction interval, and mode by voice. Fast minimizes estimated time, Safe avoids stairs and recorded risks, and Comfortable limits the route to 25% extra time and avoids noisy or busy areas.  
**FRs:** FR11, FR12  
**NFRs:** NFR3, NFR6  
**Objectives:** IFO7 / G7  
**Scenario:** S4  
**Prototype feature:** Voice settings confirmation and caretaker-PIN settings.

### F9 — Schedule suggestions

**Name:** Schedule suggestions  
**Description:** The caretaker or user has entered a schedule and favorites. THEIA suggests the next destination about 10 minutes before an event and starts only after “Yes.” It never learns habits automatically.  
**FRs:** FR13  
**NFRs:** NFR8, NFR6  
**Objectives:** IFO8 / G9  
**Scenario:** Spec only  
**Prototype feature:** Spec only.

### F10 — Fire alarm and evacuation

**Name:** Fire alarm and evacuation  
**Description:** A loud continuous alarm-like sound heard for at least 3 s makes THEIA respond within 3 s with a strong continuous buzz and the required fire-alarm phrase. It enters Evacuation mode and routes to the nearest exit without elevators. In a “no stairs” setting, it routes to the nearest stairwell landing, texts the caretaker, and offers campus police. If no exit route is available, THEIA tells the user, asks which configured contact to call (caretaker or campus police/emergency services), and asks the user to confirm before placing the call. Saying “Cancel” restores the previous route.  
**FRs:** FR14, FR12  
**NFRs:** NFR1, NFR8, NFR9  
**Goal:** G10: Achieve [User evacuated safely when a fire alarm sounds].  
**Objectives:** IFO9 (fire-alarm detection and evacuation); INFO1 (safety).  
**Scenario:** Mark/no-stairs demo  
**Prototype feature:** “Fire alarm” tester button, evacuation route, and stairwell landing. Detecting the alarm with the microphone and returning to the previous route after “Cancel” are not built; “Cancel” asks for a destination again. The no-exit contact-selection/call-confirmation fallback is specification-only.

### F11 — Low battery

**Name:** Low battery  
**Description:** At 20%, THEIA says “Battery is at 20 percent.” At 10%, it texts the caretaker without location information. iPhone browser battery APIs do not provide this level, so the behavior is spec-only and documented as infeasible for the demo.  
**FRs:** FR16  
**NFRs:** NFR9  
**Goal:** G11: Avoid [Help lost to a dead battery].  
**Objectives:** IFO11 (low-battery warning and caretaker notification); INFO9 (technical feasibility).  
**Scenario:** Spec only  
**Prototype feature:** Spec only.

### F12 — Read a room sign

**Name:** Read a room sign  
**Description:** The user says “Read the sign.” THEIA pauses guidance and processes the camera image on the phone to read the sign. It does not store the image. This is an explicit, on-demand feature, not an always-on camera obstacle detector.  
**FRs:** FR17  
**NFRs:** NFR8, NFR9  
**Goal:** G12: Maintain [Health and location data protected].  
**Objectives:** IFO12 (on-request sign reading); INFO8 (privacy and data protection).  
**Scenario:** Spec only  
**Prototype feature:** Spec only.

### F13 — Privacy

**Name:** Privacy and data protection  
**Description:** THEIA keeps settings, emergency contacts, location history, and fall events encrypted on the phone and has no THEIA server. It shares location only with caretaker-set contacts during off-route or help alerts; fall and fire alerts are treated as help alerts, and low-battery texts contain no location. It displays the exact NFR8 disclaimer on the settings screen and disclaims medical, HIPAA, and emergency limitations.  
**FRs:** FR10, FR14, FR17  
**NFRs:** NFR8  
**Goal:** G12: Maintain [Health and location data protected].  
**Objective:** INFO8 (privacy and data protection).  
**Scenario:** S2, S4, and the new fire-alarm flow  
**Prototype feature:** Disclaimer on the settings screen. The prototype saves nothing, so encrypted storage is not built, and Chrome sends voice audio to Google for speech recognition.

**Required disclaimer:**

> THEIA is a navigation aid. It is not a medical device and does not provide medical care or monitoring. THEIA is not a HIPAA covered entity or business associate. Even so, it protects the data it handles: settings, emergency contacts, location history, and fall events are stored encrypted on the phone; your location is shared only with the contacts your caretaker sets, and only during an off-route or help alert; camera images are processed on the phone and not stored. Fall detection and help alerts can fail (no signal, dead battery, a missed fall). Keep using your cane or guide dog, and call 911 directly in an emergency.

Location sharing follows the required disclaimer: only off-route or help alerts may include location. Fall and fire alerts are treated as help alerts; the FR16 low-battery text contains no location. The disclaimer remains unchanged.

### F14 — Feasibility assumptions

**Name:** Technical feasibility  
**Description:** THEIA runs as a mobile web app with ordinary smartphone sensors and building Bluetooth beacons. The prototype simulates beacons and text sending. On iPhone, text sending needs a user tap, vibration is unavailable, and battery level is unavailable. Vibration is represented by an on-screen buzz indicator.  
**FRs:** FR14-FR18, NFR9  
**NFRs:** NFR9  
**Goal:** G13: Maintain [Every feature feasible on a standard phone].  
**Objective:** INFO9 (technical feasibility).  
**Scenario:** S1-S4 and phase-II fire demo  
**Prototype feature:** Mobile web app with a tester panel, run in Chrome from a local web server.


## 2. Prototype

**Demo result: successful - no additional notes were given.** The list below records the prototype as shown and the known real/simulated elements.

- Platform: mobile web app, plain HTML/CSS/JavaScript, no framework, backend, build step, paid API, or API key.
- Hosting: none. The demo ran in Chrome on a laptop from a local web server. Use on a phone needs an HTTPS address.
- Map: a graph stored in one JavaScript file for Spark, TFLO, and the cafeteria.
- Routing: Fast, Safe, Comfortable, and Evacuation route engines.
- Voice/speech: Web Speech API for spoken input/output.
- Sensors: accelerometer for fall detection on a phone, real microphone for voice commands, and Vibration API on Android.
- Simulation: Bluetooth beacons, the fire alarm, falls on a laptop, SMS sending and calls, and floor changes. The barometer is not used.
- iPhone limits: show help text instead of sending, show an on-screen buzz indicator instead of vibration, and display battery/low-battery behavior as spec only.
- Tester panel: S1-S4; next beacon; wrong turn; miss next beacon; lose signal; Bella replies; no reply; fall; fire alarm; and “Doors open on floor N” at an elevator.

**Demo outcome:** S1-S4, FR14, and FR15 were demonstrated successfully. No additional instructor feedback or failure notes were reported. Beacons and outgoing texts remained simulated as specified; FR16-FR18 remained specification only.

## 3. Traceability

### 3.1 Known issue to requirement and scenario trace

| Issue | Resolution / goal | FR/NFR | Scenario | Prototype feature |
|---|---|---|---|---|
| DI1 / stakeholder roles | G4, G5 | WA7 | All | Accessibility staff and Facilities responsibilities |
| DI2 / connected buildings | G5; IFO5 | FR8 | S3 | Indoor connector/floor routing |
| DI3 / shared spaces | G2; IFO2 | FR3 | S1, S3, S4 | Public pass through routes |
| DI4 / multiple floors | G5; IFO5, IFO13 | FR8, FR18 | S3; FR18 spec only | Floor change route; barometer is not in demo |
| DI5 (revised) / sensor scope | G1, G13; INFO9 | WA9, NFR5, NFR9 | S1-S4/fire | Simulated beacons and defined sensor set |
| DI6 / floor confirmation | G5; IFO13 | FR8, FR18, NFR9 | S3; FR18 spec only | Beacon floor change; barometer is not in demo |
| DI7 / map maintenance | G4, G5 | WA7, FR7, NFR8 | S2, S3 | Blockage reporting and updated map assumptions |
| DI8 / maximal sensor use | G10, G13; IFO9, INFO9 | FR14, FR17, FR18, NFR5, NFR9 | Fire demo; FR17-FR18 spec only | Microphone for voice only; fire alarm from a tester button; beacon simulation; no wearables |
| FRI1 / schedule vs. habit | G9, G12; IFO8, INFO8 | FR13, NFR8 | Spec only | Confirmed schedule; no habit learning |
| FRI2 / emergency on lost location | G6; IFO6 | FR9, FR10 | S2 | Off-route/help/fall controls |
| FRI3 / distance and direction | G3; IFO3 | FR4, FR5 | S1 | Step/turn guidance |
| FRI4 / obstacle detection | G4; IFO4 | FR6, FR7 | S1, S2 | Static obstacle and blockage handling |
| FRI5 / route options | G2; IFO2 | FR3 | S1, S3, S4 | Spoken route options |
| FRI6 / “Where am I?” | G1; IFO1 | FR1 | S2 | Location query |
| FRI7 / iPhone texts and no signal | G6, G13; IFO6, INFO9 | FR10, NFR8, NFR9 | S2 | Help text display; SMS not actually sent |
| FRI8 / low battery | G11, G13; IFO11, INFO9 | FR16, NFR9 | Spec only | Battery-level access unavailable on iPhone |
| FRI9 / pausing guidance | G3; IFO10 | FR15 | S1 | Stop/Continue; successful demo. The “Stop” buzz is not built |
| FRI10 / camera with busy hands | G8, G12; IFO12, INFO8 | FR17, NFR8 | Spec only | On-request sign reading; no always-on camera |
| FRI11 / destination input | G2, G9; IFO2, IFO8 | FR2, FR13 | S1, S4 | Voice input/favorite/schedule confirmation |
| FRI12 / elevator out of service | G4, G5; IFO4, IFO5 | FR7, FR8 | S3 | Blocked segment and alternate route |
| FRI13 / dead or missing beacon | G1, G6; IFO1, IFO6 | FR1, FR9, WA7 | S2 | Off-route recovery |
| FRI14 / phone call during guidance | G3; IFO10 | FR15 | S1 | User-controlled Stop/Continue |
| NFRI1 / ubiquity | G1; INFO5 | NFR5 | S1-S3 | Beacon/location assumptions |
| NFRI2 / fastest route | G2; INFO2 | NFR2 | S3 | Route ranking |
| NFRI3 / safety, fast, comfort modes | G3, G4, G7; INFO1, INFO3 | FR12, NFR1, NFR3 | S1, S2, S4 | Safety constraints across modes |
| NFRI4 / customization | G7; IFO7, INFO6 | FR11, NFR6 | S4 | Voice settings and caretaker PIN |
| NFRI5 / alerting pedestrians | G4, G12; INFO1, INFO8 | WA5, FR6, NFR8 | S1, S2 | No pedestrian alert; privacy rationale |
| NFRI6 / usability for blind users | G8; INFO4 | NFR4 | S1-S4 | Voice/gesture and audio/haptic UI |
| NFRI7 / extensibility | G7; INFO7 | NFR7 | Spec only | Extension assumptions |
| NFRI8 / lost or borrowed phone | G7, G12; IFO7, INFO8 | FR11, NFR8 | S4 | PIN-protected settings and local encryption |
| NFRI9 / fire evacuation safety | G10; IFO9, INFO1 | FR14, NFR1 | Fire demo; successful | Fire alarm tester button; evacuation route; simulated emergency help |
| NFRI10 / HIPAA and privacy | G12; INFO8 | NFR8 | Settings screen/S2/S4 | Disclaimer; on-phone safeguards are spec only |
| NFRI11 / technical feasibility | G11, G13; IFO11, INFO9 | FR16, NFR9 | Spec only/S1-S4 limits | iPhone battery/SMS/haptic limits |
| NFRI12 / prototype location | G13; INFO9 | NFR9 | S1-S4 | Simulated beacon events |

### 3.2 Forward and backward Phase II additions

The Phase II WRS provides the additional problem, goal, and objective chains below. The functional, safety, and NFR goal diagrams are Figures 1–3 of the merged WRS (`Team_EV_WRS_Phase2.docx`, §3.1.2 and §3.2.2); 4C's responsibility assignment follows the requirements and safety leaves shown there.

| Problem | Goal | Objective | Requirements | Issue |
|---|---|---|---|---|
| P2 | G3 | IFO10 | FR15 | FRI9, FRI14 |
| P1, P2 | G1, G3 | IFO12 | FR17 | FRI10, DI8 |
| P4 | G5 | IFO13 | FR18 | DI4, DI6, DI8 |
| P9 | G10 | IFO9; INFO1 | FR14; NFR1 | NFRI9, DI8 |
| P10 | G11 | IFO11; INFO9 | FR16; NFR9 | FRI8, NFRI11 |
| P11 | G12 | INFO8 | NFR8 | NFRI8, NFRI10 |
| P12 | G13 | INFO9 | NFR9 | DI5, DI8, NFRI11, NFRI12 |

Phase I backward/forward chains G1-G9 remain as recorded in the existing traceability rows. FR14-18 and NFR8-9 trace through the new chains above and the issue table in §3.1.

Current backward coverage:

| Goal/feature family | Requirements | Scenario | Prototype |
|---|---|---|---|
| G1/G2 location and destinations | FR1-FR3 | S1, S2 | Voice Home/location |
| G3-G5 guidance, obstacles, floor | FR4-FR8, FR15 | S1, S2, S3 | Guidance/route/floor controls |
| G6 help and recovery | FR9-FR10 | S2 | Off-route/help/fall |
| G7 settings and modes | FR11-FR12 | S4 | Settings/modes |
| G9 schedule | FR13 | Spec only | Not in the prototype |
| G10 evacuation safety | IFO9, FR14, FR12, NFR1 | Fire demo | Tester panel; successful |
| G11 battery-related help availability | IFO11, FR16, INFO9/NFR9 | Spec only | iPhone battery limit recorded |
| G12 health/location data protection | INFO8, NFR8, FR11, FR13, FR17 | S2/S4 | Disclaimer; on-phone safeguards are spec only |
| G13 standard-phone feasibility | INFO9, NFR9, FR10, FR14, FR16-FR18 | S1-S4/fire demo | Simulated beacons/SMS and documented sensor limits |

### 3.3 Demo traceability

| Scenario | User/function | Requirements | Prototype result | User manual |
|---|---|---|---|---|
| S1 | Stevie: step-by-step guidance | FR2, FR3, FR4, FR5, FR6, FR15 | Successful; no additional notes reported | User Manual v2, Section 4 |
| S2 | Alfred/Bella: off route, help, fall | FR1, FR7, FR9, FR10 | Successful; no additional notes reported | User Manual v2, Section 6 |
| S3 | Mark: elevator floor change | FR2, FR3, FR8 | Successful; no additional notes reported | User Manual v2, Section 5 |
| S4 | Elena/caretaker: settings and Comfortable mode | FR11, FR12, NFR3, NFR6 | Successful; no additional notes reported | User Manual v2, Section 7 |
| Fire alarm | Mark with “no stairs” | FR14, FR12, NFR8, NFR9 | Successful; no additional notes reported | User Manual v2, Section 10.1 |

### 3.4 Definition coverage

- Safety: FR14, FR10, NFR1, off-route and fall obstacle models.
- Feasibility: NFR9 and the standard-phone assumptions.
- Sensors: beacons, accelerometer/gyroscope, microphone, speaker/vibration; barometer and camera are constrained as specified.
- HIPAA/privacy: NFR8 and the exact disclaimer in F13.
- Scenario coverage: S1-S4 plus Mark's fire-alarm settings.
- Phase I requirements FR1-FR13 and NFR1-NFR7 are preserved and where required updated.

