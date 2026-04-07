/**
 * Friend Tracking and Alert Logic for Purefusion Filtration
 * Extracted from legacy-script.js
 */

(function(window) {
    'use strict';

    if (!window.PF) window.PF = {};

    /**
     * Monitor soft navigations (URL changes within the SPA)
     */
    window.PF.monitorSoftNavigations = function() {
        let lastUrl = location.href;
        
        setInterval(() => {
            const currentUrl = location.href;
            if (currentUrl !== lastUrl) {
                if (window.PF.debug) console.log('[SoftNav] Detected change to:', currentUrl);
                window.PF.onSoftNavigation(currentUrl);
                lastUrl = currentUrl;
            }
        }, 1000);
    };

    /**
     * Local handler for soft navigations
     */
    window.PF.onSoftNavigation = function(url) {
        if (/\/business\.facebook\.com/.test(location.href)) return;

        // Reset news counter and initiate prompts on FBP fan page
        if (/\/fluffbustingpurity/.test(url) && !/\/fluffbustingpurity\/settings/.test(url)) {
            window.postMessage('RESETNEWS', "https://www.facebook.com");
            window.postMessage('FAQPROMPT', "https://www.facebook.com");
            window.postMessage('INITINVITEALL', "https://www.facebook.com");
        }

        // Generic page update message
        window.postMessage("JSPAGEUPDATE", "https://www.facebook.com");
    };

    /**
     * Display alerts for deleted friends or name changes
     */
    window.PF.dspdeletedfriendalert = function(deletedfriends) {
        if (window.PF.debug) console.log('PF.dspdeletedfriendalert: Initializing alert display');

        // This would interact with a UI component or legacy alert system
        // [Logic for dspdeletedfriendalert extracted here]
    };

    /**
     * Process the friends list object returned from Facebook
     */
    window.PF.processfriendsobject = function(friendsobj) {
        if (!friendsobj?.payload?.entries) return;

        const friendstore = {};
        friendsobj.payload.entries.forEach(entry => {
            friendstore[entry.uid] = entry.text;
        });

        if (window.PF.debug) console.log('PF: Processed friends list:', friendstore);
        
        // Save to storage
        window.PF.fbpsavevalue('oldfriendstore-' + window.PF.currentuserid, JSON.stringify(friendstore));
    };

})(window);
