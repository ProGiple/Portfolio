## Overview & Motivation

**CubeHeadAuction** is a commercial high-load trading auction house module built for **Leaf/Paper** servers (Java), engineered to handle hundreds of concurrent player listings, searches, and purchases safely.

## Problem It Solves

Standard open-source auction plugins suffer from TPS drops during GUI sorting/filtering and are vulnerable to race conditions or item-duplication exploits when two players buy the same listing simultaneously or across server restarts.

## Internal Architecture

- **Caching & Concurrency**: Uses **Caffeine** (`3.1.8`) in-memory caching combined with **Redis** / **MySQL** synchronization to serve paginated auction GUIs without blocking the main server tick.
- **Atomic Purchase Locking**: Enforces strict transactional ownership checks before deducting currency and transferring items, eliminating race conditions and dupe exploits.
- **Localized Enchantment & Item Filter**: Parses vanilla and custom enchantment books/lore (`enchantmentFilter`) for instant category and enchantment search.
- **Ecosystem Integration**: Built on `LunaSpring`, `CubeHeadItems`, and soft-depends on `CubeHeadEnchantments`.

## Target Platforms & Stack

- **Platforms**: Paper / Leaf 1.16-1.21+ (Java).
- **Tech Stack**: `Java`, `Maven`, `Caffeine`, `Redis`, `MySQL`, `LunaSpring`.

## Source Code Availability

**Closed source** (commercial module written for a private high-load gaming project).
