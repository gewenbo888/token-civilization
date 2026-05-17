"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function TokenStreams() {
  const blueRef = useRef<THREE.Points>(null);
  const greenRef = useRef<THREE.Points>(null);
  const violetRef = useRef<THREE.Points>(null);

  const make = (count: number, bias: number, jitter: number) => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 30 + bias;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 6;
      // small jitter
      pos[i * 3 + 1] += (Math.random() - 0.5) * jitter;
    }
    return pos;
  };

  const bluePos   = useMemo(() => make(900, -6, 0), []);
  const greenPos  = useMemo(() => make(900,  6, 0), []);
  const violetPos = useMemo(() => make(380,  0, 6), []);

  useFrame((state, delta) => {
    if (blueRef.current) {
      blueRef.current.rotation.y -= delta * 0.025;
      const p = blueRef.current.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) {
        let x = p.getX(i);
        x += delta * 0.6;
        if (x > 12) x = -18;
        p.setX(i, x);
      }
      p.needsUpdate = true;
    }
    if (greenRef.current) {
      greenRef.current.rotation.y += delta * 0.025;
      const p = greenRef.current.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) {
        let x = p.getX(i);
        x -= delta * 0.6;
        if (x < -12) x = 18;
        p.setX(i, x);
      }
      p.needsUpdate = true;
    }
    if (violetRef.current) {
      violetRef.current.rotation.z += delta * 0.04;
      const m = violetRef.current.material as THREE.PointsMaterial;
      m.opacity = 0.6 + Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <>
      <points ref={blueRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={bluePos.length / 3}
            array={bluePos}
            itemSize={3}
            args={[bluePos, 3]}
          />
        </bufferGeometry>
        <pointsMaterial color="#3593ff" size={0.06} transparent opacity={0.7} sizeAttenuation depthWrite={false} />
      </points>

      <points ref={greenRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={greenPos.length / 3}
            array={greenPos}
            itemSize={3}
            args={[greenPos, 3]}
          />
        </bufferGeometry>
        <pointsMaterial color="#1fc977" size={0.06} transparent opacity={0.7} sizeAttenuation depthWrite={false} />
      </points>

      <points ref={violetRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={violetPos.length / 3}
            array={violetPos}
            itemSize={3}
            args={[violetPos, 3]}
          />
        </bufferGeometry>
        <pointsMaterial color="#9b80ff" size={0.09} transparent opacity={0.6} sizeAttenuation depthWrite={false} />
      </points>
    </>
  );
}

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(122,86,255,0.10) 0%, rgba(4,6,12,0) 55%), radial-gradient(ellipse at 18% 80%, rgba(53,147,255,0.06) 0%, rgba(4,6,12,0) 50%), radial-gradient(ellipse at 82% 75%, rgba(31,201,119,0.06) 0%, rgba(4,6,12,0) 50%)",
        }}
      />
      <Canvas camera={{ position: [0, 0, 12], fov: 55 }} dpr={[1, 1.4]} gl={{ alpha: true, antialias: true }}>
        <TokenStreams />
      </Canvas>
      <div className="absolute inset-0 grid-fine opacity-40" />
      <div className="absolute inset-0 scanline opacity-80" />
    </div>
  );
}
