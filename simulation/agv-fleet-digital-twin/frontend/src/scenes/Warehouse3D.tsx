import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { AGVRouteData, AnnotationMode, CameraPreset, Coord } from "../types/simulation";
import { agvColor, buildFloorAnnotations, getAgvPoseAtStep } from "../utils/floorLabels";

interface Props {
  width: number;
  height: number;
  blockedCells: Coord[];
  blockedEdges: { u: Coord; v: Coord; block_step: number }[];
  routes: AGVRouteData[];
  playbackStep: number;
  annotationMode: AnnotationMode;
  showGrid: boolean;
  showRoutes: boolean;
  selectedAgv: number | null;
  cameraPreset: CameraPreset;
}

function makeFloorLabelTexture(line1: string, line2: string, borderCol: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "rgba(11, 18, 32, 0.94)";
  ctx.fillRect(4, 4, 504, 184);
  ctx.strokeStyle = borderCol;
  ctx.lineWidth = 10;
  ctx.strokeRect(6, 6, 500, 180);
  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 44px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(line1, 256, 82);
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "bold 40px system-ui, sans-serif";
  ctx.fillText(line2, 256, 144);
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

export const Warehouse3D: React.FC<Props> = ({
  width,
  height,
  blockedCells,
  blockedEdges,
  routes,
  playbackStep,
  annotationMode,
  showGrid,
  showRoutes,
  selectedAgv,
  cameraPreset,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const agvMeshesRef = useRef<Map<number, THREE.Group>>(new Map());
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const dynamicGroupRef = useRef<THREE.Group | null>(null);

  // World coordinate mapping: grid (gx, gy) -> Three.js (x = gx - width/2 + 0.5, z = -(gy - height/2 + 0.5))
  const toWorld = (gx: number, gy: number): [number, number] => [
    gx - width / 2 + 0.5,
    -(gy - height / 2 + 0.5),
  ];

  // Init Three.js scene
  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0b1220");
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, el.clientWidth / Math.max(1, el.clientHeight), 0.1, 200);
    camera.position.set(0, Math.max(width, height) * 1.15, Math.max(width, height) * 0.95);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.innerHTML = "";
    el.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controlsRef.current = controls;

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const dir = new THREE.DirectionalLight(0xffffff, 0.85);
    dir.position.set(8, 18, 10);
    scene.add(dir);

    const dyn = new THREE.Group();
    scene.add(dyn);
    dynamicGroupRef.current = dyn;

    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!el) return;
      camera.aspect = el.clientWidth / Math.max(1, el.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      controls.dispose();
      renderer.dispose();
    };
  }, [width, height]);

  // Camera preset updates
  useEffect(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    const span = Math.max(width, height);
    if (cameraPreset === "top") {
      cam.position.set(0, span * 1.45, 0.01);
    } else if (cameraPreset === "low") {
      cam.position.set(span * 0.65, span * 0.42, span * 0.85);
    } else {
      cam.position.set(span * 0.8, span * 1.05, span * 0.95);
    }
    ctrl.target.set(0, 0, 0);
    ctrl.update();
  }, [cameraPreset, width, height]);

  // Rebuild static + route + floor-anchored label geometry when scenario/routes/mode change
  useEffect(() => {
    const dyn = dynamicGroupRef.current;
    if (!dyn) return;
    dyn.clear();
    agvMeshesRef.current.clear();

    // Floor plane
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(width + 0.4, height + 0.4),
      new THREE.MeshStandardMaterial({ color: "#152036", roughness: 0.9 })
    );
    floor.rotation.x = -Math.PI / 2;
    dyn.add(floor);

    if (showGrid) {
      const grid = new THREE.GridHelper(Math.max(width, height), Math.max(width, height), "#2c3f63", "#1e2c47");
      grid.position.y = 0.005;
      dyn.add(grid);
    }

    // Blocked shelves
    const shelfMat = new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.7 });
    for (const [bx, by] of blockedCells) {
      const [wx, wz] = toWorld(bx, by);
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.75, 0.82), shelfMat);
      box.position.set(wx, 0.375, wz);
      dyn.add(box);
    }

    // Routes (floor-level lines) & Start/Goal markers
    if (showRoutes) {
      for (const r of routes) {
        const col = agvColor(r.agv_id);
        const isDim = selectedAgv !== null && selectedAgv !== r.agv_id;
        const pts: THREE.Vector3[] = r.waypoints.map((wp) => {
          const [wx, wz] = toWorld(wp.x, wp.y);
          return new THREE.Vector3(wx, 0.018, wz);
        });
        if (pts.length >= 2) {
          const line = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(pts),
            new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: isDim ? 0.2 : 0.95 })
          );
          dyn.add(line);
        }
        const [gx, gz] = toWorld(r.goal[0], r.goal[1]);
        const goalPad = new THREE.Mesh(
          new THREE.PlaneGeometry(0.55, 0.55),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.35 })
        );
        goalPad.rotation.x = -Math.PI / 2;
        goalPad.position.set(gx, 0.012, gz);
        dyn.add(goalPad);
      }
    }

    // Floor-anchored route cost labels (PlaneGeometry flat on floor, zero floating billboards!)
    const labels = buildFloorAnnotations(routes, blockedEdges, blockedCells, annotationMode, selectedAgv);
    labels.forEach((lbl, idx) => {
      const [wx, wz] = toWorld(lbl.x, lbl.y);
      const [ax, az] = toWorld(lbl.anchorX, lbl.anchorY);
      const tex = makeFloorLabelTexture(lbl.line1, lbl.line2, lbl.color);
      const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(lbl.w * 0.95, lbl.h * 0.95),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
      );
      plane.rotation.x = -Math.PI / 2;
      plane.position.set(wx, 0.024 + idx * 0.0005, wz);
      dyn.add(plane);

      if (Math.hypot(wx - ax, wz - az) > 0.08) {
        const leader = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(ax, 0.021, az),
            new THREE.Vector3(wx, 0.021, wz),
          ]),
          new THREE.LineBasicMaterial({ color: lbl.color, transparent: true, opacity: 0.7 })
        );
        dyn.add(leader);
      }
    });

    // AGV low-poly meshes
    for (const r of routes) {
      const col = agvColor(r.agv_id);
      const grp = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.52, 0.22, 0.38),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.4 })
      );
      body.position.y = 0.14;
      grp.add(body);
      const nose = new THREE.Mesh(
        new THREE.ConeGeometry(0.11, 0.22, 8),
        new THREE.MeshStandardMaterial({ color: "#0b1220" })
      );
      nose.rotation.z = -Math.PI / 2;
      nose.position.set(0.26, 0.16, 0);
      grp.add(nose);
      dyn.add(grp);
      agvMeshesRef.current.set(r.agv_id, grp);
    }
  }, [width, height, blockedCells, blockedEdges, routes, annotationMode, showGrid, showRoutes, selectedAgv]);

  // Update AGV positions & headings on playbackStep change
  useEffect(() => {
    for (const r of routes) {
      const grp = agvMeshesRef.current.get(r.agv_id);
      if (!grp) continue;
      const pose = getAgvPoseAtStep(r, playbackStep);
      const [wx, wz] = toWorld(pose.x, pose.y);
      grp.position.set(wx, 0, wz);
      grp.rotation.y = pose.headingRad;
    }
  }, [routes, playbackStep, width, height]);

  return <div ref={mountRef} style={{ width: "100%", height: "100%", minHeight: 460 }} />;
};
