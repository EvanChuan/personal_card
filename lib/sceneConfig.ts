import { Vector3 } from "three";
import { PanelType } from "@/store/useStore";

export interface CameraPreset {
  position: [number, number, number];
  lookAt: [number, number, number];
}

export interface HotspotConfig {
  name: string;
  panelType: PanelType;
  cameraPreset: CameraPreset;
  color?: string;
}

// Camera presets for each zone
export const cameraPresets: Record<string, CameraPreset> = {
  default: {
    position: [0, 1.6, 5],
    lookAt: [0, 1, 0],
  },
  about: {
    position: [0, 1.8, 3],
    lookAt: [0, 1.5, 0],
  },
  "3d-reconstruction": {
    position: [-3, 1.5, 2],
    lookAt: [-2, 1, 0],
  },
  software: {
    position: [3, 1.5, 2],
    lookAt: [2, 1, 0],
  },
  robotics: {
    position: [0, 1.5, -2],
    lookAt: [0, 1, -1],
  },
  finance: {
    position: [-2, 2, -2],
    lookAt: [-1, 1.5, -1],
  },
  sport: {
    position: [2, 1.5, -2],
    lookAt: [1, 1, -1],
  },
};

// Hotspot configurations
export const hotspots: HotspotConfig[] = [
  {
    name: "About",
    panelType: "about",
    cameraPreset: cameraPresets.about,
    color: "#4a9eff",
  },
  {
    name: "3D Reconstruction",
    panelType: "3d-reconstruction",
    cameraPreset: cameraPresets["3d-reconstruction"],
    color: "#ff6b6b",
  },
  {
    name: "Software Engineering",
    panelType: "software",
    cameraPreset: cameraPresets.software,
    color: "#51cf66",
  },
  {
    name: "Robotics",
    panelType: "robotics",
    cameraPreset: cameraPresets.robotics,
    color: "#ffd93d",
  },
  {
    name: "Finance & Investment",
    panelType: "finance",
    cameraPreset: cameraPresets.finance,
    color: "#a78bfa",
  },
  {
    name: "Sports & Hobbies",
    panelType: "sport",
    cameraPreset: cameraPresets.sport,
    color: "#ff9f43",
  },
];

// Player movement config
export const playerConfig = {
  moveSpeed: 3.5,
  rotateSpeed: 0.8,
  height: 1.6,
  boundaryX: 8,
  boundaryZ: 8,
};
