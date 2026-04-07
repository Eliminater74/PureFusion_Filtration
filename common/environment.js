/**
 * Purefusion Filtration Environment Detection
 */
window.PF = window.PF || {};
var PF = window.PF;

(function() {
  'use strict';
  var PF = window.PF;
  console.log('>>> [PF] environment.js loading... <<<');
  // UI related state
  PF.debug = 1; // FORCED DEBUG MODE FOR TROUBLESHOOTING

  PF.pageisreloading = 0;
  PF.newdesignid = "ssrb_root_start";

  // Browser Type Detection
  var chromeRef = typeof chrome !== 'undefined' ? chrome : (typeof browser !== 'undefined' ? browser : undefined);
  if (typeof msBrowser !== 'undefined') {
    chromeRef = msBrowser;
    PF.isedge = true;
  } else {
    PF.isedge = false;
  }

  PF.isfirefox = /Firefox/.test(window.navigator.userAgent);
  PF.ischrome = (typeof chromeRef !== 'undefined' && chromeRef.extension);
  PF.issafari = (typeof GM_info === "undefined") && 
                (typeof window.navigator.vendor !== 'undefined') && 
                (window.navigator.vendor.match(/Apple Computer, Inc\./)) && 
                (window.navigator.userAgent.match(/Version\/(5|6|7|8|9|10|1\d)\./));

  if (PF.ischrome) {
    PF.ChromeStorage = chromeRef.storage.local;
  }

  // Check for GM_set/get API
  PF.isgmapi = 0;
  try {
    if (typeof GM_setValue !== 'undefined') {
      GM_setValue('test', 1);
      if (GM_getValue('test') == 1) {
        PF.isgmapi = 1;
      }
    } else if ((typeof GM !== 'undefined') && (typeof GM.setValue !== 'undefined')) {
      PF.isgmapi = 2;
    }
  } catch (e) {
    console.log('GM API check failed:', e);
  }

  // Check for localstorage
  PF.islocstor = 0;
  try {
    if (typeof window.localStorage !== 'undefined') {
      PF.islocstor = 1;
    }
  } catch (e) {
    PF.islocstor = 0;
  }

  if (PF.debug) {
    console.log('PF Environment initialized:', {
      ischrome: PF.ischrome,
      isfirefox: PF.isfirefox,
      issafari: PF.issafari,
      isgmapi: PF.isgmapi,
      islocstor: PF.islocstor
    });
  }

  // Language Detection & Ad String Setup
  PF.currentlang = document.documentElement.lang || 'en_US';
  PF.currentlang = PF.currentlang.replace('-', '_');
  
  const langData = PF.AD_LANG_MAP[PF.currentlang] || PF.AD_LANG_MAP['en_US'];
  PF.adString = langData[0];
  PF.adStringRegEx = new RegExp('^(' + langData.join('|') + ')$', 'i');
  
  if (PF.debug) console.log('PF: Language detection complete:', PF.currentlang, 'Ad String:', PF.adString);
})();
