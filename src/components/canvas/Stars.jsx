import { useState, useRef, Suspense } from "react";
import * as THREE from "three"; 
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

const Stars = (props) => {
  const ref = useRef();
  const [sphere] = useState(() => random.inSphere(new Float32Array(6000), { radius: 1.5 }));

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 15;
    ref.current.rotation.y -= delta / 20;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color="#88c0d0"
          size={0.004}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const ShootingStars = () => {
  const ref = useRef();
  const [stars] = useState(() =>
    Array.from({ length: 10 }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random() * 2 - 1,
      speed: Math.random() * 0.02 + 0.01,
    }))
  );

  useFrame(() => {
    stars.forEach((star, i) => {
      star.z -= star.speed;
      if (star.z < -1) star.z = 1; // Reset the position if it goes out of view
    });
    ref.current.geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(
        stars.flatMap(({ x, y, z }) => [x, y, z]),
        3
      )
    );
  });

  return (
    <points ref={ref}>
      <bufferGeometry />
      <pointsMaterial color="#ffffff" size={0.02} sizeAttenuation />
    </points>
  );
};

const NebulaBackground = () => {
  const ref = useRef();
  useFrame((state, delta) => {
    ref.current.rotation.z += delta * 0.1; // Slow rotation effect
  });

  return (
    <mesh ref={ref}>
      <planeGeometry args={[10, 10, 1, 1]} />
      <meshBasicMaterial
        map={new THREE.TextureLoader().load()}
        // "/nebula.jpeg"
        transparent
        opacity={0.5}
      />
    </mesh>
  );
};

const StarsCanvas = () => {
  return (
    <div className="w-full h-auto absolute inset-0 z-[-1]">
      <Canvas camera={{ position: [0, 0, 2] }}>
        <Suspense fallback={null}>
          <NebulaBackground />
          <Stars />
          <ShootingStars />
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
};

export default StarsCanvas;
