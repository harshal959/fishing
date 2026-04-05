// PhishGuard Core Detection Logic (Optimized for Chrome Extension)

const SUSPICIOUS_TLDS = [
  ".tk", ".ml", ".ga", ".cf", ".gq", ".xyz", ".top", ".club", ".work",
  ".click", ".link", ".buzz", ".rest", ".surf", ".speed"
];

const TRUSTED_DOMAINS = [
  "google.com", "facebook.com", "amazon.com", "apple.com", "microsoft.com",
  "github.com", "twitter.com", "x.com", "linkedin.com", "youtube.com",
  "wikipedia.org", "reddit.com", "instagram.com", "netflix.com", "paypal.com"
];

const IMPERSONATED_BRANDS = [
  "google", "facebook", "amazon", "apple", "microsoft", "paypal", "netflix",
  "instagram", "whatsapp", "linkedin", "twitter", "dropbox", "chase",
  "wellsfargo", "bankofamerica", "citibank"
];

const SUSPICIOUS_KEYWORDS = [
  "login", "signin", "verify", "account", "update", "secure", "locked",
  "urgent", "alert", "validate", "wallet", "recover", "credential"
];

function normalizeUrl(input) {
  let url = input.trim();
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = `https://${url}`;
  }
  return url;
}

function extractDomain(url) {
  try {
    const parsed = new URL(url);
    return parsed.hostname.toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}

function getBaseDomain(domain) {
  const parts = domain.split(".");
  if (parts.length >= 2) {
    return parts.slice(-2).join(".");
  }
  return domain;
}

function analyzeUrl(input) {
  const url = normalizeUrl(input);
  const domain = extractDomain(url);
  const baseDomain = getBaseDomain(domain);
  const reasons = [];
  const details = [];
  let riskScore = 0;

  // Check if it's a known trusted domain
  if (TRUSTED_DOMAINS.includes(baseDomain)) {
    return {
      url,
      isPhishing: false,
      riskScore: 5,
      riskLevel: "safe",
      reasons: ["Verified trusted domain"],
      details: [{ label: "Domain Trust", status: "safe", description: "Official domain verified" }]
    };
  }

  // 1. IP address in URL
  if (/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(domain)) {
    riskScore += 30;
    reasons.push("Uses raw IP instead of domain name");
    details.push({ label: "IP Address", status: "danger", description: "Raw IP detected" });
  }

  // 2. Suspicious TLD
  if (SUSPICIOUS_TLDS.some(tld => domain.endsWith(tld))) {
    riskScore += 20;
    reasons.push("Uses a suspicious top-level domain");
    details.push({ label: "Domain TLD", status: "warning", description: "Suspicious TLD extension" });
  }

  // 3. Brand Impersonation
  const impersonatedBrand = IMPERSONATED_BRANDS.find(brand => 
    domain.includes(brand) && !TRUSTED_DOMAINS.some(td => td === domain)
  );
  if (impersonatedBrand) {
    riskScore += 25;
    reasons.push(`Possible impersonation of "${impersonatedBrand}"`);
    details.push({ label: "Brand Check", status: "danger", description: "Matches trusted brand keyword" });
  }

  // 4. Excessive Subdomains
  const subdomainCount = domain.split(".").length - 2;
  if (subdomainCount >= 3) {
    riskScore += 15;
    reasons.push("Excessive number of subdomains");
    details.push({ label: "Subdomains", status: "warning", description: `${subdomainCount} subdomains detected` });
  }

  // 5. Homograph Attack (Non-ASCII)
  if (/[^\x00-\x7F]/.test(domain)) {
    riskScore += 25;
    reasons.push("Contains non-ASCII characters (homograph threat)");
    details.push({ label: "Characters", status: "danger", description: "Unicode characters detected" });
  }

  // 6. Suspicious Keywords
  const pathAndQuery = url.replace(/https?:\/\/[^\/]+/, "");
  const kwFound = SUSPICIOUS_KEYWORDS.filter(kw => pathAndQuery.toLowerCase().includes(kw));
  if (kwFound.length >= 2) {
    riskScore += 15;
    reasons.push(`Suspicious keywords: ${kwFound.slice(0, 2).join(", ")}`);
    details.push({ label: "Keywords", status: "warning", description: "Multiple risk keywords found" });
  }

  // 7. Security Protocol
  if (url.startsWith("http://")) {
    riskScore += 15;
    reasons.push("Insecure HTTP protocol used");
    details.push({ label: "SSL Status", status: "warning", description: "No HTTPS encryption" });
  }

  riskScore = Math.min(riskScore, 100);
  let riskLevel = riskScore >= 50 ? "dangerous" : (riskScore >= 25 ? "suspicious" : "safe");

  return {
    url,
    isPhishing: riskScore >= 50,
    riskScore,
    riskLevel,
    reasons: reasons.length ? reasons : ["No immediate threats detected"],
    details: details.slice(0, 4)
  };
}

// Export if in module context, otherwise keep global for extension
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { analyzeUrl };
}
