## Overview & Motivation

**SateSafesAPI** is a compact developer library for creating and managing locked safes anywhere in a Minecraft world with persistent ownership and access control.

## Problem It Solves

Survival servers and custom plugins frequently need lockable, persistent storage blocks outside standard WorldGuard regions without pulling in bulky protection suites.

## Internal Architecture

- **World-Anchored Registry**: Binds lockable container state and owner/member permissions directly to block coordinates.
- **Lightweight Event Hooks**: Exposes clean Java APIs for access checks, safe creation, and break protection with minimal overhead.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot (Java).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `YAML`, `Maven`.
