# Relativistic Observer — Design Direction

## Three Directions Considered

### Theme Name: Observatory Ledger
Very Brief Intro: A dark observatory console that feels like a field notebook translated into software: warm instrument light, crisp measurement marks, and restrained scientific density. It prioritizes trust, legibility, and the sensation of operating a real instrument.
Probability: 0.071

### Theme Name: Event Horizon Nocturne
Very Brief Intro: A theatrical, nearly black cinematic interface with deep amber plasma accents and subtle depth cues. It emphasizes the quiet drama of looking into a compact object without leaning on neon or videogame spectacle.
Probability: 0.034

### Theme Name: Relativity Atlas
Very Brief Intro: A cartographic scientific atlas for spacetime, using layered reference lines, coordinate tags, and editorial panels to make the simulation feel like a research visualization rather than a dashboard. It balances a dark viewport with parchment-like measurement accents.
Probability: 0.089

## Chosen Direction: Observatory Ledger

### Design Movement
Contemporary scientific instrument design with cues from mid-century observatories, archival laboratory notebooks, and precision aerospace consoles. The interface should feel authored by an observatory team: tactile but not nostalgic, cinematic but never theatrical for its own sake.

### Core Principles
1. **The viewport is the instrument.** Controls frame the simulation without competing with it; the black-hole image owns the center of gravity.
2. **Measured warmth.** Amber, ivory, and oxidized copper signal physical energy; cool steel-blue is reserved for system state and geometry.
3. **Evidence over decoration.** Every visible ring, label, line, and number should explain the observation or expose a real control.
4. **Low-end resilience.** The visual language rewards restraint: thin signals, crisp hierarchy, and deliberate motion instead of expensive visual noise.

### Color Philosophy
The foundation is near-black graphite rather than pure black so the shadow can remain perceptually darker than the interface. Warm ivory text echoes instrument engraving, while a single signature amber marks emission, active values, and attention. Muted slate-blue handles technical metadata and safe system feedback. Saturation stays low except at the hottest disk emissions, preserving the distinction between plasma and UI.

### Layout Paradigm
Use an asymmetric observation console: a dominant full-height viewport, a slim left instrument rail for navigation and presets, and a right measurement drawer that opens as a dense, scrollable ledger. A floating lower status strip anchors simulation time and performance. Avoid centered dashboard cards; let the black hole breathe and use edge-anchored panels as framing devices.

### Signature Elements
1. **Orbit ticks:** fine radial tick marks and short coordinate rules on section headers and readouts.
2. **Observation tags:** small monospaced labels such as `R_H`, `ISCO`, and `D / R_g` with a thin amber keyline.
3. **Instrument glass:** translucent graphite panels with a faint warm inner line, restrained blur, and hard-edged corners softened only by a small radius.

### Interaction Philosophy
Interactions should feel like tuning an instrument: sliders respond directly, presets settle with a smooth physical interpolation, and every control immediately changes the viewport or its measured values. High-frequency gestures remain quiet; meaningful transitions use a short eased settle. Risky proximity states are explicit and informative rather than punitive.

### Animation
Use slow, continuous orbital drift in the shader and gentle camera easing for presets. UI transitions are 160–240ms with a decisive ease-out; avoid bouncing. Give the disk a layered, slightly asynchronous flow so turbulence feels like plasma rather than a texture scroll. During low-FPS adaptation, move through discrete quality steps with hysteresis so the interface never visibly oscillates.

### Typography System
Use **Space Grotesk** for display and UI headings, paired with **IBM Plex Mono** for metrics, units, tags, and control values. Titles use tight tracking and medium weight; section labels use uppercase with deliberate letter spacing; explanatory copy stays compact and uses a readable sans-serif size. Never use Inter.

### Brand Essence
**Relativistic Observer is a browser-based observation instrument for curious learners and visual scientists who want to explore a rotating black hole in real time, with honest approximations and unusually direct controls.**

Personality adjectives: **precise, cinematic, candid**.

### Brand Voice
Headlines are concise and observational. CTAs are verbs that describe an action in the instrument, not generic product language. Microcopy explains the model boundary in plain language and never overclaims physical fidelity.

Example lines:

> **Observe the shadow. Tune the spacetime.**

> **Approximation active — visual path, not a full geodesic solver.**

### Wordmark & Logo
The mark is a compact black-hole aperture crossed by one offset amber orbital stroke, with a small coordinate notch that implies a measurement instrument. It is used without text as the avatar/favicon and paired with a custom spaced wordmark treatment in the header rather than a default logo font.

### Signature Brand Color
**Instrument Amber — `#E3A94A`**. It is warm enough to evoke plasma and incandescent hardware, but muted enough to stay credible beside near-black graphite and ivory measurement text.

## Implementation Contract

The first release will use a fullscreen WebGL2 fragment shader with analytical approximations for shadow geometry, disk emission, lensing offsets, Doppler beaming, gravitational redshift, photon-ring structure, and procedural stars. React owns simulation state and controls; the shader owns the hot path. Quality modes change resolution scale, ray-iteration budget, star density, turbulence complexity, and ring order. The README will distinguish modeled quantities, approximations, and purely visual treatments.

## Style Decisions

- Plasma emission is warmer than the UI: copper, amber, and ivory are reserved for the disk and photon structures, while interface amber remains thinner and more controlled.
- Mode labels use instrument language such as **Tune**, **Measure**, **Capture View**, and **Observation** rather than entertainment framing.
- The aperture mark, offset orbital stroke, coordinate rule, observation tag, and amber keyline repeat across the header, viewport, drawers, and status strip as one measurement system.
