## Overview

**DesktopLyrics** is a lightweight native Linux desktop overlay written in **C++** and **Qt 6** that displays synchronized lyrics for the currently playing track over Wayland.

## Key Features

- **MPRIS / D-Bus Integration**: Automatically tracks playback state, track metadata, and playback position from Spotify and other MPRIS-compatible players.
- **Wayland LayerShell Overlay**: Renders cleanly above desktop windows without stealing focus or cluttering the workspace.
- **Low Overhead**: Native C++ implementation with minimal CPU and memory footprint.

## Tech Stack

- `C++` & `Qt 6 / QML`
- `Wayland` & `D-Bus / MPRIS`
