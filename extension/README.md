# PhishGuard Chrome Extension - Guide

PhishGuard is a real-time phishing detection system that protects you from malicious websites. This extension analyzes the URL of the current tab for common phishing indicators, such as brand impersonation, suspicious TLDs, and IP-based domains.

## Features
- **✅ Fully Automatic**: Analyzes every site you visit — no clicking required.
- **🔴/🟡/🟢 Live Badge**: The extension icon shows ✓ (safe), ! (suspicious), or ⚠ (dangerous) automatically.
- **🚨 Auto Warning Banner**: PhishGuard injects a dismissible warning banner at the top of dangerous/suspicious sites.
- **⚡ Instant Popup**: Open the popup anytime for a full risk breakdown — results are pre-cached, so no waiting.
- **Brand Protection**: Identifies attempts to mimic popular services like Google, PayPal, and Amazon.

## How to Install (Developer Mode)
1. Open your Google Chrome browser.
2. Navigate to `chrome://extensions/`.
3. Enable **Developer mode** using the toggle in the top-right corner.
4. Click the **Load unpacked** button.
5. Select the `extension` folder from this project directory.
   - Path: `c:\Users\harsh\OneDrive\Desktop\phishing-detection-system\extension`
6. The PhishGuard icon should now appear in your extension list.

## How to Test
1. **Official Site**: Navigate to `https://google.com`. Open the PhishGuard popup. It should show a **SAFE** status.
2. **Suspicious Link**: Visit a known phishing pattern like `https://g00gle-login.tk` (Note: Browser might block this, but the extension will analyze the URL string).
3. **Manual Scan**: You can use the **Manual Scan** button in the popup to re-analyze the current tab at any time.

## Project Structure
- `manifest.json`: Configuration and permissions.
- `popup.html/.css/.js`: The extension's interactive UI.
- `scripts/detector.js`: The shared core detection logic.
- `scripts/background.js`: Extension lifecycle management.
- `scripts/content.js`: In-page monitoring script.

---
*Created by PhishGuard Team - Phishing Awareness Tool.*
