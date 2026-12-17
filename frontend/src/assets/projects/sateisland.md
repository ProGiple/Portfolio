## Overview

**SateIsland** is a modular Wayland Dynamic Island and desktop shell built specifically for the **Niri** compositor on Linux. It combines system controls, media playback, an app launcher, and live audio visualization into a single low-overhead native surface.

## Key Features

- **Catmull-Rom GLSL Audio Spectrum**: Smooth real-time audio waveform rendered on GPU shaders.
- **MPRIS Media Controls**: Track metadata, album art, play/pause, and seek directly from the island.
- **App Launcher & System Widgets**: Fast keyboard-driven launcher, notifications, and status indicators.
- **Matugen Dynamic Theming**: Automatically adapts palette colors to the current desktop wallpaper.

## Tech Stack

- `C++20` & `Qt 6 / QML`
- `GLSL` shaders
- `Wayland` (`LayerShell`)
- `Matugen` & `MPRIS`
