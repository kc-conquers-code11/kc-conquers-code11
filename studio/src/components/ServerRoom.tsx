'use client';

import { useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { makeTextCardTexture } from '@/utils/textures';
import { HumanAvatar } from './HumanAvatar';

export function ServerRoom() {
  const cabinets = useMemo(() => {
    return Array.from({ length: 6 }, (_, seed) => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 512;
      return { canvas: c, tex: new THREE.CanvasTexture(c), seed };
    });
  }, []);

  const doorSignTex = useMemo(
    () =>
      makeTextCardTexture(256, 64, (ctx) => {
        ctx.fillStyle = '#090e14';
        ctx.fillRect(0, 0, 256, 64);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 4;
        ctx.strokeRect(3, 3, 250, 58);
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('SERVER ROOM · NO ENTRY', 16, 40);
      }),
    []
  );

  useEffect(() => {
    let phase = 0;
    const draw = () => {
      phase += 1;
      cabinets.forEach(({ canvas, tex, seed }) => {
        const ctx = canvas.getContext('2d')!;
        const s = seed + phase;
        ctx.fillStyle = '#070b10';
        ctx.fillRect(0, 0, 256, 512);
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, 252, 508);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(10, 12, 236, 44);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 14px monospace';
        ctx.fillText(`CORE-SW-0${seed + 1}`, 18, 30);
        for (let p = 0; p < 10; p++) {
          ctx.fillStyle = (p + s) % 2 === 0 ? '#10b981' : '#fbbf24';
          ctx.fillRect(18 + p * 21, 40, 12, 8);
        }
        for (let b = 0; b < 10; b++) {
          const y = 68 + b * 42;
          ctx.fillStyle = '#0d131c';
          ctx.fillRect(10, y, 236, 34);
          ctx.fillStyle = (b + s) % 3 === 0 ? '#10b981' : '#38bdf8';
          ctx.fillRect(16, y + 10, 10, 14);
          ctx.fillStyle = '#334155';
          ctx.fillRect(34, y + 14, 140, 6);
        }
        tex.needsUpdate = true;
      });
    };
    draw();
    const id = setInterval(draw, 650);
    return () => clearInterval(id);
  }, [cabinets]);

  const positions: [number, number, number][] = [
    [-2.1, -0.4, 0.1],
    [-0.7, -0.4, 0.03],
    [0.7, -0.4, -0.03],
    [2.1, -0.4, -0.1],
    [-1.1, -2.4, 0],
    [1.1, -2.4, 0],
  ];

  return (
    <group position={[23.8, 0, 2.6]}>
      <pointLight position={[-1.5, 3.6, -0.5]} color="#10b981" intensity={2.4} distance={9} />
      <pointLight position={[1.5, 3.6, -0.5]} color="#38bdf8" intensity={2.4} distance={9} />

      {/* Glass Partition & Door */}
      <mesh position={[-4.2, 2.1, -0.4]}>
        <boxGeometry args={[0.05, 4.2, 5.2]} />
        <meshPhysicalMaterial color="#93c5fd" transparent opacity={0.14} roughness={0.08} />
      </mesh>
      <mesh position={[-4.28, 2.35, 1.3]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[0.9, 0.24]} />
        <meshBasicMaterial map={doorSignTex} />
      </mesh>

      {/* Server Cabinets */}
      {positions.map(([x, z, rot], idx) => (
        <mesh key={idx} position={[x, 1.625, z]} rotation={[0, rot, 0]}>
          <boxGeometry args={[1.18, 3.25, 0.9]} />
          <meshStandardMaterial attach="material-0" color="#0b1017" />
          <meshStandardMaterial attach="material-1" color="#0b1017" />
          <meshStandardMaterial attach="material-2" color="#0b1017" />
          <meshStandardMaterial attach="material-3" color="#0b1017" />
          <meshBasicMaterial attach="material-4" map={cabinets[idx].tex} />
          <meshStandardMaterial attach="material-5" color="#0b1017" />
        </mesh>
      ))}

      {/* Rolling Diagnostic Cart & 2 SRE Engineers */}
      <mesh position={[0, 0.44, 0.85]}>
        <boxGeometry args={[0.65, 0.88, 0.48]} />
        <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
      </mesh>
      <HumanAvatar position={[-0.75, 0, 0.85]} rotationY={0.35} shirt="#10b981" seated={false} typing={false} phase={25} />
      <HumanAvatar position={[1.55, 0, 0.65]} rotationY={-0.45} shirt="#38bdf8" seated={false} typing={false} phase={26} />
    </group>
  );
}

