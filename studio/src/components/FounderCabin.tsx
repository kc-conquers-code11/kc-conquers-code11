'use client';

import { useMemo, useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { BOOKS, CAPY_INFO, DossierItem, PROJECTS, WORKSPACE_INFO } from '@/data/studioData';
import { drawNodeFaceplate, makeTextCardTexture } from '@/utils/textures';
import { HumanAvatar } from './HumanAvatar';

interface Props {
  walnutTex: THREE.CanvasTexture;
  isStanding: boolean;
  onSelect: (item: DossierItem) => void;
}

export function FounderCabin({ walnutTex, isStanding, onSelect }: Props) {
  const deskRef = useRef<THREE.Group>(null);
  const capyRef = useRef<THREE.Group>(null);
  const doorRef = useRef<THREE.Group>(null);
  const [doorOpen, setDoorOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Live Ultrawide Monitor Canvas
  const { scrTex, scrCanvas } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 288;
    return { scrCanvas: c, scrTex: new THREE.CanvasTexture(c) };
  }, []);

  // Live Vertical Portrait Monitor Canvas
  const { vertTex, vertCanvas } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 192;
    c.height = 320;
    return { vertCanvas: c, vertTex: new THREE.CanvasTexture(c) };
  }, []);

  // Live Laptop Canvas
  const { lapTex, lapCanvas } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 160;
    return { lapCanvas: c, lapTex: new THREE.CanvasTexture(c) };
  }, []);

  useEffect(() => {
    const CODE_LINES = [
      'export async function runPipeline(job: Job) {',
      '  const ctx = await understandBrief(job.data);',
      '  const draft = await orchestrateModels(ctx, { retries: 3 });',
      '  await bullmqQueue.add("render", draft);',
      '  return await evaluateQuality(draft); // 56/56 pass',
      '}',
    ].join('\n');
    const LOGS = [
      '$ git push origin main',
      '-> [CI] building docker image (hce-api:v2.4)...',
      '-> [Jest] 17 suites, 56 tests PASSED',
      '-> [Postgres] RLS policies verified (0 leaks)',
      '-> [BullMQ] 4 Redis workers online',
      '-> [Deploy] production rollout complete',
    ];
    const LAP_CMDS = [
      '$ docker compose up -d',
      '✔ redis      healthy',
      '✔ postgres   RLS active',
      '✔ bullmq     4 workers',
      '$ ssh prod "deploy hce"',
      '✔ live in ap-south-1',
    ];

    let tick = 0;
    const id = setInterval(() => {
      tick += 1;
      // Main ultrawide
      const sctx = scrCanvas.getContext('2d')!;
      sctx.fillStyle = '#070b10';
      sctx.fillRect(0, 0, 512, 288);
      sctx.strokeStyle = '#1e293b';
      sctx.strokeRect(8, 8, 496, 272);
      sctx.fillStyle = '#0d141d';
      sctx.fillRect(9, 9, 494, 24);
      sctx.fillStyle = '#10b981';
      sctx.font = 'bold 12px monospace';
      sctx.fillText('hce-worker.ts  ·  ~/kc-conquers-code11', 18, 25);
      const count = (tick * 2) % (CODE_LINES.length + 30);
      const typed = CODE_LINES.slice(0, Math.min(count, CODE_LINES.length)).split('\n');
      typed.forEach((line, idx) => {
        sctx.fillStyle = idx === 0 || idx === 5 ? '#a78bfa' : '#e2e8f0';
        sctx.font = '12px monospace';
        sctx.fillText(line + (idx === typed.length - 1 && tick % 4 < 2 ? '_' : ''), 18, 54 + idx * 18);
      });
      sctx.strokeStyle = '#1e293b';
      sctx.beginPath();
      sctx.moveTo(14, 166);
      sctx.lineTo(498, 166);
      sctx.stroke();
      sctx.fillStyle = '#38bdf8';
      sctx.font = 'bold 11px monospace';
      sctx.fillText('TERMINAL · LIVE DEPLOY STREAM', 18, 184);
      const off = Math.floor(tick / 10);
      for (let i = 0; i < 4; i++) {
        const msg = LOGS[(off + i) % LOGS.length];
        sctx.fillStyle = msg.startsWith('$') ? '#10b981' : msg.includes('PASSED') ? '#34d399' : '#94a3b8';
        sctx.font = '11.5px monospace';
        sctx.fillText(msg, 18, 206 + i * 18);
      }
      scrTex.needsUpdate = true;

      // Vertical telemetry
      const vctx = vertCanvas.getContext('2d')!;
      vctx.fillStyle = '#070b10';
      vctx.fillRect(0, 0, 192, 320);
      vctx.strokeStyle = '#1e293b';
      vctx.strokeRect(4, 4, 184, 312);
      vctx.fillStyle = '#a78bfa';
      vctx.font = 'bold 12px monospace';
      vctx.fillText('SYSTEM TELEMETRY', 14, 24);
      ['CPU  18%', 'RAM  4.2G', 'REDIS 4/4', 'RLS  ON', 'P99  38ms'].forEach((r, i) => {
        vctx.fillStyle = '#94a3b8';
        vctx.font = '11px monospace';
        vctx.fillText(r, 14, 52 + i * 38);
        vctx.fillStyle = '#1e293b';
        vctx.fillRect(14, 58 + i * 38, 164, 8);
        vctx.fillStyle = i % 2 === 0 ? '#10b981' : '#38bdf8';
        vctx.fillRect(14, 58 + i * 38, 50 + Math.abs(Math.sin(tick * 0.25 + i)) * 100, 8);
      });
      vctx.fillStyle = '#10b981';
      vctx.fillText('● ALL NODES HEALTHY', 14, 294);
      vertTex.needsUpdate = true;

      // Laptop
      const lctx = lapCanvas.getContext('2d')!;
      lctx.fillStyle = '#090f1a';
      lctx.fillRect(0, 0, 256, 160);
      lctx.strokeStyle = '#1e293b';
      lctx.strokeRect(4, 4, 248, 152);
      lctx.fillStyle = '#38bdf8';
      lctx.font = 'bold 12px monospace';
      lctx.fillText('DEVOPS · CONTAINER STREAM', 12, 24);
      const st = Math.floor(tick / 8);
      for (let i = 0; i < 4; i++) {
        const l = LAP_CMDS[(st + i) % LAP_CMDS.length];
        lctx.fillStyle = l.startsWith('$') ? '#fbbf24' : '#10b981';
        lctx.font = '11.5px monospace';
        lctx.fillText(l, 12, 48 + i * 20);
      }
      lctx.fillStyle = '#1e293b';
      lctx.fillRect(12, 134, 232, 8);
      lctx.fillStyle = '#38bdf8';
      lctx.fillRect(12, 134, (tick * 10) % 232, 8);
      lapTex.needsUpdate = true;
    }, 120);
    return () => clearInterval(id);
  }, [scrCanvas, scrTex, vertCanvas, vertTex, lapCanvas, lapTex]);

  // Server Rack Node Textures
  const nodeTextures = useMemo(() => {
    return PROJECTS.map((p, idx) => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 104;
      drawNodeFaceplate(c.getContext('2d')!, p.spine || '', p.color, idx, true);
      return { canvas: c, tex: new THREE.CanvasTexture(c) };
    });
  }, []);

  useEffect(() => {
    let phase = 0;
    const id = setInterval(() => {
      phase += 1;
      nodeTextures.forEach((nt, idx) => {
        const p = PROJECTS[idx];
        drawNodeFaceplate(nt.canvas.getContext('2d')!, p.spine || '', p.color, idx, (phase + idx) % 4 !== 0);
        nt.tex.needsUpdate = true;
      });
    }, 550);
    return () => clearInterval(id);
  }, [nodeTextures]);

  // Book spine textures
  const bookTextures = useMemo(() => {
    return BOOKS.map((b) =>
      makeTextCardTexture(96, 384, (ctx) => {
        ctx.fillStyle = '#111827';
        ctx.fillRect(0, 0, 96, 384);
        ctx.fillStyle = b.color;
        ctx.fillRect(0, 0, 96, 22);
        ctx.fillRect(0, 362, 96, 22);
        ctx.save();
        ctx.translate(48, 192);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.spine || '', 0, 0);
        ctx.restore();
      })
    );
  }, []);

  const cabinSignTex = useMemo(
    () =>
      makeTextCardTexture(448, 120, (ctx) => {
        ctx.fillStyle = 'rgba(10, 15, 22, 0.9)';
        ctx.fillRect(0, 0, 448, 120);
        ctx.strokeStyle = '#c4a46c';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, 440, 112);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('KRISHNA CHOUDHARY', 224, 52);
        ctx.fillStyle = '#c4a46c';
        ctx.font = 'bold 14px monospace';
        ctx.fillText('FOUNDER · PRODUCT & BACKEND', 224, 86);
      }),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (deskRef.current) {
      const targetY = isStanding ? 0.36 : 0;
      deskRef.current.position.y += (targetY - deskRef.current.position.y) * 0.08;
    }
    if (capyRef.current) {
      capyRef.current.position.y = 0.95 + Math.sin(t * 1.8) * 0.008;
    }
    if (doorRef.current) {
      const targetRot = doorOpen ? -1.35 : -0.28;
      doorRef.current.rotation.y += (targetRot - doorRef.current.rotation.y) * 0.1;
    }
  });

  return (
    <group>
      {/* Founder's Rug & Halo Ring Light */}
      <mesh position={[-0.1, 0.01, 0.45]}>
        <boxGeometry args={[5.4, 0.02, 3.8]} />
        <meshStandardMaterial color="#171311" roughness={0.95} />
      </mesh>
      <mesh position={[-0.15, 4.35, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.15, 0.028, 12, 48]} />
        <meshBasicMaterial color="#fde68a" />
      </mesh>

      {/* Acoustic Wood Slats */}
      {Array.from({ length: 27 }, (_, i) => -2.2 + i * 0.16).map((sx, i) => (
        <mesh key={i} position={[sx, 2.0, -1.52]}>
          <boxGeometry args={[0.06, 3.6, 0.04]} />
          <meshStandardMaterial color="#1a1512" roughness={0.72} />
        </mesh>
      ))}

      {/* Private Glass Cabin Front Wall & Hinged Door */}
      <mesh position={[-0.95, 2.1, 2.65]}>
        <boxGeometry args={[7.3, 4.2, 0.05]} />
        <meshPhysicalMaterial color="#93c5fd" transparent opacity={0.14} roughness={0.08} />
      </mesh>
      <mesh position={[0.1, 4.2, 2.65]}>
        <boxGeometry args={[9.4, 0.08, 0.1]} />
        <meshStandardMaterial color="#c4a46c" metalness={0.8} roughness={0.28} />
      </mesh>
      {[2.7, 4.1].map((dx, i) => (
        <mesh key={i} position={[dx, 1.45, 2.65]}>
          <boxGeometry args={[0.08, 2.9, 0.12]} />
          <meshStandardMaterial color="#c4a46c" metalness={0.8} roughness={0.28} />
        </mesh>
      ))}
      <mesh position={[3.4, 2.9, 2.65]}>
        <boxGeometry args={[1.48, 0.08, 0.12]} />
        <meshStandardMaterial color="#c4a46c" metalness={0.8} roughness={0.28} />
      </mesh>
      <group ref={doorRef} position={[2.74, 0, 2.65]} rotation={[0, -0.28, 0]} onClick={(e) => { e.stopPropagation(); setDoorOpen((v) => !v); }}>
        <mesh position={[0.66, 1.42, 0]}>
          <boxGeometry args={[1.32, 2.84, 0.04]} />
          <meshPhysicalMaterial color="#93c5fd" transparent opacity={0.22} roughness={0.1} />
        </mesh>
        {[-0.055, 0.055].map((hz, i) => (
          <mesh key={i} position={[1.14, 1.25, hz]}>
            <cylinderGeometry args={[0.02, 0.02, 0.72, 12]} />
            <meshStandardMaterial color="#c4a46c" metalness={0.85} roughness={0.22} />
          </mesh>
        ))}
        <mesh position={[0.62, 1.72, 0.025]}>
          <planeGeometry args={[0.96, 0.26]} />
          <meshBasicMaterial map={cabinSignTex} />
        </mesh>
      </group>

      {/* Fixed Desk Feet */}
      <group position={[-0.15, 0, -0.2]}>
        {[-1.75, 1.75].map((lx, i) => (
          <group key={i}>
            <mesh position={[lx, 0.02, 0]}>
              <boxGeometry args={[0.14, 0.04, 1.25]} />
              <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.35} />
            </mesh>
            <mesh position={[lx, 0.33, 0]}>
              <boxGeometry args={[0.11, 0.62, 0.11]} />
              <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.35} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Motorized Sit/Stand Desk Assembly */}
      <group ref={deskRef} position={[-0.15, 0, -0.2]}>
        <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.2, 0.1, 1.9]} />
          <meshStandardMaterial map={walnutTex} roughness={0.42} metalness={0.08} />
        </mesh>
        <mesh position={[0, 0.85, 0]}>
          <boxGeometry args={[4.22, 0.022, 1.92]} />
          <meshStandardMaterial color="#c4a46c" metalness={0.85} roughness={0.25} />
        </mesh>

        {/* Dual Monitors */}
        <mesh position={[0.05, 1.16, -0.58]}>
          <boxGeometry args={[0.14, 0.44, 0.12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0.05, 1.62, -0.55]} castShadow>
          <boxGeometry args={[2.26, 1.16, 0.07]} />
          <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0.05, 1.62, -0.51]} onClick={(e) => { e.stopPropagation(); onSelect(WORKSPACE_INFO); }}>
          <planeGeometry args={[2.02, 1.04]} />
          <meshBasicMaterial map={scrTex} />
        </mesh>

        {/* Vertical Telemetry Monitor */}
        <group position={[1.52, 1.62, -0.44]} rotation={[0, -0.3, 0]}>
          <mesh>
            <boxGeometry args={[0.68, 1.12, 0.06]} />
            <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.035]}>
            <planeGeometry args={[0.6, 1.02]} />
            <meshBasicMaterial map={vertTex} />
          </mesh>
        </group>

        {/* MacBook Pro on Stand */}
        <group position={[-1.38, 1.06, 0.05]} rotation={[0.12, 0.35, 0]}>
          <mesh>
            <boxGeometry args={[0.85, 0.03, 0.58]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.27, -0.28]} rotation={[-0.18, 0, 0]}>
            <boxGeometry args={[0.85, 0.54, 0.025]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0, 0.27, -0.265]} rotation={[-0.18, 0, 0]} onClick={(e) => { e.stopPropagation(); onSelect(WORKSPACE_INFO); }}>
            <planeGeometry args={[0.78, 0.46]} />
            <meshBasicMaterial map={lapTex} />
          </mesh>
        </group>

        {/* Liquid-Cooled RGB PC Tower */}
        <group position={[1.88, 1.24, -0.52]}>
          <mesh>
            <boxGeometry args={[0.32, 0.58, 0.52]} />
            <meshStandardMaterial color="#0b1017" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[-0.12, 0.1, -0.05]} rotation={[0, -Math.PI / 2, 0]}>
            <torusGeometry args={[0.06, 0.012, 8, 20]} />
            <meshBasicMaterial color="#10b981" />
          </mesh>
          <mesh position={[-0.12, -0.06, 0.02]}>
            <boxGeometry args={[0.04, 0.03, 0.34]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
        </group>

        {/* Capybara Mascot */}
        <group ref={capyRef} position={[1.62, 0.95, 0.45]} rotation={[0, -0.55, 0]} onClick={(e) => { e.stopPropagation(); onSelect(CAPY_INFO); }}>
          <mesh position={[0, 0.15, 0]} castShadow>
            <boxGeometry args={[0.32, 0.24, 0.46]} />
            <meshStandardMaterial color="#8b5e3c" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.28, 0.22]}>
            <boxGeometry args={[0.24, 0.21, 0.28]} />
            <meshStandardMaterial color="#8b5e3c" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.43, 0.22]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial color="#f97316" roughness={0.4} />
          </mesh>
        </group>
      </group>

      {/* Seated Founder Krishna */}
      <HumanAvatar position={[-0.1, 0, 1.25]} rotationY={0.25} isFounder seated />

      {/* LHS 12-Book Reading Shelf */}
      <group position={[-3.05, 0, -0.45]} rotation={[0, 0.35, 0]}>
        <mesh position={[0, 1.375, -0.22]}>
          <boxGeometry args={[1.5, 2.75, 0.08]} />
          <meshStandardMaterial color="#2b211a" roughness={0.75} />
        </mesh>
        {[-0.72, 0.72].map((sx, i) => (
          <mesh key={i} position={[sx, 1.375, 0]}>
            <boxGeometry args={[0.07, 2.75, 0.5]} />
            <meshStandardMaterial color="#2b211a" roughness={0.75} />
          </mesh>
        ))}
        {[0.12, 1.0, 1.88, 2.72].map((sy, i) => (
          <mesh key={i} position={[0, sy, 0]}>
            <boxGeometry args={[1.48, 0.06, 0.5]} />
            <meshStandardMaterial color="#2b211a" roughness={0.75} />
          </mesh>
        ))}
        {BOOKS.map((b, i) => {
          const shelfIdx = Math.floor(i / 4);
          const row = shelfIdx === 0 ? 1.91 : shelfIdx === 1 ? 1.03 : 0.15;
          const colIdx = i % 4;
          const bH = 0.66 + (i % 2) * 0.06;
          const isHov = hoveredId === `book-${i}`;
          return (
            <mesh
              key={b.spine}
              position={[-0.46 + colIdx * 0.3, row + bH / 2, isHov ? 0.18 : 0.04]}
              onPointerOver={(e) => { e.stopPropagation(); setHoveredId(`book-${i}`); }}
              onPointerOut={() => setHoveredId(null)}
              onClick={(e) => { e.stopPropagation(); onSelect(b); }}
            >
              <boxGeometry args={[0.18, bH, 0.36]} />
              <meshStandardMaterial attach="material-0" color="#18181b" />
              <meshStandardMaterial attach="material-1" color="#18181b" />
              <meshStandardMaterial attach="material-2" color="#18181b" />
              <meshStandardMaterial attach="material-3" color="#18181b" />
              <meshStandardMaterial attach="material-4" map={bookTextures[i]} />
              <meshStandardMaterial attach="material-5" color="#18181b" />
            </mesh>
          );
        })}
      </group>

      {/* RHS 7-Node Interactive Server Rack */}
      <group position={[3.05, 0, -0.45]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 1.66, 0]} castShadow>
          <boxGeometry args={[1.56, 3.32, 0.92]} />
          <meshStandardMaterial color="#0c1118" metalness={0.7} roughness={0.35} />
        </mesh>
        {PROJECTS.map((proj, idx) => {
          const yPos = 2.74 - idx * 0.38;
          const isHov = hoveredId === `node-${idx}`;
          return (
            <mesh
              key={proj.id}
              position={[0, yPos, isHov ? 0.28 : 0.05]}
              onPointerOver={(e) => { e.stopPropagation(); setHoveredId(`node-${idx}`); }}
              onPointerOut={() => setHoveredId(null)}
              onClick={(e) => { e.stopPropagation(); onSelect(proj); }}
            >
              <boxGeometry args={[1.4, 0.33, 0.86]} />
              <meshStandardMaterial attach="material-0" color="#111827" />
              <meshStandardMaterial attach="material-1" color="#111827" />
              <meshStandardMaterial attach="material-2" color="#111827" />
              <meshStandardMaterial attach="material-3" color="#111827" />
              <meshBasicMaterial attach="material-4" map={nodeTextures[idx].tex} />
              <meshStandardMaterial attach="material-5" color="#111827" />
              {isHov && (
                <Html position={[0, 0.28, 0.5]} center distanceFactor={6}>
                  <div className="hover-tag" style={{ borderColor: proj.color, color: proj.color }}>
                    {proj.spine}
                  </div>
                </Html>
              )}
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

