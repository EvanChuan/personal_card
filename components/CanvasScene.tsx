"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import { Stars } from "@react-three/drei";
import World from "./World";
import Player from "./Player";
import Hotspots from "./Hotspots";
import CameraController from "./CameraController";
import InfoPanel from "@/ui/InfoPanel";
import Navigation from "@/ui/Navigation";
import { useStore } from "@/store/useStore";

function Scene() {
  const setIsLoading = useStore((state) => state.setIsLoading);

  useEffect(() => {
    // Simulate loading completion
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [setIsLoading]);

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#4a9eff" />

      {/* Environment */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      {/* Scene components */}
      <World />
      <Hotspots />
      <Player />
      <CameraController />
    </>
  );
}

export default function CanvasScene() {
  return (
    <>
      <Canvas
        camera={{
          position: [0, 1.6, 5],
          fov: 75,
          near: 0.1,
          far: 1000,
        }}
        shadows
        gl={{ antialias: true }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      {/* UI Overlays */}
      <Navigation />
      <InfoPanel />
    </>
  );
}
