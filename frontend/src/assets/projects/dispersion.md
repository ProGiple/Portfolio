## Overview & Motivation

**Dispersion** is a lightweight **Java 21** framework that provides annotation-driven database management, custom configuration file parsing, and lightweight scripting utilities.

## Problem It Solves

Setting up full Hibernate/Spring Data stacks for small-to-medium Java services or game server backends is often overkill. Dispersion gives developers a fast, zero-bloat ORM-style layer using annotations and Reflection API.

## Internal Architecture

- **Annotation-Driven Repositories**: Maps Java classes and fields to SQL tables/queries cleanly via Reflection API.
- **Custom File & Script Engine**: Handles structured custom config files and extensible script execution hooks.
- **Clean Packaging**: Built with Maven (`maven-jar-plugin`, excluding internal test packages from release artifacts).

## Target Platforms & Stack

- **Platforms**: JVM / Java 21 backend & server plugins.
- **Tech Stack**: `Java 21`, `Reflection API`, `MySQL`, `SQL`, `Maven`.
