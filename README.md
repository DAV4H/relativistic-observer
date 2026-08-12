# Relativistic Observer

![Relativistic Observer interface](/manus-storage/relativistic-observer-cinematic_7cc6f213.jpg)

Relativistic Observer is a browser-based, real-time scientific visualization for exploring a configurable rotating black hole from a movable observer’s point of view. It uses a single fullscreen WebGL2 shader pass to approximate the black-hole shadow, a thin turbulent accretion disk, gravitational lensing, relativistic Doppler beaming, gravitational redshift, photon-ring structure, and a procedural background star field.

> **This project is a real-time scientific visualization, not a full numerical general-relativity solver.**

The visual language is inspired by scientific visualization principles associated with Interstellar’s Gargantua, without claiming affiliation with the film and without using copyrighted movie assets, screenshots, textures, extracted footage, or models. All visual output is generated procedurally in the browser, with original interface assets used only as supporting material.

## Live demo

The project runs through the Manus preview environment. In a normal local checkout, run `pnpm dev` and open the Vite URL printed by the terminal.

## Physics implemented

The measurement layer includes the Schwarzschild radius, Kerr outer horizon, spin validation, Bardeen-style equatorial ISCO approximation, approximate orbital velocity, observer distance in gravitational radii, and unit conversions to kilometers and solar masses. Changing spin changes the horizon scale, ISCO, frame-dragging contribution to disk behavior, shadow asymmetry, and photon-region response. Schwarzschild mode forces spin to zero.

The renderer applies an analytical screen-space approximation rather than tracing a null geodesic per pixel. The shadow silhouette, lensing offset, upper and lower far-side disk images, relativistic beaming, redshift, and higher-order photon-ring layers are all derived from the same field variables so they respond coherently to controls.

## Controls and features

The **Black hole**, **Accretion disk**, **Relativity**, **Camera**, **Environment**, **Objects**, **Visualization**, **Performance**, and **Simulation** sections are collapsible. Sliders are connected directly to the shader uniforms or state-backed scientific readouts. Presets include Gargantua, Schwarzschild, Rapid Kerr, Edge-on, Face-on, Extreme Lensing, Photon Ring, Empty Space, and Custom.

The observer can approach from 42 Rg to 3.5 Rg, adjust inclination, azimuth, field of view, lensing quality, disk temperature, density, turbulence, rotation, photon-ring order, star density, and simulation speed. Dragging the viewport changes camera azimuth and inclination directly. Optional simplified test objects add a low-count orbital marker to the live field. Capture View hides the instrument panels for screen recording; press `Esc` or `Cmd/Ctrl + K` to return.

## Performance modes

| Mode | Resolution scale | Lensing | Stars | Photon rings | Intended use |
| --- | ---: | ---: | ---: | ---: | --- |
| LOW | 0.50× | Simplified | Sparse | First order | Weak integrated graphics and older laptops |
| MEDIUM | 0.78× | Balanced | Moderate | Up to third order | Default university/student hardware |
| HIGH | 0.96× | Detailed | Dense | Up to fourth order | Stronger integrated or discrete GPUs |
| ULTRA | 1.00× | Maximum practical | Dense | Up to fifth order | High-quality capture and demonstrations |

Adaptive quality uses hysteresis. When performance is consistently low it reduces quality in discrete steps; when performance remains healthy it restores quality gradually. It changes render resolution, lensing accuracy, photon-ring order, star density, turbulence, and post-processing rather than freezing the app. The FPS counter is visible in the readout and status bar.

## Scientific approximations and limitations

**Physically modeled:** Kerr and Schwarzschild parameter relationships, the outer horizon, ISCO behavior, mass scaling, disk inclination, approximate orbital velocity, and the directionally meaningful relationship between disk rotation and Doppler brightness asymmetry.

**Approximated:** screen-space gravitational lensing, far-side disk duplication, photon-ring order, gravitational redshift, frame-dragging influence, background star distortion, and test-object trajectories. These are efficient analytical fields designed for real-time GPU rendering, not a validated relativistic ray-tracing result.

**Purely visual:** filmic tone mapping, subtle grain, interface material, cinematic framing, and the educational ray overlays. The rubber-sheet analogy is not used as literal spacetime geometry. Cinematic Mode is an observation composition, not a claim about exactly what a human observer would see near or beyond an event horizon.

## Browser requirements

The recommended browser is a current Chromium, Firefox, or Safari release with WebGL2 enabled. The application does not require CUDA, RTX hardware, hardware ray tracing, or a high-end gaming GPU. LOW mode is designed as the safe starting point for entry-level laptops, though exact FPS depends on browser, driver, resolution, and thermals.

## Architecture

React owns modular simulation state and UI. `client/src/lib/physics.ts` contains stable measurement helpers; `client/src/lib/simulation.ts` defines the instrument state and performance presets; `client/src/lib/presets.ts` holds live preset patches; `client/src/rendering/RelativisticRenderer.ts` owns the Three.js fullscreen plane, WebGL2 material, uniforms, and rendering loop; UI is split into `ScientificViewport`, `ControlPanel`, and `InfoPanel`.

## Future improvements

Future iterations could add a precomputed Kerr lensing lookup texture, a true orbit camera with pointer gestures, a more explicit 2D equatorial-plane educational view, validated null-geodesic examples for selected disk points, WebGL timer queries for more precise quality adaptation, and a trajectory buffer for user-authored test-object paths.

## License

MIT License. See the project license metadata for the full terms.
