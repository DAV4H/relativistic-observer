# Relativistic Observer

![Relativistic Observer interface](https://relativobs-c4fieagf.manus.space/manus-storage/relativistic-observer-cinematic_7cc6f213.jpg)

**Relativistic Observer** is an interactive WebGL2 field instrument for exploring the visual signatures of a rotating black hole. It combines an original full-screen shader with live Kerr/Schwarzschild measurements, configurable disk emission, Doppler beaming, gravitational-redshift modulation, photon-ring layers, and a procedural stellar background.

> This is an educational, real-time visualization—not a numerical general-relativity solver or a scientifically validated black-hole image generator.

## Live demo

Open the public simulation at **[relativobs-c4fieagf.manus.space](https://relativobs-c4fieagf.manus.space/)**. The demo is client-rendered; a current browser with WebGL2 enabled is required.

## Features

| Area | Included capabilities |
| --- | --- |
| **Field rendering** | A procedural black-hole shadow, a warm turbulent accretion disk, lensed far-side disk imagery, layered photon-ring structure, and a warped procedural star field. |
| **Physics readouts** | Schwarzschild radius, Kerr outer horizon, a Bardeen-style equatorial ISCO approximation, approximate orbital velocity, solar-mass conversions, and observer distance in gravitational radii. |
| **Interaction** | Direct pointer-drag orbiting, scroll-to-approach zoom, camera reset, capture view, keyboard shortcuts, responsive panels, and structured presets. |
| **Parameters** | Mass, spin and rotation direction, disk temperature/density/thickness/turbulence, lensing, Doppler/redshift strength, photon-ring layers, frame dragging, environment, and visual diagnostics. |
| **Performance** | LOW, MEDIUM, HIGH, and ULTRA profiles; adaptive quality hysteresis; resolution scaling; low-cost shader paths; and a live FPS measurement. |

## Physics model

The measurement layer uses standard Kerr and Schwarzschild relationships for the outer horizon and the equatorial innermost stable circular orbit (ISCO). In the app, spin influences the outer horizon readout, ISCO, directional disk behavior, shadow asymmetry, and the field-dragging contribution. This reflects the qualitative physics of rotating black holes while remaining deliberately lightweight.[1]

The renderer is **not** a per-pixel null-geodesic integrator. It uses a coherent analytical screen-space field: an event-horizon-scale shadow occludes the center, lensed coordinates displace the background and disk, a separate far-side disk term suggests strong lensing, and directional Doppler/redshift terms modulate emitted disk light. Photon rings are layered visual approximations controlled by the same lensing and spin parameters. The result is designed to be responsive and educational on ordinary laptops, not to reproduce an Event Horizon Telescope observation.[2] [3]

| Effect | Treatment in this project |
| --- | --- |
| Event horizon / shadow | A parameterized shadow silhouette derived from the selected mass and spin field. |
| Accretion disk | A thin, turbulent analytical emission field with configurable temperature, density, thickness, hotspots, rotation, and accretion rate. |
| Gravitational lensing | A screen-space deflection and far-side disk approximation; no numerical geodesic integration is performed. |
| Doppler and redshift | Directional emission and gravitational-redshift modulation intended to communicate the effect qualitatively. |
| Photon rings | Layered, control-responsive brightness bands rather than a validated photon-orbit calculation. |

## Controls

| Input | Action |
| --- | --- |
| **Drag in the field** | Orbit azimuth and inclination. |
| **Scroll in the field** | Move the observer closer to or farther from the black hole. |
| **Black hole panel** | Select Kerr or Schwarzschild behavior, vary mass/spin, and choose prograde or retrograde rotation. |
| **Accretion disk / Relativity panels** | Tune disk structure, lensing, beaming, redshift, frame dragging, and ring structure. |
| **Camera / Environment / Visualization panels** | Adjust observation geometry, stars, background, rays, grid, shadow, and tone mapping. |
| **Performance panel** | Set a render profile, custom resolution scale, and adaptive-quality mode. |
| **Simulation panel** | Pause, resume, set time scale, or reset the observation. |
| **Preset menu** | Load Gargantua, Schwarzschild, Rapid Kerr, Edge-on, Face-on, Extreme Lensing, or Photon Ring states. |
| **Capture View** | Hide the instrument panels for presentation or recording; press `Esc` or `Cmd/Ctrl + K` to return. |

## Technology

The app is a static client application built with **React 19**, **TypeScript**, **Vite 7**, **Three.js**, **WebGL2**, and **Tailwind CSS 4**. The renderer uses a Three.js orthographic scene containing one custom GLSL3 full-screen shader pass. Scientific state, measurement helpers, presets, and controls remain in separate, testable TypeScript modules.

## Running locally

Use Node.js 22 or later and pnpm 10 or later.

```bash
git clone https://github.com/DAV4H/relativistic-observer.git
cd relativistic-observer
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

The terminal will print a local Vite URL. For a production check, run:

```bash
pnpm check
pnpm exec vitest run
pnpm build
pnpm start
```

## Performance notes

The renderer tracks a rolling FPS estimate. Adaptive quality steps down after repeated low readings and gradually restores quality after sustained headroom; it changes pixel ratio, lensing detail, ring order, star density, turbulence, and tone mapping rather than freezing the interface. Start with **LOW** on modest integrated GPUs and move upward only when the readout is stable.

The release build splits the WebGL runtime, React runtime, UI icons, control panel, and measurement panel into separately cacheable chunks. Development-only diagnostics are excluded from the production artifact.

## Project structure

```text
client/src/
├── components/       # Scientific viewport, controls, and live measurements
├── lib/              # Simulation state, presets, and deterministic physics helpers
├── pages/            # Application composition and keyboard interaction
└── rendering/        # Three.js setup and custom GLSL3 field renderer
```

## Limitations

The visualization should not be used for research, observation planning, orbital prediction, or numerical comparison. It does not solve Einstein's field equations, trace physical photon geodesics, model radiative transfer, represent a specific black hole, or make observational claims. The palette, filmic post-processing, grain, capture framing, educational overlays, and supporting UI imagery are artistic presentation choices. Exact frame rate depends on the browser, GPU, display resolution, driver, and thermal conditions.

The project is visually inspired by the broad idea of scientific black-hole visualization and does not use film screenshots, footage, models, or textures. It has no affiliation with *Interstellar*, the Event Horizon Telescope Collaboration, or NASA.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md), keep visual changes honest about their approximation level, and run the validation commands before opening a pull request.

## License

Distributed under the [MIT License](LICENSE).

## References

[1] [Bardeen, Press, and Teukolsky (1972), *Rotating black holes: locally nonrotating frames, energy extraction, and scalar synchrotron radiation*](https://ui.adsabs.harvard.edu/abs/1972ApJ...178..347B/abstract)

[2] [NASA, *Black Hole Anatomy*](https://science.nasa.gov/universe/black-holes/anatomy/)

[3] [Event Horizon Telescope, *FAQ*](https://eventhorizontelescope.org/faq)
