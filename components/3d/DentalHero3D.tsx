'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedTooth() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  const geometry = useMemo(() => {
    // Create a simple tooth-like shape using BoxGeometry with modifications
    return new THREE.BoxGeometry(0.8, 1.2, 0.8);
  }, []);

  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.5}>
      <mesh ref={meshRef} geometry={geometry}>
        <MeshDistortMaterial
          color="#0066CC"
          attach="material"
          distort={0.3}
          speed={1.5}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

function BackgroundSpheres() {
  return (
    <>
      <Sphere args={[0.3]} position={[-3, 2, -2]}>
        <MeshDistortMaterial
          color="#60A5FA"
          transparent
          opacity={0.3}
          distort={0.4}
          speed={2}
        />
      </Sphere>
      <Sphere args={[0.2]} position={[3, -1, -1]}>
        <MeshDistortMaterial
          color="#3B82F6"
          transparent
          opacity={0.4}
          distort={0.5}
          speed={1.5}
        />
      </Sphere>
      <Sphere args={[0.15]} position={[2, 2, 1]}>
        <MeshDistortMaterial
          color="#1E40AF"
          transparent
          opacity={0.2}
          distort={0.3}
          speed={3}
        />
      </Sphere>
    </>
  );
}

export default function DentalHero3D() {
  return (
    <div className="w-full h-[600px] relative">
      <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 45,
        }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0066CC" />
        
        <AnimatedTooth />
        <BackgroundSpheres />
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={true}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-50/50 to-transparent pointer-events-none" />
    </div>
  );
}