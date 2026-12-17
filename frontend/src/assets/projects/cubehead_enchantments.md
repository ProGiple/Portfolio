## Overview & Motivation

**CubeHeadEnchantments** is a commercial custom enchantment engine supporting multi-tier enchantments (`I`-`V`) across armor, tools, and weapons.

## Problem It Solves

Vanilla enchantments are too limited for custom survival/anarchy servers, while generic enchantment plugins conflict with custom items, clan PvP rules, and explosive/airdrop events.

## Internal Architecture

- **Tiered Effect Pipeline**: Resolves custom enchantment levels (`0`-`5`) dynamically from item lore/NBT and dispatches combat, mining, or defense modifiers.
- **Deep Ecosystem Integration**: Hooks directly into **WorldGuard**, **LunaClans**, **CubeHeadItems**, **CubeHeadAirDrop**, **QuadroTnt**, and **Floodgate** to respect protected zones and clan allies.

## Target Platforms & Stack

- **Platforms**: Paper / Leaf 1.21 + Bedrock (Floodgate).
- **Tech Stack**: `Java 21`, `Maven`, `YAML`, `WorldGuard`, `LunaSpring`.

## Source Code Availability

**Closed source** (commercial module written for a private high-load gaming project).
