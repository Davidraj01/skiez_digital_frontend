import React, { Component, useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import "./Christmas3DScene.css";

/**
 * Silent WebGL boundary ensuring graceful degradation if WebGL is unavailable.
 */
class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Smooth camera parallax drift responding subtly to mouse position.
 */
function CameraRig() {
  useFrame((state, delta) => {
    const targetX = state.pointer.x * 0.42;
    const targetY = 0.55 + state.pointer.y * 0.22;
    const step = Math.min(1, delta * 2.2);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, step);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, step);
    state.camera.lookAt(0, 0.1, 0);
  });
  return null;
}

/**
 * Elegant golden orbital light ribbon arcing gracefully in 3D space.
 */
function GoldenLightRibbons() {
  const ribbonGeo = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      const angle = t * Math.PI * 1.45 - 0.85;
      const x = -4.2 + t * 8.4;
      const y = Math.sin(angle) * 1.05 - 0.15;
      const z = Math.cos(angle) * 1.15 - 1.4;
      points.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, 80, 0.018, 8, false);
  }, []);

  useEffect(() => {
    return () => {
      ribbonGeo.dispose();
    };
  }, [ribbonGeo]);

  return (
    <mesh geometry={ribbonGeo}>
      <meshStandardMaterial
        color="#E8D5A3"
        emissive="#D4AF37"
        emissiveIntensity={0.95}
        transparent
        opacity={0.58}
        metalness={0.9}
        roughness={0.18}
      />
    </mesh>
  );
}

/**
 * Floating translucent glass ornaments with brushed luxury gold caps.
 */
function FloatingGlassOrnaments({ compact }) {
  return (
    <group position={compact ? [-2.25, 0.25, -1.2] : [-2.85, 0.35, -0.9]}>
      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.65}>
        <group position={[0, 0.45, 0]}>
          <mesh>
            <sphereGeometry args={[0.38, 28, 28]} />
            <meshPhysicalMaterial
              color="#E8D5A3"
              transparent
              opacity={0.38}
              roughness={0.08}
              metalness={0.16}
              clearcoat={1}
              clearcoatRoughness={0.06}
            />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.08, 0.09, 0.09, 16]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.94} roughness={0.16} />
          </mesh>
        </group>
      </Float>

      <Float speed={1.8} rotationIntensity={0.45} floatIntensity={0.55}>
        <group position={[0.75, -0.62, 0.45]}>
          <mesh>
            <sphereGeometry args={[0.24, 24, 24]} />
            <meshPhysicalMaterial
              color="#F8FAFC"
              transparent
              opacity={0.34}
              roughness={0.08}
              metalness={0.12}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, 0.26, 0]}>
            <cylinderGeometry args={[0.055, 0.065, 0.07, 16]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.94} roughness={0.16} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

/**
 * Lazy-loaded React Three Fiber atmospheric layer: floating glass baubles,
 * golden light trails, atmospheric fog, and 3D champagne/snow sparkles.
 */
export default function Christmas3DScene({ compact = false }) {
  const [ready, setReady] = useState(false);

  return (
    <SceneErrorBoundary>
      <div className={`skz-r3f-stage ${ready ? "skz-r3f-stage--ready" : ""}`} aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.55, 7.2], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onCreated={() => setReady(true)}
        >
          <fog attach="fog" args={["#05080F", 5.5, 16]} />
          <ambientLight intensity={0.45} color="#071426" />
          <pointLight position={[2.8, 3.6, 3.2]} intensity={32} color="#D4AF37" distance={15} decay={2} />
          <pointLight position={[-3.2, 2.2, 2.5]} intensity={18} color="#E8D5A3" distance={14} decay={2} />
          <directionalLight position={[-4, 4, -2]} intensity={1.1} color="#F8FAFC" />

          <CameraRig />
          <GoldenLightRibbons />
          <FloatingGlassOrnaments compact={compact} />

          <Sparkles
            count={compact ? 36 : 64}
            scale={[9.5, 6.2, 5.5]}
            size={2.1}
            speed={0.32}
            opacity={0.82}
            color="#E8D5A3"
          />
          <Sparkles
            count={compact ? 38 : 72}
            scale={[10.5, 7, 6]}
            size={1.35}
            speed={0.48}
            opacity={0.68}
            color="#F8FAFC"
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
