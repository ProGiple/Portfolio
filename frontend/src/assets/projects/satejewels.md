## Overview & Motivation

**SateJewels** is a lightweight plugin library for adding secondary/premium currencies to a Minecraft server with full asynchronous database persistence.

## Problem It Solves

Most servers rely on Vault for primary money, but need a separate, non-inflationary premium currency for cosmetics, cases, or battle passes without blocking the main thread on DB writes.

## Internal Architecture

- **Async Currency Service**: Exposes clean deposit, withdraw, and balance APIs backed by asynchronous **MySQL** queries.
- **Ecosystem Ready**: Integrates seamlessly with shops, GUIs, and auto-donation stores.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot (Java).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `MySQL`, `SQL`, `YAML`, `Maven`.
