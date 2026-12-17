## Overview & Motivation

**CubeHeadDuels & Practice** is a commercial competitive PvP and duel arena system supporting `1x1` through `5x5` team formats, private duel rooms, and practice matchmaking.

## Problem It Solves

High-population survival/anarchy servers need isolated, lag-free duel arenas with fair wager handling, anti-relog enforcement, and automated arena resets without interfering with open-world gameplay.

## Internal Architecture

- **Matchmaking & Queue State**: Supports `1x1`, `2x2`, `3x3`, `4x4`, and `5x5` queues plus private room lobbies (`enablePrivatesRooms`).
- **Economy & Wager Escrow**: Integrates with **Vault** and **PlayerPoints** with configurable minimum stakes (`minimalMoneys`, `minimalPlayerPoints`) and automatic win commission (`winComission`).
- **Lifecycle & Protection**: Tracks `preStartTime`, `preDuelTime`, and `duelTime` via bossbars, hooks into **AntiRelog** to punish disconnects, and isolates arenas via **Worlds / MultiverseCore**.

## Target Platforms & Stack

- **Platforms**: Paper / Leaf 1.21 (Java 21).
- **Tech Stack**: `Java 21`, `Maven`, `MySQL`, `YAML`, `Vault`, `PlayerPoints`, `LunaSpring`.

## Source Code Availability

**Closed source** (commercial module written for a private high-load gaming project).
