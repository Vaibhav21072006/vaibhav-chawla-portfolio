import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Bounds, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { clone as cloneSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js';

interface AvatarModelProps {
  url: string;
}

const AvatarModel: React.FC<AvatarModelProps> = ({ url }) => {
  const { scene } = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);

  const clonedScene = useMemo(() => {
    return cloneSkeleton(scene) as THREE.Group;
  }, [scene]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.6) * 0.45;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={clonedScene} />
    </group>
  );
};

interface AvatarThumbnail3DProps {
  modelUrl: string;
}

export const AvatarThumbnail3D: React.FC<AvatarThumbnail3DProps> = ({ modelUrl }) => {
  return (
    <div
      className="relative w-full aspect-[16/10] overflow-hidden bg-[#0E1015] border-b border-white/[0.08]"
      onClick={(e) => e.stopPropagation()}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 6, 5]} intensity={2.1} color="#ffffff" />
        <directionalLight position={[-4, 3, -3]} intensity={0.9} color="#d4dce8" />
        <Suspense fallback={null}>
          <Bounds fit clip observe margin={1.25}>
            <AvatarModel url={modelUrl} />
          </Bounds>
        </Suspense>
        <OrbitControls makeDefault enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
      <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-tag bg-base/80 border border-white/[0.08] text-[11px] font-mono uppercase tracking-[0.08em] text-muted pointer-events-none">
        Drag to rotate
      </div>
    </div>
  );
};
