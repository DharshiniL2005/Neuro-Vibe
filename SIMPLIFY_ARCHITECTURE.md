# 🏗️ Simplify Feature - Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER INTERACTION                          │
│                     (Side Panel Interface)                       │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                      SimplifyUI (ui/simplifyUI.js)              │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ • Render UI components                                    │  │
│  │ • Handle button clicks                                    │  │
│  │ • Manage loading/error states                            │  │
│  │ • Display structured output                              │  │
│  │ • Control text-to-speech                                 │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│              SimplifyService (ai/simplifyService.js)            │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ • Extract page content                                    │  │
│  │ • Filter unwanted elements                               │  │
│  │ • Truncate long content                                  │  │
│  │ • Build AI prompts                                       │  │
│  │ • Call Gemini API                                        │  │
│  │ • Parse AI responses                                     │  │
│  │ • Manage text-to-speech                                  │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────┬───────────────────────────────────────┬────────────────┘
         │                                       │
         ▼                                       ▼
┌──────────────────────┐              ┌──────────────────────────┐
│  Chrome Scripting    │              │    Gemini API            │
│  API                 │              │    (REST)                │
│  ┌────────────────┐  │              │  ┌────────────────────┐ │
│  │ executeScript  │  │              │  │ generateContent    │ │
│  │ (content.js)   │  │              │  │ endpoint           │ │
│  └────────────────┘  │              │  └────────────────────┘ │
└──────────┬───────────┘              └──────────┬───────────────┘
           │                                     │
           ▼                                     │
┌──────────────────────┐                        │
│  Active Tab          │                        │
│  (Webpage DOM)       │                        │
│  ┌────────────────┐  │                        │
│  │ Extract text   │  │                        │
│  │ Filter elements│  │                        │
│  │ Return content │  │                        │
│  └────────────────┘  │                        │
└──────────────────────┘                        │
                                                │
                                                ▼
                                    ┌──────────────────────┐
                                    │  AI Processing       │
                                    │  ┌────────────────┐  │
                                    │  │ Analyze        │  │
                                    │  │ Simplify       │  │
                                    │  │ Structure      │  │
                                    │  └────────────────┘  │
                                    └──────────┬───────────┘
                                               │
                                               ▼
                                    ┌──────────────────────┐
                                    │  Structured Output   │
                                    │  • Summary           │
                                    │  • Key Points        │
                                    │  • Explanation       │
                                    └──────────────────────┘
```

## Data Flow Diagram

```
┌──────────┐
│  User    │
│  Clicks  │
│  Button  │
└────┬─────┘
     │
     ▼
┌─────────────────────────────────────────────────────────┐
│ 1. SimplifyUI.handleSimplify()                          │
│    • Validate API key                                   │
│    • Show loading state                                 │
│    • Get current simplification level                   │
└────┬────────────────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────────────────┐
│ 2. SimplifyService.extractPageContent()                 │
│    • Query active tab                                   │
│    • Inject extraction script                           │
│    • Execute in page context                            │
└────┬────────────────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────────────────┐
│ 3. Content Script Execution (in webpage)                │
│    • Clone document.body                                │
│    • Remove unwanted selectors:                         │
│      - nav, header, footer, aside                       │
│      - .ad, .advertisement, .sidebar                    │
│    • Extract innerText                                  │
│    • Clean whitespace                                   │
│    • Return { title, text, url }                        │
└────┬────────────────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────────────────┐
│ 4. SimplifyService._truncateContent()                   │
│    • Check length (max 8,000 chars)                     │
│    • Smart truncation at sentence boundary              │
│    • Prevent token overflow                             │
└────┬────────────────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────────────────┐
│ 5. SimplifyService._buildPrompt()                       │
│    • Select level instructions (basic/simple)           │
│    • Format structured prompt                           │
│    • Include content and requirements                   │
└────┬────────────────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────────────────┐
│ 6. SimplifyService.simplifyWithGemini()                 │
│    • POST to Gemini API                                 │
│    • Include generation config                          │
│    • Handle response/errors                             │
└────┬────────────────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────────────────┐
│ 7. Gemini API Processing                                │
│    • Analyze content                                    │
│    • Generate summary (3-4 sentences)                   │
│    • Extract key points (bullet list)                   │
│    • Create simplified explanation                      │
│    • Return structured text                             │
└────┬────────────────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────────────────┐
│ 8. SimplifyService._parseResponse()                     │
│    • Extract summary section                            │
│    • Parse key points list                              │
│    • Extract explanation section                        │
│    • Return structured object                           │
└────┬────────────────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────────────────┐
│ 9. SimplifyUI.displayResults()                          │
│    • Populate summary text                              │
│    • Render key points list                             │
│    • Display explanation                                │
│    • Show output container                              │
│    • Enable action buttons                              │
└─────────────────────────────────────────────────────────┘
```

## Component Interaction Matrix

| Component | Interacts With | Purpose |
|-----------|---------------|---------|
| SimplifyUI | SimplifyService | Request simplification, display results |
| SimplifyUI | DOM Elements | Render UI, handle events |
| SimplifyService | Chrome Scripting API | Extract page content |
| SimplifyService | Gemini API | AI processing |
| SimplifyService | Web Speech API | Text-to-speech |
| Content Script | Webpage DOM | Extract clean content |
| Main.js | SimplifyUI | Initialize feature |
| Main.js | SimplifyService | Provide service instance |

## State Management

```
┌─────────────────────────────────────────────────────────┐
│                    Application State                     │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  SimplifyService State:                                 │
│  • isProcessing: boolean                                │
│  • maxContentLength: number (8000)                      │
│                                                          │
│  SimplifyUI State:                                      │
│  • currentLevel: 'basic' | 'simple'                     │
│  • isSpeaking: boolean                                  │
│  • container: HTMLElement                               │
│                                                          │
│  UI Display State:                                      │
│  • loading: visible | hidden                            │
│  • error: visible | hidden                              │
│  • output: visible | hidden                             │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## Error Handling Flow

```
┌──────────────────┐
│  User Action     │
└────────┬─────────┘
         │
         ▼
┌──────────────────────────────────────┐
│  Try: Extract Content                │
└────┬─────────────────────────────┬───┘
     │                             │
     ▼                             ▼
┌─────────────┐            ┌──────────────────┐
│  Success    │            │  Catch: Error    │
└─────┬───────┘            └────────┬─────────┘
      │                             │
      ▼                             ▼
┌─────────────────────┐    ┌──────────────────────────┐
│ Try: Call API       │    │ Show Error:              │
└────┬────────────┬───┘    │ "Could not access page"  │
     │            │        └──────────────────────────┘
     ▼            ▼
┌──────────┐  ┌─────────────────────┐
│ Success  │  │ Catch: API Error    │
└────┬─────┘  └────────┬────────────┘
     │                 │
     ▼                 ▼
┌──────────────┐  ┌──────────────────────┐
│ Display      │  │ Show Error:          │
│ Results      │  │ "API request failed" │
└──────────────┘  └──────────────────────┘
```

## Security Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Security Layers                       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  1. Content Security Policy (CSP)                       │
│     • Restrict script sources                           │
│     • Allow Gemini API domain                           │
│     • Prevent XSS attacks                               │
│                                                          │
│  2. API Key Storage                                     │
│     • chrome.storage.local (encrypted)                  │
│     • Never logged or exposed                           │
│     • User-controlled                                   │
│                                                          │
│  3. Content Extraction                                  │
│     • Runs in isolated context                          │
│     • No code execution from page                       │
│     • Text-only extraction                              │
│                                                          │
│  4. API Communication                                   │
│     • HTTPS only                                        │
│     • No sensitive data in requests                     │
│     • Rate limiting via API                             │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## Performance Optimization

```
┌─────────────────────────────────────────────────────────┐
│                  Performance Strategy                    │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Content Extraction:                                    │
│  • Single DOM traversal                                 │
│  • Efficient selector filtering                         │
│  • Minimal memory footprint                             │
│                                                          │
│  API Calls:                                             │
│  • Single request per simplification                    │
│  • Optimized prompt length                              │
│  • Low temperature (0.3) for consistency                │
│                                                          │
│  UI Rendering:                                          │
│  • Lazy loading of output                               │
│  • Minimal DOM manipulation                             │
│  • CSS-based animations                                 │
│                                                          │
│  Text-to-Speech:                                        │
│  • Browser-native API (no external libs)                │
│  • Async playback                                       │
│  • Cancellable                                          │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## Extension Lifecycle

```
Extension Load
     │
     ▼
┌─────────────────────┐
│ main.js executes    │
│ • Import modules    │
│ • Initialize        │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────────────┐
│ SimplifyService created     │
│ SimplifyUI created          │
│ • UI injected into DOM      │
│ • Event listeners attached  │
└──────────┬──────────────────┘
           │
           ▼
┌─────────────────────────────┐
│ Feature Ready               │
│ • Button visible            │
│ • Waiting for user action   │
└──────────┬──────────────────┘
           │
           ▼
┌─────────────────────────────┐
│ User Interaction            │
│ • Click simplify button     │
│ • Select level              │
│ • Use text-to-speech        │
└─────────────────────────────┘
```

## Module Dependencies

```
main.js
  ├── SimplifyService (ai/simplifyService.js)
  │   ├── Chrome Scripting API
  │   ├── Fetch API (Gemini)
  │   └── Web Speech API
  │
  └── SimplifyUI (ui/simplifyUI.js)
      ├── SimplifyService
      └── DOM APIs

content.js (injected into pages)
  └── DOM APIs (extraction only)

style.css
  └── CSS Variables (from main styles)
```

## API Request/Response Format

### Request Structure
```json
{
  "contents": [{
    "parts": [{
      "text": "[Structured prompt with content]"
    }]
  }],
  "generationConfig": {
    "temperature": 0.3,
    "maxOutputTokens": 1024
  }
}
```

### Response Structure
```json
{
  "candidates": [{
    "content": {
      "parts": [{
        "text": "📌 SUMMARY:\n...\n🔹 KEY POINTS:\n...\n🧩 SIMPLIFIED EXPLANATION:\n..."
      }]
    }
  }]
}
```

### Parsed Output
```javascript
{
  summary: "3-4 sentence summary",
  keyPoints: ["Point 1", "Point 2", "Point 3"],
  explanation: "Detailed simplified explanation"
}
```

## Accessibility Features

```
┌─────────────────────────────────────────────────────────┐
│              Accessibility Implementation                │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Visual:                                                │
│  • Large fonts (0.9rem+)                                │
│  • High contrast colors                                 │
│  • Clear spacing (1.7 line-height)                      │
│  • Readable font families                               │
│                                                          │
│  Interactive:                                           │
│  • Keyboard navigation support                          │
│  • Focus indicators (outline)                           │
│  • Clear button states                                  │
│  • Descriptive labels                                   │
│                                                          │
│  Cognitive:                                             │
│  • Structured output format                             │
│  • Progressive disclosure                               │
│  • Clear error messages                                 │
│  • Consistent UI patterns                               │
│                                                          │
│  Auditory:                                              │
│  • Text-to-speech support                               │
│  • Adjustable speech rate                               │
│  • Pause/resume controls                                │
│                                                          │
│  Motion:                                                │
│  • Respects prefers-reduced-motion                      │
│  • Optional animations                                  │
│  • No auto-play                                         │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

This architecture is designed for:
- **Modularity**: Easy to extend and maintain
- **Performance**: Minimal overhead, efficient processing
- **Security**: Isolated execution, secure API communication
- **Accessibility**: WCAG-compliant, neurodivergent-friendly
- **Reliability**: Comprehensive error handling, graceful degradation
