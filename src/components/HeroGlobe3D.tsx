import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroGlobe3DProps {
  className?: string;
}

const GLOBE_RADIUS = 1.38;
const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _vecMid = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function latLonToVec3(latDeg: number, lonDeg: number, radius: number, out = new THREE.Vector3()) {
  const phi = THREE.MathUtils.degToRad(90 - latDeg);
  const theta = THREE.MathUtils.degToRad(lonDeg + 180);
  out.set(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
  return out;
}

function createGlobeCanvasTexture(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const w = 1024;
  const h = 512;

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = w;
  albedoCanvas.height = h;
  const ctx = albedoCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rctx = roughCanvas.getContext('2d')!;

  // Deep plum/graphite base ocean gradient
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#2C1120');
  bg.addColorStop(0.5, '#43162F');
  bg.addColorStop(1, '#24111D');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  rctx.fillStyle = '#707070';
  rctx.fillRect(0, 0, w, h);

  // Subtle architectural latitude & longitude graticule lines
  ctx.strokeStyle = 'rgba(199, 154, 98, 0.22)';
  ctx.lineWidth = 1;
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * h;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  for (let lon = -180; lon <= 180; lon += 30) {
    const x = ((lon + 180) / 360) * w;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Stylized continent silhouettes rendered as refined dot matrices + soft burgundy-ivory fills
  const regions: Array<{ lonMin: number; lonMax: number; latMin: number; latMax: number; seed: number }> = [
    // North America
    { lonMin: -130, lonMax: -70, latMin: 25, latMax: 62, seed: 11 },
    // South America
    { lonMin: -78, lonMax: -38, latMin: -46, latMax: 10, seed: 23 },
    // Europe
    { lonMin: -10, lonMax: 42, latMin: 36, latMax: 64, seed: 37 },
    // Africa
    { lonMin: -16, lonMax: 48, latMin: -32, latMax: 32, seed: 49 },
    // Middle East & South/East Asia (prominent around India)
    { lonMin: 40, lonMax: 138, latMin: 6, latMax: 58, seed: 61 },
    // Australia
    { lonMin: 114, lonMax: 152, latMin: -38, latMax: -12, seed: 73 },
  ];

  // Organic dot-matrix landmasses
  const drawLandBlob = (cxLon: number, cyLat: number, rxLon: number, ryLat: number, density: number, seed: number) => {
    let s = seed;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    const px = ((cxLon + 180) / 360) * w;
    const py = ((90 - cyLat) / 180) * h;
    const rx = (rxLon / 360) * w;
    const ry = (ryLat / 180) * h;

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(px, py, rx * 0.92, ry * 0.85, (rand() - 0.5) * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(104, 31, 67, 0.55)';
    ctx.fill();
    ctx.restore();

    for (let i = 0; i < density; i++) {
      const a = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand());
      const x = px + Math.cos(a) * rx * dist;
      const y = py + Math.sin(a) * ry * dist;
      const isHighlight = rand() > 0.72;
      ctx.fillStyle = isHighlight ? 'rgba(243, 235, 221, 0.78)' : 'rgba(199, 154, 98, 0.55)';
      ctx.beginPath();
      ctx.arc(x, y, isHighlight ? 2.4 : 1.7, 0, Math.PI * 2);
      ctx.fill();

      rctx.fillStyle = isHighlight ? '#484848' : '#585858';
      rctx.beginPath();
      rctx.arc(x, y, 2.2, 0, Math.PI * 2);
      rctx.fill();
    }
  };

  for (const r of regions) {
    const cx = (r.lonMin + r.lonMax) / 2;
    const cy = (r.latMin + r.latMax) / 2;
    drawLandBlob(cx, cy, (r.lonMax - r.lonMin) * 0.5, (r.latMax - r.latMin) * 0.5, 110, r.seed);
  }
  // Extra density over India & SE Asia corridor
  drawLandBlob(78, 22, 14, 15, 70, 99);
  drawLandBlob(106, 12, 14, 12, 48, 107);
  drawLandBlob(50, 26, 11, 10, 42, 121);

  // Subtle equator copper sheen
  ctx.fillStyle = 'rgba(199, 154, 98, 0.35)';
  ctx.fillRect(0, h / 2 - 1, w, 2);

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = Math.min(8, maxAnisotropy);
  map.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = Math.min(4, maxAnisotropy);
  roughnessMap.needsUpdate = true;

  return { map, roughnessMap };
}

function createPanelTexture(kind: 'bars' | 'rings' | 'nodes' | 'curve', maxAnisotropy: number) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 176;
  const ctx = canvas.getContext('2d')!;

  // Warm ivory translucent surface
  const bg = ctx.createLinearGradient(0, 0, 256, 176);
  bg.addColorStop(0, '#FAF6F0');
  bg.addColorStop(1, '#EADEC9');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 176);

  // Subtle header accent bar (no fake numbers or text!)
  ctx.fillStyle = '#681F43';
  ctx.fillRect(0, 0, 256, 26);
  ctx.fillStyle = '#C79A62';
  ctx.beginPath();
  ctx.arc(20, 13, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(243,235,221,0.75)';
  ctx.fillRect(34, 10, 74, 6);

  if (kind === 'bars') {
    const heights = [36, 54, 48, 72, 92, 108];
    heights.forEach((bh, i) => {
      ctx.fillStyle = i >= 4 ? '#681F43' : i === 3 ? '#C79A62' : '#B9AA95';
      ctx.fillRect(28 + i * 35, 148 - bh, 22, bh);
    });
    ctx.strokeStyle = '#C79A62';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(36, 106);
    ctx.lineTo(106, 86);
    ctx.lineTo(176, 52);
    ctx.lineTo(214, 38);
    ctx.stroke();
  } else if (kind === 'rings') {
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#E4DAC9';
    ctx.beginPath();
    ctx.arc(88, 102, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#681F43';
    ctx.beginPath();
    ctx.arc(88, 102, 42, -Math.PI / 2, Math.PI * 0.72);
    ctx.stroke();
    ctx.strokeStyle = '#C79A62';
    ctx.beginPath();
    ctx.arc(88, 102, 42, Math.PI * 0.78, Math.PI * 1.38);
    ctx.stroke();
    [0, 1, 2].forEach((i) => {
      ctx.fillStyle = i === 0 ? '#681F43' : i === 1 ? '#C79A62' : '#43162F';
      ctx.fillRect(154, 72 + i * 26, 14, 8);
      ctx.fillStyle = 'rgba(36,35,38,0.35)';
      ctx.fillRect(176, 72 + i * 26, 54 - i * 8, 8);
    });
  } else if (kind === 'nodes') {
    const pts: Array<[number, number]> = [
      [48, 118],
      [96, 74],
      [152, 116],
      [204, 68],
      [128, 134],
    ];
    ctx.strokeStyle = '#C79A62';
    ctx.lineWidth = 2.5;
    pts.forEach(([x, y], i) => {
      const n = pts[(i + 1) % pts.length];
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(n[0], n[1]);
      ctx.stroke();
    });
    pts.forEach(([x, y], i) => {
      ctx.fillStyle = i % 2 === 0 ? '#681F43' : '#242326';
      ctx.beginPath();
      ctx.arc(x, y, i === 1 ? 11 : 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FAF6F0';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    });
  } else {
    ctx.strokeStyle = '#E4DAC9';
    ctx.lineWidth = 1.5;
    [68, 98, 128, 152].forEach((y) => {
      ctx.beginPath();
      ctx.moveTo(24, y);
      ctx.lineTo(232, y);
      ctx.stroke();
    });
    ctx.strokeStyle = '#681F43';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(24, 142);
    ctx.bezierCurveTo(84, 132, 118, 90, 168, 80);
    ctx.bezierCurveTo(194, 74, 212, 58, 232, 48);
    ctx.stroke();
    ctx.fillStyle = '#C79A62';
    ctx.beginPath();
    ctx.arc(232, 48, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

export function HeroGlobe3D({ className = '' }: HeroGlobe3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let envTarget: THREE.WebGLRenderTarget | null = null;
    let disposed = false;
    let frameId = 0;
    let observer: IntersectionObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let onVisibility: (() => void) | null = null;
    let onPointerMove: ((e: PointerEvent) => void) | null = null;
    let onPointerLeave: (() => void) | null = null;
    const disposables: Array<{ dispose: () => void }> = [];

    try {
      const isSoftwareGl = detectSoftwareGl();
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        preserveDrawingBuffer: isSoftwareGl,
        powerPreference: isSoftwareGl ? 'default' : 'high-performance',
      });

      const maxAnisotropy = renderer.capabilities.getMaxAnisotropy?.() ?? 4;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.22;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.setClearColor(0x000000, 0);

      const width = Math.max(container.clientWidth, 300);
      const height = Math.max(container.clientHeight, 300);
      renderer.setSize(width, height, false);
      container.innerHTML = '';
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.setAttribute(
        'aria-label',
        'Interactive 3D global digital growth ecosystem globe with copper orbital rings and analytics panels',
      );
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();

      // Use RoomEnvironment on hardware GPUs; fast studio lights on software WebGL
      if (!isSoftwareGl) {
        const pmremGenerator = new THREE.PMREMGenerator(renderer);
        envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
        scene.environment = envTarget.texture;
        pmremGenerator.dispose();
      }

      const computeCameraZ = (aspect: number) =>
        aspect < 1.26 ? 6.85 * (1.26 / Math.max(aspect, 0.74)) : 6.85;

      const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 40);
      camera.position.set(0, 0.38, computeCameraZ(width / height));
      camera.lookAt(0, 0, 0);

      // Warm luxury 4-point studio lighting rig
      const hemi = new THREE.HemisphereLight(0xfff8ee, 0x5c2240, isSoftwareGl ? 1.55 : 1.0);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfff3de, isSoftwareGl ? 2.9 : 2.6);
      keyLight.position.set(4.8, 5.4, 5.2);
      if (!isSoftwareGl) {
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.bias = -0.0005;
        keyLight.shadow.normalBias = 0.02;
      }
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xd9ae73, isSoftwareGl ? 2.4 : 1.9);
      rimLight.position.set(-4.6, 2.1, -3.2);
      scene.add(rimLight);

      const fillLight = new THREE.PointLight(0xf3ebdd, isSoftwareGl ? 8.5 : 5.5, 16, 1.4);
      fillLight.position.set(-2.6, -1.6, 3.8);
      scene.add(fillLight);

      const warmAccent = new THREE.PointLight(0xc79a62, isSoftwareGl ? 10.0 : 5.0, 14, 1.5);
      warmAccent.position.set(2.8, 1.6, 3.2);
      scene.add(warmAccent);

      // Master hero pivot group for smooth pointer parallax
      const heroGroup = new THREE.Group();
      scene.add(heroGroup);

      // 1. Primary Sculpted Globe Core
      const globeGroup = new THREE.Group();
      globeGroup.rotation.y = -2.05;
      globeGroup.rotation.x = 0.24;
      heroGroup.add(globeGroup);

      const { map: globeMap, roughnessMap: globeRoughMap } = createGlobeCanvasTexture(maxAnisotropy);
      disposables.push(globeMap, globeRoughMap);

      const globeGeo = new THREE.SphereGeometry(GLOBE_RADIUS, isSoftwareGl ? 32 : 48, isSoftwareGl ? 24 : 36);
      const globeMat = new THREE.MeshStandardMaterial({
        map: globeMap,
        roughnessMap: globeRoughMap,
        roughness: 0.42,
        metalness: isSoftwareGl ? 0.18 : 0.28,
        emissive: new THREE.Color(0x3a1328),
        emissiveIntensity: 0.55,
      });
      const globeMesh = new THREE.Mesh(globeGeo, globeMat);
      globeGroup.add(globeMesh);
      disposables.push(globeGeo, globeMat);

      // Crisp inner copper meridian band for sculptural contrast
      const eqGeo = new THREE.TorusGeometry(GLOBE_RADIUS * 1.008, 0.012, 8, 72);
      const copperMat = isSoftwareGl
        ? new THREE.MeshStandardMaterial({
            color: 0xd9b076,
            metalness: 0.48,
            roughness: 0.26,
            emissive: new THREE.Color(0x704c20),
            emissiveIntensity: 0.32,
          })
        : new THREE.MeshPhysicalMaterial({
            color: 0xd0a268,
            metalness: 0.9,
            roughness: 0.2,
            clearcoat: 0.35,
          });
      const eqRing = new THREE.Mesh(eqGeo, copperMat);
      eqRing.rotation.x = Math.PI / 2;
      globeGroup.add(eqRing);
      disposables.push(eqGeo, copperMat);

      // Subtle atmospheric halo shell
      const atmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.055, isSoftwareGl ? 24 : 36, isSoftwareGl ? 18 : 28);
      const atmoMat = new THREE.MeshBasicMaterial({
        color: 0xc79a62,
        transparent: true,
        opacity: 0.13,
        side: THREE.BackSide,
        depthWrite: false,
      });
      const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
      globeGroup.add(atmoMesh);
      disposables.push(atmoGeo, atmoMat);

      const copperSoftMat = new THREE.MeshStandardMaterial({
        color: 0xe3bd88,
        metalness: isSoftwareGl ? 0.35 : 0.82,
        roughness: 0.28,
        emissive: new THREE.Color(0x7d5728),
        emissiveIntensity: isSoftwareGl ? 0.38 : 0.24,
      });
      const ivoryGlowMat = new THREE.MeshStandardMaterial({
        color: 0xfaf6f0,
        roughness: 0.22,
        metalness: 0.12,
        emissive: new THREE.Color(0xf3ebdd),
        emissiveIntensity: 0.95,
      });
      const graphiteMat = new THREE.MeshStandardMaterial({
        color: 0x2c282e,
        metalness: isSoftwareGl ? 0.28 : 0.62,
        roughness: 0.35,
        emissive: new THREE.Color(0x1b151a),
        emissiveIntensity: 0.2,
      });
      disposables.push(copperSoftMat, ivoryGlowMat, graphiteMat);

      // 2. Polar copper axis pins
      const pinGeo = new THREE.CylinderGeometry(0.032, 0.045, 0.18, 12);
      const capGeo = new THREE.SphereGeometry(0.056, 12, 10);
      const northPin = new THREE.Mesh(pinGeo, copperMat);
      northPin.position.y = GLOBE_RADIUS + 0.06;
      const northCap = new THREE.Mesh(capGeo, ivoryGlowMat);
      northCap.position.y = GLOBE_RADIUS + 0.16;
      const southPin = new THREE.Mesh(pinGeo, copperMat);
      southPin.position.y = -(GLOBE_RADIUS + 0.06);
      globeGroup.add(northPin, northCap, southPin);
      disposables.push(pinGeo, capGeo);

      // 3. Global Digital Hub Nodes + International Curved Connection Arcs
      const hubs: Array<{ lat: number; lon: number }> = [
        { lat: 25.6, lon: 85.1 }, // India (East/Central)
        { lat: 19.1, lon: 72.9 }, // Mumbai
        { lat: 25.2, lon: 55.3 }, // Dubai
        { lat: 51.5, lon: -0.1 }, // London
        { lat: 1.35, lon: 103.8 }, // Singapore
        { lat: 40.7, lon: -74.0 }, // New York
        { lat: -33.9, lon: 151.2 }, // Sydney
        { lat: 35.7, lon: 139.7 }, // Tokyo
      ];

      const hubGeo = new THREE.SphereGeometry(0.046, 12, 10);
      const hubRingGeo = new THREE.TorusGeometry(0.078, 0.011, 8, 20);
      disposables.push(hubGeo, hubRingGeo);

      const hubPositions = hubs.map((h) => latLonToVec3(h.lat, h.lon, GLOBE_RADIUS + 0.014));
      hubPositions.forEach((pos, idx) => {
        const dot = new THREE.Mesh(hubGeo, idx < 2 ? ivoryGlowMat : copperSoftMat);
        dot.position.copy(pos);
        globeGroup.add(dot);

        const collar = new THREE.Mesh(hubRingGeo, copperMat);
        collar.position.copy(pos);
        collar.lookAt(pos.clone().multiplyScalar(2));
        globeGroup.add(collar);
      });

      const arcPairs: Array<[number, number, number]> = [
        [0, 2, 1.32],
        [1, 3, 1.46],
        [0, 4, 1.28],
        [3, 5, 1.48],
        [4, 6, 1.36],
        [4, 7, 1.32],
        [2, 3, 1.3],
      ];

      const pulseGeo = new THREE.SphereGeometry(0.038, 10, 8);
      disposables.push(pulseGeo);

      const pulseTracks: Array<{
        curve: THREE.QuadraticBezierCurve3;
        mesh: THREE.Mesh;
        speed: number;
        offset: number;
      }> = [];

      arcPairs.forEach(([aIdx, bIdx, lift], i) => {
        _vecA.copy(hubPositions[aIdx]);
        _vecB.copy(hubPositions[bIdx]);
        _vecMid.addVectors(_vecA, _vecB).multiplyScalar(0.5).normalize().multiplyScalar(GLOBE_RADIUS * lift);

        const curve = new THREE.QuadraticBezierCurve3(_vecA.clone(), _vecMid.clone(), _vecB.clone());
        const tubeGeo = new THREE.TubeGeometry(curve, 24, 0.013, 6, false);
        const tubeMesh = new THREE.Mesh(tubeGeo, copperSoftMat);
        globeGroup.add(tubeMesh);
        disposables.push(tubeGeo);

        const pulseMesh = new THREE.Mesh(pulseGeo, ivoryGlowMat);
        globeGroup.add(pulseMesh);
        pulseTracks.push({
          curve,
          mesh: pulseMesh,
          speed: 0.22 + (i % 3) * 0.07,
          offset: i * 0.19,
        });
      });

      // 4. Two Brushed Copper Orbital Rings with Satellite Beads
      const orbitGroup1 = new THREE.Group();
      orbitGroup1.rotation.set(0.46, 0.12, -0.32);
      const orbitGeo1 = new THREE.TorusGeometry(1.88, 0.02, 10, 84);
      const orbitMesh1 = new THREE.Mesh(orbitGeo1, copperMat);
      const satGeo = new THREE.SphereGeometry(0.062, 12, 10);
      const sat1 = new THREE.Mesh(satGeo, ivoryGlowMat);
      sat1.position.set(1.88, 0, 0);
      const sat1b = new THREE.Mesh(satGeo, copperMat);
      sat1b.scale.setScalar(0.75);
      sat1b.position.set(-1.88, 0, 0);
      orbitGroup1.add(orbitMesh1, sat1, sat1b);
      heroGroup.add(orbitGroup1);
      disposables.push(orbitGeo1, satGeo);

      const orbitGroup2 = new THREE.Group();
      orbitGroup2.rotation.set(-0.62, 0.45, 0.52);
      const orbitGeo2 = new THREE.TorusGeometry(2.1, 0.013, 8, 88);
      const orbitMesh2 = new THREE.Mesh(orbitGeo2, copperSoftMat);
      const sat2 = new THREE.Mesh(satGeo, copperMat);
      sat2.scale.setScalar(0.8);
      sat2.position.set(0, 2.1, 0);
      orbitGroup2.add(orbitMesh2, sat2);
      heroGroup.add(orbitGroup2);
      disposables.push(orbitGeo2);

      // 5. Four Floating 3D Glass & Copper Marketing Analytics Panels
      const panelSpecs: Array<{
        kind: 'bars' | 'rings' | 'nodes' | 'curve';
        pos: [number, number, number];
        rot: [number, number, number];
        scale: number;
        phase: number;
      }> = [
        { kind: 'bars', pos: [1.92, 0.78, 0.72], rot: [-0.08, -0.44, -0.05], scale: 0.82, phase: 0 },
        { kind: 'rings', pos: [-1.88, 0.66, 0.55], rot: [0.06, 0.46, 0.06], scale: 0.76, phase: 1.6 },
        { kind: 'curve', pos: [1.62, -0.94, 0.92], rot: [-0.14, -0.34, 0.04], scale: 0.76, phase: 3.1 },
        { kind: 'nodes', pos: [-1.58, -0.88, 0.82], rot: [0.1, 0.36, -0.04], scale: 0.74, phase: 4.5 },
      ];

      const panelBodyGeo = new THREE.BoxGeometry(0.98, 0.68, 0.045);
      const panelFaceGeo = new THREE.PlaneGeometry(0.92, 0.62);
      const trimTopGeo = new THREE.BoxGeometry(1.02, 0.028, 0.062);
      disposables.push(panelBodyGeo, panelFaceGeo, trimTopGeo);

      const floatingPanels: Array<{ group: THREE.Group; baseY: number; phase: number }> = [];

      panelSpecs.forEach((spec) => {
        const pGroup = new THREE.Group();
        pGroup.position.set(...spec.pos);
        pGroup.rotation.set(...spec.rot);
        pGroup.scale.setScalar(spec.scale);

        const body = new THREE.Mesh(panelBodyGeo, graphiteMat);
        const tex = createPanelTexture(spec.kind, maxAnisotropy);
        const faceMat = new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.3,
          metalness: 0.06,
          emissive: new THREE.Color(0x2a231c),
          emissiveIntensity: 0.14,
        });
        const faceFront = new THREE.Mesh(panelFaceGeo, faceMat);
        faceFront.position.z = 0.025;
        const topTrim = new THREE.Mesh(trimTopGeo, copperMat);
        topTrim.position.y = 0.345;
        const bottomTrim = new THREE.Mesh(trimTopGeo, copperMat);
        bottomTrim.position.y = -0.345;

        pGroup.add(body, faceFront, topTrim, bottomTrim);
        heroGroup.add(pGroup);
        floatingPanels.push({ group: pGroup, baseY: spec.pos[1], phase: spec.phase });
        disposables.push(tex, faceMat);
      });

      // 6. Subtle Geometric Particle Halo
      const particleCount = 96;
      const pPositions = new Float32Array(particleCount * 3);
      let seed = 4219;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < particleCount; i++) {
        const radius = 2.0 + rand() * 1.4;
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        pPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        pPositions[i * 3 + 1] = radius * Math.cos(phi) * 0.72;
        pPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0xe6c394,
        size: 0.052,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      heroGroup.add(particles);
      disposables.push(particleGeo, particleMat);

      // Subtle grounded radial shadow ring beneath the globe
      const shadowCanvas = document.createElement('canvas');
      shadowCanvas.width = 256;
      shadowCanvas.height = 256;
      const sctx = shadowCanvas.getContext('2d')!;
      const sGrad = sctx.createRadialGradient(128, 128, 10, 128, 128, 122);
      sGrad.addColorStop(0, 'rgba(10, 5, 8, 0.65)');
      sGrad.addColorStop(1, 'rgba(10, 5, 8, 0)');
      sctx.fillStyle = sGrad;
      sctx.fillRect(0, 0, 256, 256);
      const shadowTex = new THREE.CanvasTexture(shadowCanvas);
      const shadowGeo = new THREE.PlaneGeometry(3.4, 3.4);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.65,
      });
      const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.y = -1.78;
      scene.add(shadowPlane);
      disposables.push(shadowTex, shadowGeo, shadowMat);

      // Pointer parallax target
      let targetRotX = 0;
      let targetRotY = 0;
      onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotY = nx * 0.34;
        targetRotX = ny * 0.2;
      };
      onPointerLeave = () => {
        targetRotX = 0;
        targetRotY = 0;
      };
      container.addEventListener('pointermove', onPointerMove, { passive: true });
      container.addEventListener('pointerleave', onPointerLeave, { passive: true });

      let inView = true;
      let pageVisible = document.visibilityState === 'visible';
      const startTime = performance.now();
      let lastTime = startTime;

      const updateScene = (now: number) => {
        const elapsed = (now - startTime) * 0.001;
        const delta = Math.min((now - lastTime) * 0.001, 0.05);
        lastTime = now;

        if (!prefersReduced) {
          globeGroup.rotation.y = -2.05 + elapsed * 0.14;
          orbitGroup1.rotation.z = -0.32 + elapsed * 0.12;
          orbitGroup2.rotation.y = 0.45 - elapsed * 0.09;
          particles.rotation.y = elapsed * 0.04;

          pulseTracks.forEach((tr, i) => {
            const t = (elapsed * tr.speed + tr.offset + i * 0.04) % 1;
            tr.curve.getPoint(t, tr.mesh.position);
          });

          floatingPanels.forEach((fp) => {
            fp.group.position.y = fp.baseY + Math.sin(elapsed * 0.85 + fp.phase) * 0.075;
          });

          heroGroup.rotation.y = THREE.MathUtils.damp(heroGroup.rotation.y, targetRotY, 4, delta);
          heroGroup.rotation.x = THREE.MathUtils.damp(heroGroup.rotation.x, targetRotX, 4, delta);
        } else {
          pulseTracks.forEach((tr, i) => {
            tr.curve.getPoint(0.25 + (i % 3) * 0.2, tr.mesh.position);
          });
        }
      };

      const renderFrame = () => {
        if (disposed || !inView || !pageVisible || !renderer) return;
        updateScene(performance.now());
        renderer.render(scene, camera);

        if (prefersReduced) return;
        if (isSoftwareGl) {
          renderer.getContext().flush();
          frameId = window.setTimeout(renderFrame, 110);
        } else {
          frameId = window.requestAnimationFrame(renderFrame);
        }
      };

      const startLoop = () => {
        if (disposed) return;
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        lastTime = performance.now();
        renderFrame();
      };

      observer = new IntersectionObserver(
        (entries) => {
          const wasInView = inView;
          inView = entries.some((entry) => entry.isIntersecting);
          if (inView && !wasInView && !prefersReduced && pageVisible) {
            startLoop();
          }
        },
        { threshold: 0.05 },
      );
      observer.observe(container);

      onVisibility = () => {
        pageVisible = document.visibilityState === 'visible';
        if (pageVisible && inView && !prefersReduced) {
          startLoop();
        }
      };
      document.addEventListener('visibilitychange', onVisibility);

      // Responsive sizing: always re-render immediately so setSize never leaves a cleared buffer
      resizeObserver = new ResizeObserver((entries) => {
        if (disposed || !renderer) return;
        for (const entry of entries) {
          const nw = Math.max(Math.floor(entry.contentRect.width), 240);
          const nh = Math.max(Math.floor(entry.contentRect.height), 240);
          const nextAspect = nw / nh;
          camera.aspect = nextAspect;
          camera.position.z = computeCameraZ(nextAspect);
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh, false);
          updateScene(performance.now());
          renderer.render(scene, camera);
        }
      });
      resizeObserver.observe(container);

      // Immediate first render so frame 1 is painted right away
      startLoop();
    } catch (err) {
      console.error('[HeroGlobe3D] Falling back to static 3D render:', err);
      setFallback(true);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      observer?.disconnect();
      resizeObserver?.disconnect();
      if (onVisibility) document.removeEventListener('visibilitychange', onVisibility);
      if (onPointerMove) container.removeEventListener('pointermove', onPointerMove);
      if (onPointerLeave) container.removeEventListener('pointerleave', onPointerLeave);
      disposables.forEach((d) => d.dispose());
      envTarget?.dispose();
      renderer?.dispose();
      if (renderer && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#2A1422] ${className}`}
      >
        <img
          src="/assets/3d/hero-global-growth.webp"
          alt="GI DIGITAL global digital growth architectural sculpture"
          width={1200}
          height={900}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{
        background:
          'radial-gradient(circle at 54% 38%, #6B2A4D 0%, #3C152B 46%, #20111B 100%)',
        touchAction: 'pan-y',
      }}
    >
      {/* Subtle architectural concentric ring backdrop behind WebGL globe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25"
      >
        <div className="w-[74%] aspect-square rounded-full border border-[#C79A62]/45" />
      </div>
      <div ref={mountRef} className="relative w-full h-full" />
    </div>
  );
}
