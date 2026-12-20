import { MindARThree } from 'mind-ar/dist/mindar-image-three.prod.js';
import * as THREE from 'three';

let mindar = null;
let animationStarted = false;
let resizeObserver = null;
let resizeHandler = null;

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
    group.add(sprite);
  }, undefined, (error) => {
    console.error('Could not load Nativity 2D asset:', url, error);
  });
}

function addNativity2D(anchor) {
  const group = new THREE.Group();
  anchor.group.add(group);

  // Fixed Ambroli display: keep the AR figures compact and seated over
  // their corresponding physical positions, leaving the real manger visible.
  addSprite(group, '/nativity-play/characters/mary_baby_manger.webp', -0.14, 0.02, 0.29, 2);
  addSprite(group, '/nativity-play/characters/joseph.webp', 0.16, 0.04, 0.24, 3);

  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTexture(), transparent: true, depthTest: false,
    depthWrite: false, opacity: 0.16
  }));
  glow.position.set(0.01, 0.08, 0.18);
  glow.scale.set(0.40, 0.40, 1);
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
    // Shorten the initial confirmation window and recover quickly from brief
    // tracking gaps while keeping a small amount of smoothing for stability.
    warmupTolerance: 2,
    missTolerance: 3,
    filterMinCF: 0.001,
    filterBeta: 1000,
    uiLoading: 'no',
    uiScanning: 'no',
    uiError: 'no'
  });

  const { renderer, scene, camera } = mindar;
  // Cap rendering resolution on mobile to reduce GPU load and keep tracking responsive.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  const anchor = mindar.addAnchor(0);
  const nativityGroup = addNativity2D(anchor);
  const motionClock = new THREE.Clock();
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

    // iOS Chrome can report a visual viewport narrower than the device screen
    // while its browser controls are visible. Keep the WebGL canvas and camera
    // layers sized to the actual AR container whenever that viewport changes.
    const resizeAR = () => {
      if (!mindar || !container.isConnected) return;
      const width = Math.max(1, Math.round(container.getBoundingClientRect().width));
      const height = Math.max(1, Math.round(container.getBoundingClientRect().height));
      renderer.setSize(width, height, false);
      renderer.domElement.style.setProperty('width', '100%', 'important');
      renderer.domElement.style.setProperty('height', '100%', 'important');
      container.querySelectorAll('video').forEach((video) => {
        video.style.setProperty('width', '100%', 'important');
        video.style.setProperty('height', '100%', 'important');
        video.style.setProperty('max-width', 'none', 'important');
        video.style.setProperty('max-height', 'none', 'important');
      });
    };
    resizeHandler = resizeAR;
    window.addEventListener('resize', resizeHandler);
    window.visualViewport?.addEventListener('resize', resizeHandler);
    window.visualViewport?.addEventListener('scroll', resizeHandler);
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(resizeAR);
      resizeObserver.observe(container);
    }
    resizeAR();
    renderer.setAnimationLoop(() => {
      const t = motionClock.getElapsedTime();
      nativityGroup.position.y = Math.sin(t * 1.1) * 0.006;
      nativityGroup.rotation.z = Math.sin(t * 0.55) * 0.004;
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
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
  if (resizeHandler) {
    window.removeEventListener('resize', resizeHandler);
    window.visualViewport?.removeEventListener('resize', resizeHandler);
    window.visualViewport?.removeEventListener('scroll', resizeHandler);
    resizeHandler = null;
  }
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
