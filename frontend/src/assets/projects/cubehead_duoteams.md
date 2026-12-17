## Overview & Motivation

**CubeHeadDuoTeams** is a commercial party/team plugin allowing small groups of players (up to configurable `playerLimit`) to form teams with shared storage, friendly-fire controls, and MySQL persistence.

## Problem It Solves

Full clan plugins are often too heavy for duo/trio survival modes. CubeHeadDuoTeams provides a lightweight team experience with invite cooldowns, per-team PvP toggles, and an unlockable shared container.

## Internal Architecture

- **Team State & Friendly-Fire**: Tracks team rosters, `inviteCooldown`, and `pvpDefault` / `announceDefault` rules in memory backed by **MySQL**.
- **Shared Container Economy**: Lets teams unlock shared storage using **Vault** currency or player experience points (`expPoints`).

## Target Platforms & Stack

- **Platforms**: Paper / Leaf 1.21 (Java 21).
- **Tech Stack**: `Java 21`, `Maven`, `MySQL`, `SQL`, `Vault`, `LunaSpring`.

## Source Code Availability

**Closed source** (commercial module written for a private high-load gaming project).
