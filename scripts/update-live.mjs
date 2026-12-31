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
try {
  const raw = execSync('git log -n 3 --pretty=format:"%h %s"', { encoding: 'utf8' });
  commits = raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 3);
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

const svg = `<svg width="840" height="156" viewBox="0 0 840 156" fill="none" xmlns="http://www.w3.org/2000/svg">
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

fs.writeFileSync('assets/live-terminal.svg', svg);

