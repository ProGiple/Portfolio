## Overview & Motivation

**DesktopLyrics** is a minimal native Linux desktop overlay that displays synchronized lyrics for the currently playing song directly over Wayland.

## Problem It Solves

Checking song lyrics usually means switching to a browser or keeping a heavy Spotify/music client window visible. DesktopLyrics keeps a clean, non-intrusive floating text overlay on screen that stays synced with your playback position.

## Internal Architecture

- **MPRIS2 / D-Bus Listener**: Watches playback state, track title/artist, and position updates in real time without polling APIs every frame.
- **Wayland LayerShell Overlay**: Uses native Qt 6 rendering with click-through / non-focus-stealing window flags so it never interrupts typing or gaming.

## Target Platforms & Stack

- **Platforms**: Linux (Wayland / Niri / Hyprland / Sway).
- **Tech Stack**: `C++`, `Qt 6 / QML`, `D-Bus / MPRIS2`, `Wayland`.
