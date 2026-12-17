## Overview & Motivation

**Hotbed** is an open-source custom mob spawner and container management plugin with YAML-configured spawn zones, custom mob pools, and paginated GUI menus.

## Problem It Solves

Managing custom mob spawn zones and per-location spawner containers via raw commands alone is tedious. Hotbed combines per-coordinate YAML configs with an intuitive paginated GUI.

## Internal Architecture

- **Per-Location Configs**: Stores spawner zones cleanly (e.g. `world;x;y;z.yml`) alongside custom mob definitions (`mobs.yml`).
- **Paginated GUI**: Driven by `menus/main.yml` and `menus/container_page.yml` for inspecting, toggling, and managing active spawner containers in-game.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot (Java 8+).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `YAML`, `Maven`.
