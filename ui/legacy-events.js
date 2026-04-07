/**
 * Purefusion Filtration Legacy UI Events
 */
window.PF = window.PF || {};
var PF = window.PF;
PF.optsdiv = PF.optsdiv || document.createElement('div');
PF.optsdiv.id = 'fbpoptsdiv';
PF.optsdiv.style.cssText = "position: absolute !important; z-index: 10001 !important; background: white; border: 1px solid #ccc; box-shadow: 0 4px 12px rgba(0,0,0,0.3);";
PF.fbpOptsInsertPointQuery = PF.fbpOptsInsertPointQuery || 'div[role="main"], div[role="feed"], #content';

PF.fbptoggleopts = function(e) {
    if (e) e.preventDefault();
    if (PF.debug) console.log('PF.fbptoggleopts started...');

    try {
        window.localStorage.scrollTop = (document.documentElement.scrollTop || document.body.scrollTop);
    } catch (err) {
        console.log('Error: localstorage is disabled.');
    }

    if (!document.getElementById('fbpoptsdiv')) {
        if (PF.debug) console.log('PF: Building and injecting options div...');
        PF.optsdiv.innerHTML = PF.fbpoptshtml || "";
        
        const target = document.getElementById('content') || document.querySelector(PF.fbpOptsInsertPointQuery);
        if (target) {
            target.appendChild(PF.optsdiv);
            
            // Re-bind listeners for the newly injected elements
            document.getElementById('fbpsavesettings')?.addEventListener('click', PF.fbpsavesettings, false);
            document.getElementById("closeoptslink")?.addEventListener('click', PF.closeFBPoptions, false);
            document.getElementById('closefbpsettings')?.addEventListener('click', PF.closeFBPoptions, false);
            
            document.querySelector('a.toggleopencloselink')?.addEventListener('click', PF.toggleFilterOptions, false);
            
            if (PF.leftColHeaderNamesArr) {
                PF.leftColHeaderNamesArr.forEach(varname => {
                    document.getElementById(varname + '-menulink')?.addEventListener('click', PF.toggleLeftColumnOptionsMenu, false);
                });
            }
        }
    }

    PF.fbppopulateprefs();
    
    const div = document.getElementById('fbpoptsdiv');
    if (div) {
        if (div.style.display === 'block') {
            div.style.display = 'none';
        } else {
            div.style.display = 'block';
            div.style.zIndex = "10001";
            window.scrollTo(0, 0);
        }
    }
};

PF.toggleFilterOptions = function(e) {
  if (e) e.preventDefault();
  if (PF.debug) console.log('toggling filter options');
  var filterOptions = [
    'fbvariousopts',
    'fbstatusopts',
    'fblinkopts',
    'fbphotoopts',
    'fbvideoopts',
    'fbeventopts'
  ];

  for (var i = 0; i < filterOptions.length; i++) {
    var element = document.getElementById(filterOptions[i]);
    if (element) {
      element.click();
    }
  }
};

PF.toggleLeftColumnOptionsMenu = function(e) {
  if (e) e.preventDefault();
  var varname = e.currentTarget.getAttribute('id').split(/-menulink/)[0];
  var element = document.getElementById(varname);
  var actionSpan = document.getElementById('fb' + varname);
  
  if (!element || !actionSpan) return;

  if (element.style.display === "none") {
    element.style.display = "table-row-group";
    actionSpan.className = "fbpopenlist";
  } else {
    element.style.display = "none";
    actionSpan.className = "fbpclosedlist";
  }
};

PF.hideotherdivs = function(e) {
  if (e) e.preventDefault();
  var divname = e.target.parentNode.id.split(/header/)[0];
  var boxarr = ["custext", "autohide", "friendwhitelist", "appwhitelist", "custcss"];
  
  for (var i = 0; i < boxarr.length; i++) {
    var header = document.getElementById(boxarr[i] + "header");
    var desc = document.getElementById(boxarr[i] + "desc");
    var ta = document.getElementById(boxarr[i] + "ta");
    
    if (boxarr[i] == divname) {
      if (header) header.setAttribute('style', 'background:#ECEFF5; font-weight:bold; font-size:15; border:1 solid');
      if (desc) desc.setAttribute('style', 'display:block;background:#ECEFF5;');
      if (ta) {
        var tastyle = "display:block;width:404px;height:275px";
        if (divname == 'friendwhitelist') tastyle += ";overflow-y:auto";
        ta.setAttribute('style', tastyle);
      }
    } else {
      if (header) header.setAttribute('style', 'background:white;font-weight:normal;font-size:14;border:0');
      if (desc) desc.setAttribute('style', 'display:none');
      if (ta) ta.setAttribute('style', 'display:none;');
    }
  }
};

PF.fbppopulateprefs = function() {
  if (PF.debug) console.log('fbppopulateprefs');
  
  // Safety check for options array
  if (!PF.fbpoptsarr || !PF.fbpoptsobj) return;

  // fill out the preferences form with current settings
  for (var i = 0; i < PF.fbpoptsarr.length; i++) {
    var el = document.getElementById(PF.fbpoptsarr[i]);
    if (el) {
      el.checked = (PF.fbpoptsobj[PF.fbpoptsarr[i]] == 1);
    }
  }

  // Handle text areas with safety checks
  var textAreas = {
    'custextta': PF.fbpoptsobj.customtextfilter,
    'autohideta': PF.fbpoptsobj.autohidefilter,
    'appwhitelistta': PF.fbpoptsobj.userappwhitelist,
    'custcssta': PF.fbpoptsobj.fbpcustomcss
  };

  for (var id in textAreas) {
    var ta = document.getElementById(id);
    if (ta) {
      var val = textAreas[id] || '';
      if (id !== 'custcssta') {
        val = val.replace(/\,/g, "\n").replace(/&#44;/g, ',');
      }
      ta.value = val;
    }
  }

  // Color inputs
  var colors = ['fontsize', 'fontcolour', 'fontbgcolour', 'linkcolour', 'fbpfont', 'backgroundimage', 'flogoimage', 'topnavcolour', 'topnavfontcolour', 'reactionsimagepack', 'customphotoblocklist'];
  colors.forEach(function(id) {
    var el = document.getElementById(id);
    if (el && PF.fbpoptsobj[id]) {
      el.value = PF.fbpoptsobj[id];
    }
  });
};

PF.fbpsavesettings = function(ev) {
  if (ev) ev.preventDefault();
  
  // Validation logic
  if ((document.getElementById('fontcolour').value == document.getElementById('fontbgcolour').value) && (document.getElementById('fontbgcolourfix').checked && document.getElementById('fontcolourfix').checked)) {
    window.alert("You can't have the same values for Background Colour and Font Colour.");
    return;
  }

  // Update object from DOM
  for (var i = 0; i < PF.fbpoptsarr.length; i++) {
    var el = document.getElementById(PF.fbpoptsarr[i]);
    if (el) {
      PF.fbpoptsobj[PF.fbpoptsarr[i]] = el.checked ? 1 : 0;
    }
  }

  // Text filters
  var filters = {
    'custextta': 'customtextfilter',
    'autohideta': 'autohidefilter',
    'appwhitelistta': 'userappwhitelist'
  };

  for (var id in filters) {
    var ta = document.getElementById(id);
    if (ta) {
      PF.fbpoptsobj[filters[id]] = ta.value.replace(/,/g, "&#44;").replace(/[\r\n|\r|\n]/g, ",").replace(/\,{2,}/g, ',').replace(/,$/, '').replace(/^,/, '');
    }
  }

  PF.fbpoptsobj.fbpcustomcss = document.getElementById('custcssta') ? document.getElementById('custcssta').value : '';

  // Other values
  var fields = ['fontsize', 'fontcolour', 'fontbgcolour', 'linkcolour', 'fbpfont', 'fbpwebfont', 'backgroundimage', 'flogoimage', 'topnavcolour', 'topnavfontcolour', 'reactionsimagepack', 'customphotoblocklist'];
  fields.forEach(function(f) {
    var el = document.getElementById(f);
    if (el) PF.fbpoptsobj[f] = el.value;
  });

  PF.fbpsavevalue('fbpoptsjson-' + PF.currentuserid, JSON.stringify(PF.fbpoptsobj));
  
  window.alert('Settings Saved! Page will reload.');
  window.location.reload(true);
};

PF.closeFBPoptions = function(ev) {
  if (ev) ev.preventDefault();
  var div = document.getElementById('fbpoptsdiv');
  if (div) div.style.display = 'none';
};

/**
 * Handle clicking "Show" for app blocks in info bar
 */
window.PF.fbpshowblocked = function() {
  if (PF.debug) console.log('PF: Showing blocked app posts');
  document.querySelectorAll('.fbpblocked').forEach(el => el.style.display = 'block');
};

/**
 * Handle clicking "Show" for extra blocks in info bar
 */
window.PF.fbpshowblockedx = function() {
  if (PF.debug) console.log('PF: Showing blocked extra posts');
  document.querySelectorAll('.fbpblockedx').forEach(el => el.style.display = 'block');
};
