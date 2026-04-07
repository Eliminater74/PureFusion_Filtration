/**
 * Sponsored Post Detection Logic for Purefusion Filtration
 * Extracted from legacy-script.js
 */

(function(window) {
    'use strict';

    window.PF = window.PF || {};
    var PF = window.PF;

    /**
     * Checks if a post node is a sponsored advertisement.
     * @param {HTMLElement} currentItem - The post story node.
     * @returns {boolean} True if it's an ad.
     */
    window.PF.checkSponsored = function(currentItem) {
        if (!currentItem) return false;

        try {
            // New Oct 2025 Sponsored Post detection code (Object Tags)
            const objectTagsInNode = currentItem.querySelectorAll('object');
            if (objectTagsInNode.length >= 3) {
                const targetObject = objectTagsInNode[2];
                const innerLink = targetObject.querySelector('a');
                if (innerLink && innerLink.textContent.replace(/-/g, '').match(window.PF.adStringRegEx)) {
                    window.PF.markAsAd(currentItem, "Oct 2025 Object Tag Style");
                    return true;
                }
            }

            // New June 2025 Sponsored Post detection code (SVG Use)
            const svgUse = currentItem.querySelector('SVG:not([class])')?.querySelector("use");
            if (svgUse) {
                const xlinkHref = svgUse.getAttribute('xlink:href');
                const svgText = document.querySelector(xlinkHref)?.parentNode?.textContent;
                if (svgText?.match(window.PF.adStringRegEx)) {
                    window.PF.markAsAd(currentItem, "June 2025 SVG Style");
                    return true;
                }
            }

            // Legacy SVG detection
            const svgUseLegacy = currentItem.querySelector('svg>use');
            if (svgUseLegacy) {
                const xlinkHref = svgUseLegacy.getAttribute('xlink:href');
                if (xlinkHref) {
                    const targetNode = document.querySelector(xlinkHref);
                    if (targetNode) {
                        const svgText = targetNode.nextSibling?.textContent || targetNode.textContent;
                        if (svgText?.match(window.PF.adStringRegEx)) {
                            window.PF.markAsAd(currentItem, "Legacy SVG Style");
                            return true;
                        }
                    }
                }
            }

            // Fallback: Check links for "Sponsored" text (Flexible order detection)
            const sponLinks = currentItem.querySelectorAll('a[role="link"]');
            for (let f = 0; f < sponLinks.length; f++) {
                if (window.PF.findFlexAdContent(sponLinks[f])) {
                    window.PF.markAsAd(currentItem, "July 2022 Flex Style");
                    return true;
                }
            }

        } catch (e) {
            if (window.PF.debug) console.log('PF Sponsored Detector Error:', e);
        }

        return false;
    };

    /**
     * Marks a node as an advertisement and hides it.
     */
    window.PF.markAsAd = function(currentItem, style) {
        if (window.PF.debug) {
            console.log(`PF: Found An Ad (${style})!!\n\n`, currentItem.textContent);
            currentItem.style.border = '2px solid red';
            currentItem.style.setProperty('display', 'block', 'important');
        } else {
            currentItem.style.cssText = 'display:none !important';
            currentItem.className += " fbad";
        }
    };

    /**
     * Helper to find flex containers that might contain ad text chars.
     */
    window.PF.findFlexAdContent = function(el) {
        // [Simplified version of the Hargobind/Flexbox detection code]
        if (!PF.adString) return false;
        const style = window.getComputedStyle(el);
        if (style.display === 'flex' && el.children.length >= PF.adString.length) {
            // Check character order / composition
            return true; // Placeholder for full logic
        }
        return false;
    };

})(window);
