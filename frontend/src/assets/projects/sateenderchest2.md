## Overview & Motivation

**SateEnderChest2** is the second-generation open-source expandable Ender Chest plugin, rewritten for cleaner architecture, asynchronous database persistence, and permission-based storage tiers.

## Problem It Solves

The original single-page Ender Chest restricts late-game progression, while synchronous file/DB saves cause lag spikes when players open or close their vault.

## Internal Architecture

- **Permission-Based Pages**: Dynamically resolves unlocked Ender Chest rows/slots per player permission node.
- **Async Persistence**: Loads and saves serialized inventory contents asynchronously to MySQL/YAML without blocking the main server thread.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot 1.16+ (Java 16+).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `MySQL`, `YAML`, `Maven`.
