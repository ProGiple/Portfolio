## Overview

**FluxCava** is a high-performance native audio spectrum visualizer written in **C++20**, engineered for stable 60–120 FPS real-time audio analysis on Linux.

## Key Features

- **Direct Audio Capture**: Streams live PCM audio via `libpulse-simple` (PulseAudio / PipeWire).
- **Fast Fourier Transform**: Uses `fftw3` for low-latency frequency-domain spectrum calculation.
- **Optimized Native Build**: Compiled with `-O3 -march=native -pipe` via CMake and installed as a local Linux binary.

## Source Code Availability

This project is kept in a **private repository** (internal prototype that later evolved into AudioFlux and SateIsland's shader visualizer).
