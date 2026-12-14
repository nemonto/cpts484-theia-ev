# 4C. Responsibility + Obstacle Models + RS

> This is the working draft of part 4C. The final text is in the merged WRS v2.0, `Team_EV_WRS_Phase2.docx`.

**Owner:** Austin Aragon  
**Part of:** WRS Phase II, v2.0  
**Source:** `phase2rule.md`, Phase I WRS Sections 2 and 3

## 3.2 Requirement Support

The material below updates the Phase I requirement set without changing existing IDs or names.

### 3.2.1 Responsibility Model

The Phase I goal names G1-G9 are retained:

| Goal | Goal name |
|---|---|
| G1 | The user can find out their current location (building, floor, nearest room) at any time. |
| G2 | The user reaches a chosen destination by a route they accept. |
| G3 | The user gets timely and precise walk, turn, and stop instructions. |
| G4 | The user avoids known obstacles and blocked paths. |
| G5 | The user can change floors and move between connected buildings. |
| G6 | An off-route user is guided back, and when help is really needed it reaches them quickly with their location. |
| G7 | The app adapts to each user, and it is clear what the user can change and what the caretaker controls. |
| G8 | Every function can be used without seeing the screen. |
| G9 | Frequent trips can be started quickly. |
| G10 | Achieve [User evacuated safely when a fire alarm sounds] |
| G11 | Avoid [Help lost to a dead battery] |
| G12 | Maintain [Health and location data protected] |
| G13 | Maintain [Every feature feasible on a standard phone] |

### Phase II Problems and Objectives from the WRS

| Problem | Problem statement | Goal |
|---|---|---|
| P9 | During a fire alarm, a visually impaired user may be unable to locate an exit or may attempt to use an elevator. | G10 |
| P10 | A depleted smartphone battery may interrupt navigation and prevent the user from requesting assistance. | G11 |
| P11 | Sensitive health and location information may be exposed to unauthorized individuals. | G12 |
| P12 | Some proposed features require sensors or capabilities that are unavailable on ordinary smartphones. | G13 |

| Objective | Objective statement | Problem | Goal |
|---|---|---|---|
| IFO9 | Detect fire alarms and provide evacuation guidance while avoiding elevators. | P9 | G10 |
| IFO10 | Allow users to stop and resume navigation guidance using voice commands. | P2 | G3 |
| IFO11 | Warn users of low battery levels and notify the caretaker when the battery reaches 10%. | P10 | G11 |
| IFO12 | Read room signs on request using the smartphone camera. | P1, P2 | G1, G3 |
| IFO13 | Confirm floor changes using barometer measurements when available, otherwise rely on beacons. | P4 | G5 |
| INFO8 | Protect sensitive user information through encrypted local storage, restricted location sharing, and on-device camera processing without storing images. | P11 | G12 |
| INFO9 | Ensure THEIA operates on standard smartphones while accounting for platform restrictions, sensor availability, and hardware limitations. | P12 | G13 |

Use the following agreed agent vocabulary in the functional, safety, and NFR goal models. Wearables are excluded as agents.

| Agent | Assigned responsibility / expectation |
|---|---|
| THEIA | Satisfy app-controlled requirements: location and route guidance (G1-G5), recovery and escalation (G6), adaptation (G7), accessible interaction (G8), routine-trip suggestions (G9), evacuation (G10), low-battery mitigation (G11), data protection (G12), and standard-phone feasibility (G13). |
| user | Choose destinations and modes, provide confirmations, report blockages, use Stop/Continue, cancel false alarms, and follow evacuation guidance. Keep using a cane or guide dog and call 911 directly in an emergency. |
| caretaker | Configure safety settings behind a PIN and receive authorized alerts. |
| campus police | Receive an emergency escalation through the phone's normal call function. |
| accessibility staff | Maintain maps, room/pass-through data, recorded obstacles, and temporary closures. |
| facilities | Install and maintain building beacons; communicate infrastructure closures to accessibility staff. |
| beacons | Provide location identities used for room/floor location and route progress. |
| phone sensors | Microphone supports voice input and fire-alarm detection; accelerometer/gyroscope support fall detection; barometer supports optional floor confirmation; camera supports on-request sign reading; speaker/vibration support user feedback. |
| cellular network | Carry the phone's SMS and calls when service is available; unavailable service is handled by the 30 s retry rule. |

The goal-model diagrams are Figures 1–3 of the merged WRS (`Team_EV_WRS_Phase2.docx`, §3.1.2 and §3.2.2), and the responsibility and obstacle models are Figures 4–7 (§3.2.4 and §3.2.5). Every requirement leaf below has exactly one responsible agent; the stakeholder/world rows are expectations, not additional responsibility assignments. THEIA owns each app-controlled FR/NFR leaf. The KAOS source files (`.dot`, for the KAOS modeling editor) and images are in `kaos-models/`.

![Responsibility model, part 1](kaos-models/2-responsibility-model-theia.png)

**Figure: Responsibility model, part 1.** Requirements (green, thick border) assigned to THEIA (hexagon = agent; red link = responsibility).

| Goal-model leaf | Responsible agent |
|---|---|
| FR1 Where am I | THEIA |
| FR2 Destination input; FR3 Route options | THEIA |
| FR4 Step-by-step guidance; FR5 Arrival | THEIA |
| FR6 Obstacle warning; FR7 Blockage and detour | THEIA |
| FR8 Floor/building change; FR9 Off-route recovery | THEIA |
| FR10 Help and fall detection | THEIA |
| FR11 Two-level settings; FR12 Navigation modes; FR13 Schedule suggestions | THEIA |
| FR14 Fire alarm detection and evacuation mode | THEIA |
| FR15 Stop and Continue | THEIA |
| FR16 Low-battery alert | THEIA |
| FR17 Read a room sign; FR18 Barometer floor confirmation | THEIA |
| NFR1 Safety; NFR2 Fast navigation; NFR3 Comfortable navigation | THEIA |
| NFR4 Usability for blind users; NFR5 Ubiquity; NFR6 Customizability; NFR7 Extensibility | THEIA |
| NFR8 Privacy and data protection; NFR9 Technical feasibility | THEIA |
| Safety subgoals: detect fire alarm; provide accessible evacuation guidance; provide assistance when stairs cannot be used; permit cancellation of a false alarm | THEIA |
| Safety subgoal: avoid help loss due to a dead battery | THEIA |

![Responsibility model, part 2](kaos-models/3-responsibility-model-environment.png)

**Figure: Responsibility model, part 2.** Expectations (yellow) assigned to the agents outside THEIA.

| Expectation / environmental contribution | Agent |
|---|---|
| Choose destinations and modes, confirm actions, report blockages, use Stop/Continue, cancel a false alarm, and follow evacuation guidance | user |
| Configure safety settings behind a PIN and receive authorized alerts | caretaker |
| Receive an emergency escalation by ordinary phone call | campus police |
| Maintain map data and record closures/obstacles | accessibility staff |
| Install and maintain beacons | facilities |
| Broadcast room/location identifiers | beacons |
| Provide microphone, motion, barometer, camera, speaker, and vibration capabilities where available | phone sensors |
| Carry calls and SMS when service is available | cellular network |

### 3.2.2 Obstacle Models

#### Obstacle model 1: Off-route recovery or help

![Obstacle model 1](kaos-models/4-obstacle-model-off-route.png)

**Figure: Obstacle model 1.** Obstacles (red) that obstruct G6, and the requirements (green, right) that resolve them.

**Top-level obstructed goal:** **Achieve [Off-route user recovered or helped]**

| Obstacle | Resolution / requirement |
|---|---|
| No beacon nearby | Announce the last confirmed location and guide along the nearest wall until a beacon is found (FR9, FS9.3). |
| Recovery does not finish within 2 minutes | Ask whether THEIA should text the caretaker with the last location (FS9.4). |
| An off-route warning is triggered falsely | Let the user choose rerouting or return; losing location does not itself trigger an emergency (FR9). |
| A fall detector reports no response | Run the 30 s countdown, then text the caretaker and offer campus police escalation (FR10, FS10.3-FS10.5). |
| Caretaker does not answer or reply within 2 minutes | Offer to call campus police (FS10.5). |
| Cellular signal is unavailable | Tell the user, retry every 30 s, and send or call when service returns (FS10.7). |

#### Obstacle model 2: Fire alarm during navigation

![Obstacle model 2](kaos-models/5-obstacle-model-fire-alarm.png)

**Figure: Obstacle model 2.** Obstacles (red) that obstruct G10, and the requirements (green, right) that resolve them.

**Top-level obstructed goal:** **Achieve [User evacuated safely when a fire alarm sounds]**

| Obstacle | Resolution / requirement |
|---|---|
| Elevator is available but unsafe | Evacuation mode never uses elevators (FR14). |
| The user has “no stairs” set | Guide the user to the nearest stairwell landing, text the caretaker, and offer to call campus police (FR14). |
| Loud noise is not a fire alarm | Let the user say “Cancel”; return to the previous route (FR14). In the prototype, “Cancel” ends the evacuation and asks for a destination again. |
| Alarm is not detected by the microphone | The user says “Help” and follows staff instructions (FR10). The prototype does not listen for alarms; the “Fire alarm” tester button starts the evacuation (FR14). |
| No mapped exit route can be calculated | Tell the user no exit route is available, ask which configured contact to call, then ask the user to confirm before placing the call. The contact choices are caretaker or campus police/emergency services. |

## 3.2.3 Functional Requirements

The Phase I FR1-FR13 and NFR1-NFR7 remain in force unless updated below.

### Functional Requirements FR1-FR13

| ID | Requirement | Specifications | Satisfies Issue | Satisfies Objectives | Scenario / Prototype | Priority |
|---|---|---|---|---|---|---|
| FR1 | **Where am I.** THEIA announces the building, floor, nearest room or landmark, and facing direction within 2 s. If no beacon is in range after 10 s, it says “Location unknown” with the last known location. | FS1.1 strongest beacon from the last 3 s; FS1.2 compass-facing; FS1.3 10 s unknown timeout; FS1.4 2 s response. | FRI6 | IFO1 / G1 | S2; voice “Where am I?” | High |
| FR2 | Accept a destination by voice or favorite, repeat it, and require confirmation. | FS2.1 Yes or double-tap; FS2.2 up to 3 matches; FS2.3 unknown place asks again; FS2.4 current beacon is the default start. | Preliminary definition bullet 1 | IFO2 / G2 | S1, S3, S4 | High |
| FR3 | Compute up to 3 routes and read estimated time, turns, and floor changes; accept a route number or auto-pick after 10 s. | FS3.1-3.6 include walkable/public-pass-through segments, no-stairs, 10 s auto-pick, elevator/stairs preference, and no-route handling. | FRI5, DI3 | IFO2 / G2 | S1, S3, S4 | High |
| FR4 | Give body-relative instructions in steps and seconds, with the default step length 0.7 m. | FS4.1-4.5. | FRI3 | IFO3 / G3 | S1, S3 | High |
| FR5 | Warn 5 steps before a turn, stop and turn at the turn, and announce arrival with the door side and one long buzz. | FS5.1 and FS4.2-FS4.3. | FRI3 | IFO3 / G3 | S1 | High |
| FR6 | Warn 5 steps before a mapped static obstacle and describe a pass side. | FS6.1-6.2. | FRI4, NFRI5 | IFO4 / G4 | S1 | High |
| FR7 | Accept “This way is blocked,” start a detour within 3 s, and report the blockage. | FS7.1-7.3. | FRI4, FRI12, DI7 | IFO4 / G4 | S2 | Medium |
| FR8 | Guide elevator/stairs and connectors; confirm the floor from beacons and switch maps. | FS8.1-8.3. | DI2, DI4, DI6, FRI12 | IFO5 / G5 | S3 | High |
| FR9 | Detect off route and offer reroute or return; recover for up to 2 minutes before offering caretaker text. | FS9.1-9.4. Off route is an unexpected beacon or an expected beacon 30 s late. | FRI2, FRI13 | IFO6 / G6 | S2 | High |
| FR10 | **Updated for Phase II:** provide Help and fall escalation using the accelerometer. The Dec 11 demo ran on a laptop, so the “Fall” tester button started the fall check. Text the caretaker and offer caretaker/campus-police escalation with the last known location. | FS10.1-10.7. Fall countdown is 30 s; auto-text after 10 s of unanswered Help; caretaker no-response escalation after 2 minutes; retry every 30 s. | FRI2, FRI7 | IFO6 / G6 | S2 | High |
| FR11 | Two-level settings: caretaker safety settings behind a PIN; user comfort settings by voice. | FS11.1-11.3. | NFRI4, NFRI8 | IFO7 / G7 | S4 | Medium |
| FR12 | **Updated for Phase II:** add Evacuation mode to Fast, Safe, and Comfortable. Evacuation never uses elevators and follows FR14. | FS12.1-12.4. Comfortable routes take at most 25% extra time. | NFRI2, NFRI3 | IFO7 / G7 | S3, S4, FR14 demo | Medium |
| FR13 | Suggest a destination from an entered schedule/favorites and require confirmation. | FS13.1-13.2. No automatic habit learning. | FRI1, FRI11 | IFO8 / G9 | Spec only | Low |

### Phase II Functional Requirements

| ID | Requirement | Specifications (FSn.m) | Satisfies Issue | Satisfies Objectives | Scenario / Prototype | Priority |
|---|---|---|---|---|---|---|
| FR14 | **Fire alarm detection and evacuation mode.** A loud continuous microphone signal for 3 s or more triggers, within 3 s, a strong continuous buzz and: “Fire alarm detected. Do not use the elevator. I will take you to the nearest exit. Say Cancel if this is not a fire alarm.” THEIA switches to Evacuation mode and routes to the nearest exit. For “no stairs,” guide to the nearest stairwell landing, text the caretaker, and offer campus police. If no exit route is available, tell the user, ask which configured contact to call (caretaker or campus police/emergency services), and ask for confirmation before placing the call. Cancel restores the previous route. | FS14.1 detect loud continuous sound for at least 3 s; FS14.2 respond within 3 s; FS14.3 continuous strong buzz plus required phrase; FS14.4 evacuation never uses elevators; FS14.5 no-stairs fallback; FS14.6 Cancel restores prior route; FS14.7 no-exit fallback uses user-selected contact and explicit call confirmation. The no-exit fallback is specification-only. Demo: the “Fire alarm” tester button starts the alarm. Not built in the prototype: detection with the microphone (FS14.1) and returning to the prior route (FS14.6). | NFRI9, DI8 | IFO9, INFO1 / P9, G10 | Mark/no-stairs; fire-alarm demo | High |
| FR15 | **Stop and Continue.** “Stop” freezes guidance immediately, produces a short buzz, and gives no further instructions until “Continue.” “Continue” resumes from the current location. | FS15.1 Stop is immediate and suppresses future guidance; FS15.2 short buzz; FS15.3 Continue resumes from current location. Demo command buttons provide backups. The short buzz (FS15.2) is not built in the prototype. | FRI9, FRI14 | IFO10 / P2, G3 | S1 | High |
| FR16 | **Low-battery alert.** At 20%, say “Battery is at 20 percent.” At 10%, text the caretaker without location information. | FS16.1 20% alert; FS16.2 10% alert text without location. iPhone browsers cannot read battery level; the feature is not in the demo. If SMS is invoked on iPhone, user confirmation is required (WA11/NFR9). | FRI8, NFRI11 | IFO11, INFO9 / P10, G11, G13 | Spec only | Medium |
| FR17 | **Read a room sign on request.** The user says “Read the sign”; guidance pauses while the camera runs; THEIA reads the sign. Images are processed on the phone and never stored. | FS17.1 explicit request starts sign reading; FS17.2 pause guidance; FS17.3 on-phone processing; FS17.4 no image storage. Always-on obstacle-camera detection remains out of scope. | FRI10, DI8 | IFO12, INFO8 / P1, P2, G1, G3, G12 | Spec only | Low |
| FR18 | **Confirm floor change with barometer.** If a barometer is available, use a pressure change to confirm reaching the new floor; otherwise use beacons only. | FS18.1 barometer confirmation if present; FS18.2 beacon fallback; FS18.3 wrong-floor handling remains FR8. | DI4, DI6, DI8 | IFO13 / P4, G5 | Spec only | Low |

### Non-Functional Requirements

| ID | Requirement | Acceptance criterion | Operationalized FRs | Satisfies Issue | Satisfies Objective | Constrains | Scenario / Prototype | Priority |
|---|---|---|---|---|---|---|---|---|
| NFR1 | Safety rules hold in every mode. | Closed/inaccessible routes are excluded, warnings precede turns/obstacles by 5 steps, and Help works in each mode. | FR4, FR6, FR7, FR10, FR12 | NFRI3 | INFO1 | FR12 | S1, S2 | High |
| NFR2 | Fastest means least estimated time: walking time, 5 s per turn, and 60 s per elevator wait. | Fast mode ranks the minimum-computed-time route first in test maps. | FR3, FR12 | NFRI2 | INFO2 | FR3, FR12 | S3 | Medium |
| NFR3 | Comfortable means fewest turns/floor changes while no more than 25% slower than Fast. | Test route has fewest turns within the 25% limit and avoids busy/noisy areas. | FR12 | NFRI3 | INFO3 | FR12 | S4 | Medium |
| NFR4 | Every function usable without sight, with voice, gesture, audio, and vibration feedback. | BVI testers complete core tasks without sighted help; navigation starts within 2 voice commands. | FR1-FR13 | NFRI6 | INFO4 | Voice and haptic UI | S1-S4 | High |
| NFR5 | Work in mapped buildings without internet, using only the specified sensors and beacon location. | Airplane mode with Bluetooth passes FR1-FR9; location update <=2 s in 95% of trials. | FR1-FR9 | NFRI1, DI5 | INFO5 | Networking and sensor use | S1-S3 | High |
| NFR6 | User and caretaker settings persist and take effect immediately at their authorized levels. | Comfort settings change immediately and persist; safety settings require PIN. | FR11, FR12 | NFRI4 | INFO6 | FR11 | S4 | Medium |
| NFR7 | Buildings, languages, and sensors use defined extension points. | A test building loads without app update; a language is resource-only; a sensor module needs no routing-code change. | FR1, FR3, FR6 | NFRI7 | INFO7 | Architecture and data | Spec only | Low |
| NFR8 | Privacy and data protection. All data stays on the phone; location is shared only with caretaker-set contacts during off-route or help alerts. Fall and fire alerts are treated as help alerts; low-battery texts contain no location. | The exact disclaimer is shown on the settings screen and applies word-for-word. Settings, contacts, location history, and fall events are encrypted on the phone; camera images are processed on-device and not stored. | FR10, FR11, FR13, FR14, FR17 | NFRI5, NFRI8, NFRI10, FRI1, FRI7, FRI10 | INFO8 / P11, G12 | All data and sharing features | S2, S4, prototype settings screen | High |
| NFR9 | Technical feasibility on an ordinary smartphone and Bluetooth beacons, with no extra hardware or server. | NFR9 acceptance is met with standard-phone limits recorded: beacons/simulated location, iPhone tap-to-send, iPhone on-screen buzz, and no iPhone battery API. | FR10, FR14-FR18 | DI5, DI8, NFRI11, NFRI12, FRI7, FRI8 | INFO9 / P12, G13 | Prototype and all spec-only features | Prototype/spec | High |

> **Known feasibility limit:** 4A and WA11 require user confirmation to send SMS on iPhone. FR14 caretaker notification and FR16 low-battery text must not be described as automatically sent from an iPhone browser; NFR9 records this platform constraint.

### Required NFR8 disclaimer

> THEIA is a navigation aid. It is not a medical device and does not provide medical care or monitoring. THEIA is not a HIPAA covered entity or business associate. Even so, it protects the data it handles: settings, emergency contacts, location history, and fall events are stored encrypted on the phone; your location is shared only with the contacts your caretaker sets, and only during an off-route or help alert; camera images are processed on the phone and not stored. Fall detection and help alerts can fail (no signal, dead battery, a missed fall). Keep using your cane or guide dog, and call 911 directly in an emergency.
