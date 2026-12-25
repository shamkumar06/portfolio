"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  ADVENTURE_LOCATIONS,
  ADVENTURE_LOCATION_MAP,
  type AdventureLocationId,
} from "@/data/adventureLocations";
import { SOUTH_INDIA_WORLD_POLYGONS } from "@/data/southIndiaGeo";
import { CameraTimelineController } from "./CameraTimelineController";

export interface ProjectedAnchor {
  x: number;
  y: number;
  scale: number;
  visible: boolean;
}

export interface ProjectedSceneFrame {
  markers: Record<AdventureLocationId, ProjectedAnchor>;
  explorer: ProjectedAnchor & { facingRight: boolean; walking: boolean };
  routeProgress: number;
  terrainEmergence: number;
}

interface SouthIndiaTerrain3DProps {
  /** Ref containing smooth scroll progress [0..1] (read directly at 60fps without React re-renders) */
  scrollProgressRef: React.MutableRefObject<number>;
  /** Optional clicked location ID to override camera and zoom tightly onto the landmark */
  focusedLocationId: AdventureLocationId | null;
  /** Callback fired per animation frame with screen-space projected anchor coordinates */
  onProjectFrame: (frame: ProjectedSceneFrame) => void;
  /** Callback fired only when the scroll-active stop changes */
  onActiveLocationChange: (id: AdventureLocationId | null) => void;
  /** Respect reduced motion preference */
  reducedMotion?: boolean;
}

interface StateStyle {
  topColor: number;
  sideColor: number;
  height: number;
}

const STATE_STYLES: Record<string, StateStyle> = {
  Kerala: { topColor: 0x34d399, sideColor: 0x6f4518, height: 0.34 },
  "Tamil Nadu": { topColor: 0xe9b86b, sideColor: 0x9c5233, height: 0.33 },
  Karnataka: { topColor: 0xead8b1, sideColor: 0x9a7b56, height: 0.31 },
  "Andhra Pradesh": { topColor: 0xa7c491, sideColor: 0x6f7f5a, height: 0.29 },
  Goa: { topColor: 0xf4c078, sideColor: 0xa46d3f, height: 0.3 },
};

function buildStateMesh(
  name: string,
  rings: [number, number][][]
): THREE.Group {
  const group = new THREE.Group();
  const style = STATE_STYLES[name] ?? {
    topColor: 0xead8b1,
    sideColor: 0x9a7b56,
    height: 0.28,
  };

  const topMat = new THREE.MeshStandardMaterial({
    color: style.topColor,
    roughness: 0.72,
    metalness: 0.04,
  });
  const sideMat = new THREE.MeshStandardMaterial({
    color: style.sideColor,
    roughness: 0.85,
    metalness: 0.02,
  });

  for (const ring of rings) {
    if (ring.length < 3) continue;
    const shape = new THREE.Shape();
    shape.moveTo(ring[0][0], -ring[0][1]);
    for (let i = 1; i < ring.length; i++) {
      shape.lineTo(ring[i][0], -ring[i][1]);
    }
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: style.height,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 2,
      curveSegments: 1,
    });
    geom.rotateX(-Math.PI / 2);

    const mesh = new THREE.Mesh(geom, [topMat, sideMat]);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    group.add(mesh);

    // Crisp cream storybook state border line
    const linePts = ring.map(
      ([wx, wz]) => new THREE.Vector3(wx, style.height + 0.048, wz)
    );
    linePts.push(linePts[0].clone());
    const borderGeom = new THREE.BufferGeometry().setFromPoints(linePts);
    const borderMat = new THREE.LineBasicMaterial({
      color: 0xfff8e7,
      transparent: true,
      opacity: 0.65,
    });
    group.add(new THREE.Line(borderGeom, borderMat));
  }

  return group;
}

function buildStylizedHill(
  x: number,
  z: number,
  radius: number,
  height: number,
  color: number
): THREE.Mesh {
  const geom = new THREE.SphereGeometry(radius, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.82,
    flatShading: true,
  });
  const hill = new THREE.Mesh(geom, mat);
  hill.scale.set(1.15, height / radius, 0.95);
  hill.position.set(x, 0.32, z);
  hill.castShadow = true;
  hill.receiveShadow = true;
  return hill;
}

function buildMiniTree(
  x: number,
  z: number,
  scale: number,
  isPalm: boolean
): THREE.Group {
  const tree = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x8b5a2b,
    roughness: 0.9,
  });
  const trunkGeom = new THREE.CylinderGeometry(
    0.018 * scale,
    0.032 * scale,
    (isPalm ? 0.28 : 0.16) * scale,
    6
  );
  const trunk = new THREE.Mesh(trunkGeom, trunkMat);
  trunk.position.y = (isPalm ? 0.14 : 0.08) * scale;
  if (isPalm) trunk.rotation.z = 0.18;
  trunk.castShadow = true;
  tree.add(trunk);

  if (isPalm) {
    const frondMat = new THREE.MeshStandardMaterial({
      color: 0x16a34a,
      roughness: 0.72,
      flatShading: true,
    });
    for (let i = 0; i < 5; i++) {
      const frond = new THREE.Mesh(
        new THREE.ConeGeometry(0.055 * scale, 0.22 * scale, 4),
        frondMat
      );
      frond.position.set(0.02 * scale, 0.27 * scale, 0);
      frond.rotation.z = Math.PI * 0.62;
      frond.rotation.y = (i / 5) * Math.PI * 2;
      frond.castShadow = true;
      tree.add(frond);
    }
  } else {
    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      roughness: 0.75,
      flatShading: true,
    });
    const crown = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.11 * scale, 0),
      canopyMat
    );
    crown.position.y = 0.21 * scale;
    crown.castShadow = true;
    tree.add(crown);
  }

  tree.position.set(x, 0.35, z);
  return tree;
}

function buildStylizedCloud(scale: number): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0xfffdf7,
    roughness: 0.95,
    metalness: 0,
    transparent: true,
    opacity: 0.92,
  });

  const puffs: [number, number, number, number][] = [
    [0, 0, 0, 0.52],
    [-0.44, -0.08, 0.05, 0.36],
    [0.45, -0.06, -0.04, 0.38],
    [0.16, 0.2, 0.06, 0.34],
    [-0.2, 0.16, -0.06, 0.3],
  ];

  for (const [px, py, pz, r] of puffs) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r * scale, 12, 10), mat);
    m.position.set(px * scale, py * scale, pz * scale);
    m.scale.y = 0.72;
    group.add(m);
  }
  return group;
}

function buildMiniatureHouseboat(): THREE.Group {
  const boat = new THREE.Group();
  const hull = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.06, 0.44),
    new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.8 })
  );
  hull.position.y = 0.03;
  boat.add(hull);

  const canopy = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.09, 0.26, 8, 1, false, 0, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.85 })
  );
  canopy.rotation.z = Math.PI / 2;
  canopy.rotation.y = Math.PI / 2;
  canopy.position.set(0, 0.06, -0.02);
  boat.add(canopy);

  const flag = new THREE.Mesh(
    new THREE.ConeGeometry(0.035, 0.1, 4),
    new THREE.MeshStandardMaterial({ color: 0xe11d48 })
  );
  flag.position.set(0, 0.17, 0.15);
  boat.add(flag);

  return boat;
}

function buildMiniatureSailboat(): THREE.Group {
  const boat = new THREE.Group();
  const hull = new THREE.Mesh(
    new THREE.BoxGeometry(0.13, 0.05, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.8 })
  );
  hull.position.y = 0.025;
  boat.add(hull);

  const sail = new THREE.Mesh(
    new THREE.ConeGeometry(0.11, 0.28, 3),
    new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.6 })
  );
  sail.position.set(0, 0.18, 0);
  boat.add(sail);
  return boat;
}

export function SouthIndiaTerrain3D({
  scrollProgressRef,
  focusedLocationId,
  onProjectFrame,
  onActiveLocationChange,
  reducedMotion = false,
}: SouthIndiaTerrain3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const focusedIdRef = useRef<AdventureLocationId | null>(focusedLocationId);
  const onProjectRef = useRef(onProjectFrame);
  const onActiveRef = useRef(onActiveLocationChange);

  useEffect(() => {
    focusedIdRef.current = focusedLocationId;
  }, [focusedLocationId]);

  useEffect(() => {
    onProjectRef.current = onProjectFrame;
  }, [onProjectFrame]);

  useEffect(() => {
    onActiveRef.current = onActiveLocationChange;
  }, [onActiveLocationChange]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xdff5ff, 12, 34);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Warm sunlit storybook lighting
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0xfde68a, 0.95);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.55);
    sunLight.position.set(8, 13, 7);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 32;
    sunLight.shadow.camera.left = -9;
    sunLight.shadow.camera.right = 9;
    sunLight.shadow.camera.top = 9;
    sunLight.shadow.camera.bottom = -9;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const warmFill = new THREE.DirectionalLight(0xfed7aa, 0.45);
    warmFill.position.set(-7, 5, -5);
    scene.add(warmFill);

    // Animated sunlit turquoise ocean plane
    const oceanGeom = new THREE.PlaneGeometry(46, 46, 36, 36);
    oceanGeom.rotateX(-Math.PI / 2);
    const oceanBaseY = new Float32Array(oceanGeom.attributes.position.count);
    for (let i = 0; i < oceanBaseY.length; i++) {
      oceanBaseY[i] = oceanGeom.attributes.position.getY(i);
    }
    const oceanMat = new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      roughness: 0.36,
      metalness: 0.08,
      flatShading: true,
    });
    const ocean = new THREE.Mesh(oceanGeom, oceanMat);
    ocean.position.y = -0.04;
    ocean.receiveShadow = true;
    scene.add(ocean);

    // Subtle deeper seabed ring under the peninsula
    const seaShelf = new THREE.Mesh(
      new THREE.CircleGeometry(7.2, 48),
      new THREE.MeshBasicMaterial({
        color: 0x5eead4,
        transparent: true,
        opacity: 0.32,
      })
    );
    seaShelf.rotation.x = -Math.PI / 2;
    seaShelf.position.set(0.2, 0.005, 1.4);
    scene.add(seaShelf);

    // Terrain root group (rises smoothly during opening scene 0..0.14)
    const terrainGroup = new THREE.Group();
    scene.add(terrainGroup);

    // 1. Real GIS Extruded South Indian States
    for (const [stateName, rings] of Object.entries(SOUTH_INDIA_WORLD_POLYGONS)) {
      terrainGroup.add(buildStateMesh(stateName, rings));
    }

    // 2. Western Ghats lush rounded hills & Eastern Tamil plateaus
    const hills: [number, number, number, number, number][] = [
      [-2.3, 1.35, 0.42, 0.38, 0x15803d],
      [-2.05, 1.85, 0.36, 0.32, 0x22c55e],
      [-1.9, 2.55, 0.4, 0.36, 0x16a34a],
      [-1.78, 3.3, 0.36, 0.34, 0x15803d],
      [-1.72, 3.95, 0.32, 0.28, 0x22c55e],
      [-1.4, 0.6, 0.35, 0.26, 0x65a30d],
      [-1.15, 2.35, 0.32, 0.24, 0x84cc16],
      [-0.2, 1.55, 0.3, 0.2, 0xd97706],
      [0.45, 0.7, 0.26, 0.18, 0xe07a5f],
    ];
    for (const [hx, hz, r, h, c] of hills) {
      terrainGroup.add(buildStylizedHill(hx, hz, r, h, c));
    }

    // 3. Winding stylized rivers (Kaveri & Vaigai)
    const kaveriCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.1, 0.38, 0.8),
      new THREE.Vector3(-1.1, 0.38, 1.35),
      new THREE.Vector3(-0.3, 0.38, 1.85),
      new THREE.Vector3(0.55, 0.38, 2.05),
      new THREE.Vector3(1.15, 0.38, 2.2),
    ]);
    const vaigaiCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.3, 0.38, 2.95),
      new THREE.Vector3(-0.45, 0.38, 3.18),
      new THREE.Vector3(0.32, 0.38, 3.55),
    ]);
    const riverMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.28,
      metalness: 0.1,
    });
    terrainGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(kaveriCurve, 28, 0.045, 6, false), riverMat),
      new THREE.Mesh(new THREE.TubeGeometry(vaigaiCurve, 18, 0.038, 6, false), riverMat)
    );

    // 4. Stylized miniature coconut palms (Kerala & Coromandel) + lush mango trees (TN/KA)
    const trees: [number, number, number, boolean][] = [
      [-2.15, 3.8, 1.0, true],
      [-2.0, 4.35, 1.15, true],
      [-1.45, 4.75, 0.95, true],
      [-2.25, 2.95, 1.05, true],
      [1.45, 0.35, 0.95, true],
      [1.1, 1.4, 0.9, true],
      [0.65, -0.5, 0.9, false],
      [-0.35, 0.35, 0.95, false],
      [-1.15, 1.65, 1.0, false],
      [0.15, 2.75, 0.9, false],
      [-0.95, 3.55, 0.95, false],
      [-1.5, -0.6, 1.0, false],
    ];
    for (const [tx, tz, s, isPalm] of trees) {
      terrainGroup.add(buildMiniTree(tx, tz, s, isPalm));
    }

    // 5. Golden Cream Expedition Pathway connecting all 6 stops
    const controller = new CameraTimelineController();
    const routeCurve = controller.getRouteCurve();

    const baseRoadGeom = new THREE.TubeGeometry(routeCurve, 96, 0.052, 8, false);
    const baseRoadMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      roughness: 0.65,
    });
    terrainGroup.add(new THREE.Mesh(baseRoadGeom, baseRoadMat));

    // Active progress golden ribbon drawn along the same curve
    const activeRoadGeom = new THREE.TubeGeometry(routeCurve, 96, 0.06, 8, false);
    const activeRoadMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.25,
      roughness: 0.4,
    });
    const activeRoadMesh = new THREE.Mesh(activeRoadGeom, activeRoadMat);
    activeRoadMesh.position.y = 0.012;
    const totalRoadIndices = activeRoadGeom.index ? activeRoadGeom.index.count : 0;
    activeRoadGeom.setDrawRange(0, 0);
    terrainGroup.add(activeRoadMesh);

    // Subtle circular cream pedestals right under each landmark anchor
    for (const loc of ADVENTURE_LOCATIONS) {
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.29, 0.07, 18),
        new THREE.MeshStandardMaterial({
          color: 0xfffbeb,
          roughness: 0.6,
        })
      );
      pad.position.set(loc.markerWorldPos[0], 0.39, loc.markerWorldPos[2]);
      pad.receiveShadow = true;
      terrainGroup.add(pad);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.27, 0.022, 8, 24),
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(loc.accent),
          roughness: 0.45,
        })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(loc.markerWorldPos[0], 0.43, loc.markerWorldPos[2]);
      terrainGroup.add(ring);
    }

    // 6. Miniature bobbing Kerala Kettuvallam Houseboat & Bay of Bengal Sailboat
    const houseboat = buildMiniatureHouseboat();
    houseboat.position.set(-2.55, 0.02, 4.75);
    houseboat.rotation.y = 0.5;
    scene.add(houseboat);

    const sailboat = buildMiniatureSailboat();
    sailboat.position.set(2.85, 0.02, 0.45);
    sailboat.rotation.y = -0.6;
    scene.add(sailboat);

    // 7. Drifting stylized clouds in parallax
    const cloudConfigs: { base: [number, number, number]; scale: number; driftDir: number }[] = [
      { base: [-3.8, 3.6, 1.2], scale: 1.1, driftDir: -1 },
      { base: [4.2, 4.1, -1.6], scale: 1.25, driftDir: 1 },
      { base: [-4.6, 3.2, 5.2], scale: 0.95, driftDir: -1 },
      { base: [3.6, 3.5, 4.4], scale: 1.05, driftDir: 1 },
      { base: [0.4, 4.8, -3.5], scale: 1.3, driftDir: 1 },
    ];
    const clouds = cloudConfigs.map((cfg) => {
      const c = buildStylizedCloud(cfg.scale);
      c.position.set(...cfg.base);
      scene.add(c);
      return { mesh: c, ...cfg };
    });

    // Smooth camera state
    const currentCamPos = new THREE.Vector3(-4.4, 9.6, 10.8);
    const currentLookAt = new THREE.Vector3(0.0, -0.2, 1.3);
    const desiredCamPos = new THREE.Vector3();
    const desiredLookAt = new THREE.Vector3();
    const projVec = new THREE.Vector3();

    let lastActiveId: AdventureLocationId | null = null;
    let lastRouteProgress = 0;
    let rafId = 0;
    const clock = new THREE.Clock();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const scrollT = scrollProgressRef.current;

      const pose = controller.samplePose(scrollT);

      // Click-focus camera override vs scroll-driven spline
      const clickId = focusedIdRef.current;
      if (clickId) {
        const loc = ADVENTURE_LOCATION_MAP[clickId];
        desiredCamPos.set(...loc.cameraPos);
        desiredLookAt.set(
          loc.markerWorldPos[0],
          0.55,
          loc.markerWorldPos[2]
        );
      } else {
        desiredCamPos.copy(pose.position);
        desiredLookAt.copy(pose.target);
        // Very subtle breathing float when idle
        if (!reducedMotion) {
          desiredCamPos.y += Math.sin(elapsed * 0.7) * 0.04;
        }
      }

      const lerpSpeed = clickId ? 0.11 : 0.085;
      currentCamPos.lerp(desiredCamPos, lerpSpeed);
      currentLookAt.lerp(desiredLookAt, lerpSpeed);

      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookAt);

      // Opening scene: floating 3D South India peninsula gently scales up, rotates isometric, and settles onto sea
      const emergence = pose.terrainEmergence;
      const floatBob =
        !reducedMotion && emergence < 0.95
          ? Math.sin(elapsed * 1.4) * 0.08 * (1 - emergence)
          : 0;
      terrainGroup.position.y = (1 - emergence) * 0.42 + floatBob;
      terrainGroup.rotation.y = (1 - emergence) * -0.32;
      terrainGroup.scale.setScalar(0.84 + emergence * 0.16);
      terrainGroup.updateMatrixWorld(true);

      // Active golden route progress reveal
      if (totalRoadIndices > 0) {
        const drawCount = Math.floor(totalRoadIndices * pose.routeProgress);
        activeRoadGeom.setDrawRange(0, drawCount);
      }

      // Ocean gentle wave ripple & bobbing boats
      if (!reducedMotion) {
        const posAttr = oceanGeom.attributes.position;
        for (let i = 0; i < posAttr.count; i++) {
          const ox = posAttr.getX(i);
          const oz = posAttr.getZ(i);
          const wave =
            Math.sin(ox * 0.55 + elapsed * 1.15) * 0.045 +
            Math.cos(oz * 0.45 + elapsed * 0.9) * 0.04;
          posAttr.setY(i, oceanBaseY[i] + wave);
        }
        posAttr.needsUpdate = true;

        houseboat.position.y = 0.025 + Math.sin(elapsed * 1.6) * 0.025;
        houseboat.rotation.z = Math.sin(elapsed * 1.3) * 0.06;

        sailboat.position.y = 0.025 + Math.cos(elapsed * 1.5) * 0.025;
        sailboat.rotation.z = Math.cos(elapsed * 1.2) * 0.08;
      }

      // Parallax drifting clouds that gently part as camera approaches
      for (let i = 0; i < clouds.length; i++) {
        const cl = clouds[i];
        const drift = reducedMotion ? 0 : Math.sin(elapsed * 0.22 + i * 1.7) * 0.45;
        cl.mesh.position.x = cl.base[0] + cl.driftDir * pose.cloudParting * 1.45 + drift;
        cl.mesh.position.y = cl.base[1] + pose.cloudParting * 0.4;
      }

      renderer.render(scene, camera);

      // Notify discrete active stop change only when it actually changes
      if (pose.activeLocationId !== lastActiveId) {
        lastActiveId = pose.activeLocationId;
        onActiveRef.current(pose.activeLocationId);
      }

      // Project 6 landmarks + Aarav Explorer to screen space (0 React re-renders!)
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const markers = {} as Record<AdventureLocationId, ProjectedAnchor>;

      for (const loc of ADVENTURE_LOCATIONS) {
        projVec.set(
          loc.markerWorldPos[0],
          loc.markerWorldPos[1] + 0.08,
          loc.markerWorldPos[2]
        );
        projVec.applyMatrix4(terrainGroup.matrixWorld);
        const dist = camera.position.distanceTo(projVec);
        projVec.project(camera);
        const visible = projVec.z < 1 && projVec.z > -1;
        markers[loc.id] = {
          x: (projVec.x * 0.5 + 0.5) * w,
          y: (-projVec.y * 0.5 + 0.5) * h,
          scale: Math.max(0.55, Math.min(1.25, 5.2 / Math.max(dist, 2.4))),
          visible,
        };
      }

      const exp = controller.getExplorerPosition(pose.routeProgress);
      projVec.copy(exp.pos);
      projVec.y += 0.06;
      projVec.applyMatrix4(terrainGroup.matrixWorld);
      const expDist = camera.position.distanceTo(projVec);
      projVec.project(camera);

      const walking = Math.abs(pose.routeProgress - lastRouteProgress) > 0.0006;
      lastRouteProgress = pose.routeProgress;

      onProjectRef.current({
        markers,
        explorer: {
          x: (projVec.x * 0.5 + 0.5) * w,
          y: (-projVec.y * 0.5 + 0.5) * h,
          scale: Math.max(0.6, Math.min(1.22, 5.0 / Math.max(expDist, 2.4))),
          visible: projVec.z < 1 && projVec.z > -1 && emergence > 0.45,
          facingRight: exp.facingRight,
          walking,
        },
        routeProgress: pose.routeProgress,
        terrainEmergence: emergence,
      });
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
