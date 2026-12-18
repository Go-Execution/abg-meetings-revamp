import * as THREE from 'three';
import './styles.css';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const progress = document.querySelector('.progress');

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('open', open);
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  nav.classList.remove('open');
}));

document.querySelector('#year').textContent = new Date().getFullYear();

const reveals = document.querySelectorAll('.reveal');
if (reducedMotion.matches || !('IntersectionObserver' in window)) {
  reveals.forEach((element) => element.classList.add('in-view'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
  reveals.forEach((element) => revealObserver.observe(element));
}

function updateProgress() {
  const range = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${range > 0 ? (window.scrollY / range) * 100 : 0}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

function createGlobe() {
  const canvas = document.querySelector('#globe-canvas');
  const container = document.querySelector('.hero-art');
  const fallback = document.querySelector('.globe-fallback');

  if (reducedMotion.matches) {
    canvas.style.display = 'none';
    fallback.style.display = 'block';
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    canvas.style.display = 'none';
    fallback.style.display = 'block';
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 6.5);
  const globe = new THREE.Group();
  globe.rotation.set(0.2, -0.3, -0.09);
  scene.add(globe);

  scene.add(new THREE.AmbientLight(0x9badff, 1.5));
  const keyLight = new THREE.PointLight(0xcbb7ff, 28);
  keyLight.position.set(-3, 3, 4);
  scene.add(keyLight);
  const blueLight = new THREE.PointLight(0x5c9bea, 20);
  blueLight.position.set(3, -2, 2);
  scene.add(blueLight);

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(1.54, 48, 32),
    new THREE.MeshPhongMaterial({ color: 0x18315c, emissive: 0x0d1b42, shininess: 90, transparent: true, opacity: 0.84, specular: 0x7895db })
  );
  globe.add(core);

  const grid = new THREE.Mesh(
    new THREE.SphereGeometry(1.565, 38, 24),
    new THREE.MeshBasicMaterial({ color: 0x9eb5e5, wireframe: true, transparent: true, opacity: 0.23, depthWrite: false })
  );
  globe.add(grid);

  const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xcbb9f7, transparent: true, opacity: 0.7, side: THREE.DoubleSide });
  const orbitA = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.009, 5, 180), ringMaterial);
  orbitA.rotation.set(0.95, 0.48, 0.2);
  globe.add(orbitA);
  const orbitB = new THREE.Mesh(new THREE.TorusGeometry(2.09, 0.005, 5, 180), new THREE.MeshBasicMaterial({ color: 0x7da9e7, transparent: true, opacity: 0.38 }));
  orbitB.rotation.set(-0.42, -0.31, 0.48);
  globe.add(orbitB);

  const coordinates = [[40, -74], [51, 0], [25, 55], [1, 103], [-34, 18], [35, 139], [-23, -46]];
  const markerGeometry = new THREE.SphereGeometry(0.034, 12, 8);
  const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xe9d7ff });
  const glowMaterial = new THREE.MeshBasicMaterial({ color: 0xa884ed, transparent: true, opacity: 0.2 });
  for (const [latitude, longitude] of coordinates) {
    const lat = (latitude * Math.PI) / 180;
    const lon = (longitude * Math.PI) / 180;
    const x = 1.58 * Math.cos(lat) * Math.sin(lon);
    const y = 1.58 * Math.sin(lat);
    const z = 1.58 * Math.cos(lat) * Math.cos(lon);
    const marker = new THREE.Mesh(markerGeometry, markerMaterial);
    marker.position.set(x, y, z);
    globe.add(marker);
    const halo = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 8), glowMaterial);
    halo.position.copy(marker.position);
    globe.add(halo);
  }

  const starPositions = [];
  for (let i = 0; i < 110; i++) {
    const angle = i * 2.39996;
    const distance = 2.25 + (i % 7) * 0.14;
    starPositions.push(Math.cos(angle) * distance, Math.sin(angle) * distance * 0.83, ((i * 31) % 23) / 23 - 0.5);
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
  const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xd8d0ff, size: 0.015, transparent: true, opacity: 0.58 }));
  scene.add(stars);

  const pointer = { x: 0, y: 0 };
  const resize = () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  container.addEventListener('pointermove', (event) => {
    const bounds = container.getBoundingClientRect();
    pointer.x = (event.clientX - bounds.left) / bounds.width - 0.5;
    pointer.y = (event.clientY - bounds.top) / bounds.height - 0.5;
  }, { passive: true });
  container.addEventListener('pointerleave', () => { pointer.x = 0; pointer.y = 0; });

  let frame = 0;
  let active = false;
  const animate = () => {
    if (!active) return;
    const time = performance.now() * 0.00012;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    globe.rotation.y += ((time + pointer.x * 0.16 + scroll * 0.32) - globe.rotation.y) * 0.025;
    globe.rotation.x += ((0.2 - pointer.y * 0.12 + scroll * 0.16) - globe.rotation.x) * 0.025;
    stars.rotation.z = -time * 0.18;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(animate);
  };

  const visibility = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    if (active) animate();
    else cancelAnimationFrame(frame);
  }, { threshold: 0 });
  visibility.observe(container);

  window.addEventListener('pagehide', () => {
    active = false;
    cancelAnimationFrame(frame);
    visibility.disconnect();
    resizeObserver.disconnect();
    renderer.dispose();
  }, { once: true });
}

createGlobe();
