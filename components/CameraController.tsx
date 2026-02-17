"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import { useStore } from "@/store/useStore";
import { cameraPresets } from "@/lib/sceneConfig";

export default function CameraController() {
  const { camera } = useThree();
  const { mode, activePanel } = useStore();

  const targetPosition = useRef(new Vector3());
  const targetLookAt = useRef(new Vector3());
  const currentLookAt = useRef(new Vector3(0, 1, 0));

  useEffect(() => {
    if (mode === "focus" && activePanel) {
      const preset = cameraPresets[activePanel];
      if (preset) {
        targetPosition.current.set(...preset.position);
        targetLookAt.current.set(...preset.lookAt);
      }
    } else {
      // Free mode - camera follows player position
      targetLookAt.current.copy(
        camera.position
          .clone()
          .add(new Vector3(0, 0, -1).applyQuaternion(camera.quaternion))
      );
    }
  }, [mode, activePanel, camera]);

  useFrame((state, delta) => {
    if (mode === "focus") {
      // Smooth transition to target position
      camera.position.lerp(targetPosition.current, delta * 2);

      // Smooth look-at transition
      currentLookAt.current.lerp(targetLookAt.current, delta * 2);
      camera.lookAt(currentLookAt.current);
    }
  });

  return null;
}
