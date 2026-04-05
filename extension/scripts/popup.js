// PhishGuard Popup logic

document.addEventListener('DOMContentLoaded', () => {
  const scanningState = document.getElementById('scanning-state');
  const resultState = document.getElementById('result-state');
  const scanBtn = document.getElementById('scan-btn');
  const riskLevel = document.getElementById('risk-level');
  const riskScoreText = document.getElementById('risk-score');
  const pageUrlText = document.getElementById('page-url');
  const reasonsList = document.getElementById('reasons-list');
  const detailsGrid = document.getElementById('details-grid');
  const analysisCard = document.getElementById('analysis-card');

  const updateUI = (result) => {
    scanningState.classList.add('hidden');
    resultState.classList.remove('hidden');

    pageUrlText.textContent = result.url;
    riskLevel.textContent = result.riskLevel.toUpperCase();
    riskScoreText.textContent = `${result.riskScore}/100`;

    analysisCard.className = `analysis-card ${result.riskLevel}`;
    reasonsList.innerHTML = '';
    detailsGrid.innerHTML = '';

    result.reasons.forEach(reason => {
      const div = document.createElement('div');
      div.className = 'reason-item';
      div.textContent = reason;
      reasonsList.appendChild(div);
    });

    result.details.forEach(detail => {
      const div = document.createElement('div');
      div.className = 'detail-item';
      div.innerHTML = `
        <span class="detail-label">${detail.label}</span>
        <span class="detail-status status-${detail.status}">${detail.description}</span>
      `;
      detailsGrid.appendChild(div);
    });
  };

  const performScan = (forceRescan = false) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      const cacheKey = `result_${tab.id}`;

      // Try reading cached result from background worker first
      if (!forceRescan) {
        chrome.storage.local.get(cacheKey, (data) => {
          if (data[cacheKey]) {
            // Instant display from cache — no delay
            updateUI(data[cacheKey]);
          } else {
            // No cache yet, analyze now
            setTimeout(() => updateUI(analyzeUrl(tab.url)), 800);
          }
        });
      } else {
        // Manual rescan requested
        scanningState.classList.remove('hidden');
        resultState.classList.add('hidden');
        setTimeout(() => {
          const result = analyzeUrl(tab.url);
          chrome.storage.local.set({ [cacheKey]: result });
          updateUI(result);
        }, 800);
      }
    });
  };

  scanBtn.addEventListener('click', () => performScan(true));

  // Auto-run on popup open
  performScan();
});
