## Overview

**CubeHeadDailyBonus** is a commercial daily login reward system with asynchronous **MySQL** persistence and separate handling for Java and Bedrock clients.

## Key Features

- **Java & Bedrock Timing**: Uses **Floodgate** detection to apply separate join-tick delays (`waitJavaTicks` vs `waitBedrockTicks`) before opening the reward menu so Bedrock clients finish loading first.
- **Async Database Pool**: Dedicated connection pool with configurable retries, query timeouts, and async worker threads to keep the main server thread lag-free.

## Source Code Availability

This plugin is a **closed-source commercial module** written for a private high-load gaming project.
