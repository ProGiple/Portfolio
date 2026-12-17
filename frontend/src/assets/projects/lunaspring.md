## Overview & Motivation

**LunaSpring** is a multi-purpose library for Bukkit/Spigot/Paper plugin development designed to eliminate repetitive boilerplate and speed up building production server modules.

## Problem It Solves

Every Bukkit plugin normally reimplements the same command registration, YAML config wrappers, GUI inventory builders, item builders, and SQL connection boilerplate. LunaSpring centralizes these utilities into one shared dependency.

## Internal Architecture

- **Annotation & Reflection Core**: Automates command/listener wiring and config mapping via custom Java annotations and Reflection API.
- **Data & Config Utilities**: Provides safe MySQL/SQLite query helpers, YAML config abstractions, and inventory/GUI helpers.
- **JitPack Distribution**: Packaged with `jitpack.yml` and Maven so dozens of commercial and pet plugins (including the entire `CubeHead*` and `Sate*` suites) can depend on it cleanly.

## Target Platforms & Stack

- **Platforms**: Bukkit / Spigot / Paper / Purpur / Leaf (Java 16-21).
- **Tech Stack**: `Java`, `Reflection API`, `Maven`, `MySQL`, `SQL`, `YAML`.
