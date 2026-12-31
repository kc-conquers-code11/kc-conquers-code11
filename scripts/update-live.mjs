import fs from 'node:fs';
import { execSync } from 'node:child_process';

function escapeXml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

const istTime = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  dateStyle: 'medium',
  timeStyle: 'short',
}).format(new Date());

let commits = [];
let headSha = 'main';
let commitCount = '1';
try {
  const raw = execSync('git log -n 3 --pretty=format:"%h %s"', { encoding: 'utf8' });
  commits = raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 3);
  headSha = execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();
  commitCount = execSync('git rev-list --count HEAD', { encoding: 'utf8' }).trim();
} catch {
  commits = ['main · system online'];
}

while (commits.length < 3) {
  commits.push('· awaiting next deploy');
}

const rows = commits
  .map((c, idx) => {
    const truncated = c.length > 78 ? c.slice(0, 75) + '...' : c;
    const y = 82 + idx * 22;
    return `  <text x="22" y="${y}" fill="#94a3b8" font-family="'JetBrains Mono', Consolas, monospace" font-size="11.5">• ${escapeXml(truncated)}</text>`;
  })
  .join('\n');

const liveTermSvg = `<svg width="840" height="156" viewBox="0 0 840 156" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="1" y="1" width="838" height="154" rx="14" fill="#080d12" stroke="#1e293b" stroke-width="1.2"/>
  <rect x="1" y="1" width="838" height="32" rx="14" fill="#0d141c"/>
  <rect x="1" y="20" width="838" height="14" fill="#0d141c"/>
  <line x1="1" y1="33" x2="839" y2="33" stroke="#1e293b"/>

  <circle cx="20" cy="17" r="4.5" fill="#ef4444" opacity="0.8"/>
  <circle cx="35" cy="17" r="4.5" fill="#fbbf24" opacity="0.8"/>
  <circle cx="50" cy="17" r="4.5" fill="#10b981" opacity="0.8"/>
  <text x="70" y="21" fill="#64748b" font-family="'JetBrains Mono', Consolas, monospace" font-size="11">kc@mumbai-node:~  (synced ${escapeXml(istTime)} IST)</text>
  <text x="818" y="21" text-anchor="end" fill="#10b981" font-family="'JetBrains Mono', Consolas, monospace" font-size="11">ONLINE</text>

  <text x="22" y="58" fill="#10b981" font-family="'JetBrains Mono', Consolas, monospace" font-size="12">$ git log -n 3 --oneline</text>
${rows}
</svg>
`;

const latestMsg = commits[0].replace(/^[a-f0-9]+\s+/i, '');
const shortMsg = latestMsg.length > 34 ? latestMsg.slice(0, 31) + '...' : latestMsg;

const previewSvg = `<svg width="840" height="236" viewBox="0 0 840 236" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="840" y2="236" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#070a0f"/>
      <stop offset="100%" stop-color="#0b131d"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.78" cy="0.5" r="0.45">
      <stop offset="0%" stop-color="#10b981" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#111924" stroke-width="0.7"/>
    </pattern>
  </defs>

  <rect x="1" y="1" width="838" height="234" rx="14" fill="url(#bg)" stroke="#1e293b" stroke-width="1.2"/>
  <rect x="1" y="1" width="838" height="234" rx="14" fill="url(#grid)"/>
  <rect x="1" y="1" width="838" height="234" rx="14" fill="url(#glow)"/>

  <!-- Left: Positioning + Single Primary CTA -->
  <circle cx="30" cy="30" r="4" fill="#10b981">
    <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>
  </circle>
  <text x="42" y="34" fill="#10b981" font-family="'JetBrains Mono', Consolas, monospace" font-size="11.5" font-weight="700">ap-south-1 · mumbai · kc-conquers-code11</text>

  <text x="30" y="78" fill="#f8fafc" font-family="'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="33" font-weight="800" letter-spacing="-0.8">Krishna Choudhary</text>
  <text x="30" y="106" fill="#94a3b8" font-family="'Inter', sans-serif" font-size="14">Product &amp; Backend Engineer · AI Systems · Mumbai, IN</text>

  <text x="30" y="140" fill="#cbd5e1" font-family="'Inter', sans-serif" font-size="13.5">Building AI pipelines, async backends, and production</text>
  <text x="30" y="158" fill="#cbd5e1" font-family="'Inter', sans-serif" font-size="13.5">systems designed for real users and steady scale.</text>

  <rect x="30" y="180" width="268" height="32" rx="7" fill="#10b981"/>
  <text x="164" y="200" text-anchor="middle" fill="#070a0f" font-family="'JetBrains Mono', Consolas, monospace" font-size="11.5" font-weight="800">▶ WALK INSIDE MY 3D STUDIO ↗</text>

  <!-- Right: Live GitHub Actions CI/CD Pipeline (real git telemetry) -->
  <g transform="translate(494, 20)">
    <rect x="0" y="0" width="320" height="196" rx="12" fill="#090e15" stroke="#1e293b"/>
    <text x="16" y="24" fill="#64748b" font-family="'JetBrains Mono', Consolas, monospace" font-size="10">CI/CD · REAL-TIME REPO PIPELINE</text>
    <text x="304" y="24" text-anchor="end" fill="#10b981" font-family="'JetBrains Mono', Consolas, monospace" font-size="10">${escapeXml(headSha)}</text>
    <line x1="16" y1="34" x2="304" y2="34" stroke="#16202e"/>

    <!-- Animated Pipeline Track -->
    <line x1="48" y1="68" x2="272" y2="68" stroke="#1e293b" stroke-width="2"/>
    <circle cy="68" r="3.5" fill="#10b981">
      <animate attributeName="cx" values="48;272" dur="2.6s" repeatCount="indefinite"/>
    </circle>

    <!-- 3 Real CI/CD Stages -->
    <rect x="16" y="50" width="76" height="36" rx="6" fill="#0d141d" stroke="#38bdf8" stroke-width="1"/>
    <text x="54" y="66" text-anchor="middle" fill="#e2e8f0" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700">PUSH</text>
    <text x="54" y="79" text-anchor="middle" fill="#64748b" font-family="'JetBrains Mono', monospace" font-size="8">#${escapeXml(commitCount)}</text>

    <rect x="122" y="50" width="76" height="36" rx="6" fill="#0d141d" stroke="#a78bfa" stroke-width="1"/>
    <text x="160" y="66" text-anchor="middle" fill="#e2e8f0" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700">ACTIONS</text>
    <text x="160" y="79" text-anchor="middle" fill="#64748b" font-family="'JetBrains Mono', monospace" font-size="8">sync svg</text>

    <rect x="228" y="50" width="76" height="36" rx="6" fill="#0b1a15" stroke="#10b981" stroke-width="1.2"/>
    <text x="266" y="66" text-anchor="middle" fill="#10b981" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700">PAGES</text>
    <text x="266" y="79" text-anchor="middle" fill="#94a3b8" font-family="'JetBrains Mono', monospace" font-size="8">3d live</text>

    <!-- Real Latest Commit & Sync Time -->
    <rect x="16" y="102" width="288" height="78" rx="8" fill="#070b10" stroke="#16202e"/>
    <text x="28" y="122" fill="#10b981" font-family="'JetBrains Mono', Consolas, monospace" font-size="10">$ git rev-parse --short HEAD</text>
    <text x="28" y="142" fill="#e2e8f0" font-family="'JetBrains Mono', Consolas, monospace" font-size="10.5">${escapeXml(shortMsg)}</text>
    <text x="28" y="164" fill="#64748b" font-family="'JetBrains Mono', Consolas, monospace" font-size="9.5">synced: ${escapeXml(istTime)} IST</text>
  </g>
</svg>
`;

fs.writeFileSync('assets/live-terminal.svg', liveTermSvg);
fs.writeFileSync('assets/workspace-preview.svg', previewSvg);
