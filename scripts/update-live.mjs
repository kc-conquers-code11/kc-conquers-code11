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

  <!-- Right: Animated Mini Server Rack (real git HEAD + blinking blades) -->
  <g transform="translate(494, 20)">
    <rect x="0" y="0" width="320" height="196" rx="12" fill="#090e15" stroke="#1e293b"/>
    <text x="16" y="24" fill="#64748b" font-family="'JetBrains Mono', Consolas, monospace" font-size="10">MUMBAI-RACK · ${escapeXml(headSha)}</text>
    <text x="304" y="24" text-anchor="end" fill="#10b981" font-family="'JetBrains Mono', Consolas, monospace" font-size="10">#${escapeXml(commitCount)} · LIVE</text>
    <line x1="16" y1="34" x2="304" y2="34" stroke="#16202e"/>

    <!-- Mini Server Cabinet Frame -->
    <rect x="28" y="44" width="264" height="122" rx="6" fill="#06090e" stroke="#334155" stroke-width="1.2"/>
    <!-- Left & Right Rack Rails -->
    <rect x="33" y="48" width="4" height="114" rx="1" fill="#1e293b"/>
    <rect x="283" y="48" width="4" height="114" rx="1" fill="#1e293b"/>

    <!-- 1U Top Network Switch -->
    <rect x="42" y="50" width="236" height="16" rx="2" fill="#0d1520" stroke="#38bdf8" stroke-width="0.7"/>
    <text x="48" y="61" fill="#38bdf8" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="700">10GbE SW</text>
    <circle cx="240" cy="58" r="2" fill="#10b981"><animate attributeName="opacity" values="1;0.2;1" dur="0.9s" repeatCount="indefinite"/></circle>
    <circle cx="250" cy="58" r="2" fill="#fbbf24"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.1s" repeatCount="indefinite"/></circle>
    <circle cx="260" cy="58" r="2" fill="#10b981"><animate attributeName="opacity" values="1;0.3;1" dur="0.7s" repeatCount="indefinite"/></circle>
    <circle cx="270" cy="58" r="2" fill="#38bdf8"><animate attributeName="opacity" values="0.3;1;0.3" dur="1.3s" repeatCount="indefinite"/></circle>

    <!-- 5 Server Blades with animated LEDs & drive bays -->
    <g transform="translate(42, 70)">
      <rect y="0" width="236" height="15" rx="2" fill="#0b1118" stroke="#1e293b"/>
      <circle cx="10" cy="7.5" r="2.2" fill="#10b981"><animate attributeName="opacity" values="1;0.2;1" dur="1.4s" repeatCount="indefinite"/></circle>
      <rect x="20" y="5.5" width="120" height="4" rx="1" fill="#1e293b"/>
      <rect x="20" y="5.5" width="76" height="4" rx="1" fill="#10b981" opacity="0.75"/>
      <rect x="210" y="4" width="4" height="7" fill="#10b981"/><rect x="217" y="4" width="4" height="7" fill="#10b981"/><rect x="224" y="4" width="4" height="7" fill="#1e293b"/>

      <rect y="18" width="236" height="15" rx="2" fill="#0b1118" stroke="#1e293b"/>
      <circle cx="10" cy="25.5" r="2.2" fill="#38bdf8"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.1s" repeatCount="indefinite"/></circle>
      <rect x="20" y="23.5" width="120" height="4" rx="1" fill="#1e293b"/>
      <rect x="20" y="23.5" width="96" height="4" rx="1" fill="#38bdf8" opacity="0.75"/>
      <rect x="210" y="22" width="4" height="7" fill="#38bdf8"/><rect x="217" y="22" width="4" height="7" fill="#1e293b"/><rect x="224" y="22" width="4" height="7" fill="#38bdf8"/>

      <rect y="36" width="236" height="15" rx="2" fill="#0b1118" stroke="#1e293b"/>
      <circle cx="10" cy="43.5" r="2.2" fill="#a78bfa"><animate attributeName="opacity" values="1;0.3;1" dur="1.7s" repeatCount="indefinite"/></circle>
      <rect x="20" y="41.5" width="120" height="4" rx="1" fill="#1e293b"/>
      <rect x="20" y="41.5" width="64" height="4" rx="1" fill="#a78bfa" opacity="0.75"/>
      <rect x="210" y="40" width="4" height="7" fill="#a78bfa"/><rect x="217" y="40" width="4" height="7" fill="#a78bfa"/><rect x="224" y="40" width="4" height="7" fill="#a78bfa"/>

      <rect y="54" width="236" height="15" rx="2" fill="#0b1118" stroke="#1e293b"/>
      <circle cx="10" cy="61.5" r="2.2" fill="#fbbf24"><animate attributeName="opacity" values="0.3;1;0.3" dur="1.2s" repeatCount="indefinite"/></circle>
      <rect x="20" y="59.5" width="120" height="4" rx="1" fill="#1e293b"/>
      <rect x="20" y="59.5" width="84" height="4" rx="1" fill="#fbbf24" opacity="0.75"/>
      <rect x="210" y="58" width="4" height="7" fill="#fbbf24"/><rect x="217" y="58" width="4" height="7" fill="#1e293b"/><rect x="224" y="58" width="4" height="7" fill="#fbbf24"/>

      <rect y="72" width="236" height="15" rx="2" fill="#0b1118" stroke="#1e293b"/>
      <circle cx="10" cy="79.5" r="2.2" fill="#10b981"><animate attributeName="opacity" values="1;0.2;1" dur="1.5s" repeatCount="indefinite"/></circle>
      <rect x="20" y="77.5" width="120" height="4" rx="1" fill="#1e293b"/>
      <rect x="20" y="77.5" width="108" height="4" rx="1" fill="#10b981" opacity="0.75"/>
      <rect x="210" y="76" width="4" height="7" fill="#10b981"/><rect x="217" y="76" width="4" height="7" fill="#10b981"/><rect x="224" y="76" width="4" height="7" fill="#1e293b"/>
    </g>

    <text x="160" y="182" text-anchor="middle" fill="#64748b" font-family="'JetBrains Mono', Consolas, monospace" font-size="9.5">synced: ${escapeXml(istTime)} IST</text>
  </g>
</svg>
`;

fs.writeFileSync('assets/live-terminal.svg', liveTermSvg);
fs.writeFileSync('assets/workspace-preview.svg', previewSvg);
