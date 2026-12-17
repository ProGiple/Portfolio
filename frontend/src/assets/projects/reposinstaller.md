## Overview & Motivation

**ReposInstaller** is an interactive **.NET / C#** CLI utility built to query, validate, and batch-install multiple software repositories from a single structured command interface.

## Problem It Solves

Setting up a fresh development environment or server with dozens of dependent repositories manually is error-prone. ReposInstaller automates batch cloning/installation with explicit directory and signature validation.

## Internal Architecture

- **Dual Execution Loop**: Supports both direct CLI argument invocation and an interactive `Waiter` editor loop (`EditorMode` + pending `Queries` queue).
- **Command Routing**: Cleanly separated via `IStructuredCommand`, `IReposCommand`, `IReposQuery`, and `CommandList`.
- **Fail-Safe Validation**: Uses dedicated domain exceptions (`DirectoryFoundException`, `FailureSignatureException`) to abort unsafe operations before modifying disk state.

## Target Platforms & Stack

- **Platforms**: Linux / Windows (.NET CLI).
- **Tech Stack**: `C#`, `.NET`, `Git`.

## Source Code Availability

**Closed source** (private internal tooling repository).
