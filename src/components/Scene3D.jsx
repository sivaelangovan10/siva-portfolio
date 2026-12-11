import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function Core() {
  const tilt = useRef();
  const spin = useRef();
  const ringA = useRef();
  const ringB = useRef();

  useFrame((state, delta) => {
    spin.current.rotation.y += delta * 0.25;
    spin.current.rotation.x += delta * 0.1;
    ringA.current.rotation.z += delta * 0.35;
    ringB.current.rotation.x -= delta * 0.28;
    // Gentle follow of the pointer
    tilt.current.rotation.x += (state.pointer.y * 0.3 - tilt.current.rotation.x) * 0.05;
    tilt.current.rotation.y += (state.pointer.x * 0.4 - tilt.current.rotation.y) * 0.05;
  });

  return (
    <group ref={tilt}>
      <group ref={spin}>
        <mesh>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshBasicMaterial color="#2f6bff" wireframe transparent opacity={0.7} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#0891b2"
            emissiveIntensity={0.8}
            metalness={0.6}
            roughness={0.25}
          />
        </mesh>
      </group>
      <mesh ref={ringA} rotation={[1.1, 0, 0]}>
        <torusGeometry args={[1.9, 0.012, 8, 120]} />
        <meshBasicMaterial color="#67e8f9" />
      </mesh>
      <mesh ref={ringB} rotation={[0, 1.2, 0]}>
        <torusGeometry args={[2.25, 0.01, 8, 120]} />
        <meshBasicMaterial color="#4f8cff" />
      </mesh>
      <Dust />
    </group>
  );
}

function Dust({ count = 90 }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2.4 + Math.random() * 1.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#67e8f9" size={0.035} sizeAttenuation transparent opacity={0.8} />
    </points>
  );
}

/** `active` pauses rendering while the hero is off screen. */
export default function Scene3D({ active = true }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.4], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
    >
      <ambientLight intensity={0.45} />
      <pointLight position={[3, 3, 4]} intensity={30} color="#67e8f9" />
      <pointLight position={[-4, -2, 2]} intensity={18} color="#2f6bff" />
      <Core />
    </Canvas>
  );
}
