# NightWatch Voicemail Inbox Prototype

This is a self-contained prototype for Harbour to Sunset GP's after-hours voicemail workflow, branded as NightWatch.

## Run it

1. From this folder, run `python3 -m http.server 4173`
2. Open [index.html](/Users/shravanb/Programming/voicemail-inbox/index.html) or visit `http://localhost:4173`

You can also open [index.html](/Users/shravanb/Programming/voicemail-inbox/index.html) directly in a browser if you prefer a file-based preview.

## What is included

- [index.html](/Users/shravanb/Programming/voicemail-inbox/index.html): clickable voicemail inbox and dashboard
- [app.js](/Users/shravanb/Programming/voicemail-inbox/app.js): synthetic overnight voicemail dataset plus transcript-to-work-item logic
- [styles.css](/Users/shravanb/Programming/voicemail-inbox/styles.css): prototype styling and responsive layout
- [walkthrough.md](/Users/shravanb/Programming/voicemail-inbox/walkthrough.md): short walkthrough transcript
- `assets/harbour-walkthrough.m4a`: generated walkthrough voiceover

## Prototype behaviors to try

1. Click `Re-run overnight triage` to replay the transformation from raw voicemails into structured morning work.
2. Filter to `Urgent now` or `Needs review` to see how the queue narrows without listening to recordings.
3. Select `Peter Nolan`, `Amina Saleh`, `Michael`, or `Anika Roberts` to inspect automation reasoning and human review boundaries.
4. Use `Assign urgent queue`, the card quick actions, or the detail panel to change ownership, status, and next step.
