/**
 * Core Filtering Engine for Purefuson Filtration
 * Extracted from legacy-script.js
 */

(function(window) {
    'use strict';

    window.PF = window.PF || {};
    var PF = window.PF;

    /**
     * The main filtering function called by the MutationObserver and initial load.
     * @param {Node} thenode - The DOM node to scan. Defaults to document.
     */
    window.PF.cleartheshizzle = function(thenode) {
        if (window.PF.debug) console.log('PF.cleartheshizzle: Starting scan...');

        // Disable legacy video player option as requested by original author
        if (window.PF.fbpoptsobj) {
            window.PF.fbpoptsobj.showfbpvidplayerlink = 0;
        }

        // Navigation check: skip if on Messages, Reels, or internal pages
        const isSkipPage = window.location.href.match(/facebook\.com(\/messages\/?|\/reel\/|\/photo\/?\?|\/groups\/?|.*\/posts\/|\/notifications\/?)/) !== null;
        if ((window.PF.fbpoptsobj?.newsfeed == 1 && document.getElementById(window.PF.CONSTANTS.NEW_DESIGN_ID)) || isSkipPage) {
            return;
        }

        // Newsfeed check: only process on Home or specific feed queries
        const isNewsfeed = /facebook\.com\/?$|facebook\.com\/\?|facebook\.com\/?\#/.test(location.href) || 
                          /facebook\.com\/photos?\/?|facebook\.com\/.*\/(photos|videos)\/|facebook\.com\/(watch\?|reel\/)/.test(location.href);
        if (!isNewsfeed) {
            if (window.PF.debug) console.log('PF.cleartheshizzle: Not on a processable newsfeed page.');
            return;
        }

        thenode = thenode || document;

        // Check for "Ad coming up" patterns (April 2022 style)
        if (thenode && thenode.textContent && thenode.textContent.match(window.PF.adString) && (thenode.textContent.length == window.PF.adStringLength)) {
            if (thenode.getAttribute && thenode.getAttribute('class') == "__fb-light-mode" && thenode.querySelector('svg')) {
                window.PF.upcomingad = 1;
                if (window.PF.debug) console.log("PF: **** AD COMING UP (new style april 2022 ) ****");
            }
        }

        // Identify news stream containers
        const new2021style = document.querySelector('div[role="feed"]');
        const new2022style = document.querySelector('#ssrb_feed_start + div');
        const newest2022style = document.querySelector(window.PF.CONSTANTS.INDIVIDUAL_POST_DOM_QUERY);
        const new2023style = document.querySelector('div[aria-label="Feeds"]');

        if (!(new2021style || new2022style || newest2022style || new2023style)) {
            if (window.PF.debug) console.log('PF Error: Could not find the news stream.');
            return;
        }

        // Initialize Info Bar if missing
        if (!document.getElementById('fbpblockcount')) {
            window.PF.initInfoBar(new2021style, new2022style, newest2022style, new2023style);
        }

        // Identify story nodes
        let storynodes = thenode.querySelectorAll(window.PF.CONSTANTS.INDIVIDUAL_POST_DOM_QUERY);
        let singlestory = 0;

        if (!storynodes.length) {
            const role = thenode.getAttribute?.('role');
            const ariaLabelledBy = thenode.getAttribute?.('aria-labelledby');
            if (role === "article" && ariaLabelledBy) {
                storynodes = [thenode];
                singlestory = 1;
            } else if (thenode.querySelector && thenode.querySelector(window.PF.CONSTANTS.INDIVIDUAL_POST_DOM_QUERY)) {
                storynodes = [thenode];
            } else if (thenode.classList && thenode.classList.contains("_5jmm")) {
                storynodes = [thenode];
                singlestory = 1;
            }
        }

        if (!storynodes.length) return;

        // Process discovered nodes
        const storynodeslength = singlestory ? 1 : storynodes.length;
        
        for (let i = 0; i < storynodeslength; i++) {
            const currentItem = storynodes[i];
            if (!currentItem || currentItem.textContent === "" || currentItem.classList.contains('fbad')) continue;

            // Run Filters
            window.PF.processFilters(currentItem);
        }
    };

    /**
     * Internal helper to process all filters for a single post item.
     * Reduced version for modularity, calling sub-functions.
     */
    window.PF.processFilters = function(currentItem) {
        // [Logic for Sponsored Posts, Text Filter, Image Tags etc. will be modularized here]
        // This is a placeholder for the 3000+ line loop which I'll be porting in chunks.
        
        // Example: Sponsored detection
        if (window.PF.fbpoptsobj?.sponsoredbox) {
            window.PF.checkSponsored(currentItem);
        }
        
        // Example: Text filtering
        if (window.PF.textfilterRX) {
            window.PF.checkTextFilters(currentItem);
        }
    };

})(window);
