# Global Product Requirements Document (PRD)
**Project:** Combat Robotics Educational Calculator (MVP)
**Target Audience:** Ages 12-14 (Middle School level)

## 1. Product Vision
An interactive, state-driven educational tool that allows young roboticists to configure a combat robot using predefined, real-world components. The app will calculate the physical and electrical viability of their build, teaching core engineering concepts (voltage, current, torque, power consumption) through real-time feedback and guided failure analysis.

## 2. Core User Flow
1. **Chassis & Topology Setup:** User defines the base parameters (2WD vs. 4WD, Weapon Type, Unified vs. Split Circuit).
2. **Component Configuration:** User selects parts (Motors, ESCs, Batteries, Wheels) from curated dropdowns populated by a static component database.
3. **The "Magic Smoke" Intercept:** If an incompatible component is selected (e.g., overvolting a motor, drawing too much current from a battery), the app immediately pauses the flow and presents a detailed, math-backed explanation of the failure. The user must resolve this before proceeding.
4. **Match Simulation Setup:** User selects an "Aggression Profile" (e.g., Aggressive Spinner, Conservative Pusher) to define duty cycles for the match.
5. **Analytics & Output:** - **Performance Output:** Displays calculated top speed, weapon spin-up time, and drivetrain torque.
   - **Circuit Analytics:** Displays a static block diagram of the selected topology, overlaid with calculated peak/continuous current and voltage drops.
   - **Power Consumption:** Estimates total mAh consumed over a 3-minute match based on the chosen Aggression Profile.

## 3. Strict MVP Constraints
* **No Custom Parts:** Users cannot input raw numbers. They must select from the predefined database (e.g., Tekin HD, 1621 RPM Planetary, standard LiPo/LiFe packs).
* **No Dynamic 2D Rendering:** Circuit diagrams are pre-rendered static assets. Data is injected as text overlays.
* **Math Abstraction:** Physics equations are strictly limited to component-provided specs (kV, mAh, C-rating, stall current, operating voltage). Complex thermodynamics or structural load calculations are out of scope.