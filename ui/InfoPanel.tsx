"use client";

import { useStore } from "@/store/useStore";
import { X } from "lucide-react";

export default function InfoPanel() {
  const { activePanel, setActivePanel, setMode, setEnablePlayerControl } = useStore();

  if (!activePanel) return null;

  const handleClose = () => {
    setActivePanel(null);
    setMode("free");
    setEnablePlayerControl(true);
  };

  const panelContent = {
    about: {
      title: "About Me",
      content: (
        <div className="space-y-4">
          <div className="text-center mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4"></div>
            <h2 className="text-2xl font-bold">Evan Chuan</h2>
            <p className="text-gray-400">張育銓</p>
          </div>
          <p className="text-gray-300 leading-relaxed">
            Passionate 3D Reconstruction Engineer and Software Developer specialized in computer vision,
            robotics, and immersive 3D experiences.
          </p>
        </div>
      ),
    },
    "3d-reconstruction": {
      title: "3D Reconstruction",
      content: (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-blue-400">Core Technologies</h3>
          <ul className="space-y-2 text-gray-300">
            <li>• Structure from Motion (SfM)</li>
            <li>• Multi-View Stereo (MVS)</li>
            <li>• Neural Radiance Fields (NeRF)</li>
            <li>• Point Cloud Processing</li>
          </ul>
          <div className="mt-4">
            <h3 className="text-xl font-semibold text-blue-400 mb-2">Tools & Frameworks</h3>
            <div className="flex flex-wrap gap-2">
              {["Blender", "COLMAP", "Open3D", "OpenCV"].map((tool) => (
                <span key={tool} className="px-3 py-1 bg-blue-500/20 rounded-full text-sm">{tool}</span>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    software: {
      title: "Software Engineering",
      content: (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-green-400">Skills & Expertise</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1">
                <span>C++ / Python</span>
                <span>90%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "90%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span>JavaScript / React</span>
                <span>85%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "85%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span>Three.js / WebGL</span>
                <span>80%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "80%" }}></div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    robotics: {
      title: "Robotics Engineering",
      content: (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-yellow-400">Expertise Areas</h3>
          <ul className="space-y-2 text-gray-300">
            <li>• Autonomous Navigation & SLAM</li>
            <li>• Sensor Fusion & Control Systems</li>
            <li>• Computer Vision Integration</li>
            <li>• ROS / ROS2 Development</li>
          </ul>
        </div>
      ),
    },
    finance: {
      title: "Finance & Investment",
      content: (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-purple-400">Investment Philosophy</h3>
          <p className="text-gray-300">
            Long-term value investing with a focus on diversification and risk management.
          </p>
          <div className="mt-4">
            <h3 className="text-xl font-semibold text-purple-400 mb-2">Focus Areas</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• ETF Portfolio Management</li>
              <li>• Tech Industry Analysis</li>
              <li>• Risk Assessment</li>
            </ul>
          </div>
        </div>
      ),
    },
    sport: {
      title: "Sports & Hobbies",
      content: (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-orange-400">Activities</h3>
          <ul className="space-y-2 text-gray-300">
            <li>🏋️ Strength Training</li>
            <li>🏃 Running & Cardio</li>
            <li>🎮 Gaming & VR Experiences</li>
            <li>📚 Tech & Science Reading</li>
          </ul>
          <p className="text-gray-400 text-sm mt-4">
            Maintaining a healthy work-life balance through physical activities and continuous learning.
          </p>
        </div>
      ),
    },
  };

  const content = panelContent[activePanel];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 flex items-end md:items-center justify-center p-4">
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-gray-700">
        <div className="sticky top-0 bg-gradient-to-r from-gray-900 to-gray-800 p-6 border-b border-gray-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold">{content.title}</h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-700 rounded-full transition-colors"
            aria-label="Close panel"
          >
            <X size={24} />
          </button>
        </div>
        <div className="p-6">{content.content}</div>
        <div className="sticky bottom-0 bg-gradient-to-r from-gray-900 to-gray-800 p-6 border-t border-gray-700">
          <button
            onClick={handleClose}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Back to Explore
          </button>
        </div>
      </div>
    </div>
  );
}
