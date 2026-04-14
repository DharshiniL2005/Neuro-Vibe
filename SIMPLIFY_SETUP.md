# 🧠 Simplify Feature - Quick Setup Guide

## Prerequisites
- Chrome browser (version 88+)
- Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))
- Neuro-Vibe Assistant extension installed

## Installation Steps

### 1. Verify Files Are Present
Ensure these files exist in your extension directory:
```
neuro-vibe-assisant-main/
├── ai/
│   ├── simplifyService.js  ✓
│   └── geminiClient.js
├── ui/
│   ├── simplifyUI.js       ✓
│   └── overlayHUD.js
├── content.js              ✓ (updated)
├── main.js                 ✓ (updated)
└── style.css               ✓ (updated)
```

### 2. Reload Extension
1. Open Chrome and go to `chrome://extensions/`
2. Find "Neuro-Vibe Assistant"
3. Click the **Reload** button (🔄)

### 3. Verify Installation
1. Click the extension icon to open the side panel
2. Look for the **🧠 Simplify This Page** button
3. It should appear below the API key input section

## First Use

### Step 1: Add API Key
```
1. Open the side panel
2. Enter your Gemini API key in the input field
3. Click "Connect" (optional, but recommended)
```

### Step 2: Test the Feature
```
1. Navigate to any webpage (try the test page: tests/simplify-test.html)
2. Click "🧠 Simplify This Page"
3. Wait 3-5 seconds for processing
4. View the simplified output
```

### Step 3: Try Different Levels
```
1. Click "Very Simple" toggle
2. Click "🧠 Simplify This Page" again
3. Compare the output with "Basic" level
```

### Step 4: Test Text-to-Speech
```
1. After simplification completes
2. Click "🔊 Read Aloud"
3. Listen to the content
4. Click "⏸ Stop" to pause
```

## Troubleshooting

### Issue: Button Not Visible
**Solution:**
1. Check browser console for errors (F12)
2. Verify all files are present
3. Reload the extension
4. Refresh the side panel

### Issue: "Could not access page content"
**Solution:**
- Ensure you're on a regular webpage (not chrome://, file://, or extension pages)
- Try a different webpage
- Check if the page has loaded completely

### Issue: "API request failed"
**Solution:**
1. Verify API key is correct
2. Check API quota at [Google AI Studio](https://makersuite.google.com/)
3. Ensure internet connection is active
4. Try again in a few seconds

### Issue: Text-to-Speech Not Working
**Solution:**
- Check browser audio permissions
- Ensure volume is not muted
- Try a different browser (Chrome/Edge recommended)
- Check if SpeechSynthesis API is supported: Open console and type `window.speechSynthesis`

### Issue: Slow Processing
**Solution:**
- Long pages take longer to process
- Content is automatically truncated to 8,000 characters
- Wait up to 10 seconds for complex pages
- Try simplifying a shorter page first

## Testing Checklist

Use this checklist to verify everything works:

- [ ] Extension loads without errors
- [ ] Simplify button is visible in side panel
- [ ] Can toggle between "Basic" and "Very Simple"
- [ ] Clicking button shows loading spinner
- [ ] Content extraction works on test page
- [ ] API returns structured output (Summary, Key Points, Explanation)
- [ ] Output displays correctly in UI
- [ ] Text-to-speech plays audio
- [ ] Can stop text-to-speech
- [ ] Clear button removes output
- [ ] Error messages display for invalid pages
- [ ] Works on different types of webpages (articles, docs, blogs)

## Performance Tips

### For Best Results:
1. **Use on text-heavy pages**: Articles, documentation, blog posts
2. **Wait for page load**: Let the page fully load before simplifying
3. **Choose appropriate level**: 
   - "Basic" for general simplification
   - "Very Simple" for maximum clarity
4. **Test on sample page**: Use `tests/simplify-test.html` for initial testing

### Pages That Work Best:
- News articles
- Wikipedia pages
- Blog posts
- Documentation sites
- Educational content
- Research papers

### Pages That May Not Work:
- Chrome internal pages (chrome://)
- Extension pages
- File:// URLs
- Pages with heavy JavaScript (SPAs may need time to load)
- Login-protected pages

## API Usage & Costs

### Token Estimation:
- Average page: ~2,000 input tokens + ~500 output tokens
- Cost per request: ~$0.001 - $0.003 (varies by model)
- 1,000 simplifications ≈ $1-3

### Quota Limits:
- Free tier: 60 requests per minute
- Check your usage: [Google AI Studio](https://makersuite.google.com/)

## Advanced Configuration

### Customize Content Length:
Edit `ai/simplifyService.js`:
```javascript
this.maxContentLength = 8000; // Change to your preferred limit
```

### Customize Prompt:
Edit the `_buildPrompt()` method in `ai/simplifyService.js` to adjust:
- Simplification style
- Output format
- Language level
- Additional instructions

### Customize UI:
Edit `style.css` to modify:
- Colors and themes
- Font sizes
- Spacing and layout
- Button styles

## Support

### Getting Help:
1. Check `SIMPLIFY_FEATURE.md` for detailed documentation
2. Review `examples/simplify-usage-example.js` for code examples
3. Test with `tests/simplify-test.html`
4. Check browser console for error messages

### Common Questions:

**Q: Can I use this offline?**
A: No, it requires internet connection to access Gemini API.

**Q: Does it work in other browsers?**
A: Currently Chrome/Edge only (Manifest V3 requirement).

**Q: Can I simplify multiple pages at once?**
A: Not in the UI, but see `examples/simplify-usage-example.js` for batch processing code.

**Q: Is my data private?**
A: Content is sent to Gemini API for processing. Review Google's privacy policy for details.

**Q: Can I change the AI model?**
A: Yes, edit the model name in `ai/simplifyService.js` (line with `gemini-2.0-flash-exp`).

## Next Steps

Once setup is complete:
1. Try simplifying different types of content
2. Experiment with both simplification levels
3. Use text-to-speech for accessibility
4. Provide feedback for improvements

---

**Need more help?** Check the full documentation in `SIMPLIFY_FEATURE.md`
