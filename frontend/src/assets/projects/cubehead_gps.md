## Overview & Motivation

**CubeHeadGPS** is a commercial in-game navigation utility that renders floating hologram waypoints pointing players toward target world coordinates.

## Problem It Solves

Players frequently get lost navigating large survival worlds or trying to reach coordinates announced in chat/events. CubeHeadGPS gives immediate visual direction and live block distance without needing client-side minimap mods.

## Internal Architecture

- **Hologram Waypoint Engine**: Uses **DecentHolograms** and `LunaSpring` to project a directional marker in front of the player at configurable `height` and `offset`, updating `[distance-int]` dynamically as the player moves.

## Target Platforms & Stack

- **Platforms**: Paper / Leaf 1.21 (Java 21).
- **Tech Stack**: `Java 21`, `Maven`, `YAML`, `DecentHolograms`, `LunaSpring`.

## Source Code Availability

**Closed source** (commercial module written for a private high-load gaming project).
