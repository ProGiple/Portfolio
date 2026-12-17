## Overview & Motivation

**SatePlanet** is a space-themed gameplay plugin that lets server owners define custom planets with unique **gravity** and **radiation** mechanics.

## Problem It Solves

Multi-world survival servers often feel identical across dimensions. SatePlanet transforms separate worlds into distinct planetary environments requiring protective gear and adapted movement.

## Internal Architecture

- **Environmental Rules Engine**: Applies per-world gravity modifiers and periodic radiation exposure checks against player equipment.
- **Space Ecosystem Core**: Designed to pair with **SateRocket** and **SateSpaceCargo** for full interplanetary progression.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot (Java).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `YAML`, `Maven`.
