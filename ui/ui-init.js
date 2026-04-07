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

        const FBPBUTTCONTAINER = document.createElement('div');
        FBPBUTTCONTAINER.id = "FBPBUTTDIV";
        
        const FBPBUTT = document.createElement('div');
        FBPBUTTCONTAINER.appendChild(FBPBUTT);

        // Build the button HTML
        const logoUrl = chrome.runtime.getURL('purefusion-logo.png');
        FBPBUTT.innerHTML = `
            <a id="FBPBUTT" href="" class="jewelButton" style="vertical-align:top;top:5px;max-height:25px;display:flex;align-items:center;justify-content:center;">
                <img src="${logoUrl}" style="width:20px; height:20px;">
            </a>
            <div id="FBPNewsAlert" style="display:none;position:absolute;z-index:40;left:-10px;top:32px;font-size:12px;background-color:red;">
                <a href="https://facebook.com/${window.PF.CONSTANTS.FBP_FAN_PAGE_URL}" id="FBPNewsCount" style="color:white;margin-left:2px;white-space: nowrap;">News: 0</a>
                <a id="FBPDismissNewsAlert" href="javascript:;" style="margin-right:2px">X</a>
            </div>
        `;
        
        FBPBUTT.setAttribute('class', 'lfloat fbJewel');
        FBPBUTT.setAttribute('title', `F.B. Purity ${window.PF.CONSTANTS.VERSION} Options`);

        // Insert into the DOM
        const waitforsearchbox = window.setInterval(() => {
            if (PF.debug) console.log('PF: Searching for Facebook header/searchbox...');
            const searchBox = document.querySelector('div[role="search"]') || 
                            document.getElementById('searchBarClickRef') || 
                            document.querySelector('div[role="banner"] input[type="search"]');
            
            if (!searchBox) {
                if (PF.debug) console.log('PF: Header not found yet...');
                return;
            }
            window.clearInterval(waitforsearchbox);
            if (PF.debug) console.log('PF: Header found. Injecting button.');

            if (document.getElementById('FBPBUTT')) return;

            // Positioning logic for new/old design
            const profileHeader = document.querySelector('div[role="banner"] svg[style*="height: 40px"]');
            if (profileHeader) {
                const target = profileHeader.parentNode.parentNode.parentNode;
                target.insertBefore(FBPBUTTCONTAINER, target.nextSibling);
                
                // Styles for modern design
                const btn = document.getElementById('FBPBUTT');
                btn.style.color = "var(--primary-text)";
                btn.style.position = "relative";
                btn.style.top = "10px";
                btn.style.fontSize = "16px";
                btn.style.textDecoration = "none";
                btn.innerHTML = "&nbsp;FBP&nbsp;<br/>&nbsp;&nbsp;&nbsp;";
                
                FBPBUTT.style.cssText = "position: relative; left: 8px; background-color: var(--secondary-button-background); font-size: 16px; font-weight: 600; border-radius: 50%";
            }

            // Click listener
            const finalBtn = document.getElementById('FBPBUTT');
            if (finalBtn) {
                finalBtn.addEventListener("click", (e) => {
                    e.preventDefault();
                    window.PF.fbptoggleopts(e);
                }, false);
            }
            
        }, 2000);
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
