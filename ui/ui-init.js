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

        // Professional Aesthetic for FBP Button
        const FBP_LOGO_URL = chrome.runtime.getURL('purefusion-logo.png');
        const FBPBUTTCONTAINER = document.createElement('div');
        FBPBUTTCONTAINER.id = "FBP_BUTTON_WRAPPER";
        FBPBUTTCONTAINER.style.cssText = "display: flex !important; align-items: center !important; height: 100% !important; margin: 0 4px !important;";
        
        FBPBUTTCONTAINER.innerHTML = `
            <a id="FBPBUTT" href="#" title="F.B. Purity Options" style="display: flex !important; align-items: center !important; justify-content: center !important; width: 40px !important; height: 40px !important; border-radius: 50% !important; background: var(--secondary-button-background) !important; transition: background 0.2s !important; overflow: hidden !important;">
                <img src="${FBP_LOGO_URL}" style="width: 20px !important; height: 20px !important; pointer-events: none !important;">
            </a>
        `;

        // Inject into the Right-Hand "Jewels" Section
        const waitforheader = window.setInterval(() => {
            if (PF.debug) console.log('PF: Searching for Right-Hand Header icons...');
            
            // Look for the "Account" or "Messenger" icons container
            const rightNav = document.querySelector('div[role="banner"] div[role="navigation"]') || 
                           document.querySelector('div[role="banner"] span[style*="justify-content: flex-end"]');
            
            if (rightNav) {
                window.clearInterval(waitforheader);
                if (PF.debug) console.log('PF: Right-Hand Header found. Injecting button.');
                
                if (document.getElementById('FBPBUTT')) return;
                
                // Insert before the Account/Messenger area
                rightNav.insertBefore(FBPBUTTCONTAINER, rightNav.firstChild);
                
                // Click listener
                const finalBtn = document.getElementById('FBPBUTT');
                if (finalBtn) {
                    finalBtn.addEventListener("click", (e) => {
                        e.preventDefault();
                        if (PF.debug) console.log('PF: FBP Button Clicked');
                        window.PF.fbptoggleopts(e);
                    }, false);
                }
            }
        }, 1000);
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
