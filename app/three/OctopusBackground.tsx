import { Canvas } from "@react-three/fiber";
import { OctopusScene } from "./OctopusScene";
import styles from "./OctopusBackground.module.css";

export function OctopusBackground() {
  return (
    <div className={styles.wrapper}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6], fov: 50, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true }}
      >
        <OctopusScene />
      </Canvas>
    </div>
  );
}
