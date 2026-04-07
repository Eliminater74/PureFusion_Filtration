'use strict';

/**
 * F.B. Purity - Modernized Entry Point
 */

import { initStorage, getOptions, setOptions } from '../common/storage.js';
import { buildSettingsHTML } from './ui/settings.js';

import './legacy-script.js';

async function init() {
  console.log('[Purefusion Filtration] Initializing modern entry point...');
  
  // 1. Initialize Storage
  await initStorage();
  console.log('[Purefusion Filtration] Storage initialized. Running legacy logic...');
  const options = await getOptions();
  console.log('[Purefusion Filtration] Options loaded:', options);

  // 2. Initial Setup (DOM observation etc)
  // For now, we will still rely on the legacy logic for the heavy lifting 
  // until we have moved enough of it to modules.
  
  // 3. Inject FBP UI elements if needed
  injectFBPBar();
}

function injectFBPBar() {
  // Skeleton for the FBP info bar
  const bar = document.createElement('div');
  bar.id = 'fbp-modern-bar';
  bar.style.cssText = 'position: fixed; top: 0; right: 0; z-index: 9999; background: #fff; border: 1px solid #ddd; padding: 5px;';
  bar.innerHTML = '<b>FBP Modern</b>';
  // document.documentElement.appendChild(bar);
}

// Start initialization
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
