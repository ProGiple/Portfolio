## Overview & Motivation

**CubeHeadEnderChest** is a commercial expandable personal storage module replacing the vanilla Ender Chest with multi-page, purchasable vault slots.

## Problem It Solves

Vanilla Ender Chests are limited to 27 slots, while naive multi-page chest plugins allow shulker-nesting exploits or crash/desync when combined with CMI/Essentials. CubeHeadEnderChest enforces strict item/NBT blacklists and deterministic slot pricing.

## Internal Architecture

- **Dynamic Slot Pricing**: Calculates unlock costs using configurable exponential multipliers (`start_cost`, `cost_multiplier`, `enable_rounding`) across both **Vault** and **PlayerPoints**.
- **Exploit Prevention**: Enforces material blacklists (`BEDROCK`, `BARRIER`), NBT filters, and `disableShulkers` rules before items enter storage.
- **Load-Order & Placeholder Hooks**: Explicitly configured `loadbefore` CMI/EssentialsX and exports slot metrics via `CubeHeadPlaceholders`.

## Target Platforms & Stack

- **Platforms**: Paper / Leaf 1.21 (Java 21).
- **Tech Stack**: `Java 21`, `Maven`, `MySQL`, `YAML`, `Vault`, `PlayerPoints`, `LunaSpring`.

## Source Code Availability

**Closed source** (commercial module written for a private high-load gaming project).
