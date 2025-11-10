// TrueLens Browser Extension Background Script

chrome.runtime.onInstalled.addListener(() => {
  // Create context menu for images and videos
  chrome.contextMenus.create({
    id: "analyzeTrueLens",
    title: "Analyze with TrueLens",
    contexts: ["image", "video"]
  });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "analyzeTrueLens") {
    // Send message to content script
    chrome.tabs.sendMessage(tab.id, {
      action: "analyzeMedia",
      mediaUrl: info.srcUrl,
      mediaType: info.mediaType
    });
  }
});

// Handle messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "openDashboard") {
    chrome.tabs.create({
      url: "http://localhost:3000/dashboard"
    });
  }
});
