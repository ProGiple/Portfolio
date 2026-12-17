## Overview & Motivation

**CubeHeadSpawners** is a commercial upgradable mob spawner system introducing progression, property slots, and collectible spawner shards.

## Problem It Solves

In vanilla Minecraft, mob spawners are static and encourage AFK grinding. CubeHeadSpawners turns spawners into an active economy sink where players farm or win spawner shards to unlock slots and upgrade spawn efficiency.

## Internal Architecture

- **Shard & Slot System**: Custom shard items (`DISC_FRAGMENT_5` with custom lore) are earned by breaking spawners or winning server events, then consumed inside spawner GUIs to unlock new property slots or boost stats.
- **Configurable Tiers**: Managed cleanly via YAML configs and `LunaSpring` GUI/command helpers.

## Target Platforms & Stack

- **Platforms**: Paper / Leaf 1.21 (Java 21).
- **Tech Stack**: `Java 21`, `Maven`, `YAML`, `LunaSpring`.

## Source Code Availability

**Closed source** (commercial module written for a private high-load gaming project).
