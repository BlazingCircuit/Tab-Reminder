# tab-snooze-popup
Lightweight Manifest V3 browser extension to snooze tabs and reopen them later.
# Tab Snooze Popup

A lightweight Manifest V3 browser extension for Brave and Chrome that lets you snooze open tabs and reopen them later with a notification reminder.

## Features
- Quick snooze presets: **+15 min**, **+1 hour**, **+3 hours**, and **Tomorrow**.
- **Custom time** selector using a date & time picker.
- Optional **note** field to remind yourself why you saved the tab.
- **Auto-close** toggle to close the tab immediately after snoozing.
- View scheduled tabs directly inside the popup.

## Project Structure
- `manifest.json`: Extension configuration and permissions (Manifest V3).
- `popup.html`: Popup user interface.
- `popup.js`: Snooze logic, custom time handling, and scheduled tabs list.
- `background.js`: Background service worker for alarms and notifications.

## Installation (Load Unpacked)
1. Download or clone this repository.
2. Open your browser and go to `brave://extensions` (or `chrome://extensions`).
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the project folder containing `manifest.json`.
5. Pin the extension to your toolbar for quick access.

## Copyright
Copyright (c) 2026 BlazingCircuit. All rights reserved.
