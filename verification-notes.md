# Live interaction verification notes

The live preview rendered without browser-console errors. The Objects rail button opened the Objects section, and ADD changed the active-object count from 0 to 1. The Accretion disk section exposed temperature, density, brightness, inner radius, outer radius, thickness, turbulence, rotation speed, and hotspot intensity. Changing the brightness range input changed its displayed value from 1.15 to 1.00. Selecting EXTREME LENSING changed the observer distance to 5.8 Rg, inclination to 54°, spin to 0.90, and the viewport composition visibly enlarged and brightened the lensed disk.

Dispatching a wheel event with negative delta changed the observer distance from 5.8 Rg to the supported close-approach limit of 2.1 Rg. The viewport visibly zoomed into the shadow and far-side disk. Browser logs remained free of shader/runtime errors.

RESET CAMERA restored 12.0 Rg, 48° inclination, 10° azimuth, and 46° field of view. SCHWARZSCHILD changed the spin readout to 0.00, the horizon to 2.000 Rg, and the status model to static while updating the viewport.

Selecting ULTRA changed the turbulence/readout state and kept the render live; because the live FPS was low during the check, automatic quality reduced the actual render-resolution indicator to 0.50×, confirming the low-end protection path. Clicking the simulation control changed the time scale to 0.0× and the status line to PAUSED.

Selecting 4× changed the time readout to 4.0× and the status to FAST. A subsequent click on the simulation control returned the simulation to PAUSED / 0.0×. A second click did not resume it in the live preview, so the pause/play handler needs investigation before delivery.

The apparent resume issue was caused by testing the dedicated PAUSE button twice; the control row intentionally provides separate pause, slow, play/normal, fast, and extreme buttons. Clicking the adjacent play icon correctly resumed NORMAL / 1.0×. The play icon should receive an explicit accessible title in the next cleanup pass.

The cleanup added explicit titles and aria labels; reopening the preview exposed the controls as Pause simulation, Set simulation to slow speed, Play simulation at normal speed, Set simulation to fast speed, and Set simulation to extreme speed. The phone-sized screenshot kept the rail, viewport, labels, and footer usable without horizontal overflow. Selecting GARGANTUA from the preset menu kept the field live and preserved the live readout; the preview remained free of WebGL/runtime errors.

RETROGRADE changed the signed spin readout to -0.88, the spin sense to RETROGRADE, and the ISCO readout to 8.660 Rg. Opening ENVIRONMENT exposed live sliders for star density, star brightness, background level, and Milky Way trace.
