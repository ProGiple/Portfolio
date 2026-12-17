## Overview & Motivation

**SateWaips** is a server administration utility library built to automate and speed up seasonal server wipes safely.

## Problem It Solves

Performing manual server wipes across world folders, player data, and multiple MySQL tables risks leaving stale economy or inventory records behind. SateWaips automates the entire wipe checklist.

## Internal Architecture

- **Automated Wipe Tasks**: Orchestrates world/player-data resets alongside unified SQL purge/archive routines for wipe-scoped tables.
- **Production-Tested**: Used reliably across 10+ seasonal wipes on live multiplayer servers.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot (Java).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `MySQL`, `SQL`, `YAML`, `Maven`.
