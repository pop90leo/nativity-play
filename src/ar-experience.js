import { MindARThree } from 'mind-ar/dist/mindar-image-three.prod.js';
import * as THREE from 'three';

let mindar = null;
let animationStarted = false;
let nativityGroup = null;
const motionClock = new THREE.Clock();

function addSprite(group, url, x, y, width, order = 1) {
  const loader = new THREE.TextureLoader();
  loader.load(url, (texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;
    const image = texture.image;
    const aspect = image.width / image.height;
    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
      depthWrite: false
    });
    const sprite = new THREE.Sprite(material);
    sprite.position.set(x, y, 0.2 + order * 0.001);
    sprite.scale.set(width, width / aspect, 1);
    sprite.renderOrder = order;
    sprite.userData.idleMotion = { y: sprite.position.y, scaleX: sprite.scale.x, scaleY: sprite.scale.y, phase: Math.random() * Math.PI * 2 };
    group.add(sprite);
  }, undefined, (error) => {
    console.error('Could not load Nativity 2D asset:', url, error);
  });
}

function addNativity2D(anchor) {
  const group = new THREE.Group();
  anchor.group.add(group);
  nativityGroup = group;

  // These are transparent 2D character illustrations, not 3D meshes.
  // Keep the composite of Mary, the infant and manger as the central focal point.
  addSprite(group, '/nativity-play/characters/mary_baby_manger.webp', -0.10, 0.18, 0.50, 2);
  addSprite(group, '/nativity-play/characters/joseph.webp', 0.12, 0.10, 0.25, 3);
  addSprite(group, '/nativity-play/characters/shepherd.webp', -0.31, 0.08, 0.22, 4);
  addSprite(group, '/nativity-play/characters/magi.webp', 0.34, 0.08, 0.22, 5);

  // A soft, flat glow behind the figures helps the cut-outs sit naturally in the stable.
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTexture(),
    transparent: true,
    depthTest: false,
    depthWrite: false,
    opacity: 0.38
  }));
  glow.position.set(0.02, 0.20, 0.18);
  glow.scale.set(0.62, 0.62, 1);
  glow.renderOrder = 1;
  group.add(glow);

  return group;
}

function makeGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(64, 64, 2, 64, 64, 62);
  gradient.addColorStop(0, 'rgba(255,218,145,0.65)');
  gradient.addColorStop(0.45, 'rgba(255,194,105,0.22)');
  gradient.addColorStop(1, 'rgba(255,194,105,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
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
  addNativity2D(anchor);
  anchor.onTargetFound = () => {
    if (statusElement) statusElement.textContent = 'Nativity image detected — meet the characters.';
    document.dispatchEvent(new Event('nativity:targetfound'));
  };
  anchor.onTargetLost = () => {
    if (statusElement) statusElement.textContent = 'Looking for the Nativity image… Keep the full picture visible and steady.';
    document.dispatchEvent(new Event('nativity:targetlost'));
  };

  try {
    await mindar.start();
    renderer.setAnimationLoop(() => {
      const elapsed = motionClock.getElapsedTime();
      if (nativityGroup) {
        nativityGroup.children.forEach((child) => {
          const motion = child.userData.idleMotion;
          if (!motion) return;
          const wave = Math.sin(elapsed * 1.15 + motion.phase);
          child.position.y = motion.y + wave * 0.012;
          child.scale.set(motion.scaleX * (1 + wave * 0.006), motion.scaleY * (1 + wave * 0.006), 1);
        });
        const glow = nativityGroup.children.find((child) => child.material?.map && child.material.map.image?.width === 128);
        if (glow) glow.material.opacity = 0.30 + (Math.sin(elapsed * 1.4) + 1) * 0.07;
      }
      renderer.render(scene, camera);
    });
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
  nativityGroup = null;
  animationStarted = false;
}
