import nativityPart1 from './assets/nativity-1.b64?raw';
import nativityPart2 from './assets/nativity-2.b64?raw';
import nativityPart3 from './assets/nativity-3.b64?raw';
import './nativity-layer.css';

const source = 'data:image/webp;base64,' + nativityPart1.trim() + nativityPart2.trim() + nativityPart3.trim();

function mountNativityArt() {
  const hero = document.querySelector('.hero-art');
  const visual = document.querySelector('#visual');
  if (!hero || !visual) return false;

  if (!hero.querySelector('.nativity-hero-image')) {
    const img = document.createElement('img');
    img.className = 'nativity-hero-image';
    img.src = source;
    img.alt = 'Mary and Joseph beside the manger with the newborn Jesus';
    img.decoding = 'async';
    hero.prepend(img);
    hero.classList.add('has-nativity-art');
  }

  if (!visual.querySelector('.nativity-scene-image')) {
    const img = document.createElement('img');
    img.className = 'nativity-scene-image';
    img.src = source;
    img.alt = 'The Nativity: Mary, Joseph and the newborn Jesus in the manger';
    img.decoding = 'async';
    visual.prepend(img);
  }

  const syncScene = () => {
    visual.classList.toggle('show-nativity-scene', visual.dataset.scene === 'manger');
  };
  syncScene();

  if (!visual.dataset.nativityObserver) {
    const observer = new MutationObserver(syncScene);
    observer.observe(visual, { attributes: true, attributeFilter: ['data-scene'] });
    visual.dataset.nativityObserver = 'active';
  }
  return true;
}

if (!mountNativityArt()) {
  const observer = new MutationObserver(() => {
    if (mountNativityArt()) observer.disconnect();
  });
  observer.observe(document.querySelector('#app') || document.body, { childList: true, subtree: true });
}
