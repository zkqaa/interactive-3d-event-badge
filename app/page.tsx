"use client";
import { NeutralToneMapping } from "three";
import { Canvas } from "@react-three/fiber";
import {
  useGLTF,
  useTexture,
  Environment,
  Lightformer,
} from "@react-three/drei";
import { Physics } from "@react-three/rapier";
import Band from "@/components/band";

useGLTF.preload("/assets/3d/card.glb");
useTexture.preload("/assets/images/tag_texture.png");

if (typeof window !== "undefined") {
  const originalWarn = console.warn;
  console.warn = (...args: any[]) => {
    const msg = args[0];
    if (typeof msg === "string") {
      if (
        msg.includes("THREE.Clock") ||
        msg.includes("deprecated parameters") ||
        msg.includes("THREE.WebGLProgram")
      ) {
        return;
      }
    }
    originalWarn(...args);
  };
}

export default function Register() {
  return (
    // 1. Ganti bg-white menjadi bg-transparent
    <div className="relative h-screen w-full bg-transparent">
      <div className="flex h-screen w-full bg-transparent">
        <Canvas
          camera={{ position: [0, 0, 11], fov: 25 }}
          // 2. Tambahkan alpha: true di dalam gl agar WebGL transparan
          gl={{ toneMapping: NeutralToneMapping, alpha: true }}
          style={{ backgroundColor: "transparent" }}
        >
          <ambientLight intensity={Math.PI} />
          <Physics
            debug={false}
            interpolate
            gravity={[0, -40, 0]}
            timeStep={1 / 60}
          >
            <Band name="Muhammad Azka" />
          </Physics>
          <Environment blur={0.75}>
            <Lightformer
              intensity={2}
              color="white"
              position={[0, -1, 5]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.1, 1]}
            />
            <Lightformer
              intensity={3}
              color="white"
              position={[-1, -1, 1]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.1, 1]}
            />
            <Lightformer
              intensity={3}
              color="white"
              position={[1, 1, 1]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.1, 1]}
            />
            <Lightformer
              intensity={10}
              color="white"
              position={[-10, 0, 14]}
              rotation={[0, Math.PI / 2, Math.PI / 3]}
              scale={[100, 10, 1]}
            />
          </Environment>
        </Canvas>
      </div>
    </div>
  );
}