"use client";

import { useRef } from "react";
import { Mesh } from "three";
import { useFrame } from "@react-three/fiber";

export default function World() {
  const floorRef = useRef<Mesh>(null);

  return (
    <group>
      {/* Floor */}
      <mesh ref={floorRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>

      {/* Grid helper for reference */}
      <gridHelper args={[20, 20, "#444444", "#222222"]} position={[0, 0.01, 0]} />

      {/* Central platform - About zone */}
      <mesh position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[1.5, 1.5, 0.2, 32]} />
        <meshStandardMaterial color="#4a9eff" />
      </mesh>

      {/* 3D Reconstruction zone - Left front */}
      <group position={[-3, 0, 1]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#ff6b6b" />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.1, 32]} />
          <meshStandardMaterial color="#ff6b6b" opacity={0.5} transparent />
        </mesh>
      </group>

      {/* Software Engineering zone - Right front */}
      <group position={[3, 0, 1]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <octahedronGeometry args={[0.7]} />
          <meshStandardMaterial color="#51cf66" />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.1, 32]} />
          <meshStandardMaterial color="#51cf66" opacity={0.5} transparent />
        </mesh>
      </group>

      {/* Robotics zone - Back center */}
      <group position={[0, 0, -3]}>
        <mesh position={[0, 0.6, 0]} castShadow>
          <torusGeometry args={[0.5, 0.2, 16, 32]} />
          <meshStandardMaterial color="#ffd93d" />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.1, 32]} />
          <meshStandardMaterial color="#ffd93d" opacity={0.5} transparent />
        </mesh>
      </group>

      {/* Finance zone - Back left */}
      <group position={[-2.5, 0, -2.5]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <dodecahedronGeometry args={[0.5]} />
          <meshStandardMaterial color="#a78bfa" />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.1, 32]} />
          <meshStandardMaterial color="#a78bfa" opacity={0.5} transparent />
        </mesh>
      </group>

      {/* Sport zone - Back right */}
      <group position={[2.5, 0, -2.5]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <icosahedronGeometry args={[0.6]} />
          <meshStandardMaterial color="#ff9f43" />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.1, 32]} />
          <meshStandardMaterial color="#ff9f43" opacity={0.5} transparent />
        </mesh>
      </group>

      {/* Ambient environment boxes */}
      <mesh position={[-5, 1, -5]} castShadow>
        <boxGeometry args={[0.5, 2, 0.5]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[5, 1, -5]} castShadow>
        <boxGeometry args={[0.5, 2, 0.5]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[-5, 1, 5]} castShadow>
        <boxGeometry args={[0.5, 2, 0.5]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[5, 1, 5]} castShadow>
        <boxGeometry args={[0.5, 2, 0.5]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
    </group>
  );
}
