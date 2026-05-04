# NightWatch Walkthrough

Audio file: `assets/harbour-walkthrough.m4a`

## Voiceover script

"In NightWatch, when Harbour to Sunset GP opens in the morning, staff do not start with a stack of recordings. They start with a workboard. Each overnight voicemail has already been turned into a structured item with intent, urgency, patient details, a recommended owner, and a next step.

At the top, the board shows how many voicemails came in, how many need urgent callbacks, how many still need human review, and how much listening time was avoided. The workflow strip makes the automation legible. First the voicemail is ingested with transcript and metadata. Then the system extracts intent, scores urgency, flags missing details, and hands off a morning task.

If we open Peter Nolan's message, the system highlights chest tightness as a potential emergency phrase, marks the item critical, routes it to the duty clinician, and makes the human boundary explicit. The clinic still decides the final action. For Amina Saleh, the item is high priority because she reports spotting in early pregnancy. For Michael, the system can tell this is a medication request, but it also flags low transcript confidence and incomplete contact confirmation, so staff know not to trust automation blindly.

This fits a real clinic morning because the queue is calm under load. Staff can work from summaries, filters, and next steps first, then only drop into transcript or audio when confidence is low or judgment is needed."

## Suggested demo path

1. Start on the full queue view and point out the top metrics.
2. Filter to `Urgent now` to show the same-morning callback slice.
3. Open one critical call, one high-priority clinical call, and one ambiguous medication call.
4. Use the detail panel to change status and owner, showing how follow-up becomes trackable.
