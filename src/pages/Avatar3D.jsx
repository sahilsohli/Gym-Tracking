import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Sparkles, Float, Stars } from '@react-three/drei';
import { useGameStore } from '../stores/gameStore';
import PremiumOverlay from '../components/PremiumOverlay';

function ShadowCore({ color }) {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1.5, 64, 64]}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0}
          metalness={0.8}
          emissive={color}
          emissiveIntensity={0.5}
        />
      </Sphere>
      <Sparkles count={200} scale={5} size={2} speed={0.4} opacity={0.5} color={color} />
    </Float>
  );
}

export default function Avatar3D({ onNavigate }) {
  const { currentRank, premiumTier, activeTrial } = useGameStore();
  const isLocked = premiumTier !== 'ultra' && activeTrial !== 'avatar';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.3rem,2.5vw,1.8rem)', fontWeight: 800, background: 'linear-gradient(135deg,#60a5fa,#a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 6 }}>
        🧍 3D SHADOW AVATAR
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 12 }}>Ultra Premium: Your power manifested as a dynamic 3D Core.</p>

      {premiumTier !== 'ultra' && <PremiumOverlay featureId="avatar" onUpgrade={() => onNavigate('pricing')} />}

      <div className="glass-panel" style={{ flex: 1, minHeight: 500, position: 'relative', overflow: 'hidden', padding: 0, pointerEvents: isLocked ? 'none' : 'auto' }}>
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color={currentRank.color} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color={'#4c1d95'} />
          
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          <ShadowCore color={currentRank.color} />

          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            autoRotate 
            autoRotateSpeed={0.5}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.5}
          />
        </Canvas>

        {/* Overlay UI inside 3D viewer */}
        <div style={{ position: 'absolute', bottom: 20, left: 20, right: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', pointerEvents: 'none' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--neon-cyan)', letterSpacing: 2 }}>CORE STATUS</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, color: currentRank.color, textShadow: `0 0 10px ${currentRank.color}` }}>
              {currentRank.name}-CLASS
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>INTEGRITY</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--neon-green)' }}>100%</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
