## Overview & Motivation

**SateSpawnerAPI** is a lightweight open-source developer API for Paper/Spigot servers that simplifies tracking, modifying, and customizing mob spawner behavior.

## Problem It Solves

Bukkit's native `CreatureSpawner` API requires boilerplate for tracking custom spawner metadata, custom spawn rates, and persistence across chunks. SateSpawnerAPI wraps this into a clean developer interface.

## Internal Architecture

- **JitPack-Ready Maven Library**: Distributed via `jitpack.yml` so economy and spawner plugins can share a unified spawner abstraction.
- **Metadata & Spawn Hooks**: Provides clean listeners and helpers for spawner placement, breaking, mob type overrides, and rate tuning.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot 1.16+ (Java 16+).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `YAML`, `Maven`.
