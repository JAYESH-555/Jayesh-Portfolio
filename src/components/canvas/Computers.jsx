import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";
import CanvasLoader from "../Loader";

const Computers = ({ isMobile }) => {
  const { scene, animations } = useGLTF("./spaceship_-_cb2/scene.gltf");
  const { actions } = useAnimations(animations, scene);

  useEffect(() => {
    if (actions && animations.length > 0) {
      const animationAction = actions[animations[0].name];
      if (animationAction) {
        animationAction.reset();
        animationAction.setLoop(THREE.LoopRepeat);
        animationAction.clampWhenFinished = false;
        animationAction.play();
      }
    }
  }, [actions, animations]);

  return (
    <mesh>
      <hemisphereLight intensity={20} groundColor="black" />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={2.5}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={2} position={[10, 10, 10]} />

      <primitive
        object={scene}
        scale={isMobile ? 0.4 : 0.5}
        // ✅ X shifted to 2 (right) so ship doesn't fully overlap the text
        // ✅ Y raised to 0.5 so ship stays above the bottom boundary when dragged
        position={isMobile ? [0, 0.5, -2] : [2, 0.5, -1]}
        rotation={[-0.1, Math.PI / 1.4, -0.1]}
      />
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", handleMediaQueryChange);
    return () => mediaQuery.removeEventListener("change", handleMediaQueryChange);
  }, []);

  return (
    <Canvas
      frameloop="always"
      shadows
      camera={{ position: [20, 15, 20], fov: 50 }}
      gl={{ preserveDrawingBuffer: true }}
      style={{ overflow: "hidden" }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          // ✅ Tighter polar angle cap — camera can't orbit low enough
          // to push the ship below the section bottom edge
          maxPolarAngle={Math.PI / 2.6}
          minPolarAngle={Math.PI / 5}
        />
        <Computers isMobile={isMobile} />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;

