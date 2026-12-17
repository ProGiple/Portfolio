## Overview & Motivation

**SateCustomItems** is an open-source custom items plugin for Paper/Spigot servers, letting server owners define unique items with custom attributes, lore, and abilities through YAML.

## Problem It Solves

Hardcoding custom items for every server event slows down game design iteration. SateCustomItems decouples item definitions and ability parameters into clean configuration files.

## Internal Architecture

- **YAML Item Registry**: Parses materials, display names, lore, enchantments, and cooldowns into reusable item templates.
- **Ability Dispatcher**: Maps right-click, combat, and passive triggers to modular Java handlers.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot (Java).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `YAML`, `Maven`.
