"use client";

import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import { useStore } from "@/store/useStore";
import { playerConfig } from "@/lib/sceneConfig";

export default function Player() {
  const { camera } = useThree();
  const { enablePlayerControl } = useStore();

  const keysPressed = useRef<Set<string>>(new Set());
  const velocity = useRef(new Vector3());
  const direction = useRef(new Vector3());
  const rotation = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current.add(e.key.toLowerCase());
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current.delete(e.key.toLowerCase());
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useFrame((state, delta) => {
    if (!enablePlayerControl) return;

    const keys = keysPressed.current;
    direction.current.set(0, 0, 0);

    // WASD movement
    if (keys.has("w") || keys.has("arrowup")) {
      direction.current.z -= 1;
    }
    if (keys.has("s") || keys.has("arrowdown")) {
      direction.current.z += 1;
    }
    if (keys.has("a") || keys.has("arrowleft")) {
      direction.current.x -= 1;
    }
    if (keys.has("d") || keys.has("arrowright")) {
      direction.current.x += 1;
    }

    // Normalize and apply movement
    if (direction.current.length() > 0) {
      direction.current.normalize();

      // Apply rotation
      const rotatedDirection = direction.current
        .clone()
        .applyAxisAngle(new Vector3(0, 1, 0), rotation.current);

      velocity.current.lerp(
        rotatedDirection.multiplyScalar(playerConfig.moveSpeed),
        0.1
      );
    } else {
      velocity.current.lerp(new Vector3(), 0.1);
    }

    // Update camera position with boundaries
    const newPos = camera.position.clone().add(velocity.current.clone().multiplyScalar(delta));

    // Apply boundaries
    newPos.x = Math.max(-playerConfig.boundaryX, Math.min(playerConfig.boundaryX, newPos.x));
    newPos.z = Math.max(-playerConfig.boundaryZ, Math.min(playerConfig.boundaryZ, newPos.z));
    newPos.y = playerConfig.height;

    camera.position.copy(newPos);

    // Camera rotation (Q/E keys)
    if (keys.has("q")) {
      rotation.current += playerConfig.rotateSpeed * delta;
    }
    if (keys.has("e")) {
      rotation.current -= playerConfig.rotateSpeed * delta;
    }

    // Apply camera rotation
    camera.rotation.y = rotation.current;
  });

  return null;
}
