## Overview & Motivation

**AudioFlux** is a real-time desktop audio-reactive music visualizer running as a lightweight floating Wayland widget. It renders beat-driven geometry synced to whatever audio is playing on the system.

## Problem It Solves

Most terminal visualizers (like Cava) are stuck inside a terminal window and lack media player awareness, while heavy visualizers consume excessive GPU/CPU. AudioFlux runs as a standalone transparent overlay that stays out of the way and reacts accurately to bass, mids, and highs in real time.

## Internal Architecture

- **Audio Capture Pipeline**: Uses `libpulse-simple` (PulseAudio / PipeWire-Pulse) on a dedicated worker thread to stream raw PCM frames with minimal latency.
- **FFT Frequency Decomposition**: Processes PCM buffers through **FFTW3** (Fast Fourier Transform), grouping frequency bins into logarithmic bands with smoothing and beat detection.
- **Qt 6 / Wayland Overlay**: Renders smooth 60-120 FPS geometry in a frameless, transparent Wayland surface while pulling active track/artist info via **Spotify / MPRIS D-Bus**.

## Target Platforms & Stack

- **Platforms**: Linux (Wayland / X11, PipeWire or PulseAudio).
- **Tech Stack**: `C++`, `Qt 6`, `PulseAudio`, `FFTW3`, `MPRIS / D-Bus`, `Wayland`.
