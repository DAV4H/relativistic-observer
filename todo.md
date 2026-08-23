# Relativistic Observer interaction verification

- [x] Make every sidebar button visibly open or focus its related instrument area.
- [x] Verify black-hole mass, spin, direction, Kerr/Schwarzschild mode, and horizon readouts update the renderer and metrics.
- [x] Verify every accretion-disk parameter changes the disk appearance in real time.
- [x] Verify lensing strength, lensing quality, Doppler beaming, redshift, photon rings, and ring order visibly affect the field.
- [x] Add and verify mouse drag orbit, scroll zoom, close approach, and camera reset.
- [x] Verify environment sliders affect stars and background brightness.
- [x] Verify low/medium/high/ultra, resolution scale, FPS, and automatic quality behavior.
- [x] Verify pause, play, time scale, simulation reset, and the named presets.
- [x] Manually exercise desktop and mobile layouts after implementation.
- [x] Run type checks, unit tests, production build, and review browser logs before delivery.

## Evidence

The live preview was exercised for Objects, Accretion disk, Schwarzschild, Retrograde, Environment, Ultra/adaptive quality, camera reset, wheel zoom, GARGANTUA, pause, play, and 4× time scale. The preset registry contains GARGANTUA, SCHWARZSCHILD, RAPID KERR, EDGE-ON, FACE-ON, EXTREME LENSING, and PHOTON RING. Validation completed with `pnpm check`, four passing physics tests, and `pnpm build`.

## Public release checklist

- [x] Audit source, dependencies, assets, and release configuration for public readiness.
- [x] Apply only high-value simulation, UI, performance, and accessibility refinements.
- [x] Prepare a release-quality README, contribution guidance, and appropriate repository files.
- [x] Create a public GitHub repository with description, topics, homepage, screenshots, and clean commit history.
- [ ] Confirm the public Manus deployment, repository links, and refresh behavior work correctly.
- [ ] Run final lint/type/test/build checks and deliver the public release links.
