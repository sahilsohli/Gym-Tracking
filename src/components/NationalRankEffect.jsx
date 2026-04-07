import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGameStore } from '../stores/gameStore';
import * as THREE from 'three';

function EnergyWave() {
  const meshRef = useRef();
  const { currentRank } = useGameStore();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.material.uniforms.uTime.value = time;
  });

  const shaderArgs = {
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(currentRank.color) }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uColor;
      void main() {
        float wave = sin(vUv.y * 10.0 + uTime * 2.0) * 0.5 + 0.5;
        float alpha = wave * 0.2;
        gl_FragColor = vec4(uColor, alpha);
      }
    `
  };

  return (
    <mesh ref={meshRef} position={[0, 0, -2]} scale={[10, 10, 1]}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial {...shaderArgs} transparent />
    </mesh>
  );
}

export default function NationalRankEffect() {
  const { currentRank, performanceMode } = useGameStore();
  
  if (performanceMode || currentRank.name !== 'Shadow Monarch') return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: -2, pointerEvents: 'none', background: '#030308' }}>
      <Canvas>
        <EnergyWave />
      </Canvas>
    </div>
  );
}
