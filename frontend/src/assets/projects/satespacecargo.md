## Overview & Motivation

**SateSpaceCargo** is a scheduled space-themed world event plugin that drops orbital supply crates onto custom planets, creating high-stakes PvP and exploration hotspots.

## Problem It Solves

Survival servers need periodic world objectives that pull players out of safe bases into contested zones. SateSpaceCargo automates orbital crate drops with configurable loot pools and countdowns.

## Internal Architecture

- **Drop Scheduler & Crate Lifecycle**: Selects valid planetary coordinates, broadcasts orbital drop warnings, spawns interactive supply crates, and cleans up expired drops.
- **YAML Loot Tables**: Supports weighted reward pools and custom item integration.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot 1.16+ (Java 16+).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `YAML`, `Maven`.
