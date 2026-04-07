'use strict';

/**
 * Purefusion Filtration - Modernized Entry Point
 */

import { initStorage, getOptions, setOptions } from '../common/storage.js';
import { buildSettingsHTML, attachModernUIListeners } from '../settings/settings.js';
import '../settings/settings.css';

// Expose modern UI builder to the legacy script environment
window.pf_buildSettingsHTML = buildSettingsHTML;
window.pf_attachModernUIListeners = attachModernUIListeners;

import './legacy-script.js';

async function init() {
  console.log('[Purefusion Filtration] Initializing modern entry point...');
  
  // 1. Initialize Storage
  await initStorage();
  console.log('[Purefusion Filtration] Storage initialized. Running legacy logic...');
  const options = await getOptions();
  console.log('[Purefusion Filtration] Options loaded:', options);

  // 2. Initial Setup (DOM observation etc)
  
  // 3. Inject FBP UI elements if needed
  injectFBPBar();
}

function injectFBPBar() {
  // We'll keep the legacy injection logic but ensure it calls our new listeners
  // when the options box is actually created and shown by the legacy script.
  document.addEventListener('pf:settingsOpened', () => {
    window.pf_attachModernUIListeners();
  });
}

// Start initialization
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
