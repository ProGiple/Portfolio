## Overview & Motivation

**SateIsland** is a modular Wayland Dynamic Island and desktop shell built specifically for the **Niri** scrollable-tiling compositor on Linux. It replaces fragmented status bars, notification daemons, and app launchers with a single cohesive, GPU-accelerated surface.

## Problem It Solves

Wayland tiling compositors like Niri ship minimal defaults and usually require stitching together 4-5 separate tools (Waybar, Rofi/Fuzzel, Mako/Dunst, Cava, playerctl scripts). SateIsland unifies media playback, audio spectrum visualization, app launching, and system status into one native Qt 6 / Wayland shell with unified theming.

## Internal Architecture

- **Wayland LayerShell Surface**: Anchored top-center using `zwlr_layer_shell_v1`, dynamically resizing between compact pill state and expanded control center without disrupting tiling layouts.
- **GPU Audio Spectrum**: Captures live desktop audio and renders a smooth **Catmull-Rom spline** spectrum directly through custom **GLSL** fragment/vertex shaders.
- **D-Bus / MPRIS Bridge**: Subscribes asynchronously to active media players (Spotify, browsers, MPD) for zero-polling track metadata, album art, and seek/playback control.
- **Dynamic Palette Engine**: Integrates with **Matugen** to extract wallpaper colors and hot-reload QML theme tokens automatically.

## Target Platforms & Stack

- **Platforms**: Linux (Wayland, tested on CachyOS / Arch Linux + Niri).
- **Tech Stack**: `C++20`, `Qt 6 / QML`, `GLSL`, `Wayland LayerShell`, `MPRIS / D-Bus`, `Matugen`.
