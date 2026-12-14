# Phase II — Final Submission (Team EV, Project THEIA)

CptS 484 Software Requirements, Fall 2026 · Sun, Dec 13, 2026

THEIA is an indoor navigation assistant for blind and visually impaired users. Start with the WRS (`4-WRS.pdf`), then run the prototype.

## Team

| Member | Phase II tasks |
|---|---|
| Zichuo Wang (liaison) | 1 Project Plan, 7 Repository + Submission |
| James Zuniga | 2 Process Specification, 4A WRS Issues |
| Young Kim | 3 Vision Document, 4B WRS Goal models + World |
| Austin Aragon | 4C WRS Responsibility + Obstacle models, 4D Functional Requirement Specification + traceability |
| Justus Jones | 5 Functional Prototype + User Manual, 6 Demo Meeting |

Justus couldn't attend the demo on Dec 11, so Zichuo presented the prototype.

## Documents

| # | Document | Files |
|---|---|---|
| 1 | Project plan, v2.0 | [PDF](1-ProjectPlan.pdf) · [Word](1-ProjectPlan.docx) |
| 2 | Process Specification: IDEF0 model of our requirements process | [PDF](2-ProcessSpecification.pdf) · [Word](2-ProcessSpecification.docx) · [diagrams, zip](2-ProcessSpecification-IDEF0-diagrams.zip) |
| 3 | Vision and Scope Document, v1.1 | [PDF](3-Vision.pdf) · [Word](3-Vision.docx) |
| 4 | WRS, v2.0: issues, goal models, requirements, Functional Requirement Specification, responsibility and obstacle models, traceability | [PDF](4-WRS.pdf) · [Word](4-WRS.docx) · [KAOS models](kaos-models/) |
| 5 | Functional prototype | [`prototype/`](prototype/) |
| 5 | User Manual v2 | [PDF](5-UserManual.pdf) · [Word](5-UserManual.docx) |
| 6 | Scenario reminder slides from the demo | [PDF](6-ScenarioReminder.pdf) · [PowerPoint](6-ScenarioReminder.pptx) |
| 7 | AI Usage and Teamwork Report, Phase II | [PDF](7-AI-Usage-and-Teamwork-Report.pdf) · [Word](7-AI-Usage-and-Teamwork-Report.docx) |

The full AI logs are in [`docs/phase2/07-ai-log/`](../docs/phase2/07-ai-log/).

There are no cloud documents. The team worked locally and shared files through GitHub and Discord.

## Where to find the Phase II changes in the WRS

| Topic | Issue (§2) | Requirement (§3.2) |
|---|---|---|
| Safety: fire alarm and evacuation | NFRI9 | FR14, NFR1 |
| Technical feasibility | NFRI11, NFRI12 | NFR9 |
| Use of sensors | DI5, DI8 | FR10, FR14, FR17, FR18 |
| HIPAA and privacy | NFRI10 | NFR8, with the disclaimer |
| Functional Requirement Specification, missing in Phase I | — | §3.2.3, F1–F14 |
| KAOS models | — | Figures 1–7 |

## Run the prototype

You need Python 3, and Chrome or Edge.

1. Open a terminal in `prototype/`.
2. Run `python -m http.server 8484`.
3. Open http://localhost:8484.
4. Tap the phone screen and allow the microphone.
5. Press **Tester** (bottom right) and pick a scenario, S1–S4. You can speak, type, or tap the lines listed under "What the user says".

`node test.js` checks the route engine against S1–S4 and the fire evacuation.

**On a phone:** the microphone and motion sensors need an HTTPS address, so the folder has to be hosted on one first. Vibration works in Chrome on Android, not on an iPhone.

**Demo values:** the caretaker PIN is 1234, and the caretaker's phone number is fake. Beacons, texts, calls, the elevator floor, and the fire alarm are simulated. WRS §4.3 lists what is real, what is simulated, and what isn't built.

## Open the model files

| Files | Tool |
|---|---|
| `kaos-models/*.dot` | [KAOS modeling editor](https://github.com/OrdinaryHyphen/KAOS-modeling-editor). The `.png` and `.svg` copies open in any browser. |
| `2-ProcessSpecification-IDEF0-diagrams.zip` | PDFs of A-0, A0, A2, and A3, made with the [IDEF0 Diagram Creator](https://gageu.github.io/IDEF0-Diagram-Creator/) |

## Working files

Drafts, the team's decisions ([`phase2rule.md`](../docs/phase2/phase2rule.md)), and earlier versions are in [`../docs/phase2/`](../docs/phase2/). The files as used in the demo are in [`../docs/12.11.26 Demo Meeting/`](../docs/12.11.26%20Demo%20Meeting/).
