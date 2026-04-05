// PhishGuard Content Script - Auto-runs on every page

(function () {
  'use strict';

  const currentUrl = window.location.href;
  if (!currentUrl.startsWith('http')) return;

  // Analyze immediately using the injected detector
  const result = analyzeUrl(currentUrl);

  // Only show a banner for suspicious or dangerous sites
  if (result.riskLevel === 'safe') return;

  // Prevent duplicate banners
  if (document.getElementById('phishguard-banner')) return;

  const isDangerous = result.riskLevel === 'dangerous';
  const bannerColor = isDangerous ? '#ef4444' : '#f59e0b';
  const bannerBg = isDangerous ? '#1a0505' : '#1a1205';
  const emoji = isDangerous ? '🚨' : '⚠️';
  const label = isDangerous ? 'DANGEROUS SITE' : 'SUSPICIOUS SITE';
  const topReason = result.reasons[0] || 'Potential phishing threat detected';

  const banner = document.createElement('div');
  banner.id = 'phishguard-banner';
  banner.style.cssText = `
    all: initial;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 2147483647;
    background: ${bannerBg};
    border-bottom: 2px solid ${bannerColor};
    padding: 10px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 13px;
    color: #f8fafc;
    box-shadow: 0 2px 16px rgba(0,0,0,0.6);
  `;

  banner.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;">
      <span style="font-size:16px;">${emoji}</span>
      <div>
        <strong style="color:${bannerColor};font-size:12px;letter-spacing:0.05em;">${label}</strong>
        <span style="color:#cbd5e1;font-size:12px;margin-left:8px;">${topReason}</span>
        <span style="background:${bannerColor}22;color:${bannerColor};border:1px solid ${bannerColor}44;border-radius:4px;padding:1px 6px;font-size:11px;font-weight:700;margin-left:8px;">Score: ${result.riskScore}/100</span>
      </div>
    </div>
    <button id="phishguard-close" style="
      background:none;border:none;color:#94a3b8;font-size:18px;cursor:pointer;
      padding:4px 8px;line-height:1;border-radius:4px;
    " title="Dismiss">✕</button>
  `;

  document.documentElement.prepend(banner);

  document.getElementById('phishguard-close').addEventListener('click', () => {
    banner.remove();
  });
})();
