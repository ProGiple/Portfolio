## Overview & Motivation

**CubeHeadTrialChamber** is a commercial wave-based server event built on top of **SateEvents**, bringing dynamic Trial Chamber combat waves and schematic arenas to multiplayer servers.

## Problem It Solves

Vanilla Trial Chambers are one-time structures that get looted immediately after a server wipe. CubeHeadTrialChamber turns them into a repeatable, online-scaled server event with automatic arena restoration.

## Internal Architecture

- **Event Engine**: Built directly on **SateEvents** and `LunaSpring` for phase scheduling, wave timeouts (`waveTimeout`), and dynamic participant caps (`onlinePrestigePercents`).
- **Arena Regeneration**: Loads `.schem` arenas and automatically restores broken blocks after `blockRegenPeriod` seconds.
- **Key & Reward Mechanics**: Uses **NBTAPI**, **DecentHolograms**, and **WorldGuard** for key-based reward chests and live event holograms.

## Target Platforms & Stack

- **Platforms**: Paper / Leaf 1.21 (Java 21).
- **Tech Stack**: `Java 21`, `Maven`, `YAML`, `SateEvents`, `DecentHolograms`, `WorldGuard`, `LunaSpring`.

## Source Code Availability

**Closed source** (commercial module written for a private high-load gaming project).
