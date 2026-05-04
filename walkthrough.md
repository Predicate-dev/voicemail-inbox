# NightWatch Walkthrough

Audio file: `assets/nightwatch-onboarding-walkthrough.m4a`

## Voiceover script

"This prototype starts from the clinic's point of view, not the system's. A practice manager at Northside does not need to write rules or explain architecture. They choose a starter template, then answer a small set of structured questions about hours, booking, clinician restrictions, safety boundaries, and common edge cases.

The important shift is that NightWatch is not being configured one call path at a time. It is being taught reusable operating patterns. Business hours and after hours are separated. New-patient intake is expressed once, then refined per clinician. Emergency behavior is locked as a safe default, while softer decisions like repeat scripts, home visits, and results requests stay configurable.

On the right, the clinic can immediately see what NightWatch owns, what still goes to staff, and what is never automated. Under that, the scenario simulator proves the abstraction. If the practice manager changes a doctor from accepting new patients to approval required, the booking outcomes change immediately. If they choose a more conservative after-hours setting, routine calls move from automated handling into named callback tasks.

The tradeoff is deliberate. I standardized the patterns that repeat across GP clinics and kept the clinic's control at the policy boundaries that actually change. That makes the system usable for a non-technical practice manager and reduces onboarding from weeks of back-and-forth to mostly self-serve setup, with human support reserved for the real outliers."

## Suggested demo path

1. Start with the `Balanced GP template` and show the responsibility map on the right.
2. Edit business-hours coverage and after-hours mode to show that the simulator changes live.
3. Open the clinician cards and change one doctor from `Approval required` to `Not accepting new patients`.
4. Compare the scenario outputs with the `Generated staff workboard` to show how NightWatch turns configuration into operational behavior.
