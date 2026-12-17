## Overview

**CubeHeadAuction** is a commercial high-load trading auction house module built for Paper/Leaf servers (Java), designed to handle concurrent player listings, searches, and purchases safely.

## Architecture & Technical Highlights

- **Caching & Performance**: Uses **Caffeine** in-memory caching alongside database/Redis synchronization to keep GUI browsing fast under high online counts.
- **Smart Filtering**: Built-in enchantment and item-type filters supporting localized enchantment book and item lore parsing.
- **Concurrency & Anti-Dupe Safety**: Atomic purchase validation to prevent race conditions and item duplication exploits when multiple players bid or buy simultaneously.
- **Ecosystem Integration**: Built on top of `LunaSpring`, `CubeHeadItems`, and `CubeHeadEnchantments`.

## Source Code Availability

This plugin is a **closed-source commercial module** written for a private high-load gaming project.
