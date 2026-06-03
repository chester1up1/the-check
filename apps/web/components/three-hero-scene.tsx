"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type SceneMesh = {
  mesh: THREE.Mesh;
  basePosition: THREE.Vector3;
  rotationSpeed: THREE.Vector2;
  floatOffset: number;
};

function createMesh(index: number) {
  const palette = [0x7f7bff, 0xff4db8, 0x74f8d1, 0xff9b54, 0xb6c7ff];
  const color = palette[index % palette.length];
  const material = new THREE.MeshPhysicalMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.18,
    metalness: 0.1,
    roughness: 0.24,
    clearcoat: 1,
    clearcoatRoughness: 0.14
  });

  const geometries = [
    new THREE.TorusGeometry(1.15, 0.32, 24, 80),
    new THREE.IcosahedronGeometry(0.96, 0),
    new THREE.SphereGeometry(0.84, 42, 42),
    new THREE.OctahedronGeometry(0.9, 0),
    new THREE.TorusKnotGeometry(0.64, 0.2, 120, 18)
  ];

  return new THREE.Mesh(geometries[index % geometries.length], material);
}

export function ThreeHeroScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return undefined;
    }

    const mediaMobile = window.matchMedia("(max-width: 767px)");
    const mediaMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isMobile = mediaMobile.matches;
    const prefersReducedMotion = mediaMotion.matches;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      canvas,
      powerPreference: "high-performance"
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 10.8);

    const root = new THREE.Group();
    scene.add(root);

    const ambient = new THREE.AmbientLight(0xffffff, 1.4);
    const pinkLight = new THREE.PointLight(0xff4db8, 22, 28);
    pinkLight.position.set(-4, 2, 7);
    const cyanLight = new THREE.PointLight(0x74f8d1, 18, 26);
    cyanLight.position.set(4, -2, 6);
    const violetLight = new THREE.PointLight(0x7f7bff, 20, 32);
    violetLight.position.set(0, 4, 8);
    scene.add(ambient, pinkLight, cyanLight, violetLight);

    const meshCount = prefersReducedMotion ? 3 : isMobile ? 4 : 7;
    const meshes: SceneMesh[] = [];
    const orbitRadius = isMobile ? 2.45 : 3.35;

    for (let index = 0; index < meshCount; index += 1) {
      const mesh = createMesh(index);
      const angle = (index / meshCount) * Math.PI * 2;
      const radius = orbitRadius + (index % 2) * 0.78;
      const basePosition = new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle * 1.2) * 1.8, Math.sin(angle) * 1.8);

      mesh.position.copy(basePosition);
      mesh.scale.setScalar(index % 3 === 0 ? 0.96 : 0.72 + (index % 2) * 0.24);
      root.add(mesh);

      meshes.push({
        mesh,
        basePosition,
        rotationSpeed: new THREE.Vector2(0.2 + index * 0.04, 0.32 + index * 0.03),
        floatOffset: angle
      });
    }

    const pointer = { x: 0, y: 0 };
    let frameId = 0;

    const resizeRendererToDisplaySize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const needResize = canvas.width !== width || canvas.height !== height;

      if (needResize) {
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };

    const animate = (time: number) => {
      const seconds = time * 0.001;
      resizeRendererToDisplaySize();

      root.rotation.x += (pointer.y * 0.16 - root.rotation.x) * 0.045;
      root.rotation.y += (pointer.x * 0.28 - root.rotation.y) * 0.045;

      for (const item of meshes) {
        item.mesh.rotation.x = seconds * item.rotationSpeed.x;
        item.mesh.rotation.y = seconds * item.rotationSpeed.y;
        item.mesh.position.y = item.basePosition.y + Math.sin(seconds + item.floatOffset) * 0.18;
        item.mesh.position.x = item.basePosition.x + Math.cos(seconds * 0.7 + item.floatOffset) * 0.12;
      }

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    resizeRendererToDisplaySize();
    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);

      for (const item of meshes) {
        item.mesh.geometry.dispose();
        if (Array.isArray(item.mesh.material)) {
          for (const material of item.mesh.material) {
            material.dispose();
          }
        } else {
          item.mesh.material.dispose();
        }
      }

      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="scene-canvas" />;
}
