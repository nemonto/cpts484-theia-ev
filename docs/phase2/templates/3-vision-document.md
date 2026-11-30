# Template: 3. Vision Document

Grade weight: 15%

## What the spec and FAQ ask for

- Use a textbook template: Template A (RUP Vision, `vision_rup_templateA.doc`, with a sample: `vision-doc-UTDCS-17-04_sampleA.pdf`) or Template B (`Vision and Scope Template-B.docx`, no sample). Both are in the Canvas Phase II module. A Template B example from a past class is `484 - Vision and Scope Document.pdf`.
- Place THEIA in a broader context: imagine it as one product in a family of similar products, and go beyond what this class builds.
- Define the scope of the initial release as precisely as possible. The initial release is the demo at the end of the semester.

## Template sections

Template A (RUP)
1. Introduction: purpose, scope, definitions, references, overview
2. Positioning: business opportunity, problem statement, product position statement
3. Stakeholder and user descriptions: market demographics, stakeholder summary, user summary, user environment, stakeholder profiles, user profiles, key needs, alternatives and competition
4. Product overview: perspective, summary of capabilities, assumptions and dependencies, cost and pricing, licensing and installation
5. Product features
6. Constraints
7. Quality ranges
8. Precedence and priority
9. Other product requirements: standards, system, performance, environmental
10. Documentation requirements: user manual, online help, installation guides, labeling

Template B (Vision and Scope)
1. Business requirements: background, opportunity, objectives, success metrics, vision statement, risks, assumptions and dependencies
2. Scope and limitations: major features, scope of the initial release, scope of subsequent releases, limitations and exclusions
3. Business context: stakeholder profiles, project priorities, deployment considerations

## Key content to write

Product family (from newlist.md, Q11)
- Name the family and where THEIA Campus fits in it. List the later releases (e.g. public buildings, outdoor and transit, wearables, a caretaker app, a map editor for staff).

Problem statement (Template A format)
- The problem of: blind and visually impaired people finding their way inside unfamiliar or changing buildings
- affects: blind and low-vision students, staff, and visitors, and their caretakers
- the impact of which is: wrong turns and collisions, late arrivals, needing sighted help, and slow help when lost or hurt ("somewhere on the 3rd floor")
- a successful solution would: give room-level location, step-by-step voice and vibration guidance, and help that arrives with an exact location

Product position statement
- For blind and visually impaired people who need to move between rooms in campus buildings, THEIA is a smartphone navigation assistant that guides them by voice and vibration and gets help to them with their exact location. Unlike a white cane, a guide dog, or a sighted guide, THEIA knows the building and works without the screen.

Stakeholders and users (keep these roles)
- Primary user: a blind or visually impaired student, staff member, or visitor. Chooses destinations, follows guidance, adjusts comfort settings by voice, asks for help.
- Caretaker (family member or assistant): sets up the app and the safety settings behind a PIN (emergency contacts, fall detection, default mode, "no stairs"), and receives alerts.
- Accessibility services staff: create and maintain building maps and beacon lists, mark closures, and receive blockage reports.
- Campus police: receive emergency calls placed through normal phone calling.
- Facilities: install and maintain the beacons.
- Development and maintenance team: add buildings, languages, and sensors.

User environment
- Indoors in mapped university buildings with a beacon at each room and key location. Includes multiple floors and indoor connectors between buildings. Outdoor travel between unconnected buildings is out of scope.
- A smartphone in a pocket or hand, often with earphones. The user's hands are busy with a cane or a guide dog's harness.

Key needs (from the Phase I problems)
- Know where I am. Know how far to walk and when to turn. Avoid known obstacles and closures. Change floors and find the elevator. Get guided back when lost, and get help fast with my location. Adjust the app myself. Use it without the screen. Start frequent trips quickly.

Alternatives and competition
- White cane, guide dog, and sighted guides.
- Existing apps: GPS-based outdoor navigation apps, camera-based text and scene recognition apps, volunteer video-call services, and indoor wayfinding systems. Check each app's current status before naming it.

Product features (high level)
- Where am I; destination by voice; up to 3 route options; step-by-step guidance; arrival; static obstacle warnings; "This way is blocked" with a detour; floor and building changes; off-route recovery; Help and fall detection with caretaker and campus police escalation; two-level settings; Fast, Safe, and Comfortable modes; schedule suggestions.
- Plus the new Phase II features agreed in newlist.md (sensors, safety, camera, wearables).

Scope of the initial release (the demo)
- List exactly the features the demo will show, and what is simulated (e.g. simulated beacons). Use the final demo scope from newlist.md (Q10), and update it after the prototype is finished.

Constraints and limitations
- Safety, technical feasibility (phone sensors, battery, iPhone limits on automatic texts), and the HIPAA disclaimer (use the agreed text from newlist.md, Q5).
- Out of scope: outdoor navigation, navigation inside a room, moving obstacles (left to the cane or dog), operating elevators.

Priorities
- High: needed to finish a trip safely. Medium: improves the trip. Low: can wait for a later release.

## Done when

- [ ] One template is followed, with every section filled in or marked N/A with a reason
- [ ] The product family and the subsequent releases are described
- [ ] The initial release matches what the demo actually shows
- [ ] The HIPAA disclaimer and the new sensors are included
- [ ] Exported to PDF
