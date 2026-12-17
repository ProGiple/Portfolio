## Overview & Motivation

**SateChat** is a multifunctional chat management plugin built for complete control over formatting, chat channels, moderation, and mentions.

## Problem It Solves

Default Minecraft chat lacks local/global separation, anti-spam controls, and clan/placeholder formatting. SateChat consolidates chat routing and moderation into one lightweight plugin.

## Internal Architecture

- **Channel & Formatting Pipeline**: Routes messages across local, global, and staff channels with PlaceholderAPI and clan tag support.
- **Moderation Guards**: Built-in configurable cooldowns, word filters, and slowmode/mute enforcement via hot-reloadable YAML.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot (Java).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `YAML`, `Maven`.
