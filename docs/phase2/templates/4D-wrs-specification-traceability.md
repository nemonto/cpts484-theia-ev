# Template: 4D. Functional Requirement Specification + Traceability + WRS Assembly

Part of the WRS (grade weight 30%)

## What's asked

- Instructor feedback on Phase I: the WRS was "missing the final portion 'Functional Requirement Specification'. In the end, all FR/NFR should be summarized and represented with functional specification, which is essentially descriptions of the features of the app."
- The WRS has to cover every requirement from the Phase I and Phase II definitions, especially the new Phase II items.
- The same template as Phase I, with the Phase I content updated rather than discarded.
- Submit PDFs.

## Your sections

1. New §3.2.3 Functional Requirement Specification
   - One entry per app feature that summarizes the FRs and NFRs behind it.
   - Use new IDs, e.g. F1, F2, ..., so they don't clash with the existing FSn.m specs inside the FR tables.
   - Each entry has:
     - Feature name
     - Description: what the user experiences, in 3–6 sentences
     - Satisfies FRs
     - Constrained by NFRs
     - Satisfies Objectives
     - Scenario
     - Prototype feature
   - Possible features:
     - Location and "Where am I"
     - Destination and route choice
     - Step-by-step guidance and arrival
     - Obstacles and blockages
     - Floor and building changes
     - Off-route recovery
     - Help, fall detection, and escalation
     - Settings and modes
     - Schedule suggestions
     - The new Phase II features (camera, sensors, safety, privacy)
   - The obstacle models from 4C go in this section, next to the features that resolve them.

2. §4 Prototype and user manual
   - Rewrite it for the functional prototype: the platform, what each screen or function does, what is real and what is simulated (e.g. simulated beacons), and the documented assumptions.
   - Update the interaction model (voice commands, gestures, vibrations) if anything changed.
   - Update the manual's section table.

3. §5 Traceability
   - 5.1 Forward and backward: add the new P, G, IFO/INFO, FR, and NFR IDs.
   - 5.2 Issue → resolution: add every new issue from 4A.
   - 5.3 Scenario → requirements → prototype → manual: use the final prototype.
   - 5.4 Definition coverage: add the Phase II statements (safety, technical feasibility, maximal use of sensors, HIPAA), and say where each is covered.

4. Front matter and back matter
   - Cover: Phase II, version 2.0, the date, and the Phase II roles.
   - B. Revision history: rows for the Phase II work.
   - C. Process: update the team organization, inputs (Spec II, FAQ II, KAOS Tutorial), activities (the second round with KAOS), and tools (the KAOS editor and the prototype stack).
   - References: add Spec II v3.0, the Phase II FAQ, the KAOS Tutorial, the KAOS modeling editor, and the Phase II work products.
   - 4B owns §1. Check that §1.5 Overview mentions the new §2.4 and §3.2.3.

5. Assembly
   - Merge 4A, 4B, and 4C into one document.
   - Check that every ID used anywhere exists (P, G, IFO/INFO, ID/WA, FR/FS, NFR, issues, F).
   - Check that every figure has a caption and is readable when printed.
   - Refresh the table of contents.
   - Export to PDF.

## Phase I IDs (for traceability)

- Problems P1–P8 and Goals G1–G9
- Objectives IFO1–IFO8 and INFO1–INFO7
- Domain ID1–ID3 and world assumptions WA1–WA9
- FR1–FR13 (with FS1.1–FS13.2) and NFR1–NFR7
- Issues DI1–DI5, FRI1–FRI6, NFRI1–NFRI7
- Scenarios
  - S1 Stevie: basic step-by-step guidance
  - S2 Alfred: off-route recovery and emergency escalation (top priority)
  - S3 Mark: multi-floor navigation by elevator
  - S4 Elena: personal settings and navigation modes
- Phase I mock-up screens: 1 Voice Home, 2 Navigation (and the elevator view), 3 Off-route, 4 Help (and the fall check), 5 Settings

## Done when

- [ ] §3.2.3 covers every FR and NFR, and each feature maps to a prototype feature
- [ ] The obstacle models are placed, with captions
- [ ] §4 describes the real prototype
- [ ] All four traceability tables include the Phase II IDs
- [ ] Every Phase II definition item appears in §5.4
- [ ] The cover, revision history, Process section, references, and table of contents are updated
- [ ] The WRS v2.0 PDF is exported
