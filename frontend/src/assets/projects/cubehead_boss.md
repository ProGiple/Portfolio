## Overview & Motivation

**CubeHeadBoss** is a commercial scheduled world-boss event plugin for Paper/Leaf 1.21 servers, orchestrating timed boss spawns, custom combat abilities, and reward drops.

## Problem It Solves

Static mob farms get repetitive quickly. CubeHeadBoss drives server-wide PvE/PvP hotspots on a predictable hourly timetable so players gather to compete for high-value loot.

## Internal Architecture

- **Scheduler & Timetable**: Runs deterministic spawn checks against configurable `spawnTimes` (e.g. `7:30` through `19:30`) with pre-spawn warnings and bossbar status.
- **Custom Combat & NBT Loot**: Uses `LunaSpring` and `NBTAPI` to spawn bosses with custom attributes, phase mechanics, and custom NBT reward tables.

## Target Platforms & Stack

- **Platforms**: Paper / Leaf 1.21 (Java 21).
- **Tech Stack**: `Java 21`, `Maven`, `YAML`, `NBTAPI`, `LunaSpring`.

## Source Code Availability

**Closed source** (commercial module written for a private high-load gaming project).
