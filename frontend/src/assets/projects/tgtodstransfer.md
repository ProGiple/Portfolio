## Overview & Motivation

**TGtoDsTransfer** is a **Java 21** integration service that automatically forwards and synchronizes messages and announcements between Telegram channels/chats and Discord servers.

## Problem It Solves

Communities and staff teams often split across Telegram and Discord, forcing admins to duplicate updates manually. TGtoDsTransfer bridges both platforms in real time with zero manual effort.

## Internal Architecture

- **Event-Driven Bridge**: Listens to incoming Telegram bot updates, normalizes message formatting/attachments, and dispatches them to target Discord channels.
- **Standalone Fat-JAR Deployment**: Packaged via `maven-jar-plugin` with explicit `Main-Class` manifest for headless execution on Linux VDS servers.

## Target Platforms & Stack

- **Platforms**: Linux VDS (Java 21).
- **Tech Stack**: `Java 21`, `Maven`, `Telegram Bot API`, `Discord API`.

## Source Code Availability

**Closed source** (private automation utility).
