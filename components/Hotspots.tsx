"use client";

import { useRef, useState } from "react";
import { Mesh } from "three";
import { useFrame } from "@react-three/fiber";
import { Text, Html } from "@react-three/drei";
import { useStore } from "@/store/useStore";
import { hotspots } from "@/lib/sceneConfig";

interface HotspotProps {
  position: [number, number, number];
  color: string;
  label: string;
  onClick: () => void;
}

function Hotspot({ position, color, label, onClick }: HotspotProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.2 : 1}
      >
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.8 : 0.4}
          transparent
          opacity={0.8}
        />
      </mesh>

      {hovered && (
        <Html center distanceFactor={8}>
          <div className="bg-black/80 backdrop-blur-sm px-3 py-2 rounded-lg border border-gray-700 whitespace-nowrap pointer-events-none">
            <p className="text-sm font-semibold">{label}</p>
          </div>
        </Html>
      )}

      {/* Light ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]}>
        <ringGeometry args={[0.3, 0.5, 32]} />
        <meshBasicMaterial color={color} transparent opacity={hovered ? 0.4 : 0.2} />
      </mesh>
    </group>
  );
}

export default function Hotspots() {
  const { setMode, setActivePanel, setEnablePlayerControl } = useStore();

  const hotspotPositions: Record<string, [number, number, number]> = {
    about: [0, 1.2, 0],
    "3d-reconstruction": [-3, 1.2, 1],
    software: [3, 1.2, 1],
    robotics: [0, 1.2, -3],
    finance: [-2.5, 1.2, -2.5],
    sport: [2.5, 1.2, -2.5],
  };

  const handleHotspotClick = (panelType: typeof hotspots[0]["panelType"]) => {
    setMode("focus");
    setActivePanel(panelType);
    setEnablePlayerControl(false);
  };

  return (
    <>
      {hotspots.map((hotspot) => (
        <Hotspot
          key={hotspot.panelType}
          position={hotspotPositions[hotspot.panelType as string]}
          color={hotspot.color || "#ffffff"}
          label={hotspot.name}
          onClick={() => handleHotspotClick(hotspot.panelType)}
        />
      ))}
    </>
  );
}
