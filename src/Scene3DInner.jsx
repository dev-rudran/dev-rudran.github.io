import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function Shield() {
  const ref = useRef(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.4;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });

  const geometry = new THREE.IcosahedronGeometry(1.35, 1);
  const edges = new THREE.EdgesGeometry(geometry);

  return (
    <group ref={ref}>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#34d399" />
      </lineSegments>
      <mesh scale={0.92} geometry={geometry}>
        <meshBasicMaterial color="#34d399" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

export default function Scene3DInner() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
    >
      <ambientLight intensity={0.6} />
      <Shield />
    </Canvas>
  );
}
