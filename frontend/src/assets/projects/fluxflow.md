## Overview & Motivation

**FluxFlow** is a cross-platform collaborative 2D infinite whiteboard desktop application (similar to Miro) built for fast technical diagramming, system architecture sketching, and team brainstorming.

## Problem It Solves

Browser-based whiteboards often lag with hundreds of nodes, require constant cloud subscriptions, and feel sluggish compared to native apps. FluxFlow delivers native GPU-accelerated canvas performance in **C++20 / Qt 6** while still supporting real-time multi-user collaboration.

## Internal Architecture

- **Infinite 2D Canvas (Qt 6 / QML)**: Hardware-accelerated pan/zoom viewport with spatial culling, interactive nodes, connectors, and state history.
- **Real-Time Sync Layer**: Uses **Redis** pub/sub channels to broadcast incremental board deltas (node moves, edits, links) to connected clients with low latency.
- **Dual Persistence**: Stores authoritative board snapshots and user workspaces in **PostgreSQL**, while **SQLite** acts as a fast local cache for instant startup and offline resilience.

## Target Platforms & Stack

- **Platforms**: Linux, Windows, macOS (cross-platform Qt 6 desktop).
- **Tech Stack**: `C++20`, `Qt 6 / QML`, `PostgreSQL`, `Redis`, `SQLite`.
