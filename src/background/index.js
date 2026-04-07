'use strict';

// F.B. Purity - Background Service Worker (MV3)
// https://www.fbpurity.com

let blockHoverCards = 0;
let userAgentEdge = 0;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.method === "getLocalStorage") {
    // Migrating to chrome.storage.local
    chrome.storage.local.get(request.key).then(result => {
      sendResponse({ data: result[request.key] });
    });
    return true; // Keep channel open for async response
  }

  if (request.method === "setLocalStorage") {
    chrome.storage.local.set({ [request.key]: request.value }).then(() => {
      sendResponse({ data: request.value });
    });
    return true;
  }

  if (request.method === "dumpLocalStorage") {
    chrome.storage.local.get(null).then(data => {
      sendResponse({ data });
    });
    return true;
  }

  if (request.method === "clearLocalStorage") {
    chrome.storage.local.clear().then(() => {
      sendResponse({ data: "chrome.storage.local was cleared." });
    });
    return true;
  }

  if (request.method === "blockHoverCards") {
    blockHoverCards = request.key === 0 ? 0 : 1;
    sendResponse({ data: blockHoverCards });
  }

  if (request.method === "userAgentEdge") {
    userAgentEdge = request.key === 0 ? 0 : 1;
    console.log(`[FBP] User Agent set to ${userAgentEdge ? 'Edge' : 'Default'}.`);
    sendResponse({ data: userAgentEdge });
  }

  if (request.method === "GetFBPNews") {
    fetch('https://www.fbpurity.com/fbpnewsupdates.txt', { cache: "no-store" })
      .then(response => response.text())
      .then(html => {
        if (html.match(/<date>(.*?)<\/date>/)) {
          sendResponse({ data: html });
        } else {
          console.warn("[FBP] FBP News updates fetch failed to find date tag.");
          sendResponse({ data: null });
        }
      })
      .catch(err => {
        console.error('[FBP] Error fetching FBP NEWS Feed.', err);
        sendResponse({ error: err.message });
      });
    return true;
  }
});

// Initialization
chrome.runtime.onInstalled.addListener(() => {
  /**
   * Purefusion Filtration - Service Worker
   */
  console.log('[Purefusion Filtration] Service worker starting...');
});
