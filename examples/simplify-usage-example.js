/**
 * Simplify Feature - Usage Examples
 * Demonstrates how to use the SimplifyService and SimplifyUI components
 */

// ═══════════════════════════════════════════════════════════════
// Example 1: Basic Integration (Already done in main.js)
// ═══════════════════════════════════════════════════════════════

import { SimplifyService } from '../ai/simplifyService.js';
import { SimplifyUI } from '../ui/simplifyUI.js';

// Initialize service
const simplifyService = new SimplifyService();

// Initialize UI (automatically creates UI and attaches event listeners)
const simplifyUI = new SimplifyUI(simplifyService);

// That's it! The feature is now active.


// ═══════════════════════════════════════════════════════════════
// Example 2: Programmatic Usage (Without UI)
// ═══════════════════════════════════════════════════════════════

async function simplifyCurrentPageProgrammatically() {
    const service = new SimplifyService();
    const apiKey = 'YOUR_GEMINI_API_KEY';
    
    try {
        // Step 1: Extract content
        const content = await service.extractPageContent();
        console.log('Extracted:', content.title);
        
        // Step 2: Simplify with AI
        const result = await service.simplifyWithGemini(apiKey, content, 'basic');
        
        // Step 3: Use the results
        console.log('Summary:', result.summary);
        console.log('Key Points:', result.keyPoints);
        console.log('Explanation:', result.explanation);
        
        // Step 4: Optional - Read aloud
        const fullText = `${result.summary}. ${result.explanation}`;
        service.speakText(fullText);
        
    } catch (error) {
        console.error('Simplification failed:', error.message);
    }
}


// ═══════════════════════════════════════════════════════════════
// Example 3: Custom Content Simplification
// ═══════════════════════════════════════════════════════════════

async function simplifyCustomContent() {
    const service = new SimplifyService();
    const apiKey = 'YOUR_GEMINI_API_KEY';
    
    // Custom content (not from current page)
    const customContent = {
        title: 'Understanding Quantum Computing',
        text: 'Quantum computing is a type of computation that harnesses quantum mechanical phenomena...',
        url: 'https://example.com'
    };
    
    // Simplify at "very simple" level
    const result = await service.simplifyWithGemini(apiKey, customContent, 'simple');
    
    return result;
}


// ═══════════════════════════════════════════════════════════════
// Example 4: Handling Different Simplification Levels
// ═══════════════════════════════════════════════════════════════

async function compareSimplificationLevels() {
    const service = new SimplifyService();
    const apiKey = 'YOUR_GEMINI_API_KEY';
    const content = await service.extractPageContent();
    
    // Get both levels
    const basicResult = await service.simplifyWithGemini(apiKey, content, 'basic');
    const simpleResult = await service.simplifyWithGemini(apiKey, content, 'simple');
    
    console.log('Basic Level:', basicResult.explanation);
    console.log('Very Simple Level:', simpleResult.explanation);
}


// ═══════════════════════════════════════════════════════════════
// Example 5: Error Handling Best Practices
// ═══════════════════════════════════════════════════════════════

async function robustSimplification() {
    const service = new SimplifyService();
    const apiKey = document.getElementById('api-key')?.value;
    
    // Validate API key
    if (!apiKey || apiKey.trim() === '') {
        alert('Please enter your Gemini API key');
        return;
    }
    
    try {
        // Extract with timeout
        const content = await Promise.race([
            service.extractPageContent(),
            new Promise((_, reject) => 
                setTimeout(() => reject(new Error('Extraction timeout')), 5000)
            )
        ]);
        
        // Simplify with retry logic
        let result;
        let attempts = 0;
        const maxAttempts = 3;
        
        while (attempts < maxAttempts) {
            try {
                result = await service.simplifyWithGemini(apiKey, content, 'basic');
                break;
            } catch (err) {
                attempts++;
                if (attempts >= maxAttempts) throw err;
                await new Promise(resolve => setTimeout(resolve, 1000 * attempts));
            }
        }
        
        return result;
        
    } catch (error) {
        // User-friendly error messages
        if (error.message.includes('No active tab')) {
            alert('Please open a webpage first');
        } else if (error.message.includes('API')) {
            alert('API error. Check your key and quota.');
        } else {
            alert('Simplification failed. Please try again.');
        }
        console.error('Error:', error);
    }
}


// ═══════════════════════════════════════════════════════════════
// Example 6: Custom UI Integration
// ═══════════════════════════════════════════════════════════════

class CustomSimplifyUI {
    constructor(service) {
        this.service = service;
    }
    
    async simplifyAndDisplay() {
        const apiKey = 'YOUR_API_KEY';
        
        // Show custom loading indicator
        this.showCustomLoader();
        
        try {
            const content = await this.service.extractPageContent();
            const result = await this.service.simplifyWithGemini(apiKey, content, 'basic');
            
            // Custom rendering
            this.renderToCustomContainer(result);
            
        } catch (error) {
            this.showCustomError(error.message);
        } finally {
            this.hideCustomLoader();
        }
    }
    
    showCustomLoader() {
        // Your custom loading UI
        console.log('Loading...');
    }
    
    hideCustomLoader() {
        console.log('Done loading');
    }
    
    renderToCustomContainer(result) {
        // Render to your custom UI
        const container = document.getElementById('my-custom-container');
        container.innerHTML = `
            <h2>Summary</h2>
            <p>${result.summary}</p>
            <h2>Key Points</h2>
            <ul>${result.keyPoints.map(p => `<li>${p}</li>`).join('')}</ul>
            <h2>Explanation</h2>
            <p>${result.explanation}</p>
        `;
    }
    
    showCustomError(message) {
        console.error('Error:', message);
    }
}


// ═══════════════════════════════════════════════════════════════
// Example 7: Text-to-Speech Control
// ═══════════════════════════════════════════════════════════════

function textToSpeechExample() {
    const service = new SimplifyService();
    
    // Start speaking
    const text = "This is a simplified explanation of the webpage content.";
    service.speakText(text);
    
    // Stop speaking (e.g., on button click)
    setTimeout(() => {
        service.stopSpeaking();
    }, 5000);
}


// ═══════════════════════════════════════════════════════════════
// Example 8: Content Extraction Only
// ═══════════════════════════════════════════════════════════════

async function extractContentOnly() {
    const service = new SimplifyService();
    
    try {
        const content = await service.extractPageContent();
        
        console.log('Page Title:', content.title);
        console.log('Page URL:', content.url);
        console.log('Content Length:', content.text.length);
        console.log('First 200 chars:', content.text.substring(0, 200));
        
        return content;
    } catch (error) {
        console.error('Extraction failed:', error);
    }
}


// ═══════════════════════════════════════════════════════════════
// Example 9: Batch Processing Multiple Tabs
// ═══════════════════════════════════════════════════════════════

async function simplifyMultipleTabs() {
    const service = new SimplifyService();
    const apiKey = 'YOUR_API_KEY';
    
    // Get all tabs
    const tabs = await chrome.tabs.query({});
    
    const results = [];
    
    for (const tab of tabs) {
        try {
            // Switch to tab
            await chrome.tabs.update(tab.id, { active: true });
            
            // Extract and simplify
            const content = await service.extractPageContent();
            const result = await service.simplifyWithGemini(apiKey, content, 'basic');
            
            results.push({
                tabId: tab.id,
                title: tab.title,
                result: result
            });
            
        } catch (error) {
            console.error(`Failed for tab ${tab.id}:`, error);
        }
    }
    
    return results;
}


// ═══════════════════════════════════════════════════════════════
// Example 10: Integration with Existing Chat System
// ═══════════════════════════════════════════════════════════════

async function integrateWithChat() {
    const service = new SimplifyService();
    const apiKey = 'YOUR_API_KEY';
    
    // Extract content
    const content = await service.extractPageContent();
    
    // Simplify
    const result = await service.simplifyWithGemini(apiKey, content, 'basic');
    
    // Add to chat container (existing pattern from main.js)
    const chatContainer = document.getElementById('chat-container');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'assistant-msg';
    messageDiv.innerHTML = `
        <strong>📌 Summary:</strong><br>
        ${result.summary}<br><br>
        <strong>🔹 Key Points:</strong><br>
        ${result.keyPoints.map(p => `• ${p}`).join('<br>')}<br><br>
        <strong>🧩 Explanation:</strong><br>
        ${result.explanation}
    `;
    
    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}


// Export for use in other modules
export {
    simplifyCurrentPageProgrammatically,
    simplifyCustomContent,
    compareSimplificationLevels,
    robustSimplification,
    CustomSimplifyUI,
    textToSpeechExample,
    extractContentOnly,
    simplifyMultipleTabs,
    integrateWithChat
};
