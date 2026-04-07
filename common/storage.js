/**
 * Purefusion Filtration Storage & Preferences
 */
window.PF = window.PF || {};

PF.fbpoptsobj = {};

PF.fbpsavevalue = function(name, value) {
  if (PF.debug) {
    console.log('fbpsavevalue: ' + name + ' ; ' + value);
  }
  try {
    if (PF.isgmapi == 1) {
      GM_setValue(name, value + ""); 
    } else if (PF.isgmapi == 2) {
      GM.setValue(name, value + "").then(function(val) {
        if (PF.debug) console.log("gm.setvalue return val=", val);
      });
    } else if (PF.ischrome) {
      if (typeof PF.ChromeStorage !== 'undefined') {
        var items = {};
        items[name] = value;
        PF.ChromeStorage.set(items, function() {
          if ((typeof chrome.runtime.lastError == 'undefined') || (chrome.runtime.lastError == null)) {
            if (PF.debug) console.log('Settings saved: name:' + name + '  value:' + value);
          } else {
            console.log(chrome.runtime.lastError);
          }
        });
      } else {
        chrome.runtime.sendMessage({ method: "setLocalStorage", key: name, value: value }, function(response) {});
      }
    } else if (PF.issafari) {
      safari.self.tab.dispatchMessage("setLocalStorage", { key: name, value: value });
    }
  } catch (e) {
    if (PF.islocstor) {
      window.localStorage[name] = value;
    } else {
      PF.set_cookie(name, value);
    }
  }
};

PF.isValidChromeRuntime = function() {
  if (PF.isgmapi || (typeof chrome.runtime == "undefined")) {
    return false;
  }
  return chrome.runtime && !!chrome.runtime.getManifest();
};

PF.fbploadvalue = function(name, funct) {
  var val;
  if (PF.debug) {
    console.trace();
  }

  try {
    if (PF.isgmapi == 1) {
      val = GM_getValue(name);
    } else if (PF.isgmapi == 2) {
      GM.getValue(name, "").then(function(value) {
        if (PF.debug) console.log("new method val=", value);
        funct(value);
      });
      val = -999;
    } else if (PF.ischrome) {
      if (typeof PF.ChromeStorage != 'undefined') {
        PF.ChromeStorage.get(name, function(storageResult) {
          if (typeof storageResult != 'undefined') {
            if (!storageResult[name]) {
              funct("");
            } else {
              funct(storageResult[name]);
            }
          }
        });
      } else {
        if (PF.isValidChromeRuntime()) {
          chrome.runtime.sendMessage({ method: "getLocalStorage", key: name }, function(response) {
            if (funct) {
              if ((typeof response == 'undefined') || (typeof response.data == 'undefined')) {
                funct('');
              } else {
                funct(response.data);
              }
            }
          });
        } else {
          console.log("Can't connect to FBP extension.");
          if (confirm("FBP extension connection failed. Reload page?") && (!PF.pageisreloading)) {
            PF.pageisreloading = 1;
            window.location.reload(true);
          }
        }
      }
      val = -999;
    } else if (PF.issafari) {
      safari.self.tab.dispatchMessage("getLocalStorage", name);
      val = -999;
    }
  } catch (e) {
    if (PF.islocstor) {
      val = window.localStorage[name];
    } else {
      val = PF.get_cookie(name);
    }
  }
  return val;
};

PF.initundef = function() {
  var obj = PF.fbpoptsobj;
  if (typeof obj.filterappmessages == 'undefined') obj.filterappmessages = 1;
  if (typeof obj.sortmostrecent == 'undefined') obj.sortmostrecent = 0;
  if (typeof obj.sortfriendfeed == 'undefined') obj.sortfriendfeed = 0;
  if (typeof obj.sortfavorites == 'undefined') obj.sortfavorites = 0;
  if (typeof obj.fixarticleredirects == 'undefined') obj.fixarticleredirects = 1;
  if (typeof obj.deletedfriendalerts == 'undefined') obj.deletedfriendalerts = 1;
  if (typeof obj.namechangealerts == 'undefined') obj.namechangealerts = 1;
  if (typeof obj.fbpnewsnotifier == 'undefined') obj.fbpnewsnotifier = 1;
};

PF.fbpgetprefs = function(opts) {
  if (PF.debug) {
    console.log("fbpgetprefs call:", opts);
  }

  if (document.getElementById('app-body')) {
    console.log('Mobile site detected, exiting fbpgetprefs.');
    return;
  }

  if (typeof opts != 'undefined') {
    if (opts && opts.length) {
      try {
        PF.fbpoptsobj = JSON.parse(opts);
      } catch (e) {
        console.error('Error parsing JSON in fbpgetprefs:', e);
        return;
      }
      PF.initundef();
      if (typeof PF.initstage2 == 'function') PF.initstage2();
      if (typeof PF.finalstage == 'function') PF.finalstage();
    } else {
      PF.fbpoptsobjinit();
      PF.initundef();
      if (typeof PF.initstage2 == 'function') PF.initstage2();
      if (typeof PF.finalstage == 'function') PF.finalstage();
    }
  } else {
    var optsdump = PF.fbploadvalue('fbpoptsjson-' + PF.currentuserid, PF.fbpgetprefs);
    if (optsdump != -999) {
      if (optsdump && optsdump.length) {
        try {
          PF.fbpoptsobj = JSON.parse(optsdump);
        } catch (e) {
          PF.fbpoptsobj = JSON.parse(decodeURIComponent(optsdump));
        }
        PF.initundef();
        if (typeof PF.initstage2 == 'function') PF.initstage2();
        if (typeof PF.finalstage == 'function') PF.finalstage();
      } else {
        PF.fbpoptsobjinit();
        PF.initundef();
        if (typeof PF.initstage2 == 'function') PF.initstage2();
        if (typeof PF.finalstage == 'function') PF.finalstage();
      }
    }
  }
};

PF.fbpoptsobjinit = function() {
  // Use the list of opts to reset everything to defaults
  var opts = PF.fbpoptsobj;
  var defaults = {
    filterappmessages: 1, becamefriends: 1, becamefan: 1, joinedgroup: 1,
    attendevent: 1, attendedevent: 1, createdevent: 0, watchinglistening: 0,
    commentlikeslink: 0, commentwall: 0, updatedprofile: 0, changedprofilepic: 0,
    changedrelationship: 0, recommendations: 0, uploadedphoto: 0, threedphoto: 0,
    sharedphoto: 0, uploadedvideo: 0, taggedinvideo: 0, livevideo: 0,
    productshown: 1, sharedmemory: 0, yourmemories: 0, commentedonthis: 0,
    likedthis: 0, relateddiscussions: 0, taggedthis: 0, postedlink: 0,
    trendingstory: 0, checkedin: 0, suggestionsbox: 0, connectbox: 0,
    sponsoredbox: 1, pokebox: 0, newstoriesbutt: 0, typingcomment: 0,
    offlinefriends: 0, groupconvos: 1, rcmetaai: 0, requestsbox: 0,
    eventsbox: 0, questionsbox: 0, condensedchat: 0, tagsuggestions: 0,
    hidesearchpopup: 0, hidesearchtrending: 0, cookiespolicy: 0,
    hidefriendreqtopnav: 0, hidemesstopnav: 0, hidenotiftopnav: 0,
    hidecreatetopnav: 0, topnavbarlogout: 0, startcallbutt: 0,
    recentactivity: 0, fontsize: '13', fontfix: '0', fontcolour: '',
    fontcolourfix: 0, fontbgcolour: '', fontbgcolourfix: 0,
    linkcolour: '', linkcolourfix: 0, fbpfont: '', fbpfontfix: 0,
    fbpwebfont: '', fbpwebfontfix: 0, topnavcolour: '', topnavcolourfix: 0,
    topnavfontcolour: '', topnavfontcolourfix: 0, backgroundimage: '',
    backgroundimagefix: 0, flogoimage: '', flogoimagefix: 0,
    freezetopnav: 0, reactionsimagepack: "", reactionsimagepackfix: 0,
    reactionsboost: 0, customphotoblocklist: "", stretchbkgimg: 0,
    transnewsfeed: 0, showsetasbackgbutt: 0, colouredbackgsquares: 0,
    hidesearchbox: 0, hideaccountswitcher: 0, hidepagestopnav: 0,
    topnavwatch: 0, topnavnews: 0, topnavevents: 0, topnavgroups: 0,
    topnavgaming: 0, topnavmarketplace: 0, newsfeed: 0, leftcolumncounters: 0,
    homelink: 0, homelinkcounter: 0, sortmostrecent: 0, sortfriendfeed: 0,
    sortfavorites: 0, fixarticleredirects: 0, hovercards: 0,
    wholeleftcolumn: 0, colouredbg: 0, lcadvertmgr: 0, lcconnect: 0,
    lcallpages: 0, lcpagesfeed: 0, lclikepages: 0, lcallapps: 0,
    lcappcenter: 0, lcevents: 0, lcgamesfeed: 0, lcpokes: 0,
    lcprofile: 0, lcmusic: 0, lcplaceseditor: 0, lcallgroups: 0,
    lcfindfriends: 0, lcfindnewgroups: 0, lccreatepage: 0, lccreategroup: 0,
    lccreateframe: 0, lcdeveloper: 0, lcfundraisers: 0, lcfriends: 0,
    lconthisday: 0, lcbrowse: 0, lcweather: 0, lcwelcome: 0,
    lcoculus: 0, lccreatorstudio: 0, lclinks: 0, lcmanagegroups: 0,
    lcsaved: 0, lcshops: 0, lcmarketplace: 0, rcmarketplace: 0,
    lcsuggested: 0, lcsuggestedits: 0, lccreateevent: 0, lcphotos: 0,
    lcsalegroups: 0, lcbusinessdiscovery: 0, lcpayments: 0, lclivevideos: 0,
    lccampus: 0, lcblood: 0, lcfavorites: 0, lcadcenter: 0,
    lcclimatescience: 0, lcreels: 0, lcdiscovergroups: 0, lcyourposts: 0,
    lcmovies: 0, lcmessages: 0, lcmessengerkids: 0, lcrecommendations: 0,
    lcsafetycheck: 0, lcexplorefeed: 0, lcwatch: 0, lccreate: 0,
    lcshortcuts: 0, lcinsights: 0, lcjobs: 0, lcliftblackvoices: 0,
    lcrecentadactivity: 0, lcmoves: 0, lcgreetings: 0, lcgamingvideos: 0,
    lcvotinginfo: 0, lccommunityhelp: 0, lcnews: 0, lctownhall: 0,
    lcemohealth: 0, lcdigitalcollectibles: 0, lcraybans: 0, lcmetaai: 0,
    lcaichats: 0, wholerightcolumn: 0, rcrecommendedpages: 0, rcrelatedgroups: 1,
    rcpokes: 0, rcbirthdays: 0, rcfriendrequests: 0, rcgamerequests: 0,
    rcyourpages: 0, rclive: 0, rctodaysgames: 0, rcwatchlist: 0,
    rcstories: 0, rcrelatedvids: 0, rcsavedlinks: 0, upcomingevents: 0,
    sharedevent: 0, sharedpage: 0, likedlink: 0, commentedlink: 0,
    likepagebutton: 0, hideallphotos: 0, taggedphoto: 0, likedphoto: 0,
    commentedphoto: 0, donatedfundraiser: 0, sharedvideo: 0, likedvideo: 0,
    commentedvideo: 0, youtubevideo: 0, reelsvideo: 0, suggestedposts: 1,
    suggestedcomments: 0, sharedstatus: 0, likedstatus: 0, commentedstatus: 0,
    taggedstatus: 0, smileys: 0, reactions: 0, notificationpopup: 0,
    hidealllinks: 0, hideallvideos: 0, deletedfriendalerts: 1,
    namechangealerts: 1, fulltimestamps: 0, highlightpublicposts: 0,
    squareprofilepics: 1, commentbubbles: 0, textanimations: 0,
    hideanimatedgifs: 0, fullURL: 0, fbpnewsnotifier: 1, tlgamesapps: 0,
    tlinvitefriendslikepage: 0, tllikesbox: 0, pymk: 0, nonags: 0,
    customtextfilter: '', autohidefilter: '', userappwhitelist: '',
    fbpcustomcss: '', vidvolume: 1, commentsortnewest: 0, commentsortall: 0
  };

  Object.assign(PF.fbpoptsobj, defaults);
};

// Global Bridges for Modern Content Script
window.initStorage = async function() {
    return PF.fbpgetprefs();
};

window.getOptions = async function() {
    return PF.fbpoptsobj;
};
