"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

type SceneProps = {
  compact?: boolean;
  reducedMotion?: boolean;
  active?: boolean;
};

type NetworkData = {
  nodes: THREE.Vector3[];
  edges: Float32Array;
  paths: Array<[THREE.Vector3, THREE.Vector3]>;
};

const sage = new THREE.Color("#6F9F78");
const gold = new THREE.Color("#D4BD72");
const forest = new THREE.Color("#244B3A");
const dummy = new THREE.Object3D();

function addCluster(
  center: THREE.Vector3,
  radius: number,
  count: number,
  nodes: THREE.Vector3[],
  paths: Array<[THREE.Vector3, THREE.Vector3]>,
) {
  const cluster: THREE.Vector3[] = [];

  for (let index = 0; index < count; index += 1) {
    const angle = index * 2.39996;
    const spread = radius * (0.35 + (index % 5) * 0.12);
    const position = new THREE.Vector3(
      center.x + Math.cos(angle) * spread,
      center.y + Math.sin(angle) * spread,
      center.z + Math.sin(angle * 1.7) * radius * 0.42,
    );
    cluster.push(position);
    nodes.push(position);
  }

  cluster.forEach((node, index) => {
    const next = cluster[(index + 1) % cluster.length];
    const skip = cluster[(index + 4) % cluster.length];
    paths.push([node, next]);
    if (index % 2 === 0) paths.push([node, skip]);
  });

  return cluster;
}

function createNetworks(compact: boolean): NetworkData {
  const nodes: THREE.Vector3[] = [];
  const paths: Array<[THREE.Vector3, THREE.Vector3]> = [];
  const multiplier = compact ? 0.78 : 1;
  const left = addCluster(new THREE.Vector3(-1.65, 0.55, 0), 1.25, compact ? 10 : 14, nodes, paths);
  const right = addCluster(new THREE.Vector3(1.55, 0.75, -0.3), 1.1, compact ? 9 : 13, nodes, paths);
  const lower = addCluster(new THREE.Vector3(0.15, -1.25, 0.35), 0.95, compact ? 8 : 11, nodes, paths);

  const bridges: Array<[THREE.Vector3, THREE.Vector3]> = [
    [left[2], right[8 % right.length]],
    [left[5], lower[1]],
    [left[8 % left.length], lower[5 % lower.length]],
    [right[2], lower[7 % lower.length]],
    [right[6], lower[3]],
  ];
  paths.push(...bridges);

  nodes.forEach((node) => node.multiplyScalar(multiplier));
  const edges = new Float32Array(paths.flatMap(([from, to]) => [...from.toArray(), ...to.toArray()]));
  return { nodes, edges, paths };
}

function NeuralField({ compact, reducedMotion }: { compact: boolean; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const signalsRef = useRef<THREE.InstancedMesh>(null);
  const network = useMemo(() => createNetworks(compact), [compact]);
  const signalCount = compact ? 10 : 16;

  const edgeGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(network.edges, 3));
    return geometry;
  }, [network.edges]);

  const ambientParticles = useMemo(() => {
    const count = compact ? 36 : 64;
    const positions = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      const angle = index * 2.39996;
      const radius = 1.7 + (index % 8) * 0.27;
      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = Math.sin(angle * 1.3) * 2.1;
      positions[index * 3 + 2] = Math.cos(angle * 0.7) * 1.2 - 0.8;
    }
    return positions;
  }, [compact]);

  useLayoutEffect(() => {
    if (!nodesRef.current) return;
    network.nodes.forEach((position, index) => {
      dummy.position.copy(position);
      dummy.scale.setScalar(index % 9 === 0 ? 1.55 : index % 4 === 0 ? 1.18 : 1);
      dummy.updateMatrix();
      nodesRef.current?.setMatrixAt(index, dummy.matrix);
      nodesRef.current?.setColorAt(index, index % 7 === 0 ? gold : index % 3 === 0 ? forest : sage);
    });
    nodesRef.current.instanceMatrix.needsUpdate = true;
    if (nodesRef.current.instanceColor) nodesRef.current.instanceColor.needsUpdate = true;
  }, [network.nodes]);

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime;
    if (!reducedMotion && group.current) {
      group.current.rotation.y = Math.sin(elapsed * 0.16) * 0.12;
      group.current.rotation.x = Math.cos(elapsed * 0.13) * 0.04;
    }

    if (!signalsRef.current) return;
    for (let index = 0; index < signalCount; index += 1) {
      const path = network.paths[(index * 5) % network.paths.length];
      const progress = reducedMotion ? (index % 5) / 5 : (elapsed * (0.16 + (index % 4) * 0.025) + index * 0.17) % 1;
      dummy.position.lerpVectors(path[0], path[1], progress);
      dummy.scale.setScalar(0.75 + Math.sin(progress * Math.PI) * 0.65);
      dummy.updateMatrix();
      signalsRef.current.setMatrixAt(index, dummy.matrix);
      signalsRef.current.setColorAt(index, index % 3 === 0 ? gold : sage);
    }
    signalsRef.current.instanceMatrix.needsUpdate = true;
    if (signalsRef.current.instanceColor) signalsRef.current.instanceColor.needsUpdate = true;

    if (!reducedMotion && group.current) group.current.position.y = Math.sin(elapsed * 0.5) * 0.05;
    void delta;
  });

  return (
    <group ref={group} rotation={[0.04, -0.08, -0.04]}>
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color="#70877B" transparent opacity={0.34} />
      </lineSegments>

      <instancedMesh ref={nodesRef} args={[undefined, undefined, network.nodes.length]}>
        <sphereGeometry args={[compact ? 0.09 : 0.105, 10, 10]} />
        <meshStandardMaterial vertexColors roughness={0.38} metalness={0.08} />
      </instancedMesh>

      <instancedMesh ref={signalsRef} args={[undefined, undefined, signalCount]}>
        <sphereGeometry args={[compact ? 0.045 : 0.055, 8, 8]} />
        <meshBasicMaterial vertexColors toneMapped={false} />
      </instancedMesh>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[ambientParticles, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#6F9F78" size={compact ? 0.025 : 0.035} transparent opacity={0.4} />
      </points>
    </group>
  );
}

function CameraRig({ enabled }: { enabled: boolean }) {
  useFrame((state) => {
    if (!enabled) return;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.35, 0.025);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, -state.pointer.y * 0.24, 0.025);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene({ compact = false, reducedMotion = false, active = true }: SceneProps) {
  return (
    <Canvas
      dpr={compact ? 1 : [1, 1.4]}
      frameloop={active ? "always" : "demand"}
      performance={{ min: 0.6 }}
      camera={{ position: [0, 0.1, compact ? 6.5 : 6.2], fov: compact ? 49 : 45 }}
      gl={{ antialias: !compact, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={1.65} />
      <directionalLight position={[4, 5, 6]} intensity={2} color="#F9F4D9" />
      <directionalLight position={[-4, -1, 3]} intensity={1.1} color="#BFD9BC" />
      <NeuralField compact={compact} reducedMotion={reducedMotion} />
      <CameraRig enabled={!compact && !reducedMotion} />
    </Canvas>
  );
}
