---
Author: bangkkuser
Name: Introducing the new chessdr0id API!
Date: 2026-12-17
---

Introducing the New ChessDroid API

We're excited to introduce the ChessDroid API, a new way to access device information and build data from the ChessDroid project.

The API provides a simple, read-only JSON interface containing information about supported devices and their latest ChessDroid releases.

What's included?

- 11 supported devices in the current catalog.
- Device codenames and model names.
- Architecture information (armv7 and arm64).
- Latest ChessDroid version.
- Release dates and build identifiers.
- Individual JSON files for each device.

API Endpoint:

https://chessdr0id.github.io/api/v1/devices.json

Example:

curl https://chessdr0id.github.io/api/v1/devices.json

The API is designed to make ChessDroid information easier to access, integrate, and maintain across tools and services.

This is another step toward making the ChessDroid ecosystem more organized and accessible.

ChessDroid — built for the community.

