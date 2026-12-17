## Overview & Motivation

**SoundMint** is a free desktop media player for local audio libraries and playlists, built in **Java** with a custom animated **JavaFX** interface styled with XML and CSS.

## Problem It Solves

Modern streaming apps either require internet access or bloat simple local playback with telemetry and ads. SoundMint provides a fast, offline-first desktop player with clean playlist organization and smooth UI animations.

## Internal Architecture

- **Audio Engine**: Handles local audio decoding, playback queue state, seek/volume controls, and repeat/shuffle modes.
- **Data Storage Layer**: Persists user playlists, track metadata, and library state locally.
- **JavaFX + CSS/XML UI**: Separates layout markup from custom dark-mode CSS styling and keyframe transitions.

## Target Platforms & Stack

- **Platforms**: Linux, Windows, macOS (JVM / JavaFX).
- **Tech Stack**: `Java`, `JavaFX`, `Maven`, `CSS`, `XML`.
