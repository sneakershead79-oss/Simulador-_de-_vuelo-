# Barcelona A320 Flight Simulator — prototype

A browser-based educational flight-simulator concept built with Vite and Three.js.

## Requirements
- Node.js 20+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Current prototype
- Three.js exterior scene with a schematic runway, taxiway, terminal and stylized A320.
- Training-style readouts for IAS, altitude, vertical speed and heading.
- Thrust, pitch, bank, rudder, flaps, gear, parking brake, pause and reset controls.
- MCDU-inspired flight-plan entry with ICAO-code validation and cruise flight-level selection.
- Render static-site deployment blueprint.

## Important limitations
This is a prototype, not a certified flight training device. Airport geometry, aircraft model, flight dynamics, instruments and procedures are schematic/illustrative. It does not contain validated Airbus systems logic, real LEBL charts, real ATC, weather injection, navigation database, or certified performance data. Do not use it for real-world flight training or operational decisions.

## Deployment
Render build command: `npm install && npm run build`; publish directory: `dist`.
