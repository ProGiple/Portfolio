## Overview

**Kinet** is a statically typed, multi-paradigm general-purpose programming language written in **C++20** with its own register-based virtual machine (`kinet-vm`). It combines strict modularity and OOP architecture from Java, deterministic memory control and performance from C++, expressive syntax from C#, and practical concurrency primitives from Go.

## Architecture & Core Features

- **Frontend & Compiler Pipeline**: Custom lexer, parser, AST diagnostics, and package/project configuration (`props.kn`) built as modular C++20 libraries (`kinet-core`, `kinet-frontend`).
- **Register-Based VM (`kinet-vm`)**: Designed around an incremental, non-moving garbage collector without long stop-the-world pauses, plus an explicit `*no-gc` mode with `RawPointer<T>` for systems-level code.
- **Type System**: Structural contracts (`contract`, `embody`, `sealed`), generics with constraints, `Exceptional<T>` (`T~`) error handling, multiple inheritance via family trees, and lambda contracts.
- **Metaprogramming**: Built-in `mark` metadata, unified `*Meta` reflection, and type-safe AST builders.

## Source Code Availability

This project is currently **closed source** (private repository under active development). Architecture details and language specification can be demonstrated during a technical interview.
