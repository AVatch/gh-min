# GH Minimal for Chrome

Chrome extension that simplifies the GitHub homepage.

## Installation

### Development

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top right)
3. Click **Load unpacked**
4. Select this folder

### Chrome Web Store

Not yet published.

## Files

| File | Description |
|------|-------------|
| `manifest.json` | Extension manifest (V3) |
| `content.css` | Styles to hide/show elements |
| `content.js` | Toggle logic and dashboard detection |
| `popup.html` | Toggle switch UI |
| `popup.js` | Popup state management |

## Usage

1. Navigate to `github.com` while signed in
2. The extension activates automatically
3. Click the extension icon to toggle minimal mode on/off
