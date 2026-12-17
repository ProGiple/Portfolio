## Overview

**FluxFlow** is a cross-platform collaborative 2D infinite whiteboard desktop application (Miro-style) designed for fast diagramming, brainstorming, and team collaboration.

## Key Features

- **Infinite 2D Canvas**: Smooth pan/zoom, node creation, and node linking built in Qt 6 / QML.
- **Real-Time State Sync**: Synchronizes board updates across clients using **Redis** pub/sub and **PostgreSQL** persistence.
- **Local Caching**: Uses **SQLite** for fast local state and offline responsiveness.

## Tech Stack

- `C++20` & `Qt 6 / QML`
- `PostgreSQL`
- `Redis`
- `SQLite`
