/**
 * Unified storage wrapper for FBP.
 * Seamlessly handles the transition from localStorage to chrome.storage.local
 */

export const getStorage = async (key) => {
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    const result = await chrome.storage.local.get(key);
    return result[key];
  }
  // Fallback to localStorage (content script context)
  return localStorage.getItem(key);
};

export const setStorage = async (key, value) => {
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    await chrome.storage.local.set({ [key]: value });
  } else {
    localStorage.setItem(key, value);
  }
};

export const getAllStorage = async () => {
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    return await chrome.storage.local.get(null);
  }
  return { ...localStorage };
};

export const clearStorage = async () => {
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    await chrome.storage.local.clear();
  } else {
    localStorage.clear();
  }
};

/**
 * Migrates data from localStorage to chrome.storage.local if needed.
 */
export const migrateFromLocalStorage = async (keys) => {
  if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) return;

  const localKeys = Object.keys(localStorage);
  const dataToMigrate = {};

  for (const key of localKeys) {
    if (keys.includes(key) || key.startsWith('fbp')) {
      const value = localStorage.getItem(key);
      dataToMigrate[key] = value;
    }
  }

  if (Object.keys(dataToMigrate).length > 0) {
    console.log('[FBP] Migrating data from localStorage to chrome.storage.local', Object.keys(dataToMigrate));
    await chrome.storage.local.set(dataToMigrate);
    // We don't clear localStorage yet to be safe, but we could.
  }
};

export const initStorage = async () => {
  console.log('[FBP] Initializing storage...');
  const fbpOptsList = 'becamefriends,becamefan,joinedgroup,attendevent,attendedevent,createdevent,commentlikeslink,commentwall,updatedprofile,changedprofilepic,changedrelationship,recommendations,suggestionsbox,connectbox,sponsoredbox,pokebox,newstoriesbutt,typingcomment,offlinefriends,groupconvos,requestsbox,eventsbox,questionsbox,checkedin,uploadedphoto,threedphoto,sharedphoto,uploadedvideo,taggedinvideo,livevideo,productshown,commentedonthis,likedthis,taggedthis,postedlink,trendingstory,fontfix,fontcolourfix,linkcolourfix,fontbgcolourfix,fbpfont,fbpfontfix,fbpwebfontfix,topnavcolourfix,topnavfontcolourfix,backgroundimagefix,flogoimagefix,topnavimagefix,homelink,homelinkcounter,leftcolumncounters,newsfeed,filterappmessages,recentactivity,smileys,reactions,sortmostrecent,fixarticleredirects,upcomingevents,sharedevent,likedlink,sharedpage,commentedlink,likepagebutton,hideallphotos,taggedphoto,likedphoto,commentedphoto,sharedvideo,likedvideo,commentedvideo,youtubevideo,sharedstatus,likedstatus,commentedstatus,taggedstatus,hideallvideos,hidealllinks,wholeleftcolumn,colouredbg,lcadvertmgr,lcconnect,lcallpages,lcpagesfeed,lclikepages,lcallapps,lcappcenter,lcevents,lcgamesfeed,lcpokes,lcprofile,lcmusic,lcplaceseditor,lcallgroups,lccreategroup,lccreateframe,lccreatepage,lcfindfriends,lcfindnewgroups,lcdeveloper,lcfundraisers,lcfriends,lconthisday,lcbrowse,lcwelcome,lcweather,lcoculus,lccreatorstudio,lclinks,lcoffers,lcmanagegroups,lcsaved,lcshops,lcmarketplace,rcmarketplace,lcsuggested,lcsuggestedits,lccreateevent,lcphotos,lcsalegroups,lcpayments,lcdiscovergroups,lcyourposts,lcmovies,lcmessages,lcmessengerkids,lcrecommendations,lccreate,lcshortcuts,lcinsights,lcjobs,lctownhall,lcorderfood,lcsafetycheck,lcexplorefeed,lcwatch,lcrecentadactivity,lcmoves,lcgreetings,lcgamingvideos,lcvotinginfo,lccommunityhelp,lcnews,lcemohealth,lcbusinessdiscovery,lclivevideos,lccampus,lcblood,lcfavorites,lcadcenter,lcclimatescience,lcreels,lcdigitalcollectibles,lcraybans,suggestedcomments,notificationpopup,wholerightcolumn,rcrecommendedpages,rcrelatedgroups,rcpokes,rcbirthdays,rcfriendrequests,rcgamerequests,rctodaysgames,rcyourpages,rclive,rcstories,rcwatchlist,rcrelatedvids,rcsavedlinks,deletedfriendalerts,namechangealerts,condensedchat,fulltimestamps,highlightpublicposts,fullURL,tlgamesapps,tlinvitefriendslikepage,tllikesbox,pymk,nonags,fbpnewsnotifier,stretchbkgimg,transnewsfeed,showsetasbackgbutt,colouredbackgsquares,hidesearchbox,topnavwatch,topnavnews,topnavevents,topnavgroups,topnavgaming,topnavmarketplace,hideaccountswitcher,hidepagestopnav,tagsuggestions,hidesearchpopup,hidesearchtrending,hidefriendreqtopnav,hidemesstopnav,hidenotiftopnav,hidecreatetopnav,watchinglistening,topnavbarlogout,startcallbutt,sharedmemory,yourmemories,hovercards,reactionsimagepack,reactionsimagepackfix,reactionsboost,freezetopnav,cookiespolicy,catphoto,dogphoto,babyphoto,childphoto,memephoto,selfiephoto,couplephoto,foodphoto,drinkphoto,smokingphoto,carphoto,customphotoblocklist,customphotoblocklistfix,imagetagsonhover,seemoreexplore,seemoreshortcuts,squareprofilepics,commentbubbles,textanimations,hideanimatedgifs,showfbpvidplayerlink,lcliftblackvoices,relateddiscussions,donatedfundraiser,reelsvideo,sortfriendfeed,sortfavorites,lcmetaai,rcmetaai,suggestedposts,lcaichats,commentsortnewest,commentsortall';
  const keys = fbpOptsList.split(',');
  await migrateFromLocalStorage(keys);
};

export const getOptions = async () => {
  return await getAllStorage();
};

export const setOptions = async (options) => {
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    await chrome.storage.local.set(options);
  } else {
    for (const [key, value] of Object.entries(options)) {
      localStorage.setItem(key, value);
    }
  }
};
