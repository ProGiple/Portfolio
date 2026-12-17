## Overview & Motivation

**SateRocket** is a space-themed interplanetary travel plugin written in Java, allowing players to craft/fuel rockets and launch between custom planetary worlds.

## Problem It Solves

Standard `/warp` or `/tp` commands break immersion on space-themed survival servers. SateRocket turns world switching into an interactive progression loop tied to rocket tiers, fuel, and launch sequences.

## Internal Architecture

- **Launch & Travel State Machine**: Manages rocket assembly, fuel validation, launch countdowns, and safe destination teleportation.
- **Planetary Ecosystem Hook**: Integrates directly with **SatePlanet** so arriving on a new planet applies its gravity and radiation rules automatically.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot 1.16+ (Java 16+).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `YAML`, `Maven`.
