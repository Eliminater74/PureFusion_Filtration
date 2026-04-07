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
        FBPBUTTCONTAINER.style.cssText = "display: flex !important; align-items: center !important; height: 100% !important; margin: 0 4px !important; order: 99 !important;";
        
        FBPBUTTCONTAINER.innerHTML = `
            <a id="FBPBUTT" href="#" title="Purefusion Filtration Options" style="display: flex !important; align-items: center !important; justify-content: center !important; width: 40px !important; height: 40px !important; border-radius: 50% !important; background: var(--secondary-button-background) !important; transition: background 0.2s !important; overflow: hidden !important; border: 1px solid rgba(255,255,255,0.1) !important;">
                <img src="${FBP_LOGO_URL}" style="width: 22px !important; height: 22px !important; pointer-events: none !important;">
            </a>
        `;

        const waitforheader = window.setInterval(() => {
            if (PF.debug) console.log('PF: Searching for Far-Right Header container...');
            
            // Robust Modern Selector for the "Jewels" section
            const rightNav = document.querySelector('div[role="banner"] > div > div:last-child') || 
                           document.querySelector('div[role="banner"] [role="navigation"]') ||
                           document.querySelector('div[role="banner"] div[aria-label="Account"]') ||
                           document.querySelector('div[role="banner"] [aria-label*="Notification"]')?.parentNode;
            
            if (rightNav) {
                window.clearInterval(waitforheader);
                if (PF.debug) console.log('PF: Header found. Injecting button to Far Right.');
                
                if (!document.getElementById('FBPBUTT')) {
                    // Put it at the very end of the jewels
                    rightNav.appendChild(FBPBUTTCONTAINER);
                    PF.attachButtListener();
                }
                return;
            }
        }, 1000);
    };

    PF.attachButtListener = function() {
        const btn = document.getElementById('FBPBUTT');
        if (btn) {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                if (PF.debug) console.log('PF: FBP Button Clicked');
                if (window.PF.fbptoggleopts) window.PF.fbptoggleopts(e);
            }, false);
        }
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
