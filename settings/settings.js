'use strict';

/**
 * Purefusion Filtration - Settings UI Component
 * Handles the construction of the modernized settings dialog.
 */

const FBP_TIPS = [
  'Want some help with using the Text Filter? Visit the <a target="_blank" href="https://www.fbpurity.com/extras.htm?src=fbptips#customtextfilter">Text Filter Help Section</a>',
  'Want to further customise Facebook? <a target="_blank" href="https://fbpurity.com/css.htm?src=fbptips">Check out Custom CSS options</a>',
  'If you have any questions or problems with Purefusion Filtration <a target="_blank" href="https://fbpurity.com/faq.htm?src=fbptips">Check out the FAQ / Help Page</a>',
  'Donations help keep the Purefusion Filtration project alive, <a href="https://donate.fbpurity.com">Please show your support and Donate</a>.'
];

function buildSettingsHTML(config) {
  const {
    version,
    FBPFanPageURL
  } = config;

  const randomTip = FBP_TIPS[Math.floor(Math.random() * FBP_TIPS.length)];

  return `
    <div id="fbpoptsinner">
      <!-- Sidebar -->
      <div class="pf-sidebar">
        <div style="padding: 0 20px 30px 20px;">
          <img src="${chrome.runtime.getURL('purefusion-logo.png')}" style="width: 48px; height: 48px; margin-bottom: 15px;">
          <div style="font-weight: 800; font-size: 11px; opacity: 0.5; letter-spacing: 1px; text-transform: uppercase;">Categories</div>
        </div>
        <div id="pf-cat-list" style="flex: 1; overflow-y: auto;">
            <div class="pf-cat-item active" data-cat="general">Feed Filters</div>
            <div class="pf-cat-item" data-cat="posts">Post Types</div>
            <div class="pf-cat-item" data-cat="sidebar">Sidebar / Columns</div>
            <div class="pf-cat-item" data-cat="chat">Chat / Messenger</div>
            <div class="pf-cat-item" data-cat="design">Design & Colors</div>
        </div>
        <div style="padding: 20px 25px; font-size: 11px; opacity: 0.4; border-top: 1px solid rgba(0,0,0,0.05);">
          Purefusion Filtration<br>
          v${version}
        </div>
      </div>

      <!-- Main Content Area -->
      <div style="flex: 1; display: flex; flex-direction: column; overflow: hidden;">
        
        <!-- Header -->
        <div class="pf-header">
          <h2>Purefusion Filtration</h2>
          <div style="display: flex; gap: 20px; align-items: center;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <span style="font-size: 12px; font-weight: 600; opacity: 0.8;">Dark Mode</span>
              <label class="pf-switch">
                <input type="checkbox" id="pf-theme-toggle">
                <span class="pf-slider"></span>
              </label>
            </div>
            <button id="closefbpsettings_top" style="background: none; border: none; font-size: 24px; cursor: pointer; color: inherit; opacity: 0.5; padding: 0 5px;">&times;</button>
          </div>
        </div>

        <!-- Search -->
        <div class="pf-search-container">
          <input type="text" id="pf-search" class="pf-search-input" placeholder="Search settings (e.g. 'sponsored', 'reels')...">
        </div>

        <!-- Scrollable Options Area -->
        <div class="pf-main" id="pf-options-container">
            <div id="fbp_tip" style="margin-bottom: 25px; padding: 15px 20px; background: rgba(0, 120, 255, 0.08); border-left: 4px solid var(--pf-primary); border-radius: 4px; font-size: 13px; line-height: 1.5;">
              <b style="color: var(--pf-primary)">Tip:</b> ${randomTip}
            </div>
            
            <!-- This table is required for legacy script compatibility -->
            <table id="fbp_options_table">
              <!-- Legacy script will inject rows here. Styled via CSS. -->
            </table>
        </div>

        <!-- Footer -->
        <div class="pf-footer">
          <button id="fbpresetlink" class="pf-button pf-btn-secondary">Reset to Default</button>
          <div style="flex: 1;"></div>
          <button id="closefbpsettings" class="pf-button pf-btn-secondary">Cancel</button>
          <button id="fbpsavesettings" class="pf-button pf-btn-confirm">Save and Close</button>
        </div>
      </div>
    </div>
  `;
}

function attachModernUIListeners() {
  const settingsDiv = document.getElementById('fbpoptsdiv');
  if (!settingsDiv) return;

  const searchInput = document.getElementById('pf-search');
  const themeToggle = document.getElementById('pf-theme-toggle');
  const closeTop = document.getElementById('closefbpsettings_top');

  // 1. Dark Mode Toggle
  if (themeToggle) {
    chrome.storage.local.get('pf_dark_mode', (res) => {
        if (res.pf_dark_mode) {
            settingsDiv.classList.add('pf-dark');
            themeToggle.checked = true;
        }
    });

    themeToggle.addEventListener('change', (e) => {
      if (e.target.checked) {
        settingsDiv.classList.add('pf-dark');
        chrome.storage.local.set({ pf_dark_mode: true });
      } else {
        settingsDiv.classList.remove('pf-dark');
        chrome.storage.local.set({ pf_dark_mode: false });
      }
    });
  }

  // 2. Search Functionality
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      const rows = document.querySelectorAll('#fbp_options_table tr');
      
      rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(term) ? '' : 'none';
      });
    });
  }

  // 3. Top Close Button Bridge
  if (closeTop) {
    closeTop.addEventListener('click', (e) => {
      e.preventDefault();
      const cancelBtn = document.getElementById('closefbpsettings');
      if (cancelBtn) cancelBtn.click();
    });
  }

  // 4. Category Switching
  const catItems = document.querySelectorAll('.pf-cat-item');
  catItems.forEach(item => {
    item.addEventListener('click', () => {
        catItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        // Logic to scroll to section
    });
  });
}

// Expose to global window object
window.pf_buildSettingsHTML = buildSettingsHTML;
window.pf_attachModernUIListeners = attachModernUIListeners;
