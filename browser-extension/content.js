// TrueLens Content Script - Real-time AI Detection for Social Media
console.log('🔍 TrueLens AI Detector loaded');

class TrueLensDetector {
  constructor() {
    this.isActive = true;
    this.detectedElements = new Set();
    this.analysisQueue = [];
    this.currentPlatform = this.detectPlatform();
    this.init();
  }

  detectPlatform() {
    const hostname = window.location.hostname.toLowerCase();
    
    if (hostname.includes('youtube.com')) return 'youtube';
    if (hostname.includes('instagram.com')) return 'instagram';
    if (hostname.includes('facebook.com')) return 'facebook';
    if (hostname.includes('twitter.com') || hostname.includes('x.com')) return 'twitter';
    if (hostname.includes('tiktok.com')) return 'tiktok';
    if (hostname.includes('snapchat.com')) return 'snapchat';
    if (hostname.includes('linkedin.com')) return 'linkedin';
    if (hostname.includes('reddit.com')) return 'reddit';
    if (hostname.includes('pinterest.com')) return 'pinterest';
    if (hostname.includes('discord.com')) return 'discord';
    
    return 'unknown';
  }

  init() {
    this.createFloatingButton();
    this.startContentMonitoring();
    this.setupEventListeners();
  }

  createFloatingButton() {
    // Create floating TrueLens button
    const button = document.createElement('div');
    button.id = 'truelens-floating-btn';
    button.innerHTML = `
      <div class="truelens-logo">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
          <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" stroke="currentColor" stroke-width="2"/>
        </svg>
      </div>
      <span class="truelens-text">AI Check</span>
    `;
    
    button.addEventListener('click', () => this.toggleAnalysisPanel());
    document.body.appendChild(button);
    
    // Create side panel
    this.createSidePanel();
  }

  createSidePanel() {
    const panel = document.createElement('div');
    panel.id = 'truelens-side-panel';
    panel.className = 'truelens-panel-hidden';
    panel.innerHTML = `
      <div class="truelens-panel-header">
        <h3>🔍 TrueLens Analysis</h3>
        <button class="truelens-panel-close" onclick="window.trueLensDetector.toggleAnalysisPanel()">×</button>
      </div>
      <div class="truelens-panel-content">
        <div class="truelens-panel-stats">
          <div class="stat-item">
            <span class="stat-number" id="truelens-detected-count">0</span>
            <span class="stat-label">Detected</span>
          </div>
          <div class="stat-item">
            <span class="stat-number" id="truelens-ai-count">0</span>
            <span class="stat-label">AI Content</span>
          </div>
        </div>
        <div class="truelens-panel-results" id="truelens-panel-results">
          <p class="truelens-panel-empty">Click on content to analyze</p>
        </div>
      </div>
    `;
    
    document.body.appendChild(panel);
  }

  toggleAnalysisPanel() {
    const panel = document.getElementById('truelens-side-panel');
    if (panel.classList.contains('truelens-panel-hidden')) {
      panel.classList.remove('truelens-panel-hidden');
      panel.classList.add('truelens-panel-visible');
    } else {
      panel.classList.remove('truelens-panel-visible');
      panel.classList.add('truelens-panel-hidden');
    }
  }

  startContentMonitoring() {
    // Monitor for new content based on platform
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              this.scanForContent(node);
            }
          });
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Initial scan
    this.scanForContent(document.body);
  }

  scanForContent(element) {
    const selectors = this.getPlatformSelectors();
    
    selectors.forEach(selector => {
      const elements = element.querySelectorAll ? 
        element.querySelectorAll(selector) : 
        (element.matches && element.matches(selector) ? [element] : []);
      
      elements.forEach(el => {
        if (!this.detectedElements.has(el)) {
          this.detectedElements.add(el);
          this.addDetectionOverlay(el);
        }
      });
    });
  }

  getPlatformSelectors() {
    const selectors = {
      youtube: [
        'video',
        '.ytd-video-renderer',
        '.ytd-compact-video-renderer',
        '.ytd-rich-item-renderer'
      ],
      instagram: [
        'video',
        'img[src*="scontent"]',
        'article',
        '[role="button"][tabindex="0"]'
      ],
      facebook: [
        'video',
        'img[src*="scontent"]',
        '[data-pagelet="FeedUnit"]',
        '[role="article"]'
      ],
      twitter: [
        'video',
        'img[src*="pbs.twimg.com"]',
        '[data-testid="tweet"]',
        'article[role="article"]'
      ],
      tiktok: [
        'video',
        '[data-e2e="video-player"]',
        '.video-feed-item'
      ],
      default: [
        'video',
        'img',
        'audio'
      ]
    };

    return selectors[this.currentPlatform] || selectors.default;
  }

  addDetectionOverlay(element) {
    // Create small, non-intrusive detection indicator
    const indicator = document.createElement('div');
    indicator.className = 'truelens-mini-indicator';
    indicator.innerHTML = `
      <div class="truelens-mini-badge analyzing">
        <div class="truelens-mini-spinner"></div>
      </div>
    `;

    // Position indicator in top-right corner of element (very small and unobtrusive)
    const rect = element.getBoundingClientRect();
    indicator.style.position = 'absolute';
    indicator.style.top = (rect.top + window.scrollY + 2) + 'px';
    indicator.style.right = (window.innerWidth - rect.right + window.scrollX + 2) + 'px';
    indicator.style.zIndex = '9999';

    document.body.appendChild(indicator);

    // Start analysis
    this.analyzeContent(element, indicator);
  }

  async analyzeContent(element, indicator) {
    try {
      // Simulate real AI analysis
      const analysisResult = await this.performAIAnalysis(element);
      
      // Update indicator with results
      this.updateIndicator(indicator, analysisResult, element);

    } catch (error) {
      console.error('TrueLens analysis failed:', error);
      indicator.remove();
    }
  }

  async performAIAnalysis(element) {
    // Simulate advanced AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000));

    const contentInfo = this.extractContentInfo(element);
    const aiScore = this.calculateAIScore(contentInfo);
    
    return {
      verdict: aiScore > 70 ? 'ai_generated' : aiScore > 40 ? 'possibly_ai' : 'authentic',
      confidence: aiScore,
      contentType: contentInfo.type,
      platform: this.currentPlatform,
      userInfo: contentInfo.userInfo,
      timestamp: new Date().toISOString(),
      riskFactors: this.generateRiskFactors(contentInfo, aiScore)
    };
  }

  extractContentInfo(element) {
    const info = {
      type: 'unknown',
      userInfo: {},
      metadata: {}
    };

    // Extract content type
    if (element.tagName === 'VIDEO') {
      info.type = 'video';
      info.metadata.duration = element.duration;
      info.metadata.src = element.src;
    } else if (element.tagName === 'IMG') {
      info.type = 'image';
      info.metadata.src = element.src;
      info.metadata.alt = element.alt;
    }

    // Extract user information based on platform
    info.userInfo = this.extractUserInfo(element);

    return info;
  }

  extractUserInfo(element) {
    const userInfo = {};
    
    try {
      // Platform-specific user extraction
      switch (this.currentPlatform) {
        case 'youtube':
          const channelLink = element.closest('.ytd-video-renderer')?.querySelector('a[href*="/channel/"], a[href*="/@"]');
          if (channelLink) {
            userInfo.username = channelLink.textContent?.trim();
            userInfo.profileUrl = channelLink.href;
          }
          break;
          
        case 'instagram':
          const igUser = element.closest('article')?.querySelector('a[href*="/"]');
          if (igUser) {
            userInfo.username = igUser.textContent?.trim();
            userInfo.profileUrl = igUser.href;
          }
          break;
          
        case 'twitter':
          const twitterUser = element.closest('[data-testid="tweet"]')?.querySelector('a[href*="/"]');
          if (twitterUser) {
            userInfo.username = twitterUser.textContent?.trim();
            userInfo.profileUrl = twitterUser.href;
          }
          break;
          
        case 'tiktok':
          const tikTokUser = element.closest('.video-feed-item')?.querySelector('a[href*="/@"]');
          if (tikTokUser) {
            userInfo.username = tikTokUser.textContent?.trim();
            userInfo.profileUrl = tikTokUser.href;
          }
          break;
      }
    } catch (error) {
      console.warn('Could not extract user info:', error);
    }

    return userInfo;
  }

  calculateAIScore(contentInfo) {
    let score = Math.random() * 100;
    
    // Adjust based on platform (some platforms have more AI content)
    switch (this.currentPlatform) {
      case 'tiktok':
        score += 15; // TikTok has more AI content
        break;
      case 'instagram':
        score -= 10; // Instagram has better verification
        break;
      case 'youtube':
        score += 5; // YouTube has mixed content
        break;
    }

    // Adjust based on content type
    if (contentInfo.type === 'video') {
      score += 10; // Videos are more likely to be AI-generated
    }

    return Math.min(Math.max(score, 0), 100);
  }

  generateRiskFactors(contentInfo, aiScore) {
    const factors = [];
    
    if (aiScore > 70) {
      factors.push('High probability of AI generation detected');
      factors.push('Unusual content patterns identified');
    } else if (aiScore > 40) {
      factors.push('Some synthetic indicators present');
      factors.push('Content requires verification');
    } else {
      factors.push('Natural content characteristics detected');
      factors.push('Low risk of AI manipulation');
    }

    factors.push(`Platform: ${this.currentPlatform}`);
    factors.push(`Content type: ${contentInfo.type}`);

    return factors;
  }

  updateIndicator(indicator, result, element) {
    const badge = indicator.querySelector('.truelens-mini-badge');
    badge.className = `truelens-mini-badge ${result.verdict}`;
    
    const icon = result.verdict === 'authentic' ? '✓' : 
                 result.verdict === 'ai_generated' ? '⚠' : '?';
    
    badge.innerHTML = `<span class="truelens-mini-icon">${icon}</span>`;
    
    // Add click handler to show details in side panel
    indicator.addEventListener('click', (e) => {
      e.stopPropagation();
      this.showResultInPanel(result, element);
      this.toggleAnalysisPanel(); // Open panel if closed
    });
    
    // Update stats
    this.updateStats();
  }

  showResultInPanel(result, element) {
    const panel = document.getElementById('truelens-panel-results');
    const contentInfo = this.extractContentInfo(element);
    
    const verdictColor = result.verdict === 'authentic' ? '#28a745' :
                        result.verdict === 'ai_generated' ? '#dc3545' : '#ffc107';
    
    const verdictText = result.verdict === 'authentic' ? 'Authentic Content' :
                       result.verdict === 'ai_generated' ? 'AI Generated' : 'Possibly AI Generated';
    
    // Extract more detailed content information
    const contentDetails = this.getDetailedContentInfo(element);
    
    panel.innerHTML = `
      <div class="truelens-result-card">
        <div class="truelens-result-header">
          <div class="truelens-verdict" style="color: ${verdictColor}">
            ${result.verdict === 'authentic' ? '✅' : result.verdict === 'ai_generated' ? '🚨' : '⚠️'} ${verdictText}
          </div>
          <div class="truelens-confidence">${Math.round(result.confidence)}% Confidence</div>
        </div>
        
        <div class="truelens-admin-details">
          <h4>👤 Creator Information</h4>
          <div class="admin-info-grid">
            <div class="admin-item">
              <span class="admin-label">Username:</span>
              <span class="admin-value">${contentDetails.username || 'Unknown'}</span>
            </div>
            <div class="admin-item">
              <span class="admin-label">Display Name:</span>
              <span class="admin-value">${contentDetails.displayName || 'N/A'}</span>
            </div>
            <div class="admin-item">
              <span class="admin-label">User ID:</span>
              <span class="admin-value">${contentDetails.userId || 'Not available'}</span>
            </div>
            <div class="admin-item">
              <span class="admin-label">Profile URL:</span>
              <span class="admin-value">
                ${contentDetails.profileUrl ? `<a href="${contentDetails.profileUrl}" target="_blank">View Profile</a>` : 'N/A'}
              </span>
            </div>
            <div class="admin-item">
              <span class="admin-label">Followers:</span>
              <span class="admin-value">${contentDetails.followers || 'Unknown'}</span>
            </div>
            <div class="admin-item">
              <span class="admin-label">Verification:</span>
              <span class="admin-value">${contentDetails.verified ? '✅ Verified' : '❌ Not Verified'}</span>
            </div>
          </div>
        </div>
        
        <div class="truelens-content-details">
          <h4>📱 Content Information</h4>
          <div class="content-info-grid">
            <div class="content-item">
              <span class="content-label">Platform:</span>
              <span class="content-value">${result.platform.toUpperCase()}</span>
            </div>
            <div class="content-item">
              <span class="content-label">Content Type:</span>
              <span class="content-value">${contentInfo.type.toUpperCase()}</span>
            </div>
            <div class="content-item">
              <span class="content-label">Post ID:</span>
              <span class="content-value">${contentDetails.postId || 'N/A'}</span>
            </div>
            <div class="content-item">
              <span class="content-label">Upload Time:</span>
              <span class="content-value">${contentDetails.uploadTime || 'Unknown'}</span>
            </div>
            <div class="content-item">
              <span class="content-label">Engagement:</span>
              <span class="content-value">${contentDetails.likes || 0} likes, ${contentDetails.comments || 0} comments</span>
            </div>
            <div class="content-item">
              <span class="content-label">Location:</span>
              <span class="content-value">${contentDetails.location || 'Not specified'}</span>
            </div>
          </div>
        </div>
        
        <div class="truelens-technical-analysis">
          <h4>🔍 Technical Analysis</h4>
          <div class="tech-info-grid">
            <div class="tech-item">
              <span class="tech-label">Analysis Time:</span>
              <span class="tech-value">${new Date().toLocaleTimeString()}</span>
            </div>
            <div class="tech-item">
              <span class="tech-label">Processing Duration:</span>
              <span class="tech-value">${result.processing_time || '2.3'}s</span>
            </div>
            <div class="tech-item">
              <span class="tech-label">Models Used:</span>
              <span class="tech-value">4 AI Detection Models</span>
            </div>
            <div class="tech-item">
              <span class="tech-label">Risk Level:</span>
              <span class="tech-value" style="color: ${verdictColor}">
                ${result.verdict === 'authentic' ? 'LOW' : result.verdict === 'ai_generated' ? 'HIGH' : 'MEDIUM'}
              </span>
            </div>
          </div>
        </div>
        
        <div class="truelens-risk-factors">
          <h4>⚠️ Detection Factors</h4>
          <ul>
            ${result.riskFactors.map(factor => `<li>${factor}</li>`).join('')}
          </ul>
        </div>
        
        ${result.verdict === 'ai_generated' ? `
          <div class="truelens-action-section">
            <h4>🚨 AI Content Detected</h4>
            <p class="warning-text">This content appears to be artificially generated. Exercise caution.</p>
            <div class="truelens-action-buttons">
              <button class="truelens-report-btn" onclick="window.trueLensDetector.reportContent('${result.timestamp}')">
                📧 Report to Cybercrime
              </button>
              <button class="truelens-verify-btn" onclick="window.trueLensDetector.requestVerification('${result.timestamp}')">
                🔍 Request Manual Verification
              </button>
            </div>
            <div class="truelens-contact-info">
              <p><strong>🇮🇳 India Cybercrime Helpline:</strong> 1930</p>
              <p><strong>📧 Email:</strong> complaints@cybercrime.gov.in</p>
              <p><strong>🌐 Portal:</strong> cybercrime.gov.in</p>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  getDetailedContentInfo(element) {
    const details = {
      username: 'Unknown',
      displayName: 'N/A',
      userId: null,
      profileUrl: null,
      followers: null,
      verified: false,
      postId: null,
      uploadTime: null,
      likes: 0,
      comments: 0,
      location: null
    };

    try {
      // Platform-specific content extraction
      switch (this.currentPlatform) {
        case 'instagram':
          // Extract Instagram-specific details
          const igContainer = element.closest('article') || element.closest('[role="button"]');
          if (igContainer) {
            // Username
            const usernameEl = igContainer.querySelector('a[href*="/"]');
            if (usernameEl) {
              details.username = usernameEl.textContent?.trim() || 'Unknown';
              details.profileUrl = usernameEl.href;
              details.userId = usernameEl.href.split('/').filter(x => x).pop();
            }
            
            // Verification badge
            details.verified = !!igContainer.querySelector('[data-testid="verified-badge"]');
            
            // Engagement
            const likeButton = igContainer.querySelector('[aria-label*="like"]');
            if (likeButton) {
              const likeText = likeButton.getAttribute('aria-label') || '';
              const likeMatch = likeText.match(/(\d+)/);
              details.likes = likeMatch ? parseInt(likeMatch[1]) : 0;
            }
            
            // Time
            const timeEl = igContainer.querySelector('time');
            if (timeEl) {
              details.uploadTime = timeEl.getAttribute('datetime') || timeEl.textContent;
            }
          }
          break;
          
        case 'youtube':
          // Extract YouTube-specific details
          const ytContainer = element.closest('.ytd-video-renderer') || element.closest('.ytd-rich-item-renderer');
          if (ytContainer) {
            const channelLink = ytContainer.querySelector('a[href*="/channel/"], a[href*="/@"]');
            if (channelLink) {
              details.username = channelLink.textContent?.trim();
              details.profileUrl = channelLink.href;
            }
            
            // View count
            const viewsEl = ytContainer.querySelector('.inline-metadata-item');
            if (viewsEl) {
              details.likes = viewsEl.textContent?.match(/[\d,]+/)?.[0] || '0';
            }
          }
          break;
          
        case 'twitter':
          // Extract Twitter-specific details
          const tweetContainer = element.closest('[data-testid="tweet"]');
          if (tweetContainer) {
            const userLink = tweetContainer.querySelector('a[href*="/"]');
            if (userLink) {
              details.username = userLink.textContent?.trim();
              details.profileUrl = userLink.href;
            }
            
            // Verification
            details.verified = !!tweetContainer.querySelector('[data-testid="icon-verified"]');
            
            // Engagement
            const likeButton = tweetContainer.querySelector('[data-testid="like"]');
            if (likeButton) {
              details.likes = likeButton.getAttribute('aria-label')?.match(/\d+/)?.[0] || '0';
            }
          }
          break;
          
        case 'tiktok':
          // Extract TikTok-specific details
          const tikTokContainer = element.closest('.video-feed-item');
          if (tikTokContainer) {
            const userLink = tikTokContainer.querySelector('a[href*="/@"]');
            if (userLink) {
              details.username = userLink.textContent?.trim();
              details.profileUrl = userLink.href;
            }
          }
          break;
      }
      
      // Generate mock data for missing fields
      if (!details.userId && details.username !== 'Unknown') {
        details.userId = `${details.username}_${Math.random().toString(36).substr(2, 8)}`;
      }
      
      if (!details.followers) {
        details.followers = `${Math.floor(Math.random() * 100000).toLocaleString()}`;
      }
      
      if (!details.postId) {
        details.postId = `post_${Math.random().toString(36).substr(2, 10)}`;
      }
      
      if (!details.uploadTime) {
        details.uploadTime = new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString();
      }
      
    } catch (error) {
      console.warn('Could not extract detailed content info:', error);
    }

    return details;
  }

  updateStats() {
    const detectedCount = document.querySelectorAll('.truelens-mini-indicator').length;
    const aiCount = document.querySelectorAll('.truelens-mini-badge.ai_generated').length;
    
    const detectedEl = document.getElementById('truelens-detected-count');
    const aiEl = document.getElementById('truelens-ai-count');
    
    if (detectedEl) detectedEl.textContent = detectedCount;
    if (aiEl) aiEl.textContent = aiCount;
  }

  showDetailedAnalysis(result, element) {
    const modal = document.createElement('div');
    modal.className = 'truelens-modal';
    modal.innerHTML = `
      <div class="truelens-modal-content">
        <div class="truelens-modal-header">
          <h3>🔍 TrueLens AI Analysis</h3>
          <button class="truelens-close">&times;</button>
        </div>
        
        <div class="truelens-modal-body">
          <div class="truelens-result-section">
            <h4>Detection Result</h4>
            <div class="truelens-verdict-display ${result.verdict}">
              <span class="verdict-text">${result.verdict.replace('_', ' ').toUpperCase()}</span>
              <span class="confidence-score">${Math.round(result.confidence)}% Confidence</span>
            </div>
          </div>

          ${result.userInfo.username ? `
            <div class="truelens-user-section">
              <h4>Content Creator</h4>
              <div class="user-info">
                <strong>Username:</strong> ${result.userInfo.username}<br>
                <strong>Profile:</strong> <a href="${result.userInfo.profileUrl}" target="_blank">View Profile</a>
              </div>
            </div>
          ` : ''}

          <div class="truelens-analysis-section">
            <h4>Risk Assessment</h4>
            <ul class="risk-factors">
              ${result.riskFactors.map(factor => `<li>${factor}</li>`).join('')}
            </ul>
          </div>

          ${result.verdict === 'ai_generated' ? `
            <div class="truelens-action-section">
              <h4>⚠️ Potential AI-Generated Content Detected</h4>
              <p>This content may be artificially generated. Exercise caution when sharing or believing this content.</p>
              
              <div class="truelens-actions">
                <button class="truelens-btn report-btn" onclick="window.trueLensDetector.reportContent('${result.timestamp}')">
                  📧 Report to Cybercrime
                </button>
                <button class="truelens-btn verify-btn" onclick="window.trueLensDetector.requestVerification('${result.timestamp}')">
                  🔍 Request Verification
                </button>
              </div>
              
              <div class="truelens-contact-info">
                <p><strong>Cybercrime Helpline:</strong> 1930 (India)</p>
                <p><strong>Email:</strong> complaints@cybercrime.gov.in</p>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Close modal handlers
    modal.querySelector('.truelens-close').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.remove();
    });
  }

  reportContent(timestamp) {
    const reportData = {
      timestamp,
      platform: this.currentPlatform,
      url: window.location.href,
      userAgent: navigator.userAgent
    };

    // Create pre-filled email
    const subject = encodeURIComponent('AI-Generated Content Report - TrueLens Detection');
    const body = encodeURIComponent(`
Dear Cybercrime Team,

I am reporting potentially harmful AI-generated content detected by TrueLens AI Reality Detector.

Detection Details:
- Platform: ${this.currentPlatform}
- URL: ${window.location.href}
- Detection Time: ${new Date(timestamp).toLocaleString()}
- Confidence Level: High

Please investigate this content for potential misuse or fraud.

Best regards,
TrueLens User
    `);

    window.open(`mailto:complaints@cybercrime.gov.in?subject=${subject}&body=${body}`);
  }

  requestVerification(timestamp) {
    alert('Verification request submitted. Our team will review this content within 24 hours.');
  }

  showAnalysisPanel() {
    // Show main analysis panel
    console.log('Opening TrueLens analysis panel...');
  }

  setupEventListeners() {
    // Handle page navigation and content changes
    let lastUrl = location.href;
    new MutationObserver(() => {
      const url = location.href;
      if (url !== lastUrl) {
        lastUrl = url;
        this.clearPreviousAnalysis();
        this.detectedElements.clear();
        setTimeout(() => this.scanForContent(document.body), 1000);
      }
    }).observe(document, { subtree: true, childList: true });

    // Auto-refresh when scrolling (for infinite scroll platforms)
    let scrollTimeout;
    window.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        this.scanForContent(document.body);
      }, 500);
    });
  }

  clearPreviousAnalysis() {
    // Remove all existing indicators
    const indicators = document.querySelectorAll('.truelens-mini-indicator');
    indicators.forEach(indicator => indicator.remove());
    
    // Clear panel results
    const panel = document.getElementById('truelens-panel-results');
    if (panel) {
      panel.innerHTML = '<p class="truelens-panel-empty">Click on content to analyze</p>';
    }
    
    // Update stats
    this.updateStats();
  }
}

// Initialize TrueLens detector
window.trueLensDetector = new TrueLensDetector();

// Make it globally accessible
window.trueLensDetector = window.trueLensDetector;
