# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Students in Technical Mechanics (Mecanică Tehnică), e.g. UPB, checking homework and centre-of-mass calculations.
- Teachers demonstrating how a centre of mass is computed.
- Engineers / designers using it in practice for parts and assemblies with real materials.

All three groups were confirmed as primary users.

## Product Purpose

Desktop calculator (Electron) for the centre of mass of composite figures and bodies, with analytic verification and a graphical view. Success: a user builds a figure from primitives (including holes), reads the exact centre of mass and the full calculation table, and trusts the numbers.

## Operating Context

- Mostly used on a personal laptop / PC, screens about 1366–1920 px wide, individual work.
- Three modes: 2D (plane areas), 3D (volumes, optional material densities, mass-weighted), 2D in 3D (flat plates oriented in space).
- Projects saved and opened as `.cdm` files; PNG export of the viewport with a results strip.

## Capabilities and Constraints

- Drag & place in 2D, 3D and 2D-in-3D, universal snap, calibrated grid (1 square = 1 step) with show/hide, undo (Ctrl+Z), bottom calculation table with hide/show and maximized modal, formulas modal, density toggle in 3D.
- **100% offline:** no CDNs or online services; every library comes from `vendor/`.
- **Formulas are never changed by design work:** `calculateShapeProperties`, `MATERIALS_3D`, `unitFactors` stay intact.
- **`.cdm` compatibility:** older project files must keep opening.
- UI language today is Romanian (not confirmed as a permanent constraint).

## Product Principles

1. Numbers first: results and the calculation table must be readable and trustworthy at a glance.
2. Direct manipulation: what the user drags is what gets calculated, live.
3. Works anywhere: fully offline desktop app.
