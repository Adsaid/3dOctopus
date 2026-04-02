import { Suspense } from "react";
import { OctopusModel } from "./OctopusModel";

export function OctopusScene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 3]} intensity={1.2} />
      <directionalLight position={[-3, 2, -2]} intensity={0.3} />
      <Suspense fallback={null}>
        <OctopusModel />
      </Suspense>
    </>
  );
}
