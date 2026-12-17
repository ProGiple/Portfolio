## Overview & Motivation

**ArchCalculator CLI** is a fast, cross-platform console calculator written in **C#** and compiled into a standalone single-file **NativeAOT** Linux binary.

## Problem It Solves

Opening a heavy GUI calculator or launching Python just to evaluate trig expressions or convert between hex/binary/decimal slows down terminal workflows. ArchCalculator starts instantaneously with zero .NET runtime installation required on the target machine.

## Internal Architecture

- **Expression & Command Engine**: Parses extended mathematical expressions (trigonometric, logarithmic, powers, roots) and base-conversion commands cleanly in the shell.
- **NativeAOT Compilation**: Compiled ahead-of-time to native machine code, eliminating JIT warm-up latency and external framework dependencies.

## Target Platforms & Stack

- **Platforms**: Linux (single-file NativeAOT binary), Windows / macOS (.NET).
- **Tech Stack**: `C#`, `.NET (NativeAOT)`, `Linux CLI`.
