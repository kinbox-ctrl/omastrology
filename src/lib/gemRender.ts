/** Renders each stone once, as a studio-lit 3D still, and returns it as an image URL. */
import * as THREE from 'three';
import type { Cut, Stone } from '../data/gems';

/** A cut stone: flat table, sloped crown, girdle and pointed pavilion. */
function faceted(segments: number, rx: number, rz: number, turn: number, step: boolean) {
  const tiers: [scale: number, y: number, offset: number][] = step
    ? [[0.56, 0.46, 0], [0.82, 0.3, 0], [1, 0.08, 0], [1, -0.06, 0], [0.66, -0.38, 0], [0.28, -0.62, 0]]
    : [[0.54, 0.46, 0], [0.82, 0.31, 0.5], [1, 0.06, 0], [1, -0.04, 0], [0.56, -0.42, 0.5]];
  const rings = tiers.map(([s, y, o]) => Array.from({ length: segments }, (_, i) => {
    const a = ((i + turn + o) / segments) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * rx * s, y, Math.sin(a) * rz * s);
  }));
  const points: THREE.Vector3[] = [];
  const top = new THREE.Vector3(0, tiers[0][1], 0);
  const bottom = new THREE.Vector3(0, -0.72, 0);
  for (let i = 0; i < segments; i++) {
    const n = (i + 1) % segments;
    points.push(top, rings[0][n], rings[0][i]);
    for (let r = 0; r < rings.length - 1; r++) {
      const a = rings[r], b = rings[r + 1];
      points.push(a[i], a[n], b[i], a[n], b[n], b[i]);
    }
    const last = rings[rings.length - 1];
    points.push(last[i], last[n], bottom);
  }
  // Each facet catches the light differently, which is what makes a cut stone read as one.
  const shades: number[] = [];
  for (let face = 0; face < points.length / 3; face++) {
    const noise = Math.abs(Math.sin(face * 91.7 + segments) * 4375.85) % 1;
    const light = noise > 0.86 ? 2.1 : 0.28 + noise * 1.05;
    for (let corner = 0; corner < 3; corner++) shades.push(light, light, light);
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  return geometry.setAttribute('color', new THREE.Float32BufferAttribute(shades, 3));
}

function surface(width: number, height: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  paint(canvas.getContext('2d')!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function build(stone: Stone): THREE.Mesh {
  const color = new THREE.Color(stone.color);
  const cut: Cut = stone.cut;
  if (cut === 'pearl') {
    return new THREE.Mesh(new THREE.SphereGeometry(0.92, 96, 64), new THREE.MeshPhysicalMaterial({
      color, roughness: 0.24, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.12, iridescence: 0.5, iridescenceIOR: 1.6, sheen: 0.6, sheenColor: new THREE.Color('#ffd9e6'),
    }));
  }
  if (cut === 'dome' || cut === 'eye') {
    const geometry = new THREE.SphereGeometry(1, 96, 64);
    geometry.scale(0.8, 0.56, 1);
    const material = new THREE.MeshPhysicalMaterial({ color, roughness: 0.09, clearcoat: 1, clearcoatRoughness: 0.04 });
    if (cut === 'eye') {
      material.color.set('#ffffff');
      // The bright band of chatoyancy.
      material.map = surface(512, 256, (ctx) => {
        ctx.fillStyle = stone.color;
        ctx.fillRect(0, 0, 512, 256);
        for (const u of [128, 384]) {
          const g = ctx.createLinearGradient(u - 30, 0, u + 30, 0);
          g.addColorStop(0, 'rgba(255,255,220,0)');
          g.addColorStop(0.5, 'rgba(255,255,225,.95)');
          g.addColorStop(1, 'rgba(255,255,220,0)');
          ctx.fillStyle = g;
          ctx.fillRect(u - 30, 0, 60, 256);
        }
      });
    }
    return new THREE.Mesh(geometry, material);
  }
  if (cut === 'seed') {
    const geometry = new THREE.IcosahedronGeometry(0.9, 24);
    const position = geometry.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i);
      const around = Math.atan2(v.z, v.x);
      const groove = Math.pow(Math.abs(Math.sin(around * 2.5)), 0.25);
      const knots = Math.sin(v.x * 17) * Math.sin(v.y * 19) * Math.sin(v.z * 15) + 0.6 * Math.sin(v.x * 29 + v.y * 23) * Math.sin(v.z * 31);
      v.multiplyScalar(0.86 + 0.14 * groove + 0.075 * knots);
      position.setXYZ(i, v.x, v.y, v.z);
    }
    geometry.computeVertexNormals();
    return new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color, roughness: 0.72 }));
  }
  const shape: Record<string, [number, number, number, number]> = {
    oval: [12, 0.8, 1, 0], round: [16, 0.95, 0.95, 0], step: [8, 0.86, 1.04, 0.5], hex: [6, 0.98, 0.98, 0],
  };
  const [segments, rx, rz, turn] = shape[cut];
  const clear = stone.id === 'diamond';
  return new THREE.Mesh(faceted(segments, rx, rz, turn, cut === 'step'), new THREE.MeshPhysicalMaterial({
    color, vertexColors: true, flatShading: true, roughness: 0.03, metalness: clear ? 0.8 : 0.65, clearcoat: 1, clearcoatRoughness: 0.02,
    emissive: color, emissiveIntensity: clear ? 0.02 : 0.06, envMapIntensity: clear ? 1.6 : 2, side: THREE.DoubleSide,
  }));
}

export function renderStones(stones: Stone[], size = 520): Map<string, string> {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(size, size);
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  // A dark studio with a few softboxes gives the contrast real stone photography has.
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0x3a3733);
  const softbox = (x: number, y: number, z: number, w: number, h: number, power: number) => {
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(power, power, power), side: THREE.DoubleSide }));
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
  };
  softbox(-4, 4, 4, 4, 3, 6);
  softbox(5, 1, 3, 1.5, 5, 4);
  softbox(0, 6, -1, 6, 3, 3);
  softbox(1, -2, 6, 5, 1, 1.5);
  softbox(-6, -1, -2, 2, 4, 2);
  scene.environment = pmrem.fromScene(studio, 0.01).texture;
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(-3, 5, 4);
  scene.add(key);
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 30);
  camera.position.set(0, 0, 6.2);

  // A soft contact shadow, as in product photography.
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), new THREE.MeshBasicMaterial({
    transparent: true, depthWrite: false,
    map: surface(256, 256, (ctx) => {
      const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
      g.addColorStop(0, 'rgba(40,25,10,.38)');
      g.addColorStop(1, 'rgba(40,25,10,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
    }),
  }));
  shadow.position.y = -1.04;
  scene.add(shadow);

  const images = new Map<string, string>();
  for (const stone of stones) {
    const mesh = build(stone);
    if (stone.cut !== 'pearl' && stone.cut !== 'seed') mesh.rotation.set(1.08, stone.cut === 'eye' ? 0 : 0.16, 0);
    scene.add(mesh);
    renderer.render(scene, camera);
    images.set(stone.id, renderer.domElement.toDataURL('image/png'));
    scene.remove(mesh);
    mesh.geometry.dispose();
  }
  renderer.dispose();
  renderer.forceContextLoss();
  return images;
}
