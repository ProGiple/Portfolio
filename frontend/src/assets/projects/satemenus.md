## Overview & Motivation

**SateMenus** is a custom GUI menu plugin for Minecraft servers featuring an in-game visual editor, enabling admins to create and update interactive inventory menus without editing raw config files manually.

## Problem It Solves

Editing 500-line YAML menu configs by hand and reloading the server for every slot tweak slows down server configuration. SateMenus puts visual menu editing directly inside the game client.

## Internal Architecture

- **In-Game Visual Editor**: Configure inventory titles, sizes, item slots, click actions, and permission requirements live in-game.
- **YAML Persistence & Action Engine**: Exports clean configs and supports hot reloads with command, sound, message, and sub-menu navigation actions.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot (Java).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `YAML`, `Maven`.
