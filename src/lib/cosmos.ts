/** The 3D sky behind the home page: stardust ॐ, a zodiac ring and the nine grahas at real positions. */
import * as THREE from 'three';
import { GRAHAS, sidereal } from './jyotish';

const RING = 10;
const SYMBOLS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
const HINDI = ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'];
const RADII = [6.4, 4.6, 7.2, 5.4, 8.0, 5.9, 8.7, 7.6, 7.6];
const SIZES = [0.62, 0.42, 0.34, 0.28, 0.55, 0.36, 0.46, 0.3, 0.3];

function texture(size: number, paint: (ctx: CanvasRenderingContext2D, s: number) => void) {
  const canvas = Object.assign(document.createElement('canvas'), { width: size, height: size });
  paint(canvas.getContext('2d')!, size);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const glow = () => texture(128, (ctx, s) => {
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,.45)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
});

function label(lines: [string, number, number][], color: string, scale: number) {
  const map = texture(256, (ctx) => {
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const [text, px, y] of lines) {
      ctx.font = `${px}px "Tiro Devanagari Hindi", serif`;
      ctx.fillText(text, 128, y);
    }
  });
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false }));
  sprite.scale.setScalar(scale);
  return sprite;
}

/** Points sampled from the ॐ glyph, used as targets for the stardust. */
function omPoints(count: number) {
  const s = 300;
  const ctx = Object.assign(document.createElement('canvas'), { width: s, height: s }).getContext('2d', { willReadFrequently: true })!;
  ctx.font = '230px "Tiro Devanagari Hindi", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ॐ', s / 2, s / 2);
  const data = ctx.getImageData(0, 0, s, s).data;
  const inside: [number, number][] = [];
  for (let y = 0; y < s; y += 2) for (let x = 0; x < s; x += 2) if (data[(y * s + x) * 4 + 3] > 128) inside.push([x, y]);
  return Array.from({ length: count }, () => {
    const [x, y] = inside[Math.floor(Math.random() * inside.length)] ?? [s / 2, s / 2];
    return [((x - s / 2 + Math.random() * 2) / s) * 7.4, (-(y - s / 2 + Math.random() * 2) / s) * 7.4, (Math.random() - 0.5) * 0.5];
  });
}

export interface Cosmos {
  setDate(date: Date): void;
  dive(on: boolean): void;
}

export async function startCosmos(host: HTMLElement, canvas: HTMLCanvasElement, tip: HTMLElement): Promise<Cosmos> {
  await document.fonts.load('100px "Tiro Devanagari Hindi"', 'ॐमेष').catch(() => {});
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = innerWidth < 800;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.25 : 1.6));
  renderer.setClearColor(0x121117);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
  const dot = glow();

  // Distant stars.
  const far = new Float32Array((small ? 700 : 1600) * 3);
  for (let i = 0; i < far.length; i += 3) {
    far.set(new THREE.Vector3().randomDirection().multiplyScalar(35 + Math.random() * 55).toArray(), i);
  }
  const farGeometry = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(far, 3));
  const stars = new THREE.Points(farGeometry, new THREE.PointsMaterial({ map: dot, size: 0.5, transparent: true, depthWrite: false, color: 0x9d998f }));
  scene.add(stars);

  // Stardust that gathers into ॐ.
  const count = small ? 2600 : 5200;
  const targets = omPoints(count);
  const dust = new Float32Array(count * 3);
  const colours = new Float32Array(count * 3);
  const scatter = targets.map(() => new THREE.Vector3().randomDirection().multiplyScalar(8 + Math.random() * 18).toArray());
  const gold = new THREE.Color();
  for (let i = 0; i < count; i++) {
    gold.setHSL(0.08 + Math.random() * 0.055, 0.9, 0.55 + Math.random() * 0.25).toArray(colours, i * 3);
    dust.set(still ? targets[i] : scatter[i], i * 3);
  }
  const dustGeometry = new THREE.BufferGeometry()
    .setAttribute('position', new THREE.BufferAttribute(dust, 3))
    .setAttribute('color', new THREE.BufferAttribute(colours, 3));
  const om = new THREE.Points(dustGeometry, new THREE.PointsMaterial({
    map: dot, size: 0.11, vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  scene.add(om);

  // The zodiac ring, lying almost flat and tilted towards the viewer.
  const sky = new THREE.Group();
  sky.rotation.x = 0.42;
  scene.add(sky);
  const ring = new THREE.Group();
  sky.add(ring);
  const at = (lon: number, r: number, y = 0) => {
    const a = ((lon - 90) * Math.PI) / 180;
    return new THREE.Vector3(Math.cos(a) * r, y, -Math.sin(a) * r);
  };
  const circle = (r: number, opacity: number) => {
    const points = Array.from({ length: 181 }, (_, i) => at(i * 2, r));
    ring.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({ color: 0xe6bd63, transparent: true, opacity })));
  };
  circle(RING, 0.75);
  circle(RING + 1.5, 0.35);
  for (const r of [4.6, 6.4, 8]) circle(r, 0.09);
  const ticks: THREE.Vector3[] = [];
  for (let i = 0; i < 108; i++) ticks.push(at((i * 360) / 108, RING), at((i * 360) / 108, RING - (i % 9 ? 0.16 : 0.5)));
  for (let i = 0; i < 12; i++) ticks.push(at(i * 30, RING), at(i * 30, RING + 1.5));
  ring.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ticks), new THREE.LineBasicMaterial({ color: 0xe6bd63, transparent: true, opacity: 0.5 })));
  SYMBOLS.forEach((symbol, i) => {
    const sprite = label([[symbol + '\uFE0E', 104, 98], [HINDI[i], 52, 198]], '#f0cf7e', 1.45);
    sprite.position.copy(at(i * 30 + 15, RING + 0.75, 0.35));
    ring.add(sprite);
  });

  // The nine grahas.
  const ball = new THREE.SphereGeometry(1, 32, 16);
  const bodies = GRAHAS.map((g, i) => {
    const body = new THREE.Group();
    const core = new THREE.Mesh(ball, new THREE.MeshStandardMaterial({ color: g.color, emissive: g.color, emissiveIntensity: 0.35, roughness: 0.55 }));
    core.scale.setScalar(SIZES[i]);
    core.userData.index = i;
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: g.color, transparent: true, opacity: 0.4, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.scale.setScalar(SIZES[i] * 5);
    const name = label([[g.hi, 120, 128]], g.color, 1.1);
    name.position.y = SIZES[i] + 0.55;
    body.add(core, halo, name);
    if (g.key === 'Sa') {
      const disc = new THREE.Mesh(new THREE.RingGeometry(1.4, 2.2, 48), new THREE.MeshBasicMaterial({ color: g.color, side: THREE.DoubleSide, transparent: true, opacity: 0.45 }));
      disc.rotation.x = Math.PI / 2.4;
      disc.scale.setScalar(SIZES[i]);
      body.add(disc);
    }
    ring.add(body);
    return { body, core, lon: 0, key: g.key };
  });
  scene.add(new THREE.AmbientLight(0x8b7fc4, 0.7));
  const lamp = new THREE.PointLight(0xffd79a, 130);
  lamp.position.set(0, 3, 3);
  scene.add(lamp);

  const place = () => bodies.forEach((b, i) => b.body.position.copy(at(b.lon, RADII[i])));
  const setDate = (date: Date) => {
    bodies.forEach((b) => (b.lon = sidereal(b.key, date)));
    place();
    if (still) renderer.render(scene, camera);
  };

  // Layout: on wide screens the sky sits to the right of the text, on phones above it.
  let distance = 30;
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const wide = w > 900;
    camera.setViewOffset(w, h, wide ? -w * 0.2 : 0, wide ? 0 : h * 0.27, w, h);
    const fit = wide ? 0.56 : 0.98;
    distance = Math.max(25, 12.2 / (Math.tan((camera.fov * Math.PI) / 360) * camera.aspect * fit));
    camera.updateProjectionMatrix();
  };

  const pointer = new THREE.Vector2(9, 9);
  const ray = new THREE.Raycaster();
  const hit = new THREE.Vector3();
  const facing = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  host.addEventListener('pointermove', (e) => {
    const box = host.getBoundingClientRect();
    pointer.set(((e.clientX - box.left) / box.width) * 2 - 1, -((e.clientY - box.top) / box.height) * 2 + 1);
    tip.style.translate = `${e.clientX - box.left}px ${e.clientY - box.top}px`;
  });
  host.addEventListener('pointerleave', () => pointer.set(9, 9));

  let diving = 0, diveTarget = 0, begun = 0, last = 0, hovered = -1;
  const frame = (time: number) => {
    begun ||= time;
    const dt = Math.min((time - (last || time)) / 1000, 0.05);
    last = time;
    const age = (time - begun) / 1000;
    diving += (diveTarget - diving) * Math.min(dt * 2.5, 1);

    // The camera swoops in on arrival and follows the pointer gently.
    const arrive = 1 - Math.pow(1 - Math.min(age / 3, 1), 4);
    const px = Math.abs(pointer.x) > 1 ? 0 : pointer.x, py = Math.abs(pointer.y) > 1 ? 0 : pointer.y;
    const d = distance * (1 + (1 - arrive) * 1.4) * (1 - diving * 0.12);
    camera.position.x += (px * 2.2 - camera.position.x) * 0.05;
    camera.position.y += (py * 1.6 + diving * 7 - camera.position.y) * 0.05;
    camera.position.z = d;
    camera.lookAt(0, 0, 0);

    ring.rotation.y = Math.sin(age * 0.11) * 0.16 + (1 - arrive) * 2.4;
    stars.rotation.y = age * 0.008 + diving * age * 0.05;

    ray.setFromCamera(pointer, camera);
    const found = ray.ray.intersectPlane(facing, hit);
    const gather = Math.min(age * dt * 1.6, 1);
    for (let i = 0; i < count; i++) {
      const j = i * 3;
      let [x, y, z] = targets[i];
      x += Math.sin(age * 1.3 + i) * 0.035;
      y += Math.cos(age * 1.1 + i * 1.7) * 0.035;
      if (found) {
        const dx = x - hit.x, dy = y - hit.y, near = 1.6 - Math.hypot(dx, dy);
        if (near > 0) { x += dx * near * 1.2; y += dy * near * 1.2; z += near * 1.4; }
      }
      dust[j] += (x - dust[j]) * gather;
      dust[j + 1] += (y - dust[j + 1]) * gather;
      dust[j + 2] += (z - dust[j + 2]) * gather;
    }
    dustGeometry.attributes.position.needsUpdate = true;

    const over = ray.intersectObjects(bodies.map((b) => b.core))[0];
    const index = over ? (over.object.userData.index as number) : -1;
    if (index !== hovered) {
      hovered = index;
      tip.hidden = index < 0;
      if (index >= 0) {
        const lon = bodies[index].lon;
        tip.textContent = `${GRAHAS[index].name} · ${['Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya', 'Tula', 'Vrishchika', 'Dhanu', 'Makara', 'Kumbha', 'Meena'][Math.floor(lon / 30)]} ${Math.floor(lon % 30)}°`;
      }
    }
    bodies.forEach((b, i) => b.core.scale.setScalar(SIZES[i] * (i === hovered ? 1.5 : 1)));
    renderer.render(scene, camera);
  };

  setDate(new Date());
  resize();
  new ResizeObserver(() => { resize(); if (still) renderer.render(scene, camera); }).observe(host);
  if (still) {
    camera.position.set(0, 0, distance);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  } else {
    new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? frame : null)).observe(host);
  }

  return { setDate, dive: (on) => (diveTarget = on ? 1 : 0) };
}
