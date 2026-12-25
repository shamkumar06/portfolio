import * as THREE from "three";
import {
  ADVENTURE_LOCATIONS,
  type AdventureLocationId,
} from "@/data/adventureLocations";

export interface CameraPose {
  position: THREE.Vector3;
  target: THREE.Vector3;
  terrainEmergence: number; // 0..1 during opening 0..0.11
  cloudParting: number; // 0..1 clouds drift gently aside as camera descends
  routeProgress: number; // 0..1 along the 5-stop Industrial Visit road
  activeLocationId: AdventureLocationId | null;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Piecewise Plateau-and-Travel Camera Timeline:
 *  - During TRAVEL segments, the album pop-up is completely CLOSED so you clearly see
 *    the 3D camera + Aarav moving across the sunlit South India map from one node to the next!
 *  - During DWELL plateaus (when centered directly on a node), the camera parks smoothly
 *    and the 3D Photo Album Book unfolds open right out of that node!
 *
 * Timeline bands (scroll 0..1):
 *  0.00 -> 0.11 : Opening floating 3D South India descent & isometric settle (Open Map)
 *  0.11 -> 0.17 : Travel to Stop 01 Chennai (Open Map)
 *  0.17 -> 0.27 : Dwell Stop 01 Chennai (Album Open!)
 *  0.27 -> 0.36 : Album Closes -> Visible Travel Chennai -> Hosur (Open Map)
 *  0.36 -> 0.46 : Dwell Stop 02 Hosur MASS Biotech (Album Open!)
 *  0.46 -> 0.56 : Album Closes -> Visible Travel Hosur -> BRIC-RGCB Kerala (Open Map)
 *  0.56 -> 0.65 : Dwell Stop 03 BRIC-RGCB (Album Open!)
 *  0.65 -> 0.73 : Album Closes -> Visible Travel BRIC-RGCB -> JNTBGRI (Open Map)
 *  0.73 -> 0.82 : Dwell Stop 04 JNTBGRI (Album Open!)
 *  0.82 -> 0.90 : Album Closes -> Visible Travel JNTBGRI -> ICAR-CMFRI (Open Map)
 *  0.90 -> 1.00 : Dwell Stop 05 ICAR-CMFRI Vizhinjam (Album Open!)
 */
const DWELL_BANDS: {
  id: AdventureLocationId;
  start: number;
  end: number;
  splineU: number;
  routeU: number;
}[] = [
  { id: "chennai", start: 0.17, end: 0.27, splineU: 2 / 6, routeU: 0.0 },
  { id: "hosur", start: 0.36, end: 0.46, splineU: 3 / 6, routeU: 0.25 },
  { id: "rgcb", start: 0.56, end: 0.65, splineU: 4 / 6, routeU: 0.5 },
  { id: "jntbgri", start: 0.73, end: 0.82, splineU: 5 / 6, routeU: 0.75 },
  { id: "cmfri", start: 0.90, end: 1.0, splineU: 1.0, routeU: 1.0 },
];

export class CameraTimelineController {
  private readonly posCurve: THREE.CatmullRomCurve3;
  private readonly targetCurve: THREE.CatmullRomCurve3;
  private readonly explorerCurve: THREE.CatmullRomCurve3;

  private readonly _pos = new THREE.Vector3();
  private readonly _target = new THREE.Vector3();
  private readonly _explorer = new THREE.Vector3();
  private readonly _explorerAhead = new THREE.Vector3();

  constructor() {
    const posPoints: THREE.Vector3[] = [
      new THREE.Vector3(-4.4, 9.6, 10.8), // u = 0: High asymmetric sky arrival
      new THREE.Vector3(0.9, 6.9, 8.6), // u = 1/6: Isometric South India overview
      ...ADVENTURE_LOCATIONS.map((loc) => new THREE.Vector3(...loc.cameraPos)),
    ];

    const targetPoints: THREE.Vector3[] = [
      new THREE.Vector3(0.0, -0.2, 1.3),
      new THREE.Vector3(-0.1, 0.25, 1.65),
      ...ADVENTURE_LOCATIONS.map(
        (loc) => new THREE.Vector3(...loc.cameraTarget)
      ),
    ];

    this.posCurve = new THREE.CatmullRomCurve3(
      posPoints,
      false,
      "centripetal",
      0.5
    );
    this.targetCurve = new THREE.CatmullRomCurve3(
      targetPoints,
      false,
      "centripetal",
      0.5
    );

    const routePoints = ADVENTURE_LOCATIONS.map(
      (loc) =>
        new THREE.Vector3(loc.markerWorldPos[0], 0.44, loc.markerWorldPos[2])
    );
    this.explorerCurve = new THREE.CatmullRomCurve3(
      routePoints,
      false,
      "centripetal",
      0.45
    );
  }

  private mapScrollToCameraAndRoute(tRaw: number): {
    splineU: number;
    routeU: number;
    activeLocationId: AdventureLocationId | null;
  } {
    const t = clamp(tRaw, 0, 1);

    // 1. Opening approach 0.00 -> 0.11
    if (t <= 0.11) {
      const k = smoothstep(0.0, 0.11, t);
      return { splineU: k * (1 / 6), routeU: 0, activeLocationId: null };
    }

    // 2. Travel from isometric overview to Stop 01 Chennai (0.11 -> 0.17)
    if (t < DWELL_BANDS[0].start) {
      const k = smoothstep(0.11, DWELL_BANDS[0].start, t);
      return {
        splineU: 1 / 6 + k * (1 / 6),
        routeU: 0,
        activeLocationId: null,
      };
    }

    // 3. Alternating Dwell Plateaus (Album Open, Camera Parked) & Open-Map Travel Legs (Album Closed, Camera & Aarav Moving)
    for (let i = 0; i < DWELL_BANDS.length; i++) {
      const band = DWELL_BANDS[i];

      // Inside a stop's dwell plateau -> camera stays centered on the node, album pops open!
      if (t >= band.start && t <= band.end) {
        return {
          splineU: band.splineU,
          routeU: band.routeU,
          activeLocationId: band.id,
        };
      }

      // Between band[i].end and band[i+1].start -> album is CLOSED, camera & Aarav visibly travel to the next node!
      const next = DWELL_BANDS[i + 1];
      if (next && t > band.end && t < next.start) {
        const k = smoothstep(band.end, next.start, t);
        return {
          splineU: band.splineU + (next.splineU - band.splineU) * k,
          routeU: band.routeU + (next.routeU - band.routeU) * k,
          activeLocationId: null,
        };
      }
    }

    const last = DWELL_BANDS[DWELL_BANDS.length - 1];
    return {
      splineU: last.splineU,
      routeU: last.routeU,
      activeLocationId: last.id,
    };
  }

  public samplePose(scrollProgress: number): CameraPose {
    const t = clamp(scrollProgress, 0, 1);
    const { splineU, routeU, activeLocationId } =
      this.mapScrollToCameraAndRoute(t);

    this.posCurve.getPoint(splineU, this._pos);
    this.targetCurve.getPoint(splineU, this._target);

    const terrainEmergence = easeOutCubic(clamp(t / 0.105, 0, 1));
    const cloudParting = smoothstep(0.0, 0.16, t);

    return {
      position: this._pos,
      target: this._target,
      terrainEmergence,
      cloudParting,
      routeProgress: routeU,
      activeLocationId,
    };
  }

  public getExplorerPosition(routeProgress: number): {
    pos: THREE.Vector3;
    facingRight: boolean;
  } {
    const u = clamp(routeProgress, 0, 1);
    this.explorerCurve.getPoint(u, this._explorer);
    this.explorerCurve.getPoint(clamp(u + 0.02, 0, 1), this._explorerAhead);
    return {
      pos: this._explorer,
      facingRight: this._explorerAhead.x >= this._explorer.x,
    };
  }

  public getRouteCurve(): THREE.CatmullRomCurve3 {
    return this.explorerCurve;
  }
}
