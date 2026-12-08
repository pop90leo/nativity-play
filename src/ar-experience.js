import { MindARThree } from 'mind-ar/dist/mindar-image-three.prod.js';
import * as THREE from 'three';

let mindar = null;
let animationStarted = false;

function addStarterNativity(anchor) {
  const group = new THREE.Group();
  // Keep the complete starter scene inside the image target instead of below it.
  group.scale.setScalar(0.48);
  group.position.set(0, 0.015, 0.16);
  anchor.group.add(group);

  const gold = new THREE.MeshStandardMaterial({ color: 0xd6b477, roughness: 0.72 });
  const warm = new THREE.MeshStandardMaterial({ color: 0xf0d9a5, roughness: 0.8 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x60472d, roughness: 0.9 });
  const cloth = new THREE.MeshStandardMaterial({ color: 0xf4ead7, roughness: 1 });

  const ground = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.035, 0.42), dark);
  ground.position.set(0, -0.32, 0);
  group.add(ground);

  // Manger and the swaddled child
  const manger = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.18), gold);
  manger.position.set(0, -0.20, 0.03);
  group.add(manger);
  const baby = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 16), cloth);
  baby.scale.set(1.25, 0.65, 0.7);
  baby.position.set(0, -0.10, 0.04);
  group.add(baby);
  const babyHead = new THREE.Mesh(new THREE.SphereGeometry(0.052, 20, 16), warm);
  babyHead.position.set(0, -0.055, 0.05);
  group.add(babyHead);

  // Mary and Joseph: simple, deliberately symbolic 3D figures
  const figure = (x, height, material, lean) => {
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.13, height * 0.68, 24), material);
    body.position.set(x, -0.32 + height * 0.34, 0.015);
    body.rotation.z = lean;
    group.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 16), warm);
    head.position.set(x + Math.sin(lean) * 0.08, -0.32 + height * 0.77, 0.03);
    group.add(head);
  };
  figure(-0.34, 0.55, cloth, -0.2);
  figure(0.34, 0.62, gold, 0.18);

  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 0), warm);
  star.position.set(0, 0.43, 0.08);
  group.add(star);

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.16, 0.009, 8, 48),
    new THREE.MeshBasicMaterial({ color: 0xf4d79c, transparent: true, opacity: 0.8 })
  );
  halo.position.set(0, -0.10, 0.12);
  group.add(halo);

  const ambient = new THREE.AmbientLight(0xffffff, 2.0);
  const key = new THREE.DirectionalLight(0xffe4b5, 2.2);
  key.position.set(0.2, 0.8, 1.2);
  group.add(ambient, key);
  return group;
}

export async function startNativityAR(container, statusElement) {
  if (mindar) await stopNativityAR();
  const oldVideo = container.querySelector('#camera');
  if (oldVideo) oldVideo.hidden = true;

  mindar = new MindARThree({
    container,
    imageTargetSrc: '/nativity-play/targets.mind',
    maxTrack: 1,
    uiLoading: 'no',
    uiScanning: 'no',
    uiError: 'no'
  });

  const { renderer, scene, camera } = mindar;
  const anchor = mindar.addAnchor(0);
  addStarterNativity(anchor);
  anchor.onTargetFound = () => {
    if (statusElement) statusElement.textContent = 'Nativity image detected — the 3D scene is attached to the display.';
  };
  anchor.onTargetLost = () => {
    if (statusElement) statusElement.textContent = 'Looking for the Nativity image… Keep the full picture visible and steady.';
  };

  try {
    await mindar.start();
    renderer.setAnimationLoop(() => renderer.render(scene, camera));
    animationStarted = true;
    if (statusElement) statusElement.textContent = 'Camera is live. Looking for the Nativity image…';
    return true;
  } catch (error) {
    await stopNativityAR();
    throw error;
  }
}

export async function stopNativityAR() {
  if (!mindar) return;
  try {
    if (animationStarted) mindar.renderer.setAnimationLoop(null);
    mindar.stop();
  } catch (error) {
    console.warn('AR camera shutdown:', error);
  }
  const container = mindar.container;
  if (container) {
    container.querySelectorAll('video, canvas').forEach(node => {
      if (node.id !== 'camera') node.remove();
    });
    const oldVideo = container.querySelector('#camera');
    if (oldVideo) oldVideo.hidden = false;
  }
  mindar = null;
  animationStarted = false;
}
