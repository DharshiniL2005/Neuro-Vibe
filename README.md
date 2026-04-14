# 🧠 Neuro-Vibe Assistant

**Neuro-Vibe Assistant** is a sophisticated, neuro-adaptive Chrome extension designed to transform the browsing experience for users with **ASD**, **ADHD**, and **Dyslexia**. Powered by the **Gemini 2.0/2.5 Multimodal Live API**, it monitors real-time multimodal streams (audio, video, and screen) to provide personalized, sensory-aware UI interventions.

## 🚀 Features

- **Neuro-Adaptive UI**: Dynamically modifies the appearance of webpages based on detected emotional or sensory states.
- **Multimodal Intelligence**: Uses Gemini's live API to process speech, camera input, and screen content simultaneously.
- **Biomarker Detection**: Leverages **MediaPipe Face Landmarker** to identify signs of sensory distress, focus loss, or frustration.
- **🧠 Simplify & Explain This Page** (NEW): AI-powered content simplification for neurodivergent users
  - One-click webpage simplification with structured output (Summary, Key Points, Explanation)
  - Dual simplification levels: Basic and Very Simple
  - Smart content extraction (filters ads, navigation, footers)
  - Built-in text-to-speech for audio playback
  - Accessibility-optimized UI with large fonts and high contrast
- **Adaptive Interventions**:
  - **ASD Support**: isolation_mode, low-arousal colors, calm speech.
  - **ADHD Support**: Focus spotlights, pausing background distractions, and engaging, structured redirection.
  - **Dyslexia Support**: Font transformations (e.g., OpenDyslexic), increased readability spacing, and text-to-speech summarization.
  - **Sensory Overload Protection**: Immediate dark mode activation and tab muting when distress is detected.
- **Fully Multilingual**: Responds fluently in the language the user speaks.

## 🛠️ Technology Stack

- **AI**: Gemini 2.0/2.5 Multimodal Live API (WebSocket-based).
- **Vision**: MediaPipe Tasks Vision (`face_landmarker`).
- **Web Technologies**: HTML5, CSS3 (Vanilla), JavaScript (ES6+).
- **Extension Framework**: Chrome Extension Manifest V3.

## 📦 Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/irfan219-cloud/neuro-vibe-assisant.git
   cd neuro-vibe-assisant
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Load in Chrome**:
   - Open Chrome and navigate to `chrome://extensions/`.
   - Enable **Developer mode** (top right).
   - Click **Load unpacked** and select the `neuro-vibe-main` directory.

## 📖 Usage

### Basic Setup
1. Click the **Neuro-Vibe** extension icon or open the Chrome Side Panel.
2. Enter your **Gemini API Key** and click **Connect**.
3. Use the control bar to toggle:
   - 🎤 **Microphone**: For voice interaction.
   - 📷 **Camera**: For real-time biomarker tracking.
   - 🖥️ **Screen**: To share what you're reading/watching.
4. Interact naturally. The assistant will automatically adapt the webpages you visit to better suit your sensory needs.

### Using the Simplify Feature
1. Navigate to any webpage you want to understand better
2. Open the Neuro-Vibe side panel
3. Choose your simplification level:
   - **Basic**: Clear, simple language with short sentences
   - **Very Simple**: Extremely simple words (like explaining to a 10-year-old)
4. Click **🧠 Simplify This Page**
5. View the structured output:
   - 📌 **Summary**: Quick overview in 3-4 sentences
   - 🔹 **Key Points**: Bullet-point highlights
   - 🧩 **Simplified Explanation**: Easy-to-understand breakdown
6. Optional: Click **🔊 Read Aloud** to hear the content

For detailed documentation on the Simplify feature, see [SIMPLIFY_FEATURE.md](SIMPLIFY_FEATURE.md).

## 🔧 Project Structure

- `manifest.json`: Extension configuration.
- `main.js`: Main controller logic and Gemini integration.
- `gemini-live-api.js`: Wrapper for the Gemini Multimodal Live WebSocket.
- `media-handlers.js`: Logic for audio, video, and screen capture.
- `sidepanel.html` & `style.css`: The assistant's user interface.
- `face_landmarker.task`: MediaPipe model for facial tracking.
- **Simplify Feature**:
  - `ai/simplifyService.js`: Content extraction and AI simplification logic
  - `ui/simplifyUI.js`: UI controller for the simplify feature
  - `content.js`: Enhanced with content extraction capabilities
  - `SIMPLIFY_FEATURE.md`: Comprehensive feature documentation
  - `examples/simplify-usage-example.js`: Usage examples and patterns
  - `tests/simplify-test.html`: Test page for feature validation

---
*Built to make the web more accessible for every mind.*
