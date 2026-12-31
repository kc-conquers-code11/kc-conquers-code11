'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, OrbitControls, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { DossierItem, ZONES, ZoneKey } from '@/data/studioData';
import { makeTextCardTexture, makeWoodTexture } from '@/utils/textures';
import { FounderCabin } from './FounderCabin';
import { CoffeeLounge } from './CoffeeLounge';
import { TeamAndMeeting } from './TeamAndMeeting';
import { ServerRoom } from './ServerRoom';

interface SceneProps {
  activeZone: ZoneKey | null;
  onClearGlide: () => void;
  lightsOn: boolean;
  isStanding: boolean;
  onSelect: (item: DossierItem) => void;
}

function CameraRig({ activeZone, onClearGlide }: { activeZone: ZoneKey | null; onClearGlide: () => void }) {
  const { camera, size } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const keys = useRef<Record<string, boolean>>({});
  const forward = useMemo(() => new THREE.Vector3(), []);
  const right = useMemo(() => new THREE.Vector3(), []);
  const delta = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = size.width / size.height < 1 ? 60 : 45;
    cam.updateProjectionMatrix();
  }, [camera, size]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = true; };
    const up = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = false; };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useFrame(() => {
    const ctrl = controlsRef.current;
    if (!ctrl) return;

    if (activeZone) {
      const z = ZONES[activeZone];
      camera.position.lerp(new THREE.Vector3(...z.cam), 0.07);
      ctrl.target.lerp(new THREE.Vector3(...z.target), 0.07);
      if (camera.position.distanceTo(new THREE.Vector3(...z.cam)) < 0.06) onClearGlide();
    }

    const speed = 0.09;
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();
    right.crossVectors(forward, camera.up).normalize();
    delta.set(0, 0, 0);
    if (keys.current['w'] || keys.current['arrowup']) delta.addScaledVector(forward, speed);
    if (keys.current['s'] || keys.current['arrowdown']) delta.addScaledVector(forward, -speed);
    if (keys.current['d'] || keys.current['arrowright']) delta.addScaledVector(right, speed);
    if (keys.current['a'] || keys.current['arrowleft']) delta.addScaledVector(right, -speed);
    if (delta.lengthSq() > 0) {
      onClearGlide();
      camera.position.add(delta);
      ctrl.target.add(delta);
    }
    ctrl.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.06}
      target={[0.1, 1.35, -0.35]}
      minDistance={2.8}
      maxDistance={36}
      maxPolarAngle={Math.PI / 2 - 0.05}
      onStart={onClearGlide}
    />
  );
}

function OfficeShell({ lightsOn }: { lightsOn: boolean }) {
  const rgbRef = useRef<THREE.MeshBasicMaterial>(null);
  const darkOakTex = useMemo(() => makeWoodTexture('#141820', '#0b0e14', 14, 5), []);
  const recepTex = useMemo(
    () =>
      makeTextCardTexture(512, 128, (ctx) => {
        ctx.fillStyle = '#090e14';
        ctx.fillRect(0, 0, 512, 128);
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, 504, 120);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('KC · PRODUCT LABS', 72, 76);
      }),
    []
  );

  useFrame(({ clock }) => {
    if (lightsOn && rgbRef.current) {
      rgbRef.current.color.setHSL((clock.getElapsedTime() * 0.15) % 1, 0.85, 0.62);
    }
  });

  return (
    <group>
      <color attach="background" args={[lightsOn ? '#e8dfd1' : '#070a0f']} />
      <fogExp2 attach="fog" args={[lightsOn ? '#e8dfd1' : '#070a0f', lightsOn ? 0.02 : 0.038]} />

      <hemisphereLight args={['#e2e8f0', '#0b1017', 0.45]} />
      <ambientLight intensity={lightsOn ? 1.1 : 0.45} color="#94a3b8" />
      <directionalLight position={[-2, 6, 5]} intensity={lightsOn ? 1.3 : 0.25} color="#fff5e6" castShadow />

      {/* Floor, Wall & Ceiling */}
      <mesh position={[7.2, 0, 2.8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[44, 14]} />
        <meshStandardMaterial map={darkOakTex} color={lightsOn ? '#ffffff' : '#94a3b8'} roughness={0.38} metalness={0.12} />
      </mesh>
      <mesh position={[7.2, 2.6, -1.65]} receiveShadow>
        <boxGeometry args={[44, 5.2, 0.2]} />
        <meshStandardMaterial color={lightsOn ? '#efe7da' : '#0e141f'} roughness={0.85} />
      </mesh>
      <mesh position={[7.2, 4.75, 2.8]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 14]} />
        <meshStandardMaterial color="#080c12" roughness={0.9} />
      </mesh>

      {/* RGB LED Strip */}
      <mesh position={[0, 1.05, -1.52]}>
        <boxGeometry args={[5.6, 0.04, 0.04]} />
        <meshBasicMaterial ref={rgbRef} color="#10b981" transparent opacity={lightsOn ? 0.95 : 0.2} />
      </mesh>

      {/* Split ACs in every room */}
      {[-9.5, -0.2, 8.8, 16.0, 23.8].map((acX, i) => (
        <group key={i} position={[acX, 4.05, -1.42]}>
          <mesh>
            <boxGeometry args={[1.75, 0.42, 0.32]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.3} metalness={0.1} />
          </mesh>
          <mesh position={[0, -0.14, 0.15]}>
            <boxGeometry args={[1.55, 0.07, 0.06]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0.72, -0.05, 0.165]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
        </group>
      ))}

      {/* Zone Glass Partitions */}
      {[-4.6, 4.8, 12.6].map((gx, i) => (
        <group key={i}>
          <mesh position={[gx, 2.1, 0.45]}>
            <boxGeometry args={[0.05, 4.2, 4.2]} />
            <meshPhysicalMaterial color="#93c5fd" transparent opacity={0.14} roughness={0.08} />
          </mesh>
          <mesh position={[gx, 4.2, 0.45]}>
            <boxGeometry args={[0.1, 0.08, 4.3]} />
            <meshStandardMaterial color="#c4a46c" metalness={0.8} roughness={0.28} />
          </mesh>
        </group>
      ))}

      {/* Reception Lounge */}
      <mesh position={[-1.1, 0.525, 4.4]}>
        <boxGeometry args={[2.8, 1.05, 0.8]} />
        <meshStandardMaterial color="#111827" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[-1.1, 0.58, 4.81]}>
        <planeGeometry args={[2.4, 0.6]} />
        <meshBasicMaterial map={recepTex} />
      </mesh>

      {/* Front Panoramic Glass Curtain Wall + Mullions */}
      <mesh position={[7.2, 2.375, 8.2]}>
        <boxGeometry args={[44, 4.75, 0.06]} />
        <meshPhysicalMaterial color="#93c5fd" transparent opacity={0.08} roughness={0.06} />
      </mesh>
      {[-14, -9.75, -5.5, -1.25, 3, 7.25, 11.5, 15.75, 20, 24.25].map((mx, i) => (
        <mesh key={i} position={[mx, 2.375, 8.2]}>
          <boxGeometry args={[0.08, 4.75, 0.12]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} />
        </mesh>
      ))}

      {/* Recessed Linear Ceiling Light Bars */}
      {[
        { x: -9.5, c: '#fbbf24' },
        { x: 0, c: '#10b981' },
        { x: 8.8, c: '#38bdf8' },
        { x: 16.0, c: '#a78bfa' },
        { x: 23.8, c: '#ef4444' },
      ].map((b, i) => (
        <mesh key={i} position={[b.x, 4.6, 0.1]}>
          <boxGeometry args={[4.2, 0.06, 0.14]} />
          <meshBasicMaterial color={b.c} />
        </mesh>
      ))}

      {/* Tall Indoor Planters */}
      {[-4.2, 4.4, 12.2, -12.0, 19.2].map((px, i) => (
        <group key={i} position={[px, 0, 6.8]}>
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.3, 0.24, 0.6, 16]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.85, 0]}>
            <sphereGeometry args={[0.28, 12, 12]} />
            <meshStandardMaterial color="#10b981" roughness={0.75} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function StudioScene({ activeZone, onClearGlide, lightsOn, isStanding, onSelect }: SceneProps) {
  const walnutTex = useMemo(() => makeWoodTexture('#3b2618', '#22140c', 2, 1), []);

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0.3, 3.0, 7.2], fov: 45, near: 0.1, far: 60 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
      style={{ position: 'fixed', inset: 0, touchAction: 'none' }}
    >
      <Environment preset="city" />
      <OfficeShell lightsOn={lightsOn} />
      <ContactShadows position={[5, 0.015, 2]} opacity={0.4} scale={40} blur={2.2} far={4} />
      <FounderCabin walnutTex={walnutTex} isStanding={isStanding} onSelect={onSelect} />
      <CoffeeLounge walnutTex={walnutTex} />
      <TeamAndMeeting walnutTex={walnutTex} />
      <ServerRoom />
      <CameraRig activeZone={activeZone} onClearGlide={onClearGlide} />
      <EffectComposer>
        <Bloom luminanceThreshold={0.85} intensity={0.45} mipmapBlur />
      </EffectComposer>
    </Canvas>
  );
}

