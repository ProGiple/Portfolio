## Overview & Motivation

**SateShards** adds custom armor and weapon upgrade shards to survival servers, applied naturally through the vanilla smithing table.

## Problem It Solves

Standard anvil-based upgrades hit level caps quickly. SateShards introduces a clean, configurable progression path for enhancing gear attributes via smithing templates and shards.

## Internal Architecture

- **Smithing Table Pipeline**: Intercepts smithing table prepare/craft events to validate shard compatibility, apply attribute modifiers, and update item lore.
- **YAML & MySQL Tracking**: Configurable shard tiers, success rates, and database-backed upgrade metadata.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot (Java).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `MySQL`, `SQL`, `YAML`, `Maven`.
