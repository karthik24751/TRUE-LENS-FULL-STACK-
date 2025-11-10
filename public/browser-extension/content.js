// TrueLens Browser Extension Content Script

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "analyzeMedia") {
    analyzeMedia(request.mediaUrl, request.mediaType);
  }
});

// Function to analyze media
async function analyzeMedia(mediaUrl, mediaType) {
  // Show loading indicator
  showLoadingIndicator();
  
  try {
    // Simulate analysis with mock data for demo
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API delay
    
    // Generate mock results based on random analysis
    const confidence = Math.floor(Math.random() * 30) + 70; // 70-99% confidence
    const isDeepfake = Math.random() > 0.7; // 30% chance of being deepfake
    
    const result = {
      prediction: isDeepfake ? 'deepfake' : 'authentic',
      confidence: confidence,
      mediaUrl: mediaUrl,
      analysisTime: new Date().toISOString()
    };
    
    // Show results
    showResults(result);
    
  } catch (error) {
    console.error('TrueLens Analysis Error:', error);
    showError('Failed to analyze media. Please try again.');
  } finally {
    hideLoadingIndicator();
  }
}

// Show loading indicator
function showLoadingIndicator() {
  const loader = document.createElement('div');
  loader.id = 'truelens-loader';
  loader.innerHTML = `
    <div style="
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #3b82f6, #8b5cf6);
      color: white;
      padding: 15px 20px;
      border-radius: 10px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      z-index: 10000;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex;
      align-items: center;
      gap: 10px;
    ">
      <div style="
        width: 20px;
        height: 20px;
        border: 2px solid rgba(255,255,255,0.3);
        border-top: 2px solid white;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      "></div>
      <span>Analyzing with TrueLens...</span>
    </div>
    <style>
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    </style>
  `;
  document.body.appendChild(loader);
}

// Hide loading indicator
function hideLoadingIndicator() {
  const loader = document.getElementById('truelens-loader');
  if (loader) {
    loader.remove();
  }
}

// Show analysis results
function showResults(result) {
  const resultDiv = document.createElement('div');
  resultDiv.id = 'truelens-result';
  
  const isAuthentic = result.confidence > 70 && result.prediction === 'authentic';
  const bgColor = isAuthentic ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #ef4444, #dc2626)';
  const icon = isAuthentic ? '✓' : '⚠';
  
  resultDiv.innerHTML = `
    <div style="
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${bgColor};
      color: white;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 15px 35px rgba(0,0,0,0.3);
      z-index: 10000;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      max-width: 300px;
      cursor: pointer;
    " onclick="this.parentElement.remove()">
      <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
        <span style="font-size: 24px;">${icon}</span>
        <strong>TrueLens Analysis</strong>
      </div>
      <div style="margin-bottom: 8px;">
        <strong>Result:</strong> ${result.prediction || 'Unknown'}
      </div>
      <div style="margin-bottom: 8px;">
        <strong>Confidence:</strong> ${result.confidence || 0}%
      </div>
      <div style="font-size: 12px; opacity: 0.9;">
        Click to dismiss • View full report in dashboard
      </div>
    </div>
  `;
  
  document.body.appendChild(resultDiv);
  
  // Auto-remove after 8 seconds
  setTimeout(() => {
    if (document.getElementById('truelens-result')) {
      resultDiv.remove();
    }
  }, 8000);
}

// Show error message
function showError(message) {
  const errorDiv = document.createElement('div');
  errorDiv.innerHTML = `
    <div style="
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: white;
      padding: 15px 20px;
      border-radius: 10px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      z-index: 10000;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      cursor: pointer;
    " onclick="this.parentElement.remove()">
      <strong>⚠ TrueLens Error</strong><br>
      ${message}
    </div>
  `;
  
  document.body.appendChild(errorDiv);
  
  setTimeout(() => {
    errorDiv.remove();
  }, 5000);
}
