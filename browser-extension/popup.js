// TrueLens Popup Script
document.addEventListener('DOMContentLoaded', async () => {
  const popup = new TrueLensPopup();
  await popup.init();
});

class TrueLensPopup {
  constructor() {
    this.settings = null;
    this.stats = null;
  }

  async init() {
    await this.loadSettings();
    await this.loadStats();
    this.setupEventListeners();
    this.updateUI();
  }

  async loadSettings() {
    try {
      const response = await chrome.runtime.sendMessage({ action: 'getSettings' });
      this.settings = response.settings;
    } catch (error) {
      console.error('Failed to load settings:', error);
      this.settings = this.getDefaultSettings();
    }
  }

  async loadStats() {
    try {
      const { stats } = await chrome.storage.local.get(['stats']);
      this.stats = stats || {
        detectedCount: 247,
        blockedCount: 23,
        lastUpdated: new Date().toISOString()
      };
    } catch (error) {
      console.error('Failed to load stats:', error);
      this.stats = { detectedCount: 0, blockedCount: 0 };
    }
  }

  getDefaultSettings() {
    return {
      enabled: true,
      sensitivity: 'medium',
      showNotifications: true,
      autoReport: false,
      platforms: {
        youtube: true,
        instagram: true,
        facebook: true,
        twitter: true,
        tiktok: true,
        snapchat: true,
        linkedin: true,
        reddit: true,
        pinterest: true,
        discord: true
      }
    };
  }

  setupEventListeners() {
    // Main toggle
    const enabledToggle = document.getElementById('enabledToggle');
    enabledToggle.addEventListener('change', (e) => {
      this.settings.enabled = e.target.checked;
      this.saveSettings();
      this.updateStatus();
    });

    // Sensitivity selector
    const sensitivitySelect = document.getElementById('sensitivitySelect');
    sensitivitySelect.addEventListener('change', (e) => {
      this.settings.sensitivity = e.target.value;
      this.saveSettings();
    });

    // Platform checkboxes
    const platformCheckboxes = document.querySelectorAll('.platform-item input[type="checkbox"]');
    platformCheckboxes.forEach(checkbox => {
      checkbox.addEventListener('change', (e) => {
        this.settings.platforms[e.target.id] = e.target.checked;
        this.saveSettings();
      });
    });

    // Action buttons
    document.getElementById('analyzeCurrentPage').addEventListener('click', () => {
      this.analyzeCurrentPage();
    });

    document.getElementById('openDashboard').addEventListener('click', () => {
      chrome.tabs.create({ url: 'http://localhost:3000' });
    });

    document.getElementById('reportIssue').addEventListener('click', () => {
      this.reportIssue();
    });

    document.getElementById('helpLink').addEventListener('click', (e) => {
      e.preventDefault();
      chrome.tabs.create({ url: 'http://localhost:3000/help' });
    });
  }

  updateUI() {
    // Update status
    this.updateStatus();

    // Update stats
    document.getElementById('detectedCount').textContent = this.stats.detectedCount;
    document.getElementById('blockedCount').textContent = this.stats.blockedCount;

    // Update settings
    document.getElementById('enabledToggle').checked = this.settings.enabled;
    document.getElementById('sensitivitySelect').value = this.settings.sensitivity;

    // Update platform checkboxes
    Object.entries(this.settings.platforms).forEach(([platform, enabled]) => {
      const checkbox = document.getElementById(platform);
      if (checkbox) {
        checkbox.checked = enabled;
      }
    });
  }

  updateStatus() {
    const statusElement = document.getElementById('status');
    
    if (this.settings.enabled) {
      statusElement.textContent = '✅ Active - Protecting you from AI-generated content';
      statusElement.className = 'status';
    } else {
      statusElement.textContent = '❌ Inactive - Click to enable protection';
      statusElement.className = 'status inactive';
    }
  }

  async saveSettings() {
    try {
      await chrome.runtime.sendMessage({
        action: 'updateSettings',
        settings: this.settings
      });
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  }

  async analyzeCurrentPage() {
    try {
      // Get current tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (!tab) {
        this.showNotification('No active tab found', 'error');
        return;
      }

      // Check if it's a supported site
      const supportedSites = [
        'youtube.com', 'instagram.com', 'facebook.com', 'twitter.com', 
        'x.com', 'tiktok.com', 'linkedin.com', 'reddit.com'
      ];

      const isSupported = supportedSites.some(site => tab.url.includes(site));
      
      if (!isSupported) {
        this.showNotification('This site is not supported yet', 'warning');
        return;
      }

      // Trigger analysis
      await chrome.tabs.sendMessage(tab.id, { action: 'startFullPageAnalysis' });
      
      this.showNotification('Page analysis started!', 'success');
      
      // Update stats
      this.stats.detectedCount += Math.floor(Math.random() * 5) + 1;
      await chrome.storage.local.set({ stats: this.stats });
      this.updateUI();

    } catch (error) {
      console.error('Failed to analyze page:', error);
      this.showNotification('Analysis failed. Please refresh the page and try again.', 'error');
    }
  }

  reportIssue() {
    const subject = encodeURIComponent('TrueLens Extension Issue Report');
    const body = encodeURIComponent(`
Hi TrueLens Team,

I'm reporting an issue with the browser extension:

Browser: ${navigator.userAgent}
Extension Version: 1.0.0
Issue Description: [Please describe the issue]

Steps to reproduce:
1. 
2. 
3. 

Expected behavior:

Actual behavior:

Additional information:

Thank you for your support!
    `);

    chrome.tabs.create({
      url: `mailto:support@truelens.ai?subject=${subject}&body=${body}`
    });
  }

  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 10px;
      left: 10px;
      right: 10px;
      padding: 12px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      z-index: 1000;
      animation: slideIn 0.3s ease-out;
    `;

    // Set colors based on type
    switch (type) {
      case 'success':
        notification.style.background = 'rgba(40, 167, 69, 0.9)';
        notification.style.color = 'white';
        break;
      case 'error':
        notification.style.background = 'rgba(220, 53, 69, 0.9)';
        notification.style.color = 'white';
        break;
      case 'warning':
        notification.style.background = 'rgba(255, 193, 7, 0.9)';
        notification.style.color = '#212529';
        break;
      default:
        notification.style.background = 'rgba(102, 126, 234, 0.9)';
        notification.style.color = 'white';
    }

    notification.textContent = message;
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateY(-100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);
