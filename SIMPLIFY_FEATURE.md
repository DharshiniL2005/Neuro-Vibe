# 🧠 Simplify & Explain This Page Feature

## Overview
Production-ready accessibility feature that helps neurodivergent users (ASD, ADHD, Dyslexia) understand complex web content through AI-powered simplification.

## Features

### Core Functionality
- **One-Click Simplification**: Extract and simplify any webpage content
- **Smart Content Extraction**: Filters out navigation, ads, and irrelevant content
- **AI-Powered Analysis**: Uses Gemini 2.0/2.5 API for intelligent simplification
- **Structured Output**: Summary, Key Points, and Simplified Explanation
- **Text-to-Speech**: Built-in read-aloud functionality using Web Speech API
- **Dual Simplification Levels**: 
  - **Basic**: Clear, simple language with short sentences
  - **Very Simple**: Extremely simple words, like explaining to a 10-year-old

### Accessibility Enhancements
- Large, readable fonts with optimal spacing
- High contrast color scheme
- Keyboard navigation support
- Screen reader friendly
- Reduced motion support for users with vestibular disorders

## Architecture

### File Structure
```
neuro-vibe-assisant-main/
├── ai/
│   └── simplifyService.js      # Core simplification logic & API integration
├── ui/
│   └── simplifyUI.js           # UI controller & event handling
├── content.js                  # Enhanced with content extraction
├── main.js                     # Integrated simplify feature
└── style.css                   # Simplify feature styles
```

### Component Breakdown

#### 1. SimplifyService (`ai/simplifyService.js`)
**Responsibilities:**
- Extract meaningful content from active tab
- Filter unwanted elements (nav, ads, footers)
- Truncate long content to prevent token overflow
- Generate structured prompts for Gemini API
- Parse AI responses into sections
- Handle text-to-speech functionality

**Key Methods:**
- `extractPageContent()`: Extracts clean content from current page
- `simplifyWithGemini(apiKey, content, level)`: Sends content to Gemini API
- `speakText(text)`: Initiates text-to-speech
- `stopSpeaking()`: Cancels ongoing speech

#### 2. SimplifyUI (`ui/simplifyUI.js`)
**Responsibilities:**
- Render UI components
- Handle user interactions
- Display loading/error states
- Manage simplification levels
- Control text-to-speech playback

**Key Methods:**
- `handleSimplify()`: Main simplification workflow
- `displayResults(result)`: Renders AI response
- `handleSpeak()`: Toggle text-to-speech
- `handleClear()`: Reset output display

#### 3. Content Script Enhancement (`content.js`)
**Added Functionality:**
- `extractPageContent()`: DOM-level content extraction
- Message handler for `EXTRACT_CONTENT` type

## Usage

### For Users
1. **Enter API Key**: Add your Gemini API key in the side panel
2. **Navigate to Page**: Open any webpage you want to understand
3. **Choose Level**: Select "Basic" or "Very Simple" simplification
4. **Click Simplify**: Press "🧠 Simplify This Page" button
5. **Read Results**: View summary, key points, and explanation
6. **Listen (Optional)**: Click "🔊 Read Aloud" for audio playback

### For Developers

#### Integration Example
```javascript
// In main.js
import { SimplifyService } from './ai/simplifyService.js';
import { SimplifyUI } from './ui/simplifyUI.js';

// Initialize
const simplifyService = new SimplifyService();
const simplifyUI = new SimplifyUI(simplifyService);
```

#### API Request Format
```javascript
const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
    {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{
                parts: [{ text: prompt }]
            }],
            generationConfig: {
                temperature: 0.3,
                maxOutputTokens: 1024
            }
        })
    }
);
```

#### Prompt Structure
```
You are helping a neurodivergent user understand this webpage.

**Page Title:** [title]
**Content:** [extracted text]

**Instructions:** [level-specific instructions]

**Return exactly this format:**

📌 SUMMARY:
[3-4 short sentences]

🔹 KEY POINTS:
• [Point 1]
• [Point 2]
• [Point 3]

🧩 SIMPLIFIED EXPLANATION:
[Easy-to-understand explanation]
```

## Performance Optimizations

### Content Truncation
- Maximum content length: 8,000 characters
- Smart truncation at sentence boundaries
- Prevents API token overflow

### Error Handling
- Graceful fallback for inaccessible pages
- User-friendly error messages
- API failure recovery

### Efficiency
- Single API call per simplification
- Minimal DOM manipulation
- Lazy loading of speech synthesis

## Security Considerations

### Content Security Policy
Already configured in `manifest.json`:
```json
"content_security_policy": {
    "extension_pages": "script-src 'self' 'wasm-unsafe-eval'; object-src 'self'; connect-src 'self' https://generativelanguage.googleapis.com ..."
}
```

### Permissions
Required permissions already in place:
- `activeTab`: Access current page content
- `scripting`: Inject content extraction scripts
- `storage`: Save API key

### API Key Storage
- Stored locally using `chrome.storage.local`
- Never transmitted except to Gemini API
- User-controlled

## Testing

### Manual Testing Checklist
- [ ] Extract content from various page types (articles, docs, blogs)
- [ ] Test with long pages (>10,000 words)
- [ ] Verify both simplification levels work
- [ ] Test text-to-speech on different browsers
- [ ] Check error handling (no API key, invalid page, API failure)
- [ ] Verify accessibility (keyboard navigation, screen readers)
- [ ] Test on pages with heavy ads/navigation

### Edge Cases Handled
- Pages with minimal content
- Pages with iframes
- Single-page applications (SPAs)
- Pages with dynamic content
- Protected pages (chrome://, file://)

## Browser Compatibility

### Supported
- Chrome 88+ (Manifest V3)
- Edge 88+
- Brave (Chromium-based)

### Text-to-Speech Support
- Chrome: Full support
- Edge: Full support
- Firefox: Limited (requires polyfill)

## Future Enhancements

### Potential Features
- [ ] Save simplified versions for offline reading
- [ ] Export to PDF/text file
- [ ] Custom vocabulary level adjustment
- [ ] Multi-language support
- [ ] Highlight mode (highlight simplified sections on original page)
- [ ] Reading progress tracker
- [ ] Personalized simplification based on user preferences

### Performance Improvements
- [ ] Cache simplified content for revisited pages
- [ ] Batch processing for multiple pages
- [ ] Progressive content loading for very long pages

## Troubleshooting

### Common Issues

**"Could not access page content"**
- Solution: Ensure you're on a regular webpage (not chrome://, file://, or extension pages)

**"API request failed"**
- Solution: Verify API key is correct and has quota remaining

**Text-to-speech not working**
- Solution: Check browser compatibility, ensure audio permissions granted

**Content extraction incomplete**
- Solution: Page may use dynamic loading; wait for full page load before simplifying

## Credits
- Built for Neuro-Vibe Assistant
- Powered by Google Gemini 2.0/2.5 API
- Designed for neurodivergent accessibility

## License
Part of Neuro-Vibe Assistant project
