'use client';

import { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { makeTextCardTexture } from '@/utils/textures';
import { HumanAvatar } from './HumanAvatar';

export function CoffeeLounge({ walnutTex }: { walnutTex: THREE.CanvasTexture }) {
  const steamRefs = useRef<(THREE.Mesh | null)[]>([]);

  const { eqTex, eqCanvas } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 192;
    return { eqCanvas: c, eqTex: new THREE.CanvasTexture(c) };
  }, []);

  const vendTex = useMemo(
    () =>
      makeTextCardTexture(256, 384, (ctx) => {
        ctx.fillStyle = '#090e14';
        ctx.fillRect(0, 0, 256, 384);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, 248, 376);
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('24/7 FUEL', 72, 34);
        const colors = ['#ef4444', '#38bdf8', '#10b981', '#fbbf24', '#a78bfa', '#f472b6'];
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            ctx.fillStyle = colors[(r * 4 + c) % colors.length];
            ctx.fillRect(26 + c * 54, 58 + r * 66, 36, 46);
          }
        }
      }),
    []
  );

  const skylineTex = useMemo(
    () =>
      makeTextCardTexture(512, 256, (ctx) => {
        const g = ctx.createLinearGradient(0, 0, 0, 256);
        g.addColorStop(0, '#040914');
        g.addColorStop(1, '#0f1f38');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 512, 256);
        for (let b = 0; b < 18; b++) {
          const bh = 60 + ((b * 37) % 130);
          const bx = b * 29;
          ctx.fillStyle = '#070c16';
          ctx.fillRect(bx, 256 - bh, 24, bh);
          ctx.fillStyle = b % 2 === 0 ? '#fbbf24' : '#38bdf8';
          for (let wy = 256 - bh + 10; wy < 245; wy += 16) {
            if ((b + wy) % 3 !== 0) ctx.fillRect(bx + 6, wy, 4, 6);
            if ((b + wy) % 2 === 0) ctx.fillRect(bx + 14, wy, 4, 6);
          }
        }
      }),
    []
  );

  useEffect(() => {
    let tick = 0;
    const id = setInterval(() => {
      tick += 1;
      const ctx = eqCanvas.getContext('2d')!;
      ctx.fillStyle = '#090d14';
      ctx.fillRect(0, 0, 128, 192);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.strokeRect(3, 3, 122, 186);
      for (let b = 0; b < 6; b++) {
        const h = 30 + Math.abs(Math.sin(tick * 0.35 + b * 0.9)) * 120;
        ctx.fillStyle = b % 2 === 0 ? '#fbbf24' : '#10b981';
        ctx.fillRect(14 + b * 18, 174 - h, 12, h);
      }
      eqTex.needsUpdate = true;
    }, 110);
    return () => clearInterval(id);
  }, [eqCanvas, eqTex]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    steamRefs.current.forEach((m, s) => {
      if (!m) return;
      const cycle = (t * 0.45 + s * 0.25) % 1;
      m.position.y = 1.58 + cycle * 0.55;
      m.scale.setScalar(0.8 + cycle * 0.8);
    });
  });

  return (
    <group position={[-9.5, 0, 0]}>
      <pointLight position={[0, 3.0, 0.6]} color="#fbbf24" intensity={2.2} distance={9} />

      {/* Panoramic Skyline Window */}
      <mesh position={[-2.7, 2.35, 0.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[3.6, 2.1]} />
        <meshBasicMaterial map={skylineTex} />
      </mesh>

      {/* Vending Machine */}
      <mesh position={[-1.6, 1.25, -0.8]}>
        <boxGeometry args={[1.3, 2.5, 0.95]} />
        <meshStandardMaterial color="#111827" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh position={[-1.6, 1.32, -0.31]}>
        <planeGeometry args={[1.12, 2.15]} />
        <meshBasicMaterial map={vendTex} />
      </mesh>

      {/* Espresso Counter & Multi-part Machine */}
      <mesh position={[0.55, 0.525, -0.8]}>
        <boxGeometry args={[2.3, 1.05, 0.85]} />
        <meshStandardMaterial map={walnutTex} roughness={0.48} />
      </mesh>
      <mesh position={[0.55, 1.06, -0.8]}>
        <boxGeometry args={[2.36, 0.05, 0.92]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.2} metalness={0.1} />
      </mesh>
      <group position={[0.25, 1.08, -0.82]}>
        <mesh position={[0, 0.24, -0.05]}>
          <boxGeometry args={[0.68, 0.44, 0.42]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.88} roughness={0.18} />
        </mesh>
        {[-0.16, 0.16].map((gx, i) => (
          <mesh key={i} position={[gx, 0.28, 0.19]}>
            <cylinderGeometry args={[0.055, 0.045, 0.09, 14]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.88} roughness={0.18} />
          </mesh>
        ))}
      </group>

      {/* Rising Steam */}
      {[0, 1, 2, 3].map((s) => (
        <mesh key={s} ref={(el) => { steamRefs.current[s] = el; }} position={[0.25 + (s - 1.5) * 0.05, 1.6, -0.85]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color="#f8fafc" transparent opacity={0.35} />
        </mesh>
      ))}

      {/* Plush Sofa */}
      <group position={[0.5, 0, 1.38]}>
        <mesh position={[0, 0.22, 0]}>
          <boxGeometry args={[2.15, 0.18, 0.88]} />
          <meshStandardMaterial color="#1e293b" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.56, 0.34]}>
          <boxGeometry args={[2.15, 0.54, 0.2]} />
          <meshStandardMaterial color="#1e293b" roughness={0.88} />
        </mesh>
      </group>

      {/* EQ Speaker */}
      <mesh position={[2.05, 0.36, -0.7]}>
        <boxGeometry args={[0.42, 0.72, 0.38]} />
        <meshStandardMaterial attach="material-0" color="#090d14" />
        <meshStandardMaterial attach="material-1" color="#090d14" />
        <meshStandardMaterial attach="material-2" color="#090d14" />
        <meshStandardMaterial attach="material-3" color="#090d14" />
        <meshBasicMaterial attach="material-4" map={eqTex} />
        <meshStandardMaterial attach="material-5" color="#090d14" />
      </mesh>

      {/* Ping-Pong Table */}
      <mesh position={[0, 0.76, 4.9]}>
        <boxGeometry args={[2.74, 0.07, 1.52]} />
        <meshStandardMaterial color="#0f2922" roughness={0.45} />
      </mesh>

      {/* People in Lounge & Ping-Pong */}
      <HumanAvatar position={[0.5, 0, 1.15]} rotationY={Math.PI} shirt="#fbbf24" seated typing={false} phase={1} />
      <HumanAvatar position={[-0.1, 0.2, 0.15]} shirt="#38bdf8" seated typing={false} phase={2} />
      <HumanAvatar position={[-1.7, 0, 4.9]} rotationY={Math.PI / 2} shirt="#10b981" seated={false} typing={false} phase={3} />
      <HumanAvatar position={[1.7, 0, 4.9]} rotationY={-Math.PI / 2} shirt="#f472b6" seated={false} typing={false} phase={4} />
    </group>
  );
}

