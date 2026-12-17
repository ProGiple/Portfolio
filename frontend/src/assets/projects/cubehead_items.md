## Overview & Motivation

**CubeHeadItems** is a commercial custom items framework for Paper/Leaf 1.21 servers, supporting unique combat/utility abilities, custom model skins, and cross-platform Bedrock support.

## Problem It Solves

Custom ability items often bypass WorldGuard region flags, break for Bedrock (Geyser/Floodgate) players, or lack clear cooldown feedback. CubeHeadItems unifies ability execution, region checks, and skin customization in one API.

## Internal Architecture

- **Protection & Region Guards**: Validates **WorldGuard**, **WorldEdit**, and **LunaClans** permissions before triggering any custom item effect.
- **Skin & Model Management**: Supports dynamic `CustomModelData` skin switching (`plast`, `trap`, etc.) per item and per player.
- **Cross-Platform UX**: Integrates **VisualCooldown** for Java clients and **Floodgate** (`bedrockAnnounceCommand`) for native Bedrock toast notifications.

## Target Platforms & Stack

- **Platforms**: Paper / Leaf 1.21 + Geyser/Floodgate Bedrock clients.
- **Tech Stack**: `Java 21`, `Maven`, `YAML`, `WorldGuard`, `NBTAPI`, `Floodgate`, `LunaSpring`.

## Source Code Availability

**Closed source** (commercial module written for a private high-load gaming project).
