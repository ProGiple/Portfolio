## Overview & Motivation

**LunaClans** is a closed-source clan & guild management system co-authored for high-population survival and anarchy servers.

## Problem It Solves

Large survival servers require a clan system that handles clan ranks, banks, territory/PvP rules, and chat/nametag formatting cleanly without breaking compatibility with TAB, WorldGuard, or multi-world plugins.

## Internal Architecture

- **Packet & Chat Integration**: Hooks into **PacketEvents**, **SateChat**, **TAB**, and **PlaceholderAPI** to display live clan tags in chat, tablist, and overhead nametags.
- **Economy & World Guards**: Integrates **Vault** for clan treasuries/upgrades and **WorldGuard** / `Worlds` / `Multiverse-Core` for region and world rules on top of `LunaSpring`.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot 1.16-1.21+ (Java).
- **Tech Stack**: `Java`, `Maven`, `MySQL`, `YAML`, `PacketEvents`, `Vault`, `LunaSpring`.

## Source Code Availability

**Closed source** (commercial module with no public repository).
