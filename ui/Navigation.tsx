"use client";

import { useStore } from "@/store/useStore";
import { hotspots } from "@/lib/sceneConfig";
import { Map } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const { mode, setMode, setActivePanel, setEnablePlayerControl } = useStore();
  const [isOpen, setIsOpen] = useState(false);

  if (mode === "focus") return null;

  const handleHotspotClick = (panelType: typeof hotspots[0]["panelType"]) => {
    setMode("focus");
    setActivePanel(panelType);
    setEnablePlayerControl(false);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 right-4 z-30 bg-gray-900/80 backdrop-blur-sm p-3 rounded-full border border-gray-700 hover:bg-gray-800 transition-colors"
        aria-label="Toggle navigation"
      >
        <Map size={24} />
      </button>

      {/* Navigation Panel */}
      <div
        className={`fixed top-4 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-4 z-30 bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-700 p-4 transition-all ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 md:opacity-100 pointer-events-none md:pointer-events-auto"
        }`}
      >
        <h3 className="text-sm font-semibold mb-3 text-gray-400">EXPLORE ZONES</h3>
        <div className="space-y-2">
          {hotspots.map((hotspot) => (
            <button
              key={hotspot.panelType}
              onClick={() => handleHotspotClick(hotspot.panelType)}
              className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors group flex items-center gap-3"
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: hotspot.color }}
              ></div>
              <span className="text-sm group-hover:text-white text-gray-300">
                {hotspot.name}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-700">
          <p className="text-xs text-gray-500 text-center">
            Use WASD or arrows to move
          </p>
        </div>
      </div>
    </>
  );
}
