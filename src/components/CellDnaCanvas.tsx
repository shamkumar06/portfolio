"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { MilestoneCategoryId } from "@/data/portfolio";

const BOND_DNA_TARGETS: Record<MilestoneCategoryId, { x: number; y: number }> = {
  academic: { x: -0.02, y: 0.42 },
  projects: { x: 0.04, y: 0.14 },
  internships: { x: -0.03, y: -0.14 },
  hackathons: { x: 0.03, y: -0.42 },
};

interface CellDnaCanvasProps {
  progress: MotionValue<number>;
  isDark: boolean;
  selectedBond?: MilestoneCategoryId | null;
  paused?: boolean;
}

/**
 * Creates a lightweight vertical double-helix procedural preview shown immediately
 * while the 16.9 MB structural biology `.glb` streams in over the network.
 */
function buildVerticalHelixPreview(): THREE.Group {
  const group = new THREE.Group();
  const turns = 2.6;
  const height = 2.1;
  const radius = 0.34;
  const segments = 72;

  const ptsA: THREE.Vector3[] = [];
  const ptsB: THREE.Vector3[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const y = (t - 0.5) * height;
    const angle = t * Math.PI * 2 * turns;
    ptsA.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
    ptsB.push(
      new THREE.Vector3(
        Math.cos(angle + Math.PI) * radius,
        y,
        Math.sin(angle + Math.PI) * radius
      )
    );
  }

  const curveA = new THREE.CatmullRomCurve3(ptsA);
  const curveB = new THREE.CatmullRomCurve3(ptsB);

  const matA = new THREE.MeshStandardMaterial({
    color: "#10B981",
    emissive: "#064E3B",
    emissiveIntensity: 0.45,
    roughness: 0.32,
    metalness: 0.15,
  });
  const matB = new THREE.MeshStandardMaterial({
    color: "#06B6D4",
    emissive: "#164E63",
    emissiveIntensity: 0.45,
    roughness: 0.32,
    metalness: 0.15,
  });

  group.add(new THREE.Mesh(new THREE.TubeGeometry(curveA, 72, 0.045, 10, false), matA));
  group.add(new THREE.Mesh(new THREE.TubeGeometry(curveB, 72, 0.045, 10, false), matB));

  // Horizontal base-pair rungs along the vertical axis
  const rungMat = new THREE.MeshStandardMaterial({
    color: "#8B5CF6",
    roughness: 0.4,
    metalness: 0.1,
    transparent: true,
    opacity: 0.85,
  });

  const rungCount = 16;
  for (let i = 1; i < rungCount; i++) {
    const t = i / rungCount;
    const pA = curveA.getPoint(t);
    const pB = curveB.getPoint(t);
    const dir = new THREE.Vector3().subVectors(pB, pA);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);

    const rungGeo = new THREE.CylinderGeometry(0.018, 0.018, len, 6);
    const rungMesh = new THREE.Mesh(rungGeo, rungMat);
    rungMesh.position.copy(mid);
    rungMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    group.add(rungMesh);
  }

  return group;
}

/**
 * Collapses the 5,310 exported Chimera/Collada sub-meshes of `mdnmt1-dna.glb` into
 * ~4 material-grouped draw calls so the 3D macromolecular complex runs at 60fps.
 */
function optimizeGlbByMaterial(root: THREE.Object3D): THREE.Group {
  root.updateMatrixWorld(true);

  const buckets = new Map<
    string,
    { material: THREE.Material; geometries: THREE.BufferGeometry[] }
  >();

  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh) || !obj.geometry) return;

    const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
    if (!mat) return;

    const cloned = obj.geometry.clone();
    cloned.applyMatrix4(obj.matrixWorld);

    // Normalize attributes so mergeGeometries never fails on mismatched attributes
    const keepKey = mat.uuid;
    let bucket = buckets.get(keepKey);
    if (!bucket) {
      const preparedMat = mat.clone();
      if (preparedMat instanceof THREE.MeshStandardMaterial) {
        preparedMat.roughness = 0.46;
        preparedMat.metalness = 0.08;
        preparedMat.side = THREE.DoubleSide;
        if (cloned.getAttribute("color")) {
          preparedMat.vertexColors = true;
        }
      }
      bucket = { material: preparedMat, geometries: [] };
      buckets.set(keepKey, bucket);
    }

    bucket.geometries.push(cloned);
  });

  const mergedGroup = new THREE.Group();
  let mergeSucceeded = false;

  buckets.forEach(({ material, geometries }) => {
    if (geometries.length === 0) return;
    try {
      const merged = mergeGeometries(geometries, false);
      if (merged) {
        merged.computeBoundingSphere();
        mergedGroup.add(new THREE.Mesh(merged, material));
        mergeSucceeded = true;
      }
    } catch {
      // Fallback handled below if a geometry bucket differs
    }
    geometries.forEach((g) => g.dispose());
  });

  if (!mergeSucceeded) {
    const fallbackGroup = new THREE.Group();
    fallbackGroup.add(root);
    return fallbackGroup;
  }

  // Center at origin, align the horizontal DNA cleft vertically (+Y) and face the exposed DNA (-Z -> +Z) toward camera
  const box = new THREE.Box3().setFromObject(mergedGroup);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  mergedGroup.position.sub(center);

  // Subtle vertical alignment + turn exposed DNA groove (-Z) straight toward camera (+Z)
  const wrapper = new THREE.Group();
  wrapper.add(mergedGroup);

  wrapper.rotation.z = Math.PI / 2;
  wrapper.rotation.y = Math.PI;

  // Normalize overall height cleanly inside the Nucleus
  wrapper.updateMatrixWorld(true);
  const normBox = new THREE.Box3().setFromObject(wrapper);
  const normSize = new THREE.Vector3();
  normBox.getSize(normSize);
  const maxDim = Math.max(normSize.x, normSize.y, normSize.z, 0.001);
  const targetScale = 2.45 / maxDim;
  wrapper.scale.setScalar(targetScale);

  // Shift normalized DNA cleft center (originally offset toward -Z & +Y) toward [0, 0]
  // After rotZ(90deg) and rotY(180deg), raw offset [+5.6, +17.9, -30.9] maps to [+17.9, +5.6, +30.9]
  wrapper.position.set(-0.22, -0.08, -0.35);

  return wrapper;
}

export function CellDnaCanvas({
  progress,
  isDark,
  selectedBond = null,
  paused = false,
}: CellDnaCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const selectedBondRef = useRef<MilestoneCategoryId | null>(selectedBond);
  const pausedRef = useRef(paused);

  useEffect(() => {
    selectedBondRef.current = selectedBond;
  }, [selectedBond]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isCompactViewport = window.innerWidth < 768;
    const rawDpr = window.devicePixelRatio || 1;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !(isCompactViewport && rawDpr >= 2),
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(rawDpr, isCompactViewport ? 1.35 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.18 : 1.08;
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 600);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 800) / Math.max(container.clientHeight || 600, 1),
      0.1,
      60
    );
    camera.position.set(0, 0.25, 9.2);

    // 3-Point Bio-Studio Lighting
    const hemiLight = new THREE.HemisphereLight(
      isDark ? 0xdbeafe : 0xffffff,
      isDark ? 0x1e1b4b : 0x334155,
      1.35
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(5, 7, 8);
    scene.add(keyLight);

    const rimLightCyan = new THREE.DirectionalLight(0x06b6d4, 1.45);
    rimLightCyan.position.set(-6, -2, -5);
    scene.add(rimLightCyan);

    const nucleusPoint = new THREE.PointLight(0x8b5cf6, 2.2, 14);
    nucleusPoint.position.set(0, 0.8, 2.4);
    scene.add(nucleusPoint);

    // =========================================================================
    // LAYER 1: 3D EUKARYOTIC CELL (Membrane + Organelles + Nucleus Envelope)
    // =========================================================================
    const cellGroup = new THREE.Group();
    scene.add(cellGroup);

    // Outer Phospholipid Bilayer Cell Membrane
    const outerMembraneGeo = new THREE.SphereGeometry(3.45, 48, 36);
    const outerMembraneMat = new THREE.MeshPhysicalMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.18,
      roughness: 0.18,
      metalness: 0.05,
      clearcoat: 0.9,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const outerMembrane = new THREE.Mesh(outerMembraneGeo, outerMembraneMat);
    cellGroup.add(outerMembrane);

    const outerCageGeo = new THREE.IcosahedronGeometry(3.49, 2);
    const outerCageMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
    });
    const outerCage = new THREE.Mesh(outerCageGeo, outerCageMat);
    cellGroup.add(outerCage);

    // Cytoplasm Floating Organelles (Mitochondria Capsules + Vesicles)
    const organelleMeshes: { mesh: THREE.Object3D; orbitSpeed: number; baseY: number }[] =
      [];
    const mitoGeo = new THREE.CapsuleGeometry(0.13, 0.34, 8, 14);
    const mitoMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0x78350f,
      emissiveIntensity: 0.3,
      roughness: 0.35,
      metalness: 0.12,
      transparent: true,
      opacity: 0.88,
    });
    const vesicleGeo = new THREE.SphereGeometry(0.11, 16, 12);
    const vesicleMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x164e63,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      transparent: true,
      opacity: 0.84,
    });

    const organellePositions: [number, number, number, boolean][] = [
      [-2.15, 0.95, 1.15, true],
      [2.25, -0.85, 1.05, true],
      [-1.85, -1.35, 0.95, true],
      [1.95, 1.3, -1.1, true],
      [0.45, 2.35, 0.85, false],
      [-0.85, -2.25, -0.75, false],
      [2.45, 0.2, 0.45, false],
      [-2.45, -0.1, -0.85, false],
      [1.15, -1.9, 1.35, false],
      [-1.35, 1.95, -1.25, false],
    ];

    organellePositions.forEach(([x, y, z, isMito], idx) => {
      const mesh = new THREE.Mesh(isMito ? mitoGeo : vesicleGeo, isMito ? mitoMat : vesicleMat);
      mesh.position.set(x, y, z);
      mesh.rotation.set(idx * 0.7, idx * 1.1, idx * 0.5);
      cellGroup.add(mesh);
      organelleMeshes.push({
        mesh,
        orbitSpeed: (idx % 2 === 0 ? 1 : -1) * (0.25 + (idx % 4) * 0.08),
        baseY: y,
      });
    });

    // Inner Nuclear Envelope Shell (Violet/Indigo Pore Membrane)
    const nucleusGeo = new THREE.SphereGeometry(1.52, 40, 28);
    const nucleusMat = new THREE.MeshPhysicalMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.24,
      roughness: 0.22,
      metalness: 0.08,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const nucleusShell = new THREE.Mesh(nucleusGeo, nucleusMat);
    cellGroup.add(nucleusShell);

    const nucleusWireGeo = new THREE.IcosahedronGeometry(1.54, 2);
    const nucleusWireMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const nucleusWire = new THREE.Mesh(nucleusWireGeo, nucleusWireMat);
    cellGroup.add(nucleusWire);

    // =========================================================================
    // LAYER 2: INSIDE THE NUCLEUS — VERTICAL DNA + UPLOADED mDNMT1-DNA GLB
    // =========================================================================
    const dnaGroup = new THREE.Group();
    scene.add(dnaGroup);

    const previewHelix = buildVerticalHelixPreview();
    dnaGroup.add(previewHelix);

    let disposed = false;
    let glbWrapper: THREE.Group | null = null;

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/gltf/");
    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);
    loader.load(
      "/models/mdnmt1-dna.glb",
      (gltf) => {
        if (disposed) return;
        const optimized = optimizeGlbByMaterial(gltf.scene);
        glbWrapper = optimized;
        dnaGroup.add(optimized);
        previewHelix.visible = false;
      },
      undefined,
      () => {
        // Keep the crisp vertical helix visible if GLB network fetch is interrupted
      }
    );

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let prevTime = performance.now();

    const renderLoop = (now: number) => {
      if (disposed) return;
      rafId = requestAnimationFrame(renderLoop);
      if (pausedRef.current) {
        prevTime = now;
        return;
      }
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      const p = Math.min(1, Math.max(0, progress.get()));

      // Scroll-Driven Camera Flight:
      // 0.00 -> 0.28: Outside Eukaryotic Cell (z=9.2) piercing outer membrane -> Cytoplasm (z=3.85)
      // 0.28 -> 0.54: Entering Nucleus & locking onto the Vertical DNA Helix inside mDNMT1-DNA (z=1.72)
      // 0.54 -> 0.92: Clockwise 3D space spin + full optical zoom INTO clicked DNA point -> White transition
      let camZ = 9.2;
      let focusX = 0;
      let focusY = 0;
      let pointerGain = 1;
      let zoomRatio = 0;

      const portraitAspect = camera.aspect < 1 ? Math.max(camera.aspect, 0.45) : 1;
      const portraitZBoost = camera.aspect < 1 ? (1 - portraitAspect) * 4.2 : 0;
      const restingCamZ = 9.2 + portraitZBoost;

      if (p < 0.28) {
        const t = p / 0.28;
        const eased = 1 - Math.pow(1 - t, 2.2);
        camZ = THREE.MathUtils.lerp(restingCamZ, 3.85, eased);
      } else if (p < 0.54 || !selectedBondRef.current) {
        const t = Math.min(1, (p - 0.28) / 0.26);
        const eased = 1 - Math.pow(1 - t, 2.1);
        camZ = THREE.MathUtils.lerp(3.85, 1.72, eased);
      } else {
        const t = Math.min(1, (p - 0.54) / 0.36);
        const eased = t * t * (3 - 2 * t);
        zoomRatio = eased;
        const target = BOND_DNA_TARGETS[selectedBondRef.current];
        camZ = THREE.MathUtils.lerp(1.72, 0.05, Math.pow(t, 1.15));
        focusX = THREE.MathUtils.lerp(0, target.x, eased);
        focusY = THREE.MathUtils.lerp(0, target.y, eased);
        pointerGain = 1 - eased * 0.9;
      }

      // Smooth telescopic FOV (adapts cleanly to portrait phones so the full cell fits inside Pin #2) + Clockwise spin
      const baseFov =
        camera.aspect < 1 ? Math.min(78, 42 * (1.02 / portraitAspect)) : 42;
      const targetFov = THREE.MathUtils.lerp(baseFov, 22, zoomRatio);
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }
      const clockwiseRoll = -zoomRatio * Math.PI * 0.78;
      camera.up.set(Math.sin(clockwiseRoll), Math.cos(clockwiseRoll), 0);

      const camY = THREE.MathUtils.lerp(0.28, focusY, Math.min(1, p * 1.4));
      camera.position.set(
        focusX + pointerRef.current.x * 0.16 * pointerGain,
        camY + pointerRef.current.y * 0.12 * pointerGain,
        camZ
      );
      camera.lookAt(focusX, focusY, 0);

      // Membrane transparency dissolves smoothly as camera flies inside
      const outerFade = p < 0.14 ? 1 : Math.max(0, 1 - (p - 0.14) / 0.2);
      outerMembraneMat.opacity = 0.18 * outerFade;
      outerCageMat.opacity = 0.13 * outerFade;

      const nucFade = p < 0.3 ? 1 : Math.max(0, 1 - (p - 0.3) / 0.24);
      nucleusMat.opacity = 0.24 * nucFade;
      nucleusWireMat.opacity = 0.16 * nucFade;
      const nucScale = 1 + Math.max(0, p - 0.24) * 0.65;
      nucleusShell.scale.setScalar(nucScale);
      nucleusWire.scale.setScalar(nucScale);

      // Gentle organelles drift + clockwise swirl during deep zoom
      cellGroup.rotation.y += dt * 0.08;
      cellGroup.rotation.z = THREE.MathUtils.lerp(
        cellGroup.rotation.z,
        -zoomRatio * 0.55,
        0.12
      );
      organelleMeshes.forEach((item) => {
        item.mesh.rotation.x += dt * item.orbitSpeed;
        item.mesh.rotation.z += dt * item.orbitSpeed * 0.6;
        item.mesh.position.y = item.baseY + Math.sin(now * 0.0014 + item.baseY) * 0.09;
      });

      const swayAmp = zoomRatio > 0 ? Math.max(0.03, 0.22 * (1 - zoomRatio)) : 0.22;
      const targetRotY =
        Math.sin(now * 0.00055) * swayAmp + pointerRef.current.x * 0.2 * pointerGain;
      dnaGroup.rotation.y = THREE.MathUtils.lerp(dnaGroup.rotation.y, targetRotY, 0.06);
      dnaGroup.rotation.z = THREE.MathUtils.lerp(
        dnaGroup.rotation.z,
        -zoomRatio * 0.45,
        0.12
      );
      dnaGroup.rotation.x = THREE.MathUtils.lerp(
        dnaGroup.rotation.x,
        pointerRef.current.y * 0.14 * pointerGain,
        0.08
      );

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(renderLoop);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerRef.current.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });

      if (glbWrapper) {
        glbWrapper.clear();
      }
      dracoLoader.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progress, isDark]);

  return (
    <div className="relative h-full w-full">
      <div ref={mountRef} className="h-full w-full" />
    </div>
  );
}
