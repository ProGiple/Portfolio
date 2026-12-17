## Overview

**ReposInstaller** is a structured **.NET / C#** CLI tool built to automate querying, validating, and batch-installing project repositories from the terminal.

## Key Features

- **Interactive & Argument Modes**: Supports both one-shot CLI argument execution and an interactive editor/waiter loop (`Waiter`).
- **Structured Command System**: Extensible `IStructuredCommand`, `IReposCommand`, and `IReposQuery` interfaces for clean command routing.
- **Validation & Safety**: Explicit exception handling (`DirectoryFoundException`, `FailureSignatureException`) to prevent overwriting or misconfiguring local directories.

## Source Code Availability

This utility is a **private internal tool** and is not published to a public repository.
