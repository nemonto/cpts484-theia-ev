# Template: 7. Repo + Submission

Owner: Zichuo Wang

## What the submission page asks for

- One submission per team.
- Keep all files in a "Phase II" folder in the git repository. Nothing is uploaded to Canvas.
- If we wrote in Google Drive or OneDrive, add a README in the repo with links to those cloud locations.
- On Canvas, submit only the repo URL and the commit hash.
- From the Phase I feedback: the instructor prefers PDFs, which are easier to read in a browser.

## Repo: https://github.com/nemonto/cpts484-theia-ev

Suggested layout (it mirrors Phase I)

```
Phase II/                       final graded files only
  README.md                     file index + links
  Team_EV_Project_Plan_Phase2_Final.docx / .pdf
  Team_EV_Process_Specification.docx / .pdf  (+ IDEF0 source files)
  Team_EV_Vision.docx / .pdf
  Team_EV_WRS_Phase2.docx / .pdf             (+ KAOS model source files)
  Theia User Manual v2.docx / .pdf
  Final Presentation.pptx / .pdf
  prototype/                    code, or a link in README
docs/phase2/                    working drafts, templates, newlist.md, AI logs
```

## Phase II/README.md contents

- Team roster, with each person's Phase II tasks
- A deliverables table: work product, grade weight, file(s)
- The prototype: platform, how to run it, and the code location; the demo recording link, if there is one
- Links to any Google Drive or OneDrive documents
- Model source files: the KAOS and IDEF0 files, and which tool opens them

Also update the root README.md: add a Phase II section (submission date, a pointer to `Phase II/`, and the Phase II roles).

## Submission steps

1. Collect the final files and the PDFs from every owner.
2. Check the file names, and that the PDFs open in a browser.
3. Check for secrets (API keys or tokens in the prototype code or config files) before committing.
4. Commit and push to main.
5. Get the hash: `git rev-parse HEAD` (and `git rev-parse --short HEAD`).
6. Submit the repo URL and the full commit hash on Canvas.
7. If anything is committed after that, submit the new hash again (Phase I lesson).

## Done when

- [ ] Every deliverable is in `Phase II/`, with a PDF
- [ ] The README has the index, the links, and the prototype run instructions
- [ ] No secrets are in the repo
- [ ] The URL and hash are submitted on Canvas by Sun, Dec 13
