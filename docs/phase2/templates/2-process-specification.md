# Template: 2. Process Specification (IDEF0)

Grade weight: 15%

## What the spec and FAQ ask for

- Model what our team did during the project: our RE process. This is NOT about the app or its functions.
- Show the activities, the people involved, and how Phase I relates to Phase II through their inputs and outputs.
- Use IDEF0 (strongly recommended). Start with the A-0 context diagram, then decompose.
- Follow the IDEF0 rules from Lesson 9.
- Use a professional tool (see newlist.md, Q12).
- Include written text that explains the activities. The diagrams alone aren't enough.
- The FAQ's examples of activities: getting feedback from the instructor, reviewing the Phase II requirements, learning and building KAOS models, building the IDEF0 model, and getting results from Gen AI with specific prompts on specific tasks.

## IDEF0 rules to check (confirm against Lesson 9)

- Each box is an activity named with a verb phrase. Each arrow is a thing named with a noun phrase.
- ICOM sides: Inputs enter on the left, Controls on the top, Outputs leave on the right, Mechanisms enter on the bottom.
- Every box has at least one Control and at least one Output.
- A-0 has exactly one box, plus a purpose statement and a viewpoint statement.
- Each child diagram has 3–6 boxes, arranged diagonally from top left to bottom right.
- Numbering: A0 is the decomposition of A-0. Its boxes are A1, A2, A3, ... A1's children are A11, A12, ...
- Arrows that cross a child diagram's boundary must match the arrows on the parent box (ICOM codes such as I1, C1, O1, M1).
- Optional: a node tree that shows the whole hierarchy.

## Suggested structure of the document

1. Introduction: purpose, the scope (the team's RE process across Phase I and Phase II), and the viewpoint (Team EV as the RE team).
2. Team and process summary (a short paragraph): five members, asynchronous work on Discord, weekly Sunday checkpoints, a liaison who assembles, and the rule that no unreviewed AI output ships.
3. A-0 context diagram, plus its ICOM list.
4. A0 diagram, plus a description of each box.
5. Child diagrams (at least one level, e.g. A1 and A2), plus a description of each box.
6. Phase I → Phase II relationship: which Phase I outputs became Phase II inputs.
7. (Optional) A node tree.

## Starting material (edit freely)

A-0 box: "Perform requirements engineering for Project THEIA"

Inputs
- THEIA Preliminary Definition v1.0
- World Assumptions Masterlist v1.0
- The Phase II changes to the definition (safety, feasibility, sensors, HIPAA)
- Instructor feedback on Phase I

Controls
- Project Specifications I and II
- FAQs I and II
- WRS, Vision, and Project Plan templates; the AS-IS/TO-BE template
- Requirements Review Checklist
- Course schedule and deadlines
- The KAOS Tutorial and Lesson 9 rules
- The team's working rules

Outputs
- Phase I: WRS v1.1, AS-IS/TO-BE slides and video, mock-up, user manual v1.1, Project Plan v1.2, AI Usage and Teamwork Report
- Phase II: WRS v2.0 with KAOS models, Vision document, Process Specification, functional prototype, user manual v2, final presentation, Project Plan v2.0

Mechanisms
- Team members: Zichuo Wang, James Zuniga, Austin Aragon, Justus Jones, Young Kim
- Discord, GitHub, Google Drive, Word and PowerPoint
- AI tools: ChatGPT, Gemini/NotebookLM, Claude/Claude Code, plus any others used in Phase II
- The KAOS modeling editor and the IDEF0 tool

A0 (one possible decomposition)
- A1 Plan and coordinate the project
- A2 Perform Phase I RE (initial understanding)
- A3 Perform Phase II RE (second round with KAOS)
- A4 Build and demonstrate the prototype
- A5 Assemble, review, and submit

A2 children (Phase I)
- A21 Elicit issues: each member logs at least 3 issues from the definition and the Masterlist
- A22 Analyze and resolve issues: options, decision, rationale
- A23 Write scenarios: four AS-IS/TO-BE pairs and the top-priority analysis
- A24 Specify the WRS: problems → goals → objectives → requirements, with traceability
- A25 Build the mock-up and the user manual

A3 children (Phase II)
- A31 Review the Phase II spec, FAQ, and feedback
- A32 Decide the new features (newlist.md)
- A33 Learn KAOS and build the goal, responsibility, and obstacle models
- A34 Update the WRS
- A35 Write the Vision
- A36 Model the team process (IDEF0)

Facts about how we worked
- Phase I followed a spiral RE process (Kotonya and Sommerville): elicitation → analysis and negotiation → documentation → validation.
- No live meetings. Discord had a channel per work product. The liaison posted weekly written checkpoints on Sundays.
- No real blind users were available, so members reasoned from the position of a potential user.
- When documents disagreed, the recorded slides were treated as fixed. The other documents were aligned to them.
- AI output was reviewed by the owner, and one reviewer checked it before it was used.

## Done when

- [ ] A-0 has one box, a purpose, a viewpoint, and the full ICOM
- [ ] A0 and at least one child level are drawn, each with 3–6 boxes
- [ ] Every box has a Control and an Output, and the boundary arrows match the parent
- [ ] Text explains each box: what was done, who did it, inputs → outputs
- [ ] Nothing in it describes the app's behavior
- [ ] Built in a real tool, and exported to PDF
