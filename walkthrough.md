# Walkthrough - Run the Website Locally

I have successfully set up and run the phishing detection system locally.

## Changes Made

### Environment Setup
- Installed dependencies using `npm install --legacy-peer-deps` to resolve peer dependency conflicts.
- Started the Next.js development server using `npm run dev`.

## Verification Results

### Manual Verification
- Navigated to `http://localhost:3000` using the browser tool.
- Verified that the "PhishGuard - Phishing Detection System" landing page loads correctly.
- Confirmed that the UI is responsive and the "System Active" indicator is green.

![PhishGuard Landing Page](/Users/harsh/.gemini/antigravity/brain/3d962836-e665-4cca-838d-65f2d53ac0bb/phishguard_loaded_1775380383392.png)

## 🚀 NEW: PhishGuard Chrome Extension

I have converted the PhishGuard detection system into a standalone Chrome extension. This allows for real-time site analysis directly from your browser.

### Key Features
- **Instant Site Analysis**: Analyzes the current tab's URL with one click.
- **Real-time Monitoring**: Background scripts monitor site transitions for potential threats.
- **Premium UI**: A sleek, dark-mode popup that mirrors the main application design.

![PhishGuard Extension Mockup](/Users/harsh/.gemini/antigravity/brain/3d962836-e665-4cca-838d-65f2d53ac0bb/phishguard_extension_mockup_1775382255932.png)

### How to Install & Test
1.  Open **`chrome://extensions/`** in your Chrome browser.
2.  Enable **Developer Mode** (top-right toggle).
3.  Click **Load unpacked** and select the `extension` folder in the project directory.
4.  Open the extension on any site (e.g., `google.com`) to see the analysis result.

For more details, see the [Extension README](file:///c:/Users/harsh/OneDrive/Desktop/phishing-detection-system/extension/README.md).

## Recordings
- [Website Verification Recording](file:///C:/Users/harsh/.gemini/antigravity/brain/3d962836-e665-4cca-838d-65f2d53ac0bb/verify_website_running_1775380358960.webp)
