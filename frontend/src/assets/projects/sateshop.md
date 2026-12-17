## Overview & Motivation

**SateShop** is a full-featured in-game store plugin supporting dynamic discounts, scheduled sales, and redeemable gift certificates.

## Problem It Solves

Basic shop plugins lack promotional tools like timed server-wide sales or shareable gift codes, and often suffer from race conditions during rapid clicks.

## Internal Architecture

- **Discount & Certificate Engine**: Supports global or per-category percentage discounts with timers, plus MySQL-backed gift certificate generation and redemption.
- **Transactional Safety**: Performs atomic balance and inventory checks before granting purchased items.

## Target Platforms & Stack

- **Platforms**: Paper / Spigot (Java).
- **Tech Stack**: `Java`, `Paper / Spigot API`, `MySQL`, `SQL`, `YAML`, `Maven`.
