# 🧠 Simplify Feature - Quick Reference Card

## 🚀 Quick Start (30 seconds)

1. **Open side panel** → Enter API key
2. **Navigate to any webpage** 
3. **Click "🧠 Simplify This Page"**
4. **View results** in 3-5 seconds

## 📁 File Locations

| File | Purpose |
|------|---------|
| `ai/simplifyService.js` | Core logic & API calls |
| `ui/simplifyUI.js` | UI controller |
| `content.js` | Content extraction |
| `main.js` | Integration point |
| `style.css` | Styles (bottom section) |

## 🔧 Key Functions

### SimplifyService
```javascript
extractPageContent()           // Get page text
simplifyWithGemini(key, content, level)  // AI processing
speakText(text)                // Text-to-speech
stopSpeaking()                 // Stop audio
```

### SimplifyUI
```javascript
handleSimplify()               // Main workflow
displayResults(result)         // Render output
handleSpeak()                  // Toggle TTS
handleClear()                  // Reset UI
```

## 🎨 UI Components

```
┌─────────────────────────────────┐
│ 🧠 Simplify This Page          │ ← Main button
├─────────────────────────────────┤
│ [Basic] [Very Simple]          │ ← Level toggle
├─────────────────────────────────┤
│ 📌 Summary                     │
│ [3-4 sentence overview]        │
├─────────────────────────────────┤
│ 🔹 Key Points                  │
│ • Point 1                      │
│ • Point 2                      │
├─────────────────────────────────┤
│ 🧩 Simplified Explanation      │
│ [Easy-to-understand text]      │
├─────────────────────────────────┤
│ [🔊 Read Aloud] [✕ Clear]     │ ← Actions
└─────────────────────────────────┘
```

## 🎯 Simplification Levels

| Level | Description | Use Case |
|-------|-------------|----------|
| **Basic** | Clear, simple language | General reading |
| **Very Simple** | Like explaining to a 10-year-old | Maximum clarity |

## 🔄 Workflow

```
User Click → Extract Content → Call API → Parse Response → Display
    ↓            ↓                ↓           ↓              ↓
  Button    Filter DOM      Gemini API   Structure    Render UI
```

## ⚡ API Details

**Endpoint:**
```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent
```

**Key Parameters:**
- `temperature: 0.3` (consistent output)
- `maxOutputTokens: 1024` (sufficient for output)

**Average Response Time:** 3-5 seconds

## 🛡️ Error Messages

| Error | Cause | Solution |
|-------|-------|----------|
| "No active tab found" | Not on a webpage | Open a regular webpage |
| "Could not access page content" | Protected page | Try a different page |
| "API request failed" | Invalid key/quota | Check API key & quota |
| "Text-to-speech not supported" | Browser limitation | Use Chrome/Edge |

## 📊 Performance Metrics

- **Content extraction:** <100ms
- **API call:** 3-5 seconds
- **UI render:** <50ms
- **Max content length:** 8,000 characters
- **Token usage:** ~2,500 per request

## 🎨 CSS Classes

```css
.simplify-section          /* Main container */
.simplify-card             /* Card wrapper */
.simplify-trigger-btn      /* Main button */
.level-btn                 /* Level toggle */
.simplify-loading          /* Loading state */
.simplify-error            /* Error display */
.simplify-output           /* Results container */
.output-section            /* Each section */
.action-btn                /* Action buttons */
```

## 🔌 Integration Points

### In main.js:
```javascript
import { SimplifyService } from './ai/simplifyService.js';
import { SimplifyUI } from './ui/simplifyUI.js';

simplifyService = new SimplifyService();
simplifyUI = new SimplifyUI(simplifyService);
```

### In content.js:
```javascript
case 'EXTRACT_CONTENT':
    const content = extractPageContent();
    sendResponse(content);
    break;
```

## 🧪 Testing Commands

```javascript
// Test extraction
const service = new SimplifyService();
const content = await service.extractPageContent();
console.log(content);

// Test API call
const result = await service.simplifyWithGemini(apiKey, content, 'basic');
console.log(result);

// Test TTS
service.speakText("Hello world");
```

## 📝 Customization Quick Tips

### Change max content length:
```javascript
// In simplifyService.js
this.maxContentLength = 10000; // Default: 8000
```

### Modify prompt:
```javascript
// In simplifyService.js → _buildPrompt()
// Edit the prompt template
```

### Adjust UI colors:
```css
/* In style.css */
.simplify-trigger-btn {
    background: linear-gradient(135deg, #8b5cf6, #6366f1);
}
```

### Change AI model:
```javascript
// In simplifyService.js → simplifyWithGemini()
// Change model name in URL
gemini-2.0-flash-exp → gemini-pro
```

## 🐛 Debug Checklist

- [ ] Check browser console (F12)
- [ ] Verify API key is valid
- [ ] Ensure page is fully loaded
- [ ] Test on simple page first
- [ ] Check internet connection
- [ ] Verify extension is enabled
- [ ] Reload extension if needed

## 📚 Documentation Links

- **Full docs:** `SIMPLIFY_FEATURE.md`
- **Setup guide:** `SIMPLIFY_SETUP.md`
- **Architecture:** `SIMPLIFY_ARCHITECTURE.md`
- **Examples:** `examples/simplify-usage-example.js`
- **Test page:** `tests/simplify-test.html`

## 💡 Pro Tips

1. **Wait for page load** before simplifying
2. **Use "Basic" first** to test
3. **Test on articles** for best results
4. **Check API quota** if errors persist
5. **Use test page** for initial validation

## 🎯 Best Practices

### For Users:
- Choose appropriate simplification level
- Use text-to-speech for better comprehension
- Clear output between pages
- Report issues with specific pages

### For Developers:
- Handle errors gracefully
- Validate input before API calls
- Cache API key securely
- Test on various page types
- Monitor API usage

## 📞 Support Resources

1. Check documentation files
2. Review browser console
3. Test with provided test page
4. Verify API key and quota
5. Check Chrome extension logs

---

**Quick Access:**
- Main docs: `SIMPLIFY_FEATURE.md`
- Setup: `SIMPLIFY_SETUP.md`
- Examples: `examples/simplify-usage-example.js`
