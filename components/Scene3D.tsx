import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Stars, Float, MeshDistortMaterial, Sparkles, Text, GradientTexture } from '@react-three/drei';
import * as THREE from 'three';

// --- Components ---

/**
 * Camera Rig that moves slightly based on mouse position for parallax effect
 */
const CameraRig = () => {
  useFrame((state) => {
    // Smoothly interpolate camera position based on mouse coordinates
    const x = state.pointer.x * 2; // Range -2 to 2
    const y = state.pointer.y * 1 + 2; // Range 1 to 3
    
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, x, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, y, 0.05);
    
    // Look slightly downwards into the distance
    state.camera.lookAt(0, 0, -20);
  });
  return null;
};

/**
 * Infinite scrolling retro grid
 */
const RetroGrid = () => {
  const gridRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (gridRef.current) {
      // Move grid towards camera to simulate speed
      gridRef.current.position.z = (state.clock.getElapsedTime() * 10) % 10;
    }
  });

  return (
    <group position={[0, -2.5, -30]}>
      {/* Moving Grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} ref={gridRef}>
        <planeGeometry args={[100, 100, 50, 50]} />
        <meshBasicMaterial 
          color="#d946ef" // Fuchsia
          wireframe 
          transparent 
          opacity={0.15} 
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Floor to block stars below */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial color="#050314" /> 
      </mesh>
    </group>
  );
};

/**
 * Aesthetic Synthwave Sun on the horizon
 */
const RetroSun = () => {
  return (
    <group position={[0, 8, -80]}>
        <mesh>
            <circleGeometry args={[25, 64]} />
            <meshBasicMaterial>
               <GradientTexture
                  stops={[0, 0.4, 0.8, 1]} 
                  colors={['#facc15', '#f43f5e', '#d946ef', '#0f0c29']} 
                  size={1024} 
               />
            </meshBasicMaterial>
        </mesh>
        {/* Inner glow */}
        <pointLight intensity={2} color="#f43f5e" distance={100} decay={2} />
    </group>
  );
};

/**
 * Floating Skill Shapes with "Glitch/Liquid" Material
 */
const SkillShape = ({ position, color, type, label }: { position: [number, number, number], color: string, type: 'cube' | 'ico' | 'oct' | 'dodec' | 'tetra', label: string }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.005;
      meshRef.current.rotation.y += 0.01;
    }
  });

  const getGeometry = () => {
    // Increased detail (segments) for better MeshDistortMaterial effect
    switch(type) {
      case 'cube': return <boxGeometry args={[1.5, 1.5, 1.5, 4, 4, 4]} />;
      case 'ico': return <icosahedronGeometry args={[1, 1]} />; // Detail 1
      case 'oct': return <octahedronGeometry args={[1, 0]} />;
      case 'dodec': return <dodecahedronGeometry args={[1, 0]} />;
      case 'tetra': return <tetrahedronGeometry args={[1.5, 0]} />;
    }
  };

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2} floatingRange={[-0.2, 0.2]}>
      <group position={position}>
        <mesh 
          ref={meshRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.3 : 1}
        >
          {getGeometry()}
          <MeshDistortMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 2 : 0.5} // Pulse on hover
            roughness={0.2}
            metalness={0.8}
            distort={0.3}
            speed={3}
          />
        </mesh>
        
        {/* Label */}
        <Text
            position={[0, -2, 0]}
            fontSize={0.5}
            color="white"
            anchorX="center"
            anchorY="middle"
            fillOpacity={hovered ? 1 : 0.5}
        >
            {label}
        </Text>
      </group>
    </Float>
  );
};

export const Scene3D = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 bg-[#0f0c29]">
      <Canvas>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 2, 10]} fov={60} />
          <CameraRig />
          
          {/* Lights */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[0, 10, 5]} intensity={1} color="#ffffff" />
          <pointLight position={[-10, 0, -10]} intensity={2} color="#d946ef" distance={30} />
          <pointLight position={[10, 0, -10]} intensity={2} color="#22d3ee" distance={30} />
          
          {/* Environment */}
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <fog attach="fog" args={['#0f0c29', 15, 60]} />
          
          {/* Particles */}
          <Sparkles count={300} scale={[30, 30, 30]} size={4} speed={0.2} opacity={0.6} color="#ffffff" />

          <RetroSun />
          <RetroGrid />

          {/* Floating Skills - Updated to match CV Skills & MERN Stack */}
          {/* Mendix, React, MongoDB, Python, Node.js, JS */}
          <SkillShape position={[-5, 2, -6]} color="#22d3ee" type="ico" label="Mendix" /> 
          <SkillShape position={[-2.5, 4.5, -9]} color="#d946ef" type="cube" label="React" />
          <SkillShape position={[2.5, 4, -8]} color="#facc15" type="oct" label="MongoDB" />
          <SkillShape position={[5, 1, -7]} color="#10b981" type="dodec" label="Python" />
          <SkillShape position={[-7, -2, -10]} color="#3b82f6" type="tetra" label="Node.js" />
          <SkillShape position={[7, 5, -12]} color="#9333ea" type="ico" label="JS" />
        </Suspense>
      </Canvas>
      
      {/* Scanline Effect Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))]" style={{ backgroundSize: "100% 2px, 3px 100%" }} />
    </div>
  );
};