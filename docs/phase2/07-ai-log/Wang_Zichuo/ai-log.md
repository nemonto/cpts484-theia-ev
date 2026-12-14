# AI usage log: Zichuo Wang (Phase II)

CptS 484, Team EV (THEIA) · Nov 29 – Dec 13, 2026  
My tasks: 1 Project Plan, 7 Repo + Submission, and liaison. I also took over the demo setup on Dec 11.  
Tool for every entry: Claude Code with Claude Opus 5.5, unless the entry says otherwise.

This log was drafted with Claude from my saved chat sessions, my screenshots, and the repo's commit history. Quoted prompts are my own words, shortened where marked "…". Where Claude ran a check, the log says so.

## Summary

| Date | What I used AI for | Result |
|---|---|---|
| Nov 29 | To-do list, question list, and task templates | Used after several rounds of changes |
| Dec 6 | Phase II rules and shorter templates | No AI record for this day, only the commits |
| Dec 9 | Template updates, a progress message, how to reuse Phase I files | Used; the message was rewritten |
| Dec 10 | Demo check against the instructor's requirements, fire alarm fix | One scenario error found and fixed |
| Dec 11 | Demo setup, slides, bug fix, phone test, repo structure, README | Used in the demo |
| Dec 12 | Project plan, matching every document to the demo, KAOS diagrams | Used |
| Dec 13 | Merging the WRS, the team AI report, the `Phase II/` folder | Used in the final submission |

## What we rejected or corrected

1. **Four of Claude's suggestions on the question list.** Claude suggested a starting answer for Q1–Q12, and the team's decisions in `phase2rule.md` differ on these:
   - Camera: Claude suggested demoing a sign reader. We kept it in the spec only (FR17).
   - Help texts: Claude suggested an alert server. We chose the phone's own SMS with no server.
   - Wearables: Claude suggested putting them in the spec. We moved them to a later release in the Vision.
   - Prototype platform: Claude suggested React Native, with a web app as the fallback. We chose the mobile web app.
2. **The work order.** I gave Claude an order for the tasks and it wrote it down without questioning it. I then asked, "is it correct?" It pointed out three problems, for example that the Process Specification describes our own process and can only be finished at the end. I approved the corrected order.
3. **The first to-do list.** It was too long, with bold text, task sizes, and open questions. I had all of that cut.
4. **Vibration.** Claude's check of 4A read as if the prototype never vibrates. I had tested it on a phone and said so. Claude rechecked the code: Android vibrates, and an iPhone or laptop only shows it on screen. Only the "plays a sound" part of 4A was wrong.
5. **The tester panel.** Claude said the panel had no floor control and started to remove it from 4A. Its own recheck found the "Doors open on floor N" button, so 4A was right and the text went back.
6. **The disclaimer.** The README Claude wrote on Dec 11 said the disclaimer is on the first screen. It is on the settings screen. Fixed on Dec 12.
7. **My role.** Claude wrote "WRS assembly" as a separate job of mine in several files. Task 7 already covers it, so I had it removed everywhere.

---

## 2026-11-29 · Planning Phase II · 4:54–6:19 PM

**What I asked for:** Read the Phase I feedback, the Phase II spec, and the FAQ, then write `phase2todo.md` with the work products and a rough schedule, so members could choose tasks on Discord. Then `newlist.md` (what's new and what we must decide) and one template per task.

**What came back:** A to-do list, a list of 12 questions (Q1–Q12) with options, and 10 templates.

**What I changed:**
- Shortened the list: "No bold format. No size for the Work products and tasks. simplify each workproduct …"
- Set the schedule: drafts by Dec 6, presentation Dec 7–11, submission Dec 13.
- Set the split at 20% per member and took tasks 1 and 7 myself. Claude first showed two percentages per task (grade and workload). I asked for one number, raised the prototype to 15%, and folded the manual into it.
- Asked whether my work order was right, and approved the corrected one (see item 2 above).
- Edited Q12 (tools) in `newlist.md` myself before it was uploaded.

**Checked against:** Project Specification II, the Phase II FAQ, the submission page, and the instructor's Phase I feedback.

**Evidence:** commit `29bfb2e`

![Claude's first to-do list](screens/2026-11-29-todo-first-draft.png)
![My changes to the list](screens/2026-11-29-todo-my-changes.png)
![The list after my changes](screens/2026-11-29-todo-result.png)

---

## 2026-12-06 · Phase II rules and shorter templates

I have no saved AI session or screenshot for this day, so this entry lists only what the repo shows. Neither commit has a Claude co-author line.

**What the commits show:** After the Discord discussion I uploaded `phase2rule.md`, which records the team's answers to Q1–Q12 and the shared IDs and numbers. I also cut the templates to a shorter form and removed `newlist.md`.

**Evidence:** commits `3bb3ba3`, `3a5a133`

---

## 2026-12-09 · Progress check and Phase I files · 4:09–4:30 PM

**What I asked for:**
1. Check the Discord discussion for new features and update templates 5 and 6. Draft a progress message to Justus about the prototype and the demo.
2. Should the Phase II documents leave the Phase I files untouched, or revise them?

**What came back:**
1. Young's four new goals (G10–G13) added to the templates, and a message draft.
2. Leave the submitted `Phase I/` folder as it is, and revise a copy of each document, keeping the Phase I content inside the same sections. Claude quoted the spec and the FAQ for this.

**What I changed:** The message was far too long (1,806 characters), so I had it shortened, then rewrote it in my own words and used Claude only for grammar and tone. I followed the advice on the Phase I files: the plan is a v2.0 of the Phase I plan.

**Checked against:** Project Specification II §III, the FAQ, and `phase2rule.md`.

**Evidence:** commit `3d2b912`

---

## 2026-12-10 · Demo check and the fire alarm fix · 4:02–7:33 PM

**What I asked for:** Check Justus's prototype, manual, and demo script against the instructor's demo requirements. Also, how to reorganize the repo with Git.

**What came back:** Most of it met the requirements. One real error: the fire alarm demo used Mark, who can't take the stairs, and the prototype sent him down the stairs. That also broke our own FR14. Claude offered two fixes: change only what we say in the demo, or change the code.

**What I decided:** Change the code so the prototype matches FR14. THEIA now leads Mark to the stairwell landing, texts his caretaker, and offers to call campus police. I kept the folder move for after the demo, and asked for a change record (`update.md`) so I could track inconsistencies.

**Also found:** While testing the fix, Claude found and fixed a crash when a route starts at the stairs or elevator ("Walk about undefined steps").

**Checked by Claude:** `node test.js` passed, with new tests for the landing route.

**Evidence:** commit `2e302e8` (pushed on Dec 11)

---

## 2026-12-11 · Demo day · 10:26 AM–1:26 PM

Justus built the prototype, the manual, and the demo script but couldn't attend, so I took over the setup.

**What I asked for:**
1. Check the local and online repos and test the demo.
2. Fix the fire alarm text on the slides and a small bug in S2. Add a slide on how we ran Phase II, giving Justus full credit for the prototype and demo.
3. Explain what "FR14, G10" on the slide means.
4. Help run the prototype on my phone.
5. Check the links after I reorganized the folders, and update the README from Phase I to Phase II.

**What came back:**
- The fixed fire alarm was only on my laptop. GitHub still had the old version, so the laptop copy was the one to present.
- S2 bug: saying "Help" while a detour was being found made the detour take over the help screen. The detour now waits until help is closed.
- The new slide, in the same style as the others.
- Phone microphone: Claude's first two suggestions didn't help. I sent a screenshot showing that Chrome had no permission menu for the page. Claude then traced it to the laptop having changed networks: the address allowed in Chrome was the old one.

**What I did myself:** Reorganized the folders, tested on my phone, and pushed the commits. I chose to keep `Demo Meeting/` (now `docs/12.11.26 Demo Meeting/`) as a record and to add `Phase II/` for the final submission.

**Checked by Claude:** A browser run of the whole demo script plus the S2 case passed all 39 checks. `node test.js` passed, and all 42 relative links in the repo opened a real file.

**Evidence:** commits `2e302e8`, `e645c6c`

![Demo check before the meeting](screens/2026-12-11-demo-check.png)
![The S2 bug fix](screens/2026-12-11-s2-bug-fix.png)

---

## 2026-12-12 · Project plan, and matching the documents to the demo · 2:59–4:34 PM

**What I asked for:** Write my Project Plan for Phase II. Then make the manual, Vision, Process Specification, and WRS parts 4A–4D match what we showed on Dec 11.

**What came back:** Project Plan v2.0, based on the Phase I plan, and a list of conflicts between the documents. The main ones:

| Document | It said | Fixed to |
|---|---|---|
| User Manual v2 | Users who can't take stairs are sent down the stairs in a fire | Led to the stairwell landing, as in the demo |
| 4A, 4D | The microphone detected the fire alarm in the demo | A tester button started it; detection is specified, not built |
| Process Specification, 4D | The prototype is hosted on GitHub Pages | It ran on a laptop from a local web server |
| 4A, `phase2rule.md` | The 10% battery text includes the location | No location, to agree with 4C, 4D, and our disclaimer |
| 4C | 3 seconds per turn | 5 seconds, as in Phase I and the prototype |
| 4C | The tester button solves a missed fire alarm | The user says "Help" and follows staff; a tester button doesn't help a real user |

**What I decided:** The prototype as demoed is the reference. We didn't change its code to fit the documents. Parts that are specified but not built are marked that way.

**What I changed:** Corrected the vibration point and my role (items 4 and 7 above).

**Checked by Claude:** Compared the Word documents before and after each edit to confirm that only the intended text changed.

**Evidence:** commits `71fc190`, `be168ff`

---

## 2026-12-12 · KAOS diagrams · 4:35–4:57 PM

**What I asked for:** A list of what was still missing. It showed that we had no responsibility or obstacle diagrams, which the instructor requires, and that the goal models in 4B were too small to read. I asked Claude to create the missing diagrams and redraw the goal models larger.

**What came back:** Seven diagrams, as source files for the KAOS modeling editor plus images.
- Responsibility models (2) and obstacle models (2): the content comes from Austin's tables in 4C.
- Goal models (3): the goals, requirements, and links are Young's, only redrawn.

Claude wrote the source files; we didn't draw these by hand.

**What I changed:** One goal name in 4C now matches G10 in 4B, and 4C now uses INFO1–INFO7 for the non-functional objectives, as 4B does.

**Checked by Claude:** All seven files opened in the KAOS modeling editor with every shape and link in place. The editor's published version crashed on startup, so this used a local copy with one unrelated startup check turned off.

**Evidence:** commits `ad0928c`, `5a6aac1`; files in `docs/phase2/04-wrs/kaos-models/`

---

## 2026-12-13 · Merging the WRS and preparing the submission · from 5:40 PM

**What I asked for:** "Today let's merge all files and prepare the final submission for phase 2." I pointed Claude to my checklist (`update.md`), and asked it to write the final AI report from the logs we already have, to take Justus's part from the commit record, and to check whether Austin used AI.

**What came back:**
- The merged WRS v2.0 (`Team_EV_WRS_Phase2.docx` and PDF), built from 4B, 4A, 4C, and 4D, with new prototype screenshots in §4.
- The Phase II AI Usage and Teamwork Report.
- The `Phase II/` folder, the updated README and project plan, and this entry.

**What the merge found and corrected:**

| Found | Corrected to |
|---|---|
| 4D's specification entries F1–F14 never mentioned NFR7 (extensibility) | F14 now covers it |
| Nine issues were linked to a requirement in one direction only (for example, FRI13 listed FR9, but FR9 didn't list FRI13) | Both directions match, checked with a script |
| Some objectives didn't list the new Phase II issues | Added, so that §3.1 agrees with §2 and §5 |
| 4C and 4D pointed to `4B WRS.docx` for the goal models | They point to the figure numbers in the merged WRS |
| The prototype doesn't have wall guidance, the 2-minute off-route prompt, or the no-signal retry. Only the prototype README said so, and only for the 2-minute prompt | Listed under "Specified, not built" in §4.3 |

**A second check of all the files:** I asked Claude to look for inconsistencies again and to compare the folder with the submission page and the FAQ. It found small ones. The user manual gave the old prototype folder and said every action vibrates. WRS §1.2 listed two unbuilt parts of FR14 where §4.3 lists three. The Vision left out some unbuilt parts. All were fixed.

**What I had decided before the merge:** The plan for it: start from 4B and not from the partly merged file on GitHub, keep the Phase I detail, and keep the Dec 11 prototype as the reference.

**Checked by Claude:** A script confirmed that all 34 issues, 18 FRs, and 9 NFRs are linked in both directions, that every FR and NFR appears in F1–F14, and that every specification number that is cited exists. The disclaimer matches `phase2rule.md` word for word. `node test.js` passed.

**Evidence:** `docs/phase2/04-wrs/Team_EV_WRS_Phase2.docx`
