/**
 * Purefusion Filtration - Legacy Orchestrator
 * This is the entry point that initializes the modularized legacy logic.
 */

(function(window) {
    'use strict';
    console.log('>>> [PF] main-legacy.js loading... <<<');

    if (window.PF_INITIALIZED) return;
    window.PF_INITIALIZED = true;
    var PF = window.PF;

    async function initPF() {
        console.log('>>> [PF] initPF() started... <<<');

        // 1. Initialize Storage & Preferences
        await window.PF.fbpgetprefs();
        
        // 1b. Build Settings UI HTML
        if (window.PF.buildLegacyOptions) {
            window.PF.fbpoptshtml = window.PF.buildLegacyOptions();
        }

        // 2. Setup Mutation Observer for core filtering
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.addedNodes.length) {
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === 1) { // Element node
                            window.PF.cleartheshizzle(node);
                        }
                    });
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        // 3. Initial Scan
        window.PF.cleartheshizzle(document);

        // 4. Initialize UI Components
        if (window.PF.fbpbuttinit) window.PF.fbpbuttinit();
        if (window.PF.addFBPSettingsLinkToMenu) window.PF.addFBPSettingsLinkToMenu();
        
        // 5. Start supplementary features (TODO: Implement these)
        // window.PF.monitorSoftNavigations();
        // window.PF.processVideosOnBodyLoad();

        if (window.PF.debug) console.log('PF: Legacy initialization complete.');
    }

    // Start initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPF);
    } else {
        initPF();
    }

})(window);
