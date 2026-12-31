'use client';

import { useEffect, useState } from 'react';
import { DossierItem, PROJECTS, WORKSPACE_INFO, ZONES, ZoneKey } from '@/data/studioData';

interface HudProps {
  activeZone: ZoneKey | null;
  onSelectZone: (z: ZoneKey) => void;
  lightsOn: boolean;
  onToggleLights: () => void;
  isStanding: boolean;
  onToggleDesk: () => void;
  selected: DossierItem | null;
  onSelectItem: (item: DossierItem) => void;
  onCloseModal: () => void;
}

export function StudioHud({
  activeZone,
  onSelectZone,
  lightsOn,
  onToggleLights,
  isStanding,
  onToggleDesk,
  selected,
  onSelectItem,
  onCloseModal,
}: HudProps) {
  const [clock, setClock] = useState('Mumbai, IN');
  const [termOpen, setTermOpen] = useState(false);
  const [termInput, setTermInput] = useState('');
  const [logs, setLogs] = useState<string[]>([
    'kc@studio:~$ interactive shell ready. Type "help" for commands.',
  ]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    const out = (line: string) => setLogs((prev) => [...prev.slice(-14), line]);
    out(`$ ${cmd}`);
    if (cmd === 'clear') { setLogs([]); return; }
    if (cmd === 'help') {
      out('commands: goto <center|table|coffee|team|meeting|server> | inspect <hce|otherwise|farmseva|zener|educods|agroseva> | lights | desk | whoami | clear');
      return;
    }
    if (cmd === 'whoami') { onSelectItem(WORKSPACE_INFO); out('-> opened engineering overview'); return; }
    if (cmd === 'lights') { onToggleLights(); out(`-> lights ${!lightsOn ? 'on (beige + RGB)' : 'off (dark)'}`); return; }
    if (cmd === 'desk') { onToggleDesk(); out(`-> desk ${!isStanding ? 'standing' : 'sitting'}`); return; }
    if (cmd.startsWith('goto ')) {
      const z = cmd.replace('goto ', '').trim() as ZoneKey;
      if (ZONES[z]) { onSelectZone(z); out(`-> moving camera to ${ZONES[z].label}`); }
      else out(`unknown zone: ${z}`);
      return;
    }
    if (cmd.startsWith('inspect ')) {
      const id = cmd.replace('inspect ', '').trim();
      const found = PROJECTS.find((p) => p.id === id);
      if (found) { onSelectItem(found); out(`-> inspecting ${found.title}`); }
      else out(`node not found: ${id}`);
      return;
    }
    out(`command not found: ${cmd} (try "help")`);
  };

  useEffect(() => {
    const update = () => {
      const t = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        timeStyle: 'short',
        dateStyle: 'medium',
      }).format(new Date());
      setClock(`Mumbai, IN · ${t} IST`);
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <div className="hud-top">
        <div className="hud-card">
          <div className="dot" />
          <div>
            <div className="title">Krishna&apos;s Studio</div>
            <div className="sub">{clock}</div>
          </div>
        </div>
        <div className="hud-card hud-links">
          <button className="pill-btn" onClick={() => setTermOpen((v) => !v)} style={{ borderColor: termOpen ? 'var(--green)' : undefined }}>
            &gt;_ Terminal
          </button>
          <button className="pill-btn" onClick={onToggleDesk}>
            {isStanding ? '↕ Desk: Stand' : '↕ Desk: Sit'}
          </button>
          <button className="pill-btn" onClick={onToggleLights}>
            {lightsOn ? 'Lights Off' : 'Lights On'}
          </button>
          <a className="pill-btn" href="https://github.com/kc-conquers-code11">GitHub ↗</a>
          <a className="pill-btn" href="https://www.linkedin.com/in/kc-thedev/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a className="pill-btn" href="mailto:krishnachoudhar11568@gmail.com">Email</a>
        </div>
      </div>

      <div className="hud-bottom">
        <div className="shelf-bar">
          {(Object.keys(ZONES) as ZoneKey[]).map((key) => {
            const z = ZONES[key];
            const active = activeZone === key;
            return (
              <button
                key={key}
                className="pill-btn"
                style={{
                  borderColor: z.color,
                  color: active ? z.color : 'var(--text)',
                  background: active ? 'rgba(16,185,129,0.16)' : undefined,
                }}
                onClick={() => onSelectZone(key)}
              >
                {z.label}
              </button>
            );
          })}
        </div>
        <div className="hint">Drag to orbit · Scroll/Pinch to zoom · WASD to walk · Tap nodes, books &amp; screens</div>
      </div>

      {termOpen && (
        <div className="cli-drawer">
          <div className="cli-logs">
            {logs.map((l, i) => (
              <div key={i} className={l.startsWith('$') ? 'cli-cmd' : ''}>{l}</div>
            ))}
          </div>
          <form
            className="cli-form"
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(termInput);
              setTermInput('');
            }}
          >
            <span>$</span>
            <input
              value={termInput}
              onChange={(e) => setTermInput(e.target.value)}
              placeholder="help | goto server | inspect otherwise | lights"
              autoFocus
            />
          </form>
        </div>
      )}

      {selected && (
        <div className="modal-backdrop open" onClick={onCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <div>
                <div className="tag" style={{ color: selected.color }}>{selected.tag}</div>
                <h2>{selected.title}</h2>
              </div>
              <button className="close-btn" onClick={onCloseModal}>✕</button>
            </div>
            <p>{selected.desc}</p>
            <ul className="highlights">
              {selected.points.map((pt, i) => (
                <li key={i} dangerouslySetInnerHTML={{ __html: pt }} />
              ))}
            </ul>
            <div className="stack-row">
              {selected.stack.map((s) => (
                <span key={s} className="stack-chip">{s}</span>
              ))}
            </div>
            <div className="modal-actions">
              {selected.links.map((l) =>
                l.url === '#close' ? (
                  <button
                    key={l.label}
                    className="pill-btn"
                    style={{ borderColor: selected.color, color: selected.color }}
                    onClick={onCloseModal}
                  >
                    {l.label}
                  </button>
                ) : (
                  <a
                    key={l.label}
                    className="pill-btn"
                    style={{ borderColor: selected.color, color: selected.color }}
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {l.label}
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

