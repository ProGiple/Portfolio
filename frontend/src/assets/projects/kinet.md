## Overview & Motivation

**Kinet** is a statically typed, multi-paradigm general-purpose programming language written in **C++20** with its own register-based virtual machine (`kinet-vm`). It was created to bridge the gap between high-level productivity (strict OOP modularity, generics, clean syntax) and systems-level predictability (deterministic memory control without unpredictable GC pauses).

## Problem It Solves

Developers often have to choose between managed languages with heavy runtime pauses (Java/JVM, C#) and low-level languages with steep ergonomics and slow iteration (C++). Kinet unifies both worlds in a single toolchain: incremental non-moving GC by default, plus an explicit `*no-gc` mode with `RawPointer<T>` when deterministic memory layout is required.

## Internal Architecture

- **`kinet-core`**: Provides foundational primitives (`Span`, `Diagnostics`, `Target`, `Platform`, `PropsConfig` for `props.kn`, `PackageFetcher`, `ProjectTemplate`, and `StdlibLoader`).
- **`kinet-frontend`**: Implements the lexical analyzer (`Token`, `Lexer`), parser, semantic type checker, and AST builder pipeline.
- **`kinet-vm`**: Register-based virtual machine executing Kinet bytecode with an incremental, non-moving garbage collector and lightweight green-thread/channel concurrency.
- **Language Features**: Structural `contract` / `embody` / `sealed` abstractions, `Exceptional<T>` (`T~`) explicit error propagation, `mark` metadata + `*Meta` reflection, and multiple inheritance via family trees.

## Target Platforms & Stack

- **Platforms**: Linux (primary x86_64), cross-platform CMake 3.20+ C++20 target.
- **Tech Stack**: `C++20`, `CMake`, `Threads`, custom VM & stdlib.

## Source Code Availability

**Closed source** (private repository under active development). Language specification and compiler/VM architecture can be walked through during a technical interview.
