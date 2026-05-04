# NightWatch Setup Studio

This repo contains a NightWatch prototype for Northside Clinic that now includes both the self-serve onboarding flow and the downstream voicemail inbox staff use the next morning.

## Run it

1. From this folder, run `python3 -m http.server 4173`
2. Open [index.html](/Users/shravanb/Programming/voicemail-inbox/index.html) or visit `http://localhost:4173`

You can also open [index.html](/Users/shravanb/Programming/voicemail-inbox/index.html) directly in a browser.

## What is included

- [index.html](/Users/shravanb/Programming/voicemail-inbox/index.html): NightWatch onboarding studio, scenario simulator, and voicemail inbox
- [app.js](/Users/shravanb/Programming/voicemail-inbox/app.js): policy model, scenario engine, generated staff workboard, and voicemail triage logic
- [styles.css](/Users/shravanb/Programming/voicemail-inbox/styles.css): layout and responsive styling
- [walkthrough.md](/Users/shravanb/Programming/voicemail-inbox/walkthrough.md): walkthrough transcript
- `assets/nightwatch-onboarding-walkthrough.m4a`: generated walkthrough voiceover

## Prototype behaviors to try

1. Switch between `Balanced GP template`, `Guardrail-heavy`, and `Staff-light` to see how a reusable starting point changes behavior.
2. Edit business-hours coverage, after-hours handling, or booking policy and watch the scenario simulator update immediately.
3. Change a clinician card from `Accepting new patients` to `Approval required` or `Not accepting new patients` and reopen the new-patient scenarios.
4. Compare the `Responsibility map`, `Scenario simulator`, and `Generated staff workboard` to see what NightWatch handles versus what still becomes human work.
5. Scroll to `Structured voicemail inbox`, re-run overnight triage, and see how the same current policy turns raw messages into prioritized callback tasks, auto-closed admin work, and review flags.
