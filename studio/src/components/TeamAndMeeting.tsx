'use client';

import { useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { makeTextCardTexture } from '@/utils/textures';
import { HumanAvatar } from './HumanAvatar';

export function TeamAndMeeting({ walnutTex }: { walnutTex: THREE.CanvasTexture }) {
  const { projTex, projCanvas } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    return { projCanvas: c, projTex: new THREE.CanvasTexture(c) };
  }, []);

  const { tvTex, tvCanvas } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    return { tvCanvas: c, tvTex: new THREE.CanvasTexture(c) };
  }, []);

  const screenTex = useMemo(
    () =>
      makeTextCardTexture(256, 160, (ctx) => {
        ctx.fillStyle = '#070b10';
        ctx.fillRect(0, 0, 256, 160);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.strokeRect(3, 3, 250, 154);
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 13px monospace';
        ctx.fillText('service-worker.ts', 12, 24);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px monospace';
        ctx.fillText('await queue.process(job);', 12, 58);
        ctx.fillText('✔ tests: 100% passing', 12, 96);
      }),
    []
  );

  useEffect(() => {
    let tick = 0;
    const id = setInterval(() => {
      tick += 1;
      const pctx = projCanvas.getContext('2d')!;
      pctx.fillStyle = '#070c14';
      pctx.fillRect(0, 0, 512, 256);
      pctx.strokeStyle = '#38bdf8';
      pctx.lineWidth = 4;
      pctx.strokeRect(6, 6, 500, 244);
      pctx.fillStyle = '#10b981';
      pctx.font = 'bold 18px monospace';
      pctx.fillText('SAAS OPS · LIVE SPRINT & TELEMETRY', 24, 38);
      [120, 160, 140, 195, 175, 220, 205].forEach((bh, i) => {
        const h = bh * (0.65 + 0.35 * Math.sin(tick * 0.12 + i));
        pctx.fillStyle = i % 2 === 0 ? '#10b981' : '#38bdf8';
        pctx.fillRect(36 + i * 64, 224 - h * 0.6, 36, h * 0.6);
      });
      projTex.needsUpdate = true;

      const tctx = tvCanvas.getContext('2d')!;
      tctx.fillStyle = '#090d16';
      tctx.fillRect(0, 0, 512, 256);
      tctx.strokeStyle = '#a78bfa';
      tctx.lineWidth = 4;
      tctx.strokeRect(6, 6, 500, 244);
      tctx.fillStyle = tick % 2 === 0 ? '#ef4444' : '#7f1d1d';
      tctx.beginPath();
      tctx.arc(30, 30, 7, 0, Math.PI * 2);
      tctx.fill();
      tctx.fillStyle = '#f8fafc';
      tctx.font = 'bold 17px monospace';
      tctx.fillText('LIVE CONFERENCE · ARCHITECTURE REVIEW', 48, 36);
      [24, 266].forEach((tx, idx) => {
        tctx.fillStyle = '#111827';
        tctx.fillRect(tx, 60, 222, 165);
        tctx.fillStyle = idx === 0 ? '#10b981' : '#38bdf8';
        tctx.font = 'bold 14px monospace';
        tctx.fillText(idx === 0 ? 'CLIENT · PRODUCT' : 'LEAD · INFRA', tx + 42, 108);
        for (let w = 0; w < 10; w++) {
          const wh = 10 + Math.abs(Math.sin(tick * 0.4 + w + idx * 2)) * 36;
          tctx.fillRect(tx + 36 + w * 15, 195 - wh, 9, wh);
        }
      });
      tvTex.needsUpdate = true;
    }, 170);
    return () => clearInterval(id);
  }, [projCanvas, projTex, tvCanvas, tvTex]);

  return (
    <group>
      {/* ZONE 3: Krishna's Team Pod */}
      <group position={[8.8, 0, 0]}>
        <pointLight position={[0, 3.0, 0.5]} color="#38bdf8" intensity={2.0} distance={10} />
        <mesh position={[0, 0.01, 0.35]}>
          <boxGeometry args={[5.6, 0.02, 3.6]} />
          <meshStandardMaterial color="#131924" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.9, 0.15]} castShadow>
          <boxGeometry args={[4.6, 0.1, 1.75]} />
          <meshStandardMaterial map={walnutTex} roughness={0.45} />
        </mesh>
        <mesh position={[0, 2.35, -1.52]}>
          <planeGeometry args={[3.8, 1.9]} />
          <meshBasicMaterial map={projTex} />
        </mesh>

        {[
          { x: -1.45, color: '#10b981' },
          { x: 0.0, color: '#38bdf8' },
          { x: 1.45, color: '#a78bfa' },
        ].map((m, idx) => (
          <group key={idx}>
            <mesh position={[m.x - 0.12, 0.97, 0.08]}>
              <boxGeometry args={[0.58, 0.024, 0.4]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.25} />
            </mesh>
            <mesh position={[m.x - 0.12, 1.16, -0.098]} rotation={[-0.16, 0, 0]}>
              <planeGeometry args={[0.53, 0.33]} />
              <meshBasicMaterial map={screenTex} />
            </mesh>
            <HumanAvatar position={[m.x, 0, 0.85]} shirt={m.color} seated typing phase={idx} />
          </group>
        ))}

        {/* Foreground Co-Working Island */}
        <mesh position={[0, 0.86, 4.8]}>
          <boxGeometry args={[4.2, 0.08, 1.6]} />
          <meshStandardMaterial map={walnutTex} roughness={0.48} />
        </mesh>
        <HumanAvatar position={[-1.2, 0, 5.55]} shirt="#fbbf24" seated typing phase={10} />
        <HumanAvatar position={[1.2, 0, 5.55]} shirt="#34d399" seated typing phase={11} />
      </group>

      {/* ZONE 4: Luxury Meeting Room */}
      <group position={[16.0, 0, 0]}>
        <pointLight position={[0, 3.2, 0.4]} color="#a78bfa" intensity={2.0} distance={10} />
        <mesh position={[0, 0.01, 0.35]}>
          <boxGeometry args={[5.6, 0.02, 4.0]} />
          <meshStandardMaterial color="#141722" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.86, 0.3]}>
          <boxGeometry args={[3.8, 0.1, 1.8]} />
          <meshStandardMaterial map={walnutTex} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.82, 0.3]}>
          <boxGeometry args={[3.84, 0.03, 1.84]} />
          <meshStandardMaterial color="#c4a46c" metalness={0.8} roughness={0.28} />
        </mesh>
        <mesh position={[0, 2.25, -1.52]}>
          <planeGeometry args={[3.2, 1.6]} />
          <meshBasicMaterial map={tvTex} />
        </mesh>
        <HumanAvatar position={[-1.0, 0, 1.38]} shirt="#10b981" seated typing phase={3} />
        <HumanAvatar position={[1.0, 0, 1.38]} shirt="#38bdf8" seated typing={false} phase={4} />
        <HumanAvatar position={[-1.0, 0, -0.68]} rotationY={Math.PI} shirt="#fbbf24" seated typing phase={5} />
        <HumanAvatar position={[1.0, 0, -0.68]} rotationY={Math.PI} shirt="#f472b6" seated typing={false} phase={6} />
        <HumanAvatar position={[-2.1, 0, -0.8]} rotationY={-0.6} shirt="#a78bfa" seated={false} typing={false} phase={8} />
      </group>
    </group>
  );
}

