"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, Float, useGLTF } from "@react-three/drei";
import { useRef, Suspense } from "react";
import { Mesh } from "three";

function AvatarModel({ color = "#ffffff" }: { color?: string }) {
    const meshRef = useRef<Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            // Subtle breathing animation
            const t = state.clock.getElapsedTime();
            meshRef.current.position.y = Math.sin(t * 1) * 0.05;
        }
    });

    return (
        <group dispose={null}>
            {/* Placeholder for Photorealistic Avatar - In production, use useGLTF('/avatar.glb') */}
            <mesh ref={meshRef} position={[0, 0.5, 0]} castShadow receiveShadow>
                <capsuleGeometry args={[0.4, 1.6, 4, 16]} />
                <meshStandardMaterial
                    color={color}
                    roughness={0.3}
                    metalness={0.1}
                    envMapIntensity={1.5}
                />
            </mesh>

            {/* Head */}
            <mesh position={[0, 1.5, 0]} castShadow>
                <sphereGeometry args={[0.25, 32, 32]} />
                <meshStandardMaterial
                    color={color}
                    roughness={0.3}
                    metalness={0.1}
                />
            </mesh>
        </group>
    );
}

interface AvatarViewerProps {
    clothingItems?: string[]; // IDs of items to "try on"
}

export function AvatarViewer({ clothingItems = [] }: AvatarViewerProps) {
    return (
        <div className="w-full h-full min-h-[500px] relative rounded-2xl overflow-hidden bg-gradient-to-b from-zinc-900 to-black">
            <Canvas shadows camera={{ position: [0, 1.5, 4], fov: 45 }}>
                <Suspense fallback={null}>
                    <Environment preset="city" />

                    <Float
                        speed={2}
                        rotationIntensity={0.5}
                        floatIntensity={0.5}
                        floatingRange={[-0.1, 0.1]}
                    >
                        <AvatarModel />

                        {/* Virtual Clothing Overlay (Mock) */}
                        {clothingItems.includes("jacket") && (
                            <mesh position={[0, 0.8, 0]} scale={[1.1, 1.1, 1.1]}>
                                <capsuleGeometry args={[0.42, 0.8, 4, 16]} />
                                <meshStandardMaterial color="#1A1A1A" roughness={0.8} />
                            </mesh>
                        )}
                    </Float>

                    <ContactShadows
                        opacity={0.4}
                        scale={10}
                        blur={2.5}
                        far={4}
                        resolution={256}
                        color="#000000"
                    />

                    <OrbitControls
                        enablePan={false}
                        minPolarAngle={Math.PI / 2.5}
                        maxPolarAngle={Math.PI / 1.8}
                        minDistance={3}
                        maxDistance={6}
                    />
                </Suspense>
            </Canvas>

            {/* UI Overlay for "Realism" */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center pointer-events-none">
                <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-xs text-white/70">
                    Interactive 3D View
                </div>
            </div>
        </div>
    );
}
