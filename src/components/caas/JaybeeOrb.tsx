"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export interface JaybeeOrbProps {
  size?: number;
  interactive?: boolean;
}

/**
 * 3D Luminous Wave-Ribbon AI Sphere ("Jaybee Orb")
 * Translucent glowing blue-white sphere with swirling internal caustic wave ribbons
 * and mouse-reactive parallax.
 */
export default function JaybeeOrb({
  size = 270,
  interactive = true,
}: JaybeeOrbProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = size;
    const height = size;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    // 1. Outer Fresnel Glass Rim Sphere
    const rimVertexShader = `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const rimFragmentShader = `
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vec3 normal = normalize(vNormal);
        vec3 viewDir = normalize(vViewPosition);
        float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.4);

        // Directional rim highlights (top-left & right-edge sheen like reference)
        float highlight1 = pow(max(dot(normal, normalize(vec3(0.85, 0.25, 0.3))), 0.0), 3.0);
        float highlight2 = pow(max(dot(normal, normalize(vec3(-0.7, 0.65, 0.2))), 0.0), 3.0);

        vec3 baseColor = vec3(0.24, 0.45, 0.96);
        vec3 brightColor = vec3(0.82, 0.91, 1.0);
        vec3 col = mix(baseColor, brightColor, clamp(fresnel * 0.7 + highlight1 * 0.45 + highlight2 * 0.35, 0.0, 1.0));

        float alpha = fresnel * 0.95 + (highlight1 + highlight2) * fresnel * 0.55;
        // Subtle inner deep blue tint
        alpha += 0.045;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `;

    const rimGeo = new THREE.SphereGeometry(1.48, 96, 96);
    const rimMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: rimVertexShader,
      fragmentShader: rimFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    orbGroup.add(rimMesh);

    // 2. Flowing Internal Caustic Wave Shells (3 layered wave-deformed spheres)
    const waveVertexShader = `
      uniform float uTime;
      uniform float uSeed;
      uniform float uSpeed;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying float vWave;
      varying vec3 vLocalPos;

      void main() {
        vec3 p = position;
        float t = uTime * uSpeed + uSeed * 6.2831;

        // Smooth organic wave displacement along the shell
        float w1 = sin(p.x * 2.1 + t) * cos(p.y * 1.8 - t * 0.8);
        float w2 = cos(p.z * 2.3 + t * 0.7) * sin(p.x * 1.5 + t * 0.5);
        float wave = (w1 + w2) * 0.5;
        vWave = wave;

        // Keep strictly inside outer sphere radius (1.46)
        vec3 displaced = normalize(p) * (1.18 + wave * 0.25);
        vLocalPos = displaced;

        // Approximate perturbed normal for silky caustic folds
        vec3 n = normalize(normal + vec3(w1 * 0.45, w2 * 0.45, (w1 - w2) * 0.35));
        vNormal = normalize(normalMatrix * n);

        vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
        vViewPos = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const waveFragmentShader = `
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uOpacity;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying float vWave;
      varying vec3 vLocalPos;

      void main() {
        vec3 normal = normalize(vNormal);
        vec3 viewDir = normalize(vViewPos);

        // Edge-grazing intensity creates the bright ribbon crests!
        float ndotv = abs(dot(normal, viewDir));
        float ribbon = pow(1.0 - ndotv, 2.8);

        // Soft caustic band modulation
        float band = smoothstep(-0.35, 0.55, vWave);
        vec3 col = mix(uColorA, uColorB, ribbon * 0.85 + band * 0.25);

        // Fade slightly near outer boundary so it sits cleanly inside the glass rim
        float radialFade = 1.0 - smoothstep(1.36, 1.47, length(vLocalPos));
        float alpha = (ribbon * 0.88 + 0.03) * uOpacity * radialFade;

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `;

    const waveConfigs = [
      {
        seed: 0.12,
        speed: 1.65,
        colorA: new THREE.Color("#2754d8"),
        colorB: new THREE.Color("#d8e9ff"),
        opacity: 0.85,
        rot: [0.4, 0.2, 0.15] as const,
      },
      {
        seed: 0.48,
        speed: -1.45,
        colorA: new THREE.Color("#3b6cf5"),
        colorB: new THREE.Color("#b6d4ff"),
        opacity: 0.74,
        rot: [-0.6, 0.8, -0.3] as const,
      },
      {
        seed: 0.83,
        speed: 1.25,
        colorA: new THREE.Color("#1d3ca8"),
        colorB: new THREE.Color("#8cb8ff"),
        opacity: 0.62,
        rot: [1.1, -0.4, 0.7] as const,
      },
    ];

    const waveMaterials: THREE.ShaderMaterial[] = [];
    const waveMeshes: THREE.Mesh[] = [];

    waveConfigs.forEach((cfg) => {
      const geo = new THREE.SphereGeometry(1.25, 84, 84);
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uSeed: { value: cfg.seed },
          uSpeed: { value: cfg.speed },
          uColorA: { value: cfg.colorA },
          uColorB: { value: cfg.colorB },
          uOpacity: { value: cfg.opacity },
        },
        vertexShader: waveVertexShader,
        fragmentShader: waveFragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
      orbGroup.add(mesh);
      waveMaterials.push(mat);
      waveMeshes.push(mesh);
    });

    // Smooth cursor-following motion (position glide + subtle 3D tilt)
    let targetRotX = 0;
    let targetRotY = 0;
    let targetGlideX = 0;
    let targetGlideY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let currentGlideX = 0;
    let currentGlideY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetRotX = ny * 0.28;
      targetRotY = nx * 0.34;
      targetGlideX = nx * 24;
      targetGlideY = ny * 16;
    };

    const handlePointerLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
      targetGlideX = 0;
      targetGlideY = 0;
    };

    if (interactive) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerleave", handlePointerLeave, {
        passive: true,
      });
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let autoRotX = 0;
    let autoRotY = 0;
    let autoRotZ = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      currentRotX += (targetRotX - currentRotX) * 0.06;
      currentRotY += (targetRotY - currentRotY) * 0.06;
      currentGlideX += (targetGlideX - currentGlideX) * 0.06;
      currentGlideY += (targetGlideY - currentGlideY) * 0.06;

      // Brisk (~75-80%) multi-axis 3D rotation in all directions + up/down bobbing
      autoRotX += delta * 1.15;
      autoRotY += delta * 1.45;
      autoRotZ += delta * 0.92;
      const bobY = Math.sin(elapsed * 2.8) * 0.15;
      const bobPx = Math.sin(elapsed * 2.8) * 7;

      rimMat.uniforms.uTime.value = elapsed;
      waveMaterials.forEach((mat, i) => {
        mat.uniforms.uTime.value = elapsed;
        const dir = i % 2 === 0 ? 1 : -1;
        waveMeshes[i].rotation.x += delta * 0.95 * (i === 1 ? -1 : 1);
        waveMeshes[i].rotation.y += delta * 1.35 * dir;
        waveMeshes[i].rotation.z += delta * 0.78 * (i === 2 ? -1 : 1);
      });

      orbGroup.rotation.x = autoRotX + currentRotX;
      orbGroup.rotation.y = autoRotY + currentRotY;
      orbGroup.rotation.z = autoRotZ;
      orbGroup.position.y = bobY;

      container.style.transform = `translate3d(${currentGlideX.toFixed(2)}px, ${(currentGlideY + bobPx).toFixed(2)}px, 0)`;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      if (interactive) {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerleave", handlePointerLeave);
      }
      rimGeo.dispose();
      rimMat.dispose();
      waveMeshes.forEach((m) => m.geometry.dispose());
      waveMaterials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [size, interactive]);

  return (
    <div
      ref={mountRef}
      style={{
        width: size,
        height: size,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        filter: "drop-shadow(0 0 38px rgba(72, 128, 255, 0.28))",
        cursor: interactive ? "pointer" : "default",
      }}
    />
  );
}
