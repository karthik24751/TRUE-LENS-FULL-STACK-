// TrueLens Browser Extension Popup Script

document.addEventListener('DOMContentLoaded', function() {
  const openDashboardBtn = document.getElementById('openDashboard');
  
  if (openDashboardBtn) {
    openDashboardBtn.addEventListener('click', function() {
      if (chrome && chrome.runtime) {
        chrome.runtime.sendMessage({action: 'openDashboard'});
        window.close();
      }
    });
  }
  
  // Update stats from storage if available
  if (chrome && chrome.storage) {
    chrome.storage.local.get(['trueLensStats'], function(result) {
      if (result && result.trueLensStats) {
        const stats = result.trueLensStats;
        console.log('TrueLens Stats:', stats);
      }
    });
  }
});
