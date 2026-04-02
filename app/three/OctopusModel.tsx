import { useRef, useEffect, useMemo, useLayoutEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Bounds, useTexture } from "@react-three/drei";
import * as THREE from "three";

const MODEL_PATH = "/models/Octopus_toy.glb";
const ALBEDO_PATH = "/models/octopus_toy_texture.png";
/** Відстань камери в Bounds: більше margin → модель менша в кадрі (~15% від попередніх 1.35) */
const FIT_MARGIN = 1.35 / 0.85;

function prepareModel(root: THREE.Object3D, map: THREE.Texture) {
  map.colorSpace = THREE.SRGBColorSpace;
  map.flipY = false;
  map.needsUpdate = true;
  root.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    const geom = child.geometry;
    if (geom && "computeVertexNormals" in geom) {
      geom.computeVertexNormals();
    }
    const materials = Array.isArray(child.material)
      ? child.material
      : [child.material];
    for (const mat of materials) {
      if (
        mat instanceof THREE.MeshStandardMaterial ||
        mat instanceof THREE.MeshPhysicalMaterial ||
        mat instanceof THREE.MeshLambertMaterial ||
        mat instanceof THREE.MeshPhongMaterial ||
        mat instanceof THREE.MeshBasicMaterial ||
        mat instanceof THREE.MeshToonMaterial
      ) {
        mat.map = map;
        if ("flatShading" in mat) mat.flatShading = false;
        mat.needsUpdate = true;
      }
    }
  });
}

export function OctopusModel() {
  const albedo = useTexture(ALBEDO_PATH);
  const { scene } = useGLTF(MODEL_PATH);
  const model = useMemo(() => scene.clone(true), [scene]);
  const groupRef = useRef<THREE.Group>(null!);
  const mouse = useRef({ x: 0, y: 0 });
  const smoothMouse = useRef({ x: 0, y: 0 });

  useLayoutEffect(() => {
    prepareModel(model, albedo);
  }, [model, albedo]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove);
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const t = Math.min(delta * 3, 1);

    smoothMouse.current.x = THREE.MathUtils.lerp(smoothMouse.current.x, mouse.current.x, t * 0.5);
    smoothMouse.current.y = THREE.MathUtils.lerp(smoothMouse.current.y, mouse.current.y, t * 0.5);

    const targetRotX = smoothMouse.current.y * 0.3;
    const targetRotY = smoothMouse.current.x * 0.5;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.08);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.08);

    const time = performance.now() * 0.001;
    groupRef.current.position.y = Math.sin(time * 0.8) * 0.06;
    groupRef.current.rotation.z = Math.sin(time * 0.5) * 0.015;
  });

  return (
    <Bounds fit clip margin={FIT_MARGIN} maxDuration={0.5}>
      <group ref={groupRef}>
        {/* GLB орієнтований «спиною» до дефолтної камери — розвертаємо на 180° по Y */}
        <group rotation={[0, Math.PI, 0]}>
          <primitive object={model} />
        </group>
      </group>
    </Bounds>
  );
}

useGLTF.preload(MODEL_PATH);
useTexture.preload(ALBEDO_PATH);
