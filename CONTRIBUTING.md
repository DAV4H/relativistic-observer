# Contributing to Relativistic Observer

Thanks for considering a contribution. This project values clear interaction design, honest scientific communication, and measurable browser performance over visual spectacle alone.

## Development workflow

Use Node.js 22+ and pnpm 10+. Install dependencies with `pnpm install --frozen-lockfile`, start the application with `pnpm dev`, and open the local Vite URL in a WebGL2-capable browser. Before submitting a pull request, run `pnpm check`, `pnpm exec vitest run`, and `pnpm build`.

## Scope and quality bar

Keep changes focused and preserve working controls, responsive layout behavior, and LOW-mode usability. Visual effects must be identified as physically motivated, approximate, or purely presentational; do not describe an analytical screen-space effect as numerical ray tracing. New scientific formulas or claims should cite a primary or authoritative source in code comments or documentation.

Changes to `client/src/lib/physics.ts` need unit coverage. Rendering changes should be checked on desktop and a phone-sized viewport, and performance-sensitive work should be compared in LOW and HIGH modes. Please avoid adding large textures, per-frame React state updates, or dependencies that are not necessary for the public client.

## Pull requests

Describe the user-visible result, the approximation or physics rationale, the test commands run, and any expected performance effect. Use accessible labels for new interactive controls and include a screenshot for substantial visual changes.
