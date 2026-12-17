## Overview & Motivation

**CubeHeadDailyBonus** is a commercial daily login reward system with asynchronous **MySQL** persistence and dedicated timing logic for both Java and Bedrock clients.

## Problem It Solves

Bedrock players joining via Geyser/Floodgate take longer to finish resource-pack and world loading than Java players, causing immediate join-GUI plugins to fail or drop packets. CubeHeadDailyBonus solves this with platform-aware join delays and non-blocking DB queries.

## Internal Architecture

- **Platform-Aware Join Delays**: Detects Bedrock players via **Floodgate** and applies separate tick delays (`waitBedrockTicks` vs `waitJavaTicks`) before opening the daily reward menu.
- **Async Connection Pool**: Configures a dedicated MySQL pool (`poolSize`, `maxRetries`, `queryTimeout`, `validationTimeout`, `asyncThreadPoolSize`) so database I/O never stalls the server's main tick loop.

## Target Platforms & Stack

- **Platforms**: Paper / Leaf 1.21 + Geyser/Floodgate Bedrock clients.
- **Tech Stack**: `Java 21`, `Maven`, `MySQL`, `SQL`, `Floodgate`, `LunaSpring`.

## Source Code Availability

**Closed source** (commercial module written for a private high-load gaming project).
