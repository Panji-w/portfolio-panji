"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const ref = useRef<any>();

  // Buat rotasi halus mengikuti arah mouse
  useFrame((state) => {
    if (ref.current) {
      const { x, y } = state.pointer;
      ref.current.rotation.y = x * 0.8;
      ref.current.rotation.x = -y * 0.3;
    }
  });

  return <primitive ref={ref} object={scene} scale={1.2} position={[0, -1, 0]} />;
}

export default function InteractiveModel() {
  return (
    <div className="w-screen h-screen bg-black">
      <Canvas
        camera={{ position: [0, 1.5, 10], fov: 100 }}
        className="cursor-grab active:cursor-grabbing"
      >
        <color attach="background" args={["#030303"]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1} />

        <Suspense fallback={null}>
          <Model url="/models/person.glb" /> {/* Ganti dengan file kamu */}
          <Environment preset="city" />
        </Suspense>

        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          maxPolarAngle={Math.PI / 2}
          minDistance={2}
          maxDistance={8}
        />
      </Canvas>
    </div>
  );
}
