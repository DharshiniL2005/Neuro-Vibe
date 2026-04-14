/**
 * Layer 4: UI Layer - Simplify Page UI Controller
 * Manages the simplification feature UI and user interactions
 */

export class SimplifyUI {
    constructor(simplifyService) {
        this.service = simplifyService;
        this.container = null;
        this.currentLevel = 'basic';
        this.isSpeaking = false;
        this.init();
    }

    init() {
        this.createUI();
        this.attachEventListeners();
    }

    createUI() {
        // Find insertion point (after setup-card)
        const setupCard = document.querySelector('.setup-card');
        if (!setupCard) {
            console.error('[SimplifyUI] Setup card not found');
            return;
        }

        // Create simplify section
        this.container = document.createElement('div');
        this.container.className = 'simplify-section';
        this.container.innerHTML = `
            <div class="simplify-card">
                <div class="simplify-header">
                    <button id="simplify-btn" class="simplify-trigger-btn">
                        <span class="btn-icon">🧠</span>
                        <span class="btn-text">Simplify This Page</span>
                    </button>
                    <div class="simplify-level-toggle">
                        <button id="level-basic" class="level-btn active" data-level="basic">Basic</button>
                        <button id="level-simple" class="level-btn" data-level="simple">Very Simple</button>
                    </div>
                </div>
                
                <div id="simplify-loading" class="simplify-loading" style="display: none;">
                    <div class="spinner"></div>
                    <span>Analyzing page content...</span>
                </div>
                
                <div id="simplify-error" class="simplify-error" style="display: none;"></div>
                
                <div id="simplify-output" class="simplify-output" style="display: none;">
                    <div class="output-section summary-section">
                        <div class="section-header">
                            <span class="section-icon">📌</span>
                            <h3>Summary</h3>
                        </div>
                        <p id="summary-text" class="section-content"></p>
                    </div>
                    
                    <div class="output-section keypoints-section">
                        <div class="section-header">
                            <span class="section-icon">🔹</span>
                            <h3>Key Points</h3>
                        </div>
                        <ul id="keypoints-list" class="keypoints-list"></ul>
                    </div>
                    
                    <div class="output-section explanation-section">
                        <div class="section-header">
                            <span class="section-icon">🧩</span>
                            <h3>Simplified Explanation</h3>
                        </div>
                        <div id="explanation-text" class="section-content"></div>
                    </div>
                    
                    <div class="output-actions">
                        <button id="speak-btn" class="action-btn speak-btn">
                            <span>🔊</span> Read Aloud
                        </button>
                        <button id="clear-btn" class="action-btn clear-btn">
                            <span>✕</span> Clear
                        </button>
                    </div>
                </div>
            </div>
        `;

        setupCard.insertAdjacentElement('afterend', this.container);
    }

    attachEventListeners() {
        // Main simplify button
        const simplifyBtn = document.getElementById('simplify-btn');
        simplifyBtn?.addEventListener('click', () => this.handleSimplify());

        // Level toggle buttons
        document.querySelectorAll('.level-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.level-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentLevel = e.target.dataset.level;
            });
        });

        // Action buttons
        document.getElementById('speak-btn')?.addEventListener('click', () => this.handleSpeak());
        document.getElementById('clear-btn')?.addEventListener('click', () => this.handleClear());
    }

    async handleSimplify() {
        // Get API key
        const apiKey = document.getElementById('api-key')?.value.trim();
        if (!apiKey) {
            this.showError('Please enter your Gemini API key first');
            return;
        }

        this.showLoading(true);
        this.hideError();
        this.hideOutput();

        try {
            // Extract page content
            const content = await this.service.extractPageContent();
            
            // Simplify with AI
            const result = await this.service.simplifyWithGemini(apiKey, content, this.currentLevel);
            
            // Display results
            this.displayResults(result);
            
        } catch (err) {
            console.error('[SimplifyUI] Error:', err);
            this.showError(err.message || 'Failed to simplify page. Please try again.');
        } finally {
            this.showLoading(false);
        }
    }

    displayResults(result) {
        // Populate summary
        const summaryEl = document.getElementById('summary-text');
        if (summaryEl) summaryEl.textContent = result.summary || 'No summary available';

        // Populate key points
        const keypointsEl = document.getElementById('keypoints-list');
        if (keypointsEl) {
            keypointsEl.innerHTML = '';
            if (result.keyPoints.length > 0) {
                result.keyPoints.forEach(point => {
                    const li = document.createElement('li');
                    li.textContent = point;
                    keypointsEl.appendChild(li);
                });
            } else {
                keypointsEl.innerHTML = '<li>No key points extracted</li>';
            }
        }

        // Populate explanation
        const explanationEl = document.getElementById('explanation-text');
        if (explanationEl) {
            explanationEl.textContent = result.explanation || 'No explanation available';
        }

        this.showOutput(true);
    }

    handleSpeak() {
        const speakBtn = document.getElementById('speak-btn');
        
        if (this.isSpeaking) {
            // Stop speaking
            this.service.stopSpeaking();
            this.isSpeaking = false;
            speakBtn.innerHTML = '<span>🔊</span> Read Aloud';
            speakBtn.classList.remove('speaking');
        } else {
            // Start speaking
            const summary = document.getElementById('summary-text')?.textContent || '';
            const explanation = document.getElementById('explanation-text')?.textContent || '';
            const fullText = `Summary: ${summary}. Explanation: ${explanation}`;
            
            try {
                this.service.speakText(fullText);
                this.isSpeaking = true;
                speakBtn.innerHTML = '<span>⏸</span> Stop';
                speakBtn.classList.add('speaking');
                
                // Reset button when speech ends
                setTimeout(() => {
                    this.isSpeaking = false;
                    speakBtn.innerHTML = '<span>🔊</span> Read Aloud';
                    speakBtn.classList.remove('speaking');
                }, fullText.length * 50); // Rough estimate
            } catch (err) {
                this.showError('Text-to-speech not available');
            }
        }
    }

    handleClear() {
        this.hideOutput();
        this.service.stopSpeaking();
        this.isSpeaking = false;
        const speakBtn = document.getElementById('speak-btn');
        if (speakBtn) {
            speakBtn.innerHTML = '<span>🔊</span> Read Aloud';
            speakBtn.classList.remove('speaking');
        }
    }

    showLoading(show) {
        const loadingEl = document.getElementById('simplify-loading');
        if (loadingEl) loadingEl.style.display = show ? 'flex' : 'none';
    }

    showOutput(show) {
        const outputEl = document.getElementById('simplify-output');
        if (outputEl) outputEl.style.display = show ? 'block' : 'none';
    }

    hideOutput() {
        this.showOutput(false);
    }

    showError(message) {
        const errorEl = document.getElementById('simplify-error');
        if (errorEl) {
            errorEl.textContent = `⚠️ ${message}`;
            errorEl.style.display = 'block';
        }
    }

    hideError() {
        const errorEl = document.getElementById('simplify-error');
        if (errorEl) errorEl.style.display = 'none';
    }
}
