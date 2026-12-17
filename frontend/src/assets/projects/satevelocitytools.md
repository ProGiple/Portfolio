## Overview & Motivation

**SateVelocityTools** is a Java utility suite for **Velocity** proxy servers, providing centralized administrative commands, cross-server routing helpers, and network moderation tools.

## Problem It Solves

Multi-server Minecraft networks need proxy-level tooling that works across all backend Paper/Purpur nodes without duplicating admin utilities on every individual server.

## Internal Architecture

- **Proxy Event & Command Layer**: Registers global Velocity commands and player routing/moderation handlers at the proxy edge.
- **YAML Configuration**: Centralized rules and permissions for fast network-wide updates.

## Target Platforms & Stack

- **Platforms**: Velocity Proxy (Java).
- **Tech Stack**: `Java`, `Velocity API`, `YAML`, `Maven`.
