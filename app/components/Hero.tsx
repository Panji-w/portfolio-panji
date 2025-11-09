"use client";

import { Canvas, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  useGLTF,
  Html,
} from "@react-three/drei";
import { Suspense, useEffect } from "react";
import * as THREE from "three";

function RendererSettings() {
  const { gl } = useThree();

  useEffect(() => {
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.0;
    gl.physicallyCorrectLights = true;
    gl.antialias = true;
  }, [gl]);

  return null;
}

function Model() {
  const { scene } = useGLTF("/models/person.glb");

  useEffect(() => {
    // Mencegah material bocor (white artifacts)
    scene.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material.side = THREE.FrontSide;
        child.material.toneMapped = true;
        child.material.needsUpdate = true;

        if (child.material.map) {
          child.material.map.colorSpace = THREE.SRGBColorSpace;
          child.material.map.minFilter = THREE.LinearMipmapLinearFilter;
          child.material.map.magFilter = THREE.LinearFilter;
          child.material.map.anisotropy = 8;
        }
      }
    });
  }, [scene]);

  return (
    <primitive
      object={scene}
      scale={0.5}
      position={[3, 0.2, 0]} // model agak naik
      rotation={[0, Math.PI / 8, 0]}
    />
  );
}

export default function Hero() {
  return (
    // 🖤 Gunakan hitam solid untuk section background
    <section className="relative w-full h-screen overflow-hidden bg-[#000000]">
      {/* ======= 3D MODEL BACKGROUND ======= */}
      <div className="absolute inset-0">
        <Canvas camera={{ position: [9, 3, 5], fov: 40 }} dpr={[1, 2]}>
          <RendererSettings />
          {/* 🖤 Warna background canvas = hitam solid */}
          <color attach="background" args={["#000000"]} />

          <ambientLight intensity={0.8} />
          <directionalLight position={[7.78, 3.37, 3.95]} intensity={2} castShadow />

          <Suspense
            fallback={
              <Html center>
                <div className="text-white text-sm opacity-70">
                  Loading 3D model...
                </div>
              </Html>
            }
          >
            <Model />
            <Environment preset="city" background={false} />
          </Suspense>

          <OrbitControls enableZoom={false} enableRotate={false} />
        </Canvas>
      </div>

      {/* ======= TEXT CONTENT LEFT SIDE ======= */}
      <div className="relative z-10 flex h-full items-center pl-20 text-left">
        <div>
          <h1 className="text-5xl font-bold text-white mb-4 leading-tight">
            Hi, I’m <span className="text-gray-400">Panji</span>
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-md">
            A passionate developer specializing in interactive 3D experiences
            and elegant web interfaces.
          </p>
          <div className="flex gap-4">
            <button className="bg-gray-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl transition-all shadow-md">
              View Projects
            </button>
            <button className="border border-gray-500 text-gray-200 hover:bg-gray-700 px-6 py-3 rounded-xl transition-all">
              Contact Me
            </button>
          </div>
        </div>
      </div>

      {/* Gradient lembut agar teks tetap terbaca di sisi kiri */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-0 pointer-events-none" />
    </section>
  );
}
