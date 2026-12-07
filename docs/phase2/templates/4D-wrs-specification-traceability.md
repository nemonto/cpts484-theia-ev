# Template: 4D. Functional Requirement Specification + Traceability + WRS Assembly

Owner: Austin Aragon · Part of the WRS (30%) · Follow `phase2rule.md`.

## 1. New §3.2.3 Functional Requirement Specification

The instructor's Phase I feedback: this section was missing. It summarizes every FR and NFR as a description of an app feature.

- One entry per feature, with IDs F1, F2, and so on. Each entry has:
  - Name
  - Description: what the user does, what THEIA does, and what the user hears and feels, in 3–6 sentences
  - FRs
  - NFRs
  - Objectives
  - Scenario
  - Prototype feature (or "spec only")
- Features:
  - Location and "Where am I"
  - Route choice
  - Guidance, arrival, and Stop/Continue
  - Obstacles and blockages
  - Floor changes
  - Off-route recovery
  - Help and falls
  - Settings and modes
  - Schedule suggestions
  - Fire alarm (FR14)
  - Low battery (FR16)
  - Read a sign (FR17)
  - Privacy (NFR8, with the disclaimer)
  - Feasibility (NFR9)
- Place 4C's obstacle models next to the features that resolve them.

## 2. §4 Prototype (write it after the demo meeting)

- The platform: a mobile web app on GitHub Pages.
- What each function does, and how the tester panel works.
- What is real (voice, speech, accelerometer, microphone, and vibration on Android) and what is simulated (the beacons, and sending the texts).
- Assumptions: the NFR9 limits.
- The interaction model: add "Stop", "Continue", and the fire alarm buzz.

## 3. §5 Traceability

- Forward and backward: add P9–P12, G10–G13, the new objectives, FR14–FR18, and NFR8–NFR9.
- Issue → resolution: add all of 4A's new issues.
- Scenario → requirement → prototype → manual: use the demo table in phase2rule.md Part 3 §6, marked with what worked in the meeting.
- Definition coverage: add safety, feasibility, sensors, and HIPAA.

## 4. Assembly

- Merge 4A, 4B, and 4C.
- Update the cover (Phase II, v2.0), the revision history, the Process section, and the references (Spec II, FAQ II, the KAOS Tutorial, phase2rule.md).
- Check that every ID exists, and that the names and numbers match phase2rule.md Part 2.
- Check that every figure has a caption.
- Refresh the table of contents.
- Save it as `4-WRS.pdf`.
