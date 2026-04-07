/**
 * Purefuson Filtration - Information Bar
 * Handles the "F.B. Purity hid: X" status bar above the newsfeed.
 */

(function(window) {
    'use strict';

    if (!window.PF) window.PF = {};

    window.PF.initInfoBar = function(new2021style, new2022style, newest2022style, new2023style) {
        if (!window.PF.constants) {
             const c = window.PF.CONSTANTS || {};
             window.PF.constants = {
                 individualpostdomquery: c.INDIVIDUAL_POST_DOM_QUERY || "div[aria-posinset]",
                 NEW_DESIGN_ID: c.NEW_DESIGN_ID || "mount_0_0"
             };
        }

        if (document.getElementById('fbpblockcount')) return;

        let insertpoint;
        if (window.location.href.match(/facebook\.com\/apps\/feed|facebook\.com\/pages\/feed|\?sk=pages|\/feed\/pages/)) {
            insertpoint = document.getElementById('contentArea');
        } else if (document.getElementById('ssrb_feed_start')) {
            insertpoint = document.getElementById('ssrb_feed_start');
        } else if (new2021style) {
            insertpoint = document.querySelector('div[role="feed"]');
        } else if (new2023style) {
            insertpoint = new2023style;
        } else if (newest2022style) {
            let target = newest2022style;
            while (target.firstChild?.nodeName !== "H3" && target.firstChild?.nodeName !== "H2") {
                target = target.parentNode;
                if (!target || target.nodeName === 'BODY') break;
            }
            insertpoint = target?.firstChild;
        }

        if (!insertpoint) {
            if (window.PF.debug) console.log('PF: Could not find insert point for Info Bar.');
            return;
        }

        const wrapper = document.createElement('div');
        wrapper.id = 'fbpurityinfowrapper';
        wrapper.style.marginBottom = '2px';

        const infoBar = document.createElement('div');
        infoBar.id = 'fbpurityinfobar';
        infoBar.style.cssFloat = 'right';
        
        // Background color detection
        if (!document.querySelector('a[href^="/me/"]')) {
            infoBar.style.background = 'whitesmoke';
        } else {
            infoBar.style.background = 'var(--secondary-button-background)';
            infoBar.style.color = 'var(--primary-text)';
        }

        const v = window.PF.fbpVersion || "v38.4.0.0";
        infoBar.innerHTML = `
            <span id="fbpupgradeinfo" style="color:red"></span>&nbsp;
            <span id="fbpfriendalertinsertpoint"></span>&nbsp;
            <a id="fbpoptslink" title="${v} - Purefusion Filtration - Options" href=""><b>F.B. Purity</b></a> 
            <span id="fbperrormsg" style="color:red"></span> 
            hid: &nbsp;<span id="fbpblockcount">0</span> <abbr title="Application + Game Posts">app</abbr> 
            [ <a title="Show Game + Application Posts" id="fbpshowblockedlink" href="javascript:;">Show</a> ] &nbsp;
            <span id="fbpblockxcount">0</span> <abbr title="Friend/Group/Fan/Event etc Posts">extra</abbr> 
            [ <a title="Show Friend/Group/Fan/Event etc Posts" id="fbpshowblockedxlink" href="javascript:;">Show</a> ]&nbsp;
        `;

        if (document.getElementById('ssrb_feed_start')) {
            infoBar.style.fontSize = "15px";
        }

        const clear = document.createElement('div');
        clear.style.clear = 'both';

        wrapper.appendChild(infoBar);
        wrapper.appendChild(clear);

        // Insertion Logic
        const composer = document.getElementById('pagelet_composer') || document.getElementById('pagelet_fl_composer');
        const profileComposer = document.getElementById('profile_stream_composer');
        
        if (composer && !document.getElementById('fbpurityinfobar')) {
            insertpoint.parentNode.insertBefore(wrapper, insertpoint.nextSibling);
        } else if (profileComposer && !document.getElementById('fbpurityinfobar')) {
            insertpoint.parentNode.insertBefore(wrapper, insertpoint.nextSibling);
        } else if (new2021style) {
            insertpoint.parentNode.insertBefore(wrapper, insertpoint);
        } else if (new2023style) {
            insertpoint.firstChild.parentNode.insertBefore(wrapper, insertpoint.firstChild);
        } else if (newest2022style) {
            insertpoint.parentNode.insertBefore(wrapper, insertpoint);
        }

        // Event Listeners
        window.PF.attachInfoBarListeners();
    };

    window.PF.attachInfoBarListeners = function() {
        const showBlocked = document.getElementById('fbpshowblockedlink');
        const showBlockedX = document.getElementById('fbpshowblockedxlink');
        const optsLink = document.getElementById('fbpoptslink');

        if (showBlocked) {
            showBlocked.addEventListener("click", (e) => {
                e.preventDefault();
                if (window.PF.fbpshowblocked) window.PF.fbpshowblocked();
            }, false);
        }
        if (showBlockedX) {
            showBlockedX.addEventListener("click", (e) => {
                e.preventDefault();
                if (window.PF.fbpshowblockedx) window.PF.fbpshowblockedx();
            }, false);
        }
        if (optsLink) {
            optsLink.addEventListener("click", (e) => {
                e.preventDefault();
                if (window.PF.fbptoggleopts) window.PF.fbptoggleopts(e);
            }, false);
        }
    };

    /**
     * Updates the blocked counts in the Info Bar.
     */
    window.PF.updateblockedcount = function() {
        const appCount = document.getElementsByClassName('fbpblocked').length;
        const extraCount = document.getElementsByClassName('fbpblockedx').length;
        
        const appSpan = document.getElementById('fbpblockcount');
        const extraSpan = document.getElementById('fbpblockxcount');
        
        if (appSpan) appSpan.textContent = appCount;
        if (extraSpan) extraSpan.textContent = extraCount;
    };

    /**
     * Displays a message on a filtered post for diagnostic purposes.
     */
    window.PF.filtermatchmsg = function(mnode, msg) {
        if (!mnode) return;
        const existing = mnode.getElementsByClassName('filtermatchtext');
        if (existing.length) {
            existing[0].textContent = msg;
        } else {
            const matchspan = document.createElement('div');
            matchspan.className = 'filtermatchtext';
            matchspan.style.cssText = 'color: #888; font-size: 11px; padding: 4px; border-top: 1px dashed #ccc;';
            matchspan.appendChild(document.createTextNode(msg));
            mnode.appendChild(matchspan);
        }
    };

})(window);
