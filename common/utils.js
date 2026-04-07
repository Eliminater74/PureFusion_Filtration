/**
 * Purefusion Filtration Utilities
 */
window.PF = window.PF || {};
var PF = window.PF;

PF.get_cookie = function(cookie_name) {
  var results = document.cookie.match('(^|;) ?' + cookie_name + '=([^;]*)(;|$)');
  if (results) {
    return (unescape(results[2]));
  } else {
    return null;
  }
};

PF.set_cookie = function(name, value) {
  document.cookie = name + "=" + escape(value) + ';expires=01/04/2099 00:00:00';
};

PF.b64EncodeUnicode = function(str) {
  return window.btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, function(match, p1) {
    return String.fromCharCode('0x' + p1);
  }));
};

PF.getUserFullName = function() {
  try {
    const currentUserData = window.require ? window.require('CurrentUserInitialData') : null;
    if (currentUserData && currentUserData.NAME) {
      return currentUserData.NAME;
    }
  } catch (e) {
    if (PF.debug) console.log('Error accessing CurrentUserInitialData:', e);
  }
  return null;
};

PF.getuserid = function() {
  var userid = '';
  try {
    var match = document.cookie.match(/c_user=(\d+)/);
    if (match) {
      userid = match[1];
    }
  } catch (e) {
    if (PF.debug) console.log('Problem getting logged in user id: ' + e);
  }
  return userid;
};

PF.fbpescaperegex = function(str) {
  var replacements = {
    '(': '\\(',
    ')': '\\)',
    '[': '\\[',
    ']': '\\]',
    '{': '\\{',
    '}': '\\}'
  };
  var ret = str;
  try {
    for (var key in replacements) {
      ret = ret.replace(new RegExp('\\' + key, 'g'), replacements[key]);
    }
  } catch (e) {
    if (PF.debug) console.log('Error in fbpescaperegex function.', e);
  }
  return ret;
};

// Initialize current user ID
PF.currentuserid = PF.getuserid();
