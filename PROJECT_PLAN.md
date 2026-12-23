# Barcelona A320 Simulator — development plan

## Current prototype (v0.2)
- Browser-based Three.js exterior scene with a schematic LEBL runway, taxiway and terminal.
- Training display for IAS, altitude, vertical speed and heading.
- Thrust, pitch, bank, rudder, flaps, landing gear, parking brake, pause and reset.
- MCDU-inspired flight-plan entry panel with ICAO-code validation and cruise flight-level selection.
- Render static-site deployment blueprint.

## Engineering phases
### 1. Flight model
Replace the illustrative control response with a documented, testable simulation model:
- airspeed, angle of attack, lift/drag, mass, fuel and centre of gravity;
- wind, gusts, turbulence, ground effect and runway friction;
- trim, control-surface authority and ground handling;
- explicit limitations and validation scenarios.

### 2. A320 systems
Build independent, testable subsystems:
- electrical power and external power/APU;
- fuel, hydraulics, pneumatics and engine start;
- flight controls, landing gear, brakes and high-lift devices;
- ECAM-style alerts and system synoptics.

### 3. Flight deck
- PFD/ND instrument presentation and mode annunciation;
- MCDU/FMS flight-plan legs, performance pages and navigation display;
- overhead panel with guarded/toggled system states;
- cockpit camera and exterior camera modes.

### 4. LEBL environment
- replace schematic geometry with accurately sourced airport data and appropriately licensed 3D assets;
- model runways, taxiways, stands, terminal buildings and terrain;
- add runway selection, airport charts and navigation data with source/version metadata.

### 5. Training and instructor features
- normal procedures and guided lessons;
- abnormal/emergency scenario injection with pause/reset;
- ATC phraseology practice and debrief summaries;
- scenario repeatability and event logs.

## Safety and scope
This is an educational prototype, not an Airbus product, certified flight simulation training device, or operational navigation system. The current flight model, MCDU panel, airport geometry and procedures are illustrative only. Do not use for real-world flight training or operational decisions.
