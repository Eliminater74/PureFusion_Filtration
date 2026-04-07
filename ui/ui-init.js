/**
 * UI Initialization Logic for Purefusion Filtration
 * Extracted from legacy-script.js
 */

(function(window) {
    'use strict';
    window.PF = window.PF || {};
    var PF = window.PF;

    /**
     * Initializes the Purity logo button in the Facebook top navigation bar.
     */
    window.PF.fbpbuttinit = function() {
        if (window.PF.debug) console.log('PF.fbpbuttinit: Initializing FBP button');
        
        if (document.getElementById('FBPBUTT') || document.getElementById('FBPBUTTDIV')) return;

        const FBP_LOGO_URL = chrome.runtime.getURL('purefusion-logo.png');
        const FBPBUTTCONTAINER = document.createElement('div');
        FBPBUTTCONTAINER.id = "FBP_BUTTON_WRAPPER";
        FBPBUTTCONTAINER.style.cssText = "z-index: 10000 !important; display: flex !important; align-items: center !important; height: 100% !important; margin: 0 4px !important;";
        
        FBPBUTTCONTAINER.innerHTML = `
            <a id="FBPBUTT" href="#" title="F.B. Purity Options" style="display: flex !important; align-items: center !important; justify-content: center !important; width: 44px !important; height: 44px !important; border-radius: 50% !important; background: #ffff00 !important; border: 3px solid #ff0000 !important; transition: all 0.2s !important; box-shadow: 0 0 10px rgba(0,0,0,0.5) !important;">
                <img src="${FBP_LOGO_URL}" style="width: 24px !important; height: 24px !important; pointer-events: none !important;">
            </a>
        `;

            // Forced Fixed Positioning for Debugging
            FBPBUTTCONTAINER.style.cssText = "position: fixed !important; top: 100px !important; left: 20px !important; z-index: 2147483647 !important; display: flex !important; align-items: center !important; background: #ffff00 !important; border: 3px solid #ff0000 !important; border-radius: 8px !important; padding: 10px !important; box-shadow: 0 0 15px rgba(0,0,0,0.8) !important; cursor: pointer !important;";
            
            if (PF.debug) {
                console.log('PF: Injecting FIXED button container...', FBPBUTTCONTAINER);
            }
            
            document.body.appendChild(FBPBUTTCONTAINER);
            
            // Positioning logic for new/old design (Bypassed for now to ensure visibility)
            if (PF.debug) console.log('PF: Button injected to body (Fixed Position).');

            // Click listener
            const finalBtn = document.getElementById('FBPBUTT');
            if (finalBtn) {
                finalBtn.addEventListener("click", (e) => {
                    e.preventDefault();
                    if (PF.debug) console.log('PF: FBP Button Clicked');
                    window.PF.fbptoggleopts(e);
            }
        };
    };

    /**
     * Adds the FBP Settings link to the Facebook user menu.
     */
    window.PF.addFBPSettingsLinkToMenu = function() {
        if (document.getElementById('FBPOptionsMenuLink')) return;

        const fbpMenuItem = document.createElement('li');
        fbpMenuItem.id = 'FBPOptionsMenuLinkContainer';
        fbpMenuItem.innerHTML = `
            <a class="_54nc">
                <span><span id="FBPOptionsMenuLink" class="_54nh" style="cursor:pointer">F.B. Purity Settings</span></span>
            </a>
        `;

        const menuTarget = document.querySelector('a[href="https://www.facebook.com/settings"]');
        if (menuTarget) {
            const parent = menuTarget.parentNode;
            parent.parentNode.insertBefore(fbpMenuItem, parent);
            
            const menuLink = document.getElementById('FBPOptionsMenuLink');
            if (menuLink) {
                menuLink.addEventListener("click", (e) => {
                    window.PF.fbptoggleopts(e);
                    // Trigger original menu click to close it
                    document.getElementById('pageLoginAnchor')?.click();
                }, false);
            }
        }
    };

})(window);
