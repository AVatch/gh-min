# GH Minimal for Firefox

Firefox extension that simplifies the GitHub homepage.

## Installation

### Development (Temporary)

1. Open Firefox and go to `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on...**
3. Select `manifest.json` from this folder

Note: Temporary add-ons are removed when Firefox closes.

### Permanent Installation

To install permanently, the extension must be signed:

1. Create an account at [addons.mozilla.org](https://addons.mozilla.org)
2. Submit the extension for signing
3. Download and install the signed `.xpi` file

## Files

| File | Description |
|------|-------------|
| `manifest.json` | Extension manifest (V2) with Firefox-specific settings |
| `content.css` | Styles to hide/show elements |
| `content.js` | Toggle logic using `browser.*` API |
| `popup.html` | Toggle switch UI |
| `popup.js` | Popup state management using `browser.*` API |

## Usage

1. Navigate to `github.com` while signed in
2. The extension activates automatically
3. Click the extension icon to toggle minimal mode on/off
