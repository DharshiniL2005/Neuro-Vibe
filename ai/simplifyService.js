/**
 * Layer 4: AI Layer - Page Simplification Service
 * Handles content extraction, AI processing, and simplified output generation
 */

export class SimplifyService {
    constructor() {
        this.isProcessing = false;
        this.maxContentLength = 8000; // Prevent token overflow
    }

    /**
     * Extract meaningful content from active tab
     */
    async extractPageContent() {
        try {
            const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
            if (!tab?.id) throw new Error('No active tab found');

            // Inject extraction script into page
            const results = await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                func: this._extractContentFromDOM
            });

            if (!results?.[0]?.result) throw new Error('Failed to extract content');
            
            const content = results[0].result;
            return {
                title: content.title,
                text: this._truncateContent(content.text),
                url: tab.url
            };
        } catch (err) {
            console.error('[SimplifyService] Extraction error:', err);
            throw new Error('Could not access page content. Try a different page.');
        }
    }

    /**
     * DOM extraction function (runs in page context)
     */
    _extractContentFromDOM() {
        // Remove unwanted elements
        const unwantedSelectors = [
            'script', 'style', 'nav', 'header', 'footer', 
            'aside', 'iframe', '[role="navigation"]', 
            '[role="banner"]', '[role="complementary"]',
            '.ad', '.advertisement', '.sidebar', '.menu'
        ];

        const clone = document.body.cloneNode(true);
        unwantedSelectors.forEach(sel => {
            clone.querySelectorAll(sel).forEach(el => el.remove());
        });

        // Extract visible text
        const text = clone.innerText
            .replace(/\s+/g, ' ')
            .replace(/\n{3,}/g, '\n\n')
            .trim();

        return {
            title: document.title,
            text: text
        };
    }

    /**
     * Truncate content to prevent token overflow
     */
    _truncateContent(text) {
        if (text.length <= this.maxContentLength) return text;
        
        // Smart truncation at sentence boundary
        const truncated = text.substring(0, this.maxContentLength);
        const lastPeriod = truncated.lastIndexOf('.');
        return lastPeriod > 0 ? truncated.substring(0, lastPeriod + 1) : truncated + '...';
    }

    /**
     * Generate simplification prompt for Gemini
     */
    _buildPrompt(content, level = 'basic') {
        const levelInstructions = {
            basic: 'Use clear, simple language. Keep sentences short.',
            simple: 'Use very simple words. Explain like talking to a 10-year-old. Use short sentences (5-10 words).'
        };

        return `You are helping a neurodivergent user (ASD, ADHD, or Dyslexia) understand this webpage.

**Page Title:** ${content.title}

**Content:**
${content.text}

**Instructions:**
${levelInstructions[level]}

**Return exactly this format:**

📌 SUMMARY:
[Write 3-4 short sentences summarizing the main idea]

🔹 KEY POINTS:
• [First important point]
• [Second important point]
• [Third important point]

🧩 SIMPLIFIED EXPLANATION:
[Explain the content in easy-to-understand language. Use short sentences. Break complex ideas into simple steps.]`;
    }

    /**
     * Send content to Gemini API for simplification
     */
    async simplifyWithGemini(apiKey, content, level = 'basic') {
        if (this.isProcessing) throw new Error('Already processing a request');
        
        this.isProcessing = true;
        
        try {
            const prompt = this._buildPrompt(content, level);
            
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

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error?.message || 'API request failed');
            }

            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
            
            if (!text) throw new Error('No response from AI');
            
            return this._parseResponse(text);
        } finally {
            this.isProcessing = false;
        }
    }

    /**
     * Parse AI response into structured sections
     */
    _parseResponse(text) {
        const sections = {
            summary: '',
            keyPoints: [],
            explanation: ''
        };

        // Extract summary
        const summaryMatch = text.match(/📌\s*SUMMARY:?\s*\n([\s\S]*?)(?=🔹|$)/i);
        if (summaryMatch) {
            sections.summary = summaryMatch[1].trim();
        }

        // Extract key points
        const keyPointsMatch = text.match(/🔹\s*KEY POINTS:?\s*\n([\s\S]*?)(?=🧩|$)/i);
        if (keyPointsMatch) {
            const points = keyPointsMatch[1]
                .split('\n')
                .map(line => line.replace(/^[•\-\*]\s*/, '').trim())
                .filter(line => line.length > 0);
            sections.keyPoints = points;
        }

        // Extract explanation
        const explanationMatch = text.match(/🧩\s*SIMPLIFIED EXPLANATION:?\s*\n([\s\S]*?)$/i);
        if (explanationMatch) {
            sections.explanation = explanationMatch[1].trim();
        }

        // Fallback: if parsing fails, use raw text
        if (!sections.summary && !sections.explanation) {
            sections.explanation = text;
        }

        return sections;
    }

    /**
     * Text-to-speech using Web Speech API
     */
    speakText(text) {
        if (!window.speechSynthesis) {
            throw new Error('Text-to-speech not supported in this browser');
        }

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9; // Slightly slower for clarity
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        window.speechSynthesis.speak(utterance);
    }

    /**
     * Stop text-to-speech
     */
    stopSpeaking() {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
    }
}
