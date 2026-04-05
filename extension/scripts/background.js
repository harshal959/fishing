// PhishGuard Background Service Worker
importScripts('detector.js');

chrome.runtime.onInstalled.addListener(() => {
  console.log('PhishGuard installed and running.');
  chrome.action.setBadgeText({ text: '...' });
  chrome.action.setBadgeBackgroundColor({ color: '#64748b' });
});

// Auto-analyze every tab load and update badge
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url && (tab.url.startsWith('http://') || tab.url.startsWith('https://'))) {
    const result = analyzeUrl(tab.url);
    
    let badgeText, badgeColor;
    if (result.riskLevel === 'dangerous') {
      badgeText = '⚠';
      badgeColor = '#ef4444'; // red
    } else if (result.riskLevel === 'suspicious') {
      badgeText = '!';
      badgeColor = '#f59e0b'; // yellow
    } else {
      badgeText = '✓';
      badgeColor = '#10b981'; // green
    }

    chrome.action.setBadgeText({ text: badgeText, tabId });
    chrome.action.setBadgeBackgroundColor({ color: badgeColor, tabId });

    // Store result so popup can read it instantly without re-analyzing
    chrome.storage.local.set({ [`result_${tabId}`]: result });
  }
});

// Clear stored result when tab is closed
chrome.tabs.onRemoved.addListener((tabId) => {
  chrome.storage.local.remove(`result_${tabId}`);
});
