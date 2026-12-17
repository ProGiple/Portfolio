## Overview & Motivation

**SateRINO** is a dynamic server-wide item buyer plugin that lets players sell farmed resources for server currency with configurable quotas and cooldowns.

## Problem It Solves

Unlimited `/sell` commands cause hyperinflation in survival economies. SateRINO balances the economy by enforcing sell quotas, dynamic price pools, and database-persisted limits.

## Internal Architecture

- **Quota & Economy Engine**: Tracks per-player and global sell limits in **MySQL** with periodic resets.
- **Bulk-Sell GUI**: Fast inventory interface supporting single-stack and sell-all transactions cleanly.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot (Java).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `MySQL`, `SQL`, `YAML`, `Maven`.
