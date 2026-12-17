## Overview & Motivation

**FluxCava** is a bare-metal, high-FPS audio spectrum engine written in **C++20** with zero GUI framework overhead. It served as the DSP prototype that later powered AudioFlux and SateIsland's audio visualizers.

## Problem It Solves

High-refresh-rate monitors (120Hz+) expose frame pacing jitter in shell-scripted or interpreted visualizers. FluxCava was engineered to sustain a locked 60-120 FPS spectrum loop using minimal CPU.

## Internal Architecture

- **Audio Stream**: Reads PCM samples directly from `libpulse-simple` in a tight loop.
- **DSP Engine**: Computes real-to-complex FFTs via `fftw3` and applies logarithmic scaling and decay smoothing.
- **Compiler Optimization**: Built with CMake using `-O3 -march=native -pipe` and installed directly to `~/.local/bin`.

## Target Platforms & Stack

- **Platforms**: Linux (PulseAudio / PipeWire-Pulse).
- **Tech Stack**: `C++20`, `CMake`, `libpulse-simple`, `FFTW3`.

## Source Code Availability

**Closed source** (private prototype repository).
