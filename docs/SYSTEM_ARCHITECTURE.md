# System Architecture & State Management

## 1. Architecture Paradigm
The application will follow a strict unidirectional data flow. The UI acts purely as a reflection of the central State Machine and the Simulation Engine. 

## 2. Core Modules
* **Component Database (Static JSON):**
  A read-only collection of standardized parts.
  *Example Schema:* `Battery { id, name, chemistry, cells, capacity_mah, c_rating_continuous, c_rating_peak, weight_g }`
* **Configuration State Manager:**
  Tracks the user's current build. Holds the selected IDs from the Component Database and the selected Topology/Aggression Profile.
* **Validation Engine (The "Magic Smoke" Checker):**
  A middleware function that runs on every component selection. It cross-references the new component against the existing State (e.g., checking if `Motor.max_voltage < Battery.nominal_voltage`). If it fails, it returns an Error Object containing the specific math formulation that failed.
* **Simulation Engine (Math Core):**
  Pure functions that take the completed Configuration State and the Aggression Profile as arguments, outputting the final performance metrics.
  *Key Calculations:* Peak Amp Draw, System Voltage, Wheel RPM to MPH conversion, Weapon Kinetic Energy, and 3-Minute Capacity Drain.
* **UI/Presentation Layer:**
  * **Input Layer:** Dropdowns bound to the Component Database.
  * **Failure Modal:** Consumes the Error Object from the Validation Engine to render the educational breakdown.
  * **Analytics Canvas:** Loads a static SVG/PNG based on the State's topology and maps the Simulation Engine's outputs to absolute-positioned text coordinates.

## 3. Data Flow
1. User selects part -> 2. State updates -> 3. Validation Engine checks state -> 4a. If Fail: Trigger Educational Modal -> 4b. If Pass: Allow next selection -> 5. User clicks "Analyze" -> 6. Simulation Engine processes State -> 7. UI renders outputs and Static Block Diagram.