# CptS 484 — THEIA (Team EV)

Team repository for **CptS 484 — Software Requirements Engineering, Fall 2026**.

**Project:** THEIA — an indoor navigation assistant for blind and visually impaired users.
This is a *requirements engineering* project: the team analyzes the informal *THEIA Preliminary
Definition* and produces defensible requirements models and specifications with end-to-end
traceability. Phase I delivered the issues, the improved requirements and a mock-up. Phase II adds
KAOS goal models, a process specification, a vision document, and a functional prototype (a mobile
web app), shown live to the instructor on Dec 11.

**Final Phase II submission: [`Phase II/`](Phase%20II/)** (Sun, Dec 13, 2026). Its README lists every document and how to run the prototype.

---

## Team

| Member | GitHub | Phase II tasks |
|---|---|---|
| Zichuo Wang | [@nemonto](https://github.com/nemonto) | 1 Final Project Plan, 7 Repo + Submission · Liaison |
| James Zuniga | [@JZ-EECS](https://github.com/JZ-EECS) | 2 Process Specification, 4A WRS Issues |
| Austin Aragon | [@Austin-AA](https://github.com/Austin-AA) | 4C Responsibility + Obstacle models, 4D Functional Requirement Specification + traceability |
| Justus Jones | [@Jorstors](https://github.com/Jorstors) | 5 Functional Prototype + User Manual, 6 Demo Meeting |
| Young Kim | [@YoungCorKim](https://github.com/YoungCorKim) | 3 Vision Document, 4B Goal models + World |

Everyone reviews every work product, and everyone attends the demo meeting.

## Links

- **Discord:** `https://discord.gg/9B6YkcuVz`
- **Project plan v2.0:** [`docs/phase2/01-project-plan/`](docs/phase2/01-project-plan/)
- **Phase II rules** (agreed features, names, IDs and numbers): [`docs/phase2/phase2rule.md`](docs/phase2/phase2rule.md)
- **Prototype:** [`docs/phase2/05-prototype-user-manual/prototype/`](docs/phase2/05-prototype-user-manual/prototype/README.md) (run steps in its README)
- **Demo script and scenario reminder slides:** [`docs/phase2/06-demo-meeting/`](docs/phase2/06-demo-meeting/)
- **Phase I submission:** [`Phase I/`](Phase%20I/) · Phase I presentation video: https://youtu.be/0aHIRkDOK3E

---

## Phase II work products

| # | Work product | Share | Owner | File or folder | Status (Dec 13) |
|---|---|---|---|---|---|
| 1 | Final Project Plan: the Phase I plan updated with the Phase II activities, owners and schedule | 10% | Zichuo Wang | [`01-project-plan/`](docs/phase2/01-project-plan/) | v2.0, final |
| 2 | Process Specification (IDEF0) of our RE process | 10% | James Zuniga | [`02-process-specification/`](docs/phase2/02-process-specification/) | Final |
| 3 | Vision Document: product family and initial release scope | 10% | Young Kim | [`03-vision-document/`](docs/phase2/03-vision-document/) | v1.1, final |
| 4A | WRS §2 Issues | 10% | James Zuniga | [`04-wrs/4A WRS.docx`](docs/phase2/04-wrs/4A%20WRS.docx) | Merged into [WRS v2.0](docs/phase2/04-wrs/Team_EV_WRS_Phase2.pdf) |
| 4B | WRS §1, §3.1 Goal models + World | 10% | Young Kim | [`04-wrs/4B WRS.docx`](docs/phase2/04-wrs/4B%20WRS.docx) | Merged into [WRS v2.0](docs/phase2/04-wrs/Team_EV_WRS_Phase2.pdf) |
| 4C | WRS §3.2 Responsibility + Obstacle models + RS | 10% | Austin Aragon | [`04-wrs/4C WRS.md`](docs/phase2/04-wrs/4C%20WRS.md) | Merged into [WRS v2.0](docs/phase2/04-wrs/Team_EV_WRS_Phase2.pdf) |
| 4D | Functional Requirement Specification + traceability | 10% | Austin Aragon | [`04-wrs/4D WRS.md`](docs/phase2/04-wrs/4D%20WRS.md) | Merged into [WRS v2.0](docs/phase2/04-wrs/Team_EV_WRS_Phase2.pdf) |
| 5 | Functional Prototype + User Manual v2 | 15% | Justus Jones | [`05-prototype-user-manual/`](docs/phase2/05-prototype-user-manual/) | Final: prototype as shown Dec 11, manual updated Dec 12 |
| 6 | Demo Meeting with the instructor (live, Zoom) | 5% | Justus Jones | [`06-demo-meeting/`](docs/phase2/06-demo-meeting/) | Done Dec 11 |
| 7 | Repo + Submission | 10% | Zichuo Wang | [`Phase II/`](Phase%20II/), this README | Folder complete |

The folders are in [`docs/phase2/`](docs/phase2/). "Share" is how the team split the work, 20% per member.
The grade weights in Project Specification II are: plan 10%, process specification 15%, Vision 15%,
WRS 30%, presentation and prototype 30%.

**AI use:** the [AI Usage and Teamwork Report](docs/phase2/07-ai-log/Team_EV_AI_Usage_and_Teamwork_Report_Phase2.pdf) covers all members. The logs we have are in [`docs/phase2/07-ai-log/`](docs/phase2/07-ai-log/).
The checklist for each work product is in [`docs/phase2/00-templates/`](docs/phase2/00-templates/).

**Final submission:** the graded files are in [`Phase II/`](Phase%20II/): the PDFs, the prototype
code, the AI report and logs, and a README that lists the documents and the prototype run steps. On Canvas, we submit only the repo URL and the commit hash.

---

## Demo meeting (held Fri, Dec 11, 2:20 PM, Zoom)

We showed the functional prototype live to the instructor. The prototype demo grade is decided in this
meeting. Each scenario has a different user and a different function:

| Scenario | User | What the demo covers |
|---|---|---|
| S1 | Stevie | Step-by-step guidance to Spark 233, with "Stop" and "Continue" (FR15) |
| S2 (top priority) | Alfred, caretaker Bella | Blocked hallway and detour, off-route recovery, Help text to Bella, fall check |
| S3 | Mark | Changing floors by elevator, TFLO 239 → TFLO 131 |
| S4 | Elena, with her caretaker | Louder voice, instruction timing, Comfortable route, caretaker-locked settings |
| New | Mark ("No stairs") | Fire alarm evacuation (FR14): never the elevator; stairwell landing, text to the caretaker, campus police offered |

The beacons, falls and the fire alarm are simulated from the tester panel. The voice is real.

**Credit:** Justus Jones built the prototype, User Manual v2 and the demo plan (tasks 5 and 6).
He couldn't attend the demo meeting, so Zichuo Wang presented his work. The files as used in
the meeting are in [`docs/12.11.26 Demo Meeting/`](docs/12.11.26%20Demo%20Meeting/), and they stay as they were. User Manual v2 was
corrected after the demo, so use the copy in
[`docs/phase2/05-prototype-user-manual/`](docs/phase2/05-prototype-user-manual/).

**Run the prototype:** in `docs/phase2/05-prototype-user-manual/prototype/`, run
`python -m http.server 8484`, then open http://localhost:8484 in Chrome. `node test.js` checks the
route engine against S1–S4 and the fire evacuation.

## What's new in Phase II

| ID | Feature | In the demo? |
|---|---|---|
| FR14 | Fire alarm detection and evacuation mode (the new safety feature) | Yes (a tester button starts the alarm) |
| FR15 | "Stop" and "Continue" voice commands | Yes |
| FR16 | Low-battery alert | No (WRS only) |
| FR17 | Read a room sign with the camera, on request | No (WRS, Vision) |
| FR18 | Confirm a floor change with the barometer | No (WRS, Vision) |
| NFR8 | Privacy and data protection (HIPAA disclaimer) | Disclaimer on the settings screen |
| NFR9 | Technical feasibility on standard phones | No (WRS, Vision) |

Details, and the decisions behind them, are in [`phase2rule.md`](docs/phase2/phase2rule.md), Part 1.

## How we work in Phase II

1. **Discuss on Discord.**
2. **List what's needed.** `phase2todo.md` and `newlist.md` listed what Phase II needs and the choices to make.
3. **Agree on the rules.** Once the team agreed, the decisions went into [`phase2rule.md`](docs/phase2/phase2rule.md): the features, the shared names, IDs and numbers, and what each work product looks like.
4. **Own a work product.** Each member works on their own tasks and follows `phase2rule.md`.

To change a decision, post it in Discord first. Once the team agrees, it goes into `phase2rule.md`,
and only then into your work.

## Phase II schedule

| Date | Milestone | Status |
|---|---|---|
| Sun, Dec 6 | Rules agreed, every task has an owner; target for first drafts | Done; the drafts arrived Dec 7–10 |
| Thu, Dec 10 | Prototype frozen for the demo | Done; two fixes after the freeze |
| **Fri, Dec 11, 2:20 PM** | **Demo meeting with the instructor** (Zoom, 20 min) | Done |
| Sat, Dec 12 | Project plan v2.0 (1); User Manual v2 (5), Vision (3), process specification (2) and 4A–4D matched to the demo | Done |
| Sun, Dec 13 | WRS parts merged into v2.0; Phase II AI report written | Done |
| **Sun, Dec 13** | **Phase II final submission:** the `Phase II/` folder; the repo URL and commit hash on Canvas | Folder complete |

The full schedule, roles and risks are in the [project plan](docs/phase2/01-project-plan/).

---

## Repository layout

```
README.md                          # this file: team, work products, schedule, links
Phase I/                           # final Phase I submission (graded files only)
Phase II/                          # final Phase II submission: documents, prototype, KAOS models
docs/
  12.11.26 Demo Meeting/           # the files as used in the Dec 11 demo: prototype, slides, script, User Manual v2
  phase1/                          # Phase I working files
    01-project-plan/               # D-0 / D-5, versioned
    02-as-is-to-be/                # D-1 slides (.pptx), video link
    03-wrs/                        # D-2 + D-3, traceability tables
    04-prototype-user-manual/      # D-4 mockups, user manual
    05-ai-usage-teamwork/          # D-6 per-member logs, screenshots, write-up
    reference/                     # pointers to course documents
  phase2/                          # Phase II working files
    phase2rule.md                  # agreed decisions, names, IDs and numbers
    00-templates/                  # checklist for each work product
    01-project-plan/               # task 1: project plan v2.0
    02-process-specification/      # task 2: IDEF0 model
    03-vision-document/            # task 3: Vision and Scope document
    04-wrs/                        # task 4: WRS parts (4A–4D), KAOS models, and the merged WRS v2.0
    05-prototype-user-manual/      # task 5: prototype code, User Manual v2 (updated after the demo)
    06-demo-meeting/               # task 6: scenario reminder slides, demo script
    07-ai-log/                     # AI report, and usage logs, one folder per member
```

---

## Working rules

1. **Follow `phase2rule.md`.** Use its names, IDs and numbers exactly as written. Change a decision in Discord first (see above).
2. **Log your AI usage as you go**, in `docs/phase2/07-ai-log/<Last_First>/`. For each use, write the
   tool, what you asked, what it gave back, what you kept or changed, and why. A single sentence like
   "Used ChatGPT to help write" is not enough (Phase I feedback).
3. **Save the outputs you rejected.** A hallucinated figure you caught, a requirement that
   contradicted the World Assumptions Masterlist, a traceability link that didn't hold: those
   are the strongest evidence an AI log can carry.
4. **No unreviewed AI output ships.** Nothing AI-assisted enters a deliverable until its owner has
   verified it against the source documents and one reviewer has checked it.
5. **Submit PDFs, not only .docx** (Phase I feedback).
6. **Run `git pull` before you change anything**, so you start from your teammates' latest work.

---

## Phase I (submitted Sun, Oct 18, 2026)

**Everything submitted for Phase I is in [`Phase I/`](Phase%20I/)** (see its README for the file index).
Working files are in [`docs/phase1/`](docs/phase1/).

| # | Deliverable | File in `Phase I/` |
|---|---|---|
| 1 | WRS document, v1.1 (§2 Issues, §3 Improved Understanding + traceability) | `Team_EV_WRS_Phase1.docx` / `.pdf` |
| 2 | Prototype mock-up + preliminary user manual | `Theia Prototype Mock-Up.pptx` / `.pdf`, `Theia-Preliminary User Manual v1.1.docx` / `.pdf` |
| 3 | Revised Phase I project plan (v1.2) | `Team_EV_Project_Plan_Phase1_Final.docx` / `.pdf` |
| 4 | AS-IS/TO-BE slides + [video](https://youtu.be/0aHIRkDOK3E) | `Theia-AS-IS_and_TO-BE_v2.1 Final.pptx` / `.pdf` |
| 5 | AI Usage and Teamwork Report | `Team_EV_AI_Usage_and_Teamwork_Report.docx` / `.pdf` |

The Peer Review form (D-7) is submitted by each member individually and is not in the repo.
Project Plan, final Phase I version (v1.2): [`docs/phase1/01-project-plan/`](docs/phase1/01-project-plan/Team_EV_Project_Plan_Phase1_Final.docx).

<details>
<summary>Phase I owners</summary>

**One owner, one co-author, four reviewers.** The owner leads the work product and pulls in the
team's input. The co-author writes an agreed part of it with the owner, and can take it over if
the owner falls behind. The other four members (including the co-author) review it every week,
not only before submission. See plan §2.3.

| ID | Work product | Weight | Owner | Co-author | Folder |
|---|---|---|---|---|---|
| D-0 | Preliminary Project Plan + repo link | not graded | Zichuo Wang | — | `01-project-plan/` |
| D-1 | AS-IS/TO-BE scenarios — slides + 10–15 min video | 20% | James Zuniga | Austin Aragon | `02-as-is-to-be/` |
| D-2 | WRS §2 — Issues in the Preliminary Definition | 25% | Austin Aragon | James Zuniga | `03-wrs/` |
| D-3 | WRS §3 — Improved Understanding + traceability | 25% | Justus Jones | Zichuo Wang | `03-wrs/` |
| D-4 | Prototype mock-up + preliminary User Manual | 10% | Young Kim | Zichuo Wang | `04-prototype-user-manual/` |
| D-5 | Project Plan, final Phase I version | 10% | Zichuo Wang | Young Kim | `01-project-plan/` |
| D-6 | AI Usage and Teamwork Report | 10% | Zichuo Wang | Young Kim | `05-ai-usage-teamwork/` |
| D-7 | Peer Review form | mandatory | each member, individually | — | *not in repo — submit to instructor* |

**Shared by everyone:** at least three candidate issues from the Preliminary Definition during
the elicitation week (Sep 21–27).

</details>
