// Anti-Bot & Scraper Shield Architecture
// Blocks malicious automated scrapers and bots from tampering with game state or leaking assets

export interface BotInspectionResult {
  isBot: boolean;
  threatLevel: 'None' | 'Low' | 'Medium' | 'Critical';
  reason?: string;
  fingerprint: string;
}

export const inspectClientEnvironment = (): BotInspectionResult => {
  if (typeof window === 'undefined') {
    return { isBot: false, threatLevel: 'None', fingerprint: 'server' };
  }

  const nav = navigator as unknown as { webdriver?: boolean; userAgent: string; languages?: string[] };
  const issues: string[] = [];

  // 1. Headless WebDriver Check
  if (nav.webdriver) {
    issues.push('Automated WebDriver interface detected');
  }

  // 2. Known Malicious Scraper User-Agents
  const suspiciousAgents = [
    'phantomjs',
    'selenium',
    'puppeteer',
    'headlesschrome',
    'scrapy',
    'python-requests',
    'aiohttp',
    'httpx',
    'curl',
    'wget',
  ];
  const lowerUA = (nav.userAgent || '').toLowerCase();
  for (const botName of suspiciousAgents) {
    if (lowerUA.includes(botName)) {
      issues.push(`Suspicious bot signature detected: ${botName}`);
    }
  }

  // 3. Language & Screen Plausibility
  if (!nav.languages || nav.languages.length === 0) {
    issues.push('Empty client locale profile');
  }

  const isThreat = issues.length > 0;
  return {
    isBot: isThreat,
    threatLevel: issues.length > 1 ? 'Critical' : isThreat ? 'Medium' : 'None',
    reason: issues.join(', ') || undefined,
    fingerprint: `FDF-SEC-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 8)}`,
  };
};

export const AntiBotShield = {
  inspect: inspectClientEnvironment,
  version: '2.4.0',
};

export default AntiBotShield;
