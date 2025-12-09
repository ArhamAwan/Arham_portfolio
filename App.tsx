import React, { Suspense } from 'react';
import { Scene3D } from './components/Scene3D';
import { Overlay } from './components/Overlay';

export default function App() {
  return (
    <div className="relative w-full min-h-screen bg-transparent">
      {/* 3D Background Layer */}
      <div className="fixed inset-0 z-0">
        <Suspense fallback={null}>
          <Scene3D />
        </Suspense>
      </div>
      
      {/* Scrollable Content Layer - Renders immediately */}
      <Overlay />
    </div>
  );
}