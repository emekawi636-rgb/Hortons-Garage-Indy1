"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

import { useState, useEffect } from "react";

function DynamicCarParts() {
  const ref = useRef<THREE.Mesh>(null);
  const [partType, setPartType] = useState<"gear" | "piston" | "wheel">("gear");

  useEffect(() => {
    const interval = setInterval(() => {
      setPartType((prev) => {
        if (prev === "gear") return "piston";
        if (prev === "piston") return "wheel";
        return "gear";
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    // Keep it rotating smoothly in place
    ref.current.rotation.x += delta * 0.15;
    ref.current.rotation.y += delta * 0.12;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.2}>
      <mesh ref={ref} scale={1.15}>
        
        {partType === "gear" && (
          <>
            <cylinderGeometry args={[2, 2, 0.5, 24, 1, true]} />
            <meshBasicMaterial wireframe color="#3b82f6" transparent opacity={0.7} />
          </>
        )}

        {partType === "piston" && (
          <>
            <boxGeometry args={[0.5, 3.2, 0.4]} />
            <meshBasicMaterial wireframe color="#3b82f6" transparent opacity={0.7} />
          </>
        )}

        {partType === "wheel" && (
          <>
            <torusGeometry args={[1.6, 0.3, 16, 100]} />
            <meshBasicMaterial wireframe color="#3b82f6" transparent opacity={0.7} />
          </>
        )}

      </mesh>
    </Float>
  );
}


function InnerCore() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.2;
    ref.current.rotation.z += delta * 0.14;
  });
  return (
    <mesh ref={ref} scale={0.55}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial wireframe color="#22d3ee" transparent opacity={0.7} />
    </mesh>
  );
}

function generateParticlePositions(count: number) {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 6 + Math.random() * 6;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
    arr[i * 3 + 2] = r * Math.cos(phi);
  }
  return arr;
}

const PARTICLE_POSITIONS = generateParticlePositions(900);

function ParticleField() {
  return (
    <Points positions={PARTICLE_POSITIONS} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#67e8f9" size={0.035} sizeAttenuation depthWrite={false} opacity={0.65} />
    </Points>
  );
}

function Rig() {
  useFrame((state) => {
    const { x } = state.pointer;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, x * 0.8, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, -x * 0.4, 0.05);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <Rig />
      <ParticleField />
      <DynamicCarParts />
      <InnerCore />
    </Canvas>
  );
}
