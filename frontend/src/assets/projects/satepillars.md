## Overview & Motivation

**SatePillars** is a fast-paced minigame plugin where players spawn on isolated pillars suspended over the void and receive a random item every 5 seconds until only one survivor remains.

## Problem It Solves

Survival servers often need quick, high-energy mini-events that require zero complex tutorials. SatePillars drops players straight into unpredictable void combat.

## Internal Architecture

- **Arena & Match State Machine**: Manages player queuing, countdowns, void-fall elimination, and automatic arena resets between rounds.
- **Timed Item Dispatcher**: Distributes items from configurable YAML pools on a strict 5-second interval across multiple concurrent arenas.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot (Java).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `YAML`, `Maven`.
