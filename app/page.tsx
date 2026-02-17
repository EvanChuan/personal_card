"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import LoadingScreen from "@/ui/LoadingScreen";

const CanvasScene = dynamic(() => import("@/components/CanvasScene"), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="w-screen h-screen">
      <Suspense fallback={<LoadingScreen />}>
        <CanvasScene />
      </Suspense>
    </main>
  );
}
