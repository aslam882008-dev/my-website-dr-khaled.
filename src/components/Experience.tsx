import { useScroll, PerspectiveCamera, Float, Stars, Environment, MeshDistortMaterial, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

const DebugBox = () => {
  return (
    <mesh position={[0, -2, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="red" />
    </mesh>
  );
};

const BodyTunnel = () => {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null);

  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(2, 2, -10),
      new THREE.Vector3(-2, -2, -20),
      new THREE.Vector3(0, 0, -40),
    ]);
  }, []);

  const tubeGeometry = useMemo(() => new THREE.TubeGeometry(curve, 64, 2, 8, false), [curve]);

  useFrame(() => {
    if (!group.current) return;
    group.current.position.z = scroll.offset * 100;
  });

  return (
    <group ref={group}>
      <mesh geometry={tubeGeometry}>
        <meshStandardMaterial
          color="#2a0052"
          wireframe
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
};

const Logo = () => {
  const scroll = useScroll();
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const offset = scroll.offset;
    const visibility = 1 - THREE.MathUtils.smoothstep(offset, 0.1, 0.2);
    ref.current.scale.setScalar(visibility);
    ref.current.rotation.y = state.clock.elapsedTime * 0.5;
  });

  return (
    <group ref={ref} position={[0, 0, 0]}>
      <mesh>
        <torusKnotGeometry args={[1, 0.3, 64, 16]} />
        <meshStandardMaterial
          color="#4c00ff"
          emissive="#4c00ff"
          emissiveIntensity={1}
        />
      </mesh>
    </group>
  );
};

export const Experience = () => {
  return (
    <>
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 2, 30]} />
      
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={2} />
      
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Environment preset="night" />

      <DebugBox />
      <Logo />
      <BodyTunnel />
    </>
  );
};
