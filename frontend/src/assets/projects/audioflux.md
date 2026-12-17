## Overview

**AudioFlux** is a real-time desktop audio-reactive music visualizer running as a floating Wayland widget. It captures system audio streams and renders beat-driven geometry without getting in the way of your workflow.

## Key Features

- **Real-Time FFT Analysis**: Uses **FFTW** on live **PulseAudio** streams for responsive frequency-band reactivity.
- **Spotify & MPRIS Integration**: Displays active track info and syncs visual behavior with playback state.
- **Lightweight Floating Widget**: Transparent, non-intrusive Wayland overlay built with native Qt 6 rendering.

## Tech Stack

- `C++` & `Qt 6`
- `PulseAudio` & `FFTW`
- `MPRIS` / Spotify D-Bus
- `Wayland`
