## Overview & Motivation

**SateEvents** is a modular server events and world activities engine for **Paper/Purpur** servers. It acts as a shared runtime framework for building scheduled in-game events with configurable phases, loot tables, and live player tracking.

## Problem It Solves

Writing standalone event plugins from scratch duplicates scheduling, bossbar/scoreboard rendering, loot generation, and region cleanup logic. SateEvents turns event creation into a declarative, annotation-based workflow.

## Internal Architecture

- **Annotation-Based Event Lifecycle**: Developers define custom event mechanics around internal annotations and phase hooks.
- **Configurable Phases & Loot**: Event durations, spawn rules, and reward pools are driven cleanly by YAML configs.
- **Live UI Tracking**: Built-in bossbar and scoreboard managers keep active participants informed without manual UI boilerplate.

## Target Platforms & Stack

- **Platforms**: Paper / Purpur / Leaf (Java).
- **Tech Stack**: `Java`, `Paper API`, `Reflection API`, `YAML`, `Maven`.
