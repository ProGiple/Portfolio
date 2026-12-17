## Overview & Motivation

**CubeHeadCosmetics** is a commercial player customization module for Paper/Leaf 1.21 servers, giving players granular control over their visual identity and chat appearance.

## Problem It Solves

Monetizing non-pay-to-win servers requires rich cosmetic progression (prefixes, titles, name colors, chat styles, and particle effects) managed cleanly in one UI without conflicting with chat or permissions plugins.

## Internal Architecture

- **Modular Cosmetic Categories**: Independent state toggles for titles, prefixes, name colors, chat styles, and particle/entity effects.
- **Packet-Level Rendering**: Uses **ProtocolLib** alongside `LunaSpring` to render client-side visual effects smoothly without spawning heavy server-side entities.

## Target Platforms & Stack

- **Platforms**: Paper / Leaf 1.21 (Java 21).
- **Tech Stack**: `Java 21`, `Maven`, `ProtocolLib`, `MySQL`, `YAML`, `LunaSpring`.

## Source Code Availability

**Closed source** (commercial module written for a private high-load gaming project).
