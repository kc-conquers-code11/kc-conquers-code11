'use client';

import { useRef, Suspense, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';

interface AvatarProps {
  position: [number, number, number];
  rotationY?: number;
  shirt?: string;
  hair?: string;
  skin?: string;
  seated?: boolean;
  typing?: boolean;
  isFounder?: boolean;
  phase?: number;
  glbUrl?: string;
}

function GlbCharacter({ glbUrl, position, rotationY = 0 }: { glbUrl: string; position: [number, number, number]; rotationY?: number }) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(glbUrl);
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    const first = Object.values(actions)[0];
    first?.reset().fadeIn(0.2).play();
  }, [actions]);

  return (
    <group ref={group} position={position} rotation={[0, rotationY, 0]}>
      <primitive object={scene.clone()} />
    </group>
  );
}

export function HumanAvatar({
  position,
  rotationY = 0,
  shirt = '#10b981',
  hair = '#111827',
  skin = '#d4956a',
  seated = true,
  typing = true,
  isFounder = false,
  phase = 0,
  glbUrl,
}: AvatarProps) {
  const headRef = useRef<THREE.Group>(null);
  const armLRef = useRef<THREE.Group>(null);
  const armRRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + phase;
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * (isFounder ? 0.5 : 0.9)) * (isFounder ? 0.14 : 0.16);
      headRef.current.rotation.x = Math.sin(t * 1.1) * 0.05;
    }
    if (!isFounder && armLRef.current && armRRef.current) {
      if (typing) {
        armLRef.current.rotation.x = Math.sin(t * 7) * 0.08;
        armRRef.current.rotation.x = Math.cos(t * 7) * 0.08;
      } else {
        armRRef.current.rotation.x = Math.sin(t * 1.8) * 0.2;
      }
    }
  });

  if (glbUrl) {
    return (
      <Suspense fallback={null}>
        <GlbCharacter glbUrl={glbUrl} position={position} rotationY={rotationY} />
      </Suspense>
    );
  }

  const hipY = seated ? 0.58 : 0.9;
  const jacketColor = isFounder ? '#111827' : shirt;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {seated && (
        <group>
          <mesh position={[0, 0.21, 0]}>
            <cylinderGeometry args={[0.04, 0.24, 0.42, 12]} />
            <meshStandardMaterial color={isFounder ? '#c4a46c' : '#0f172a'} metalness={0.75} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.46, 0.02]} castShadow>
            <boxGeometry args={[isFounder ? 0.68 : 0.48, 0.1, isFounder ? 0.62 : 0.46]} />
            <meshStandardMaterial color="#1a1412" roughness={0.48} />
          </mesh>
          <mesh position={[0, isFounder ? 0.96 : 0.78, isFounder ? 0.3 : 0.24]} rotation={[0.08, 0, 0]} castShadow>
            <boxGeometry args={[isFounder ? 0.64 : 0.44, isFounder ? 0.92 : 0.56, 0.09]} />
            <meshStandardMaterial color="#1a1412" roughness={0.48} />
          </mesh>
          {isFounder && (
            <mesh position={[0, 1.44, 0.33]}>
              <boxGeometry args={[0.36, 0.14, 0.1]} />
              <meshStandardMaterial color="#c4a46c" metalness={0.85} roughness={0.22} />
            </mesh>
          )}
        </group>
      )}

      {/* Legs & Shoes */}
      {[-0.1, 0.1].map((lx, idx) =>
        seated ? (
          <group key={idx}>
            <mesh position={[lx, 0.53, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.068, 0.06, 0.38, 12]} />
              <meshStandardMaterial color="#0f172a" roughness={0.82} />
            </mesh>
            <mesh position={[lx, 0.28, -0.32]}>
              <cylinderGeometry args={[0.056, 0.046, 0.44, 12]} />
              <meshStandardMaterial color="#0f172a" roughness={0.82} />
            </mesh>
            <mesh position={[lx, 0.04, -0.36]}>
              <boxGeometry args={[0.09, 0.06, 0.17]} />
              <meshStandardMaterial color="#09090b" roughness={0.45} />
            </mesh>
          </group>
        ) : (
          <group key={idx}>
            <mesh position={[lx, 0.45, 0]}>
              <cylinderGeometry args={[0.068, 0.052, 0.84, 12]} />
              <meshStandardMaterial color="#0f172a" roughness={0.82} />
            </mesh>
            <mesh position={[lx, 0.03, -0.04]}>
              <boxGeometry args={[0.09, 0.06, 0.18]} />
              <meshStandardMaterial color="#09090b" roughness={0.45} />
            </mesh>
          </group>
        )
      )}

      {/* Sculpted Oval Torso */}
      <mesh position={[0, hipY + 0.24, 0.04]} scale={[1.18, 1, 0.72]} rotation={[typing && seated && !isFounder ? -0.1 : 0.04, 0, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.145, 0.48, 16]} />
        <meshStandardMaterial color={jacketColor} roughness={0.62} />
      </mesh>

      {isFounder && (
        <mesh position={[0, hipY + 0.3, -0.06]} rotation={[0.04, 0, 0]}>
          <boxGeometry args={[0.12, 0.32, 0.03]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.7} />
        </mesh>
      )}

      <mesh position={[0, hipY + 0.52, 0.02]}>
        <cylinderGeometry args={[0.044, 0.05, 0.1, 12]} />
        <meshStandardMaterial color={skin} roughness={0.58} />
      </mesh>

      {/* Head, Hair, Ears, Eyes & Glasses */}
      <group ref={headRef} position={[0, hipY + 0.66, 0.02]}>
        <mesh scale={[0.92, 1.06, 0.96]} castShadow>
          <sphereGeometry args={[0.125, 20, 18]} />
          <meshStandardMaterial color={skin} roughness={0.58} />
        </mesh>
        <mesh position={[0, 0.015, 0]} scale={[0.94, 1.05, 0.98]}>
          <sphereGeometry args={[0.13, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
          <meshStandardMaterial color={hair} roughness={0.68} />
        </mesh>
        <mesh position={[0, 0.01, 0.025]}>
          <sphereGeometry args={[0.118, 14, 12]} />
          <meshStandardMaterial color={hair} roughness={0.68} />
        </mesh>
        {[-0.115, 0.115].map((ex, idx) => (
          <mesh key={idx} position={[ex, 0, 0]}>
            <sphereGeometry args={[0.026, 8, 8]} />
            <meshStandardMaterial color={skin} roughness={0.58} />
          </mesh>
        ))}
        {[-0.04, 0.04].map((ex, idx) => (
          <mesh key={idx} position={[ex, 0.012, -0.114]}>
            <sphereGeometry args={[0.012, 8, 8]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>
        ))}
        {isFounder && (
          <group>
            {[-0.048, 0.048].map((gx, idx) => (
              <mesh key={idx} position={[gx, 0.015, -0.122]}>
                <torusGeometry args={[0.032, 0.005, 8, 16]} />
                <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.2} />
              </mesh>
            ))}
            <mesh position={[0, 0.018, -0.125]}>
              <boxGeometry args={[0.028, 0.007, 0.007]} />
              <meshStandardMaterial color="#1e293b" metalness={0.85} />
            </mesh>
          </group>
        )}
      </group>

      {/* Articulated Arms */}
      {[-1, 1].map((side) => (
        <group
          key={side}
          ref={side === -1 ? armLRef : armRRef}
          position={[side * 0.21, hipY + 0.43, 0.03]}
        >
          <mesh>
            <sphereGeometry args={[0.052, 10, 10]} />
            <meshStandardMaterial color={jacketColor} roughness={0.62} />
          </mesh>
          <mesh position={[0, -0.1, -0.07]} rotation={[isFounder ? 0.35 : typing ? 0.72 : 0.28, 0, 0]}>
            <cylinderGeometry args={[0.046, 0.04, 0.25, 10]} />
            <meshStandardMaterial color={jacketColor} roughness={0.62} />
          </mesh>
          <mesh position={[0, -0.2, -0.14]}>
            <sphereGeometry args={[0.04, 10, 10]} />
            <meshStandardMaterial color={jacketColor} roughness={0.62} />
          </mesh>
          <mesh position={[0, -0.2, -0.26]} rotation={[isFounder ? 1.55 : typing ? 1.45 : 0.95, 0, 0]}>
            <cylinderGeometry args={[0.038, 0.03, 0.23, 10]} />
            <meshStandardMaterial color={isFounder ? jacketColor : skin} roughness={0.58} />
          </mesh>
          <mesh position={[0, -0.2, -0.37]}>
            <sphereGeometry args={[0.034, 10, 10]} />
            <meshStandardMaterial color={skin} roughness={0.58} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

