(function(window) {
    'use strict';
    window.PF = window.PF || {};
    var PF = window.PF;

    PF.fbpVersion = "v38.4.0";
PF.FBPFanPageURL = 'fluffbustingpurity';
PF.FBPFanPageURL2 = 'bookfacepurity';
PF.FBPFanPageID = "408502197558";
PF.FBPFanPageName = "Fluff Busting \( FB \) Purity";
PF.FBPDevPageID = "101923308327295";
PF.FBPDevPageName = "Fluff Busting Purity Development & Testing";
PF.FBPfanpagesmallproficon = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wQAAwAB/JsCYwAAAABJRU5ErkJggg==";

PF.fbpStyleApps = ".fbpblocked {border-style: dashed !important; border-width:2px !important; border-top: 0px !important; border-color: red !important; display:block !important} .fbpblockedx {display:none !important} .fbpnormal {display:none !important} ";
PF.fbpStyleExtras = ".fbpblocked {display:none !important} .fbpblockedx, .fbpblockedx.fbpnormal {border-style: dashed !important; border-width:2px !important; border-top: 0px !important; border-color: #545499 !important; display:block !important} .fbpnormal {display:none !important} ";
PF.fbpStyleNormal = ".fbpblocked {display:none !important} .fbpblockedx,.fbpblockedx.fbpnormal {display:none !important} .fbpnormal {display:block !important} div.fbpWL {border: 2px solid purple} div.fbpWL:after {color:green !important;position:absolute;right:10px;top:5px;font-size:13px;font-weight:normal;content:'FBP Allow List'} ";

PF.wrotewallicon = 'h5 span.accessible_elem+i.img, div.userContentWrapper span.accessible_elem+i.img';
PF.friendIconClass = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wQAAwAB/JsCYwAAAABJRU5ErkJggg==';

PF.fbpOptsInsertPointQuery = 'div[id^="mount_0_0"]';
PF.leftrailcode = "#ssrb_left_rail_start+div";
PF.leftrailcode2 = 'div[role="banner"]+div+div[data-isanimatedlayout]';
PF.leftrailcode3 = 'div[role="banner"]+div';
PF.individualpostdomquery = "div[aria-posinset]";
PF.NEW_DESIGN_ID = "mount_0_0";
PF.CONSTANTS = {
  INDIVIDUAL_POST_DOM_QUERY: "div[aria-posinset]",
  NEW_DESIGN_ID: "mount_0_0"
};

PF.AD_LANG_MAP = {
  "af_ZA": ["Geborg", "Adverteerderskakel"],
  "id_ID": ["Bersponsor", "Tautan pengiklan"],
  "ms_MY": ["Ditaja", "Pautan pengiklan"],
  "bs_BA": ["Sponzorirano", ""],
  "ca_ES": ["Patrocinat", ""],
  "cs_CZ": ["Sponzorov\u00E1no", "Odkaz od inzerenta"],
  "da_DK": ["Sponsoreret", "Link fra annonc\u{F8}r"],
  "de_DE": ["Anzeige", "Werbelink"],
  "et_EE": ["Sponsitud", ""],
  "en_GB": ["Sponsored", "Advertiser link"],
  "en_US": ["Sponsored", "Advertiser link"],
  "en_PI": ["Chartered", ""],
  "es_LA": ["Publicidad", "Enlace del anunciante"],
  "es_CO": ["Patrocinado", "Enlace del anunciante"],
  "es_ES": ["Publicidad", "Enlace del anunciante"],
  "eu_ES": ["Babestua", ""],
  "tl_PH": ["May Sponsor", "Link ng advertiser"],
  "fr_CA": ["Commandit\u00E9", "Lien de l\’annonceur"],
  "fr_FR": ["Sponsoris\u00E9", "Lien de l\’annonceur"],
  "ga_IE": ["Urraithe", ""],
  "hr_HR": ["Pla\u0107eni oglas", "Veza ogla\u{161}iva\u{10D}a"],
  "is_IS": ["Kosta\u00F0", "Advertiser link"],
  "it_IT": ["Sponsorizzato", "Link dell'inserzionista"],
  "lv_LV": ["Apmaks\u0101ta rekl\u0101ma", ""],
  "lt_LT": ["R\u0117m\u0117jai", ""],
  "hu_HU": ["Hirdet\u00E9s", "Hirdet\u{151} hivatkoz\u{E1}sa"],
  "nl_NL": ["Gesponsord", "Adverteerderslink"],
  "nl_BE": ["Gesponsord", "Adverteerderslink"],
  "nb_NO": ["Sponset", "Annons\u{F8}rlenke"],
  "nn_NO": ["Sponsa", "Advertiser link"],
  "pl_PL": ["Sponsorowane", "Link reklamodawcy"],
  "pt_BR": ["Patrocinado", "Link do anunciante"],
  "pt_PT": ["Patrocinado", "Liga\u{E7}\u{E3}o do anunciante"],
  "ro_RO": ["Sponsorizat", "Link promotor"],
  "sq_AL": ["Sponsorizuar", ""],
  "sk_SK": ["Sponzorovan\u00E9", "Odkaz na inzerenta"],
  "sl_SI": ["Sponzorirano", "Povezava ogla\u{161}evalca"],
  "fi_FI": ["Sponsoroitu", "Mainostajan linkki"],
  "sv_SE": ["Sponsrad", "Annons\u{F6}rl\u{E4}nk"],
  "vi_VN": ["\u0110\u01B0\u1EE3c t\u00E0i tr\u1EE3", "Li\u{EA}n k\u{1EA3} n\u{1ED9}i d\u{1EE3}ng"],
  "tr_TR": ["Sponsorlu", "Reklamveren ba\u{11F}lant\u{131}s\u{131}"],
  "el_GR": ["\u03A7\u03BF\u03C1\u03B7\u03B3\u03BF\u03CD\u03BC\u03B5\u03BD\u03B7", "\u{3A3}\u{3CD}\u{3BD}\u{3B4}\u{3B5}\u{3C3}\u{3BC}\u{3BF}\u{3C2} \u{3B4}\u{3B9}\u{3B1}\u{3C6}\u{3B7}\u{3BC}\u{3B9}\u{3B6}\u{3CC}\u{3BC}\u{3B5}\u{3BD}\u{3BF}\u{3C5}"],
  "bg_BG": ["\u0421\u043F\u043E\u043D\u0441\u043E\u0440\u0438\u0440\u0430\u043D\u043E", "\u{412}\u{440}\u{44A}\u{437}\u{43A}\u{430} \u{43D}\u{430} \u{440}\u{435}\u{43A}\u{43B}\u{430}\u{43C}\u{43E}\u{434}\u{430}\u{442}\u{435}\u{43B}"],
  "mk_MK": ["\u0421\u043F\u043E\u043D\u0437\u043E\u0440\u0438\u0440\u0430\u043D\u043E", ""],
  "ru_RU": ["\u0420\u0435\u043A\u043B\u0430\u043C\u0430", "\u0421\u0441\u044B\u043B\u043A\u0430 \u0440\u0435\u043A\u043B\u0430\u043C\u043E\u0434\u0430\u0442\u0435\u043B\u044F"],
  "sr_RS": ["\u0421\u043F\u043E\u043D\u0437\u043E\u0440\u0438\u0441\u0430\u043D\u043E", ""],
  "uk_UA": ["\u0420\u0435\u043A\u043B\u0430\u043C\u0430", ""],
  "he_IL": ["\u{5DE}\u{5DE}\u{5D5}\u{5DE}\u{5DF}", "\u{5E7}\u{5D9}\u{5E9}\u{5D5}\u{5E8} \u{5E9}\u{5DC} \u{5DE}\u{5E4}\u{5E8}\u{5E1}\u{5DD}"],
  "ur_PK": ["\u062A\u0639\u0627\u0648\u0646 \u06A9\u0631\u062F\u06C1", ""],
  "ar_AR": ["\u{645}\u{64F}\u{645}\u{648}\u{64E}\u{651}\u{644}", "\u{631}\u{627}\u{628}\u{637} \u{627}\u{644}\u{645}\u{639}\u{644}\u{646}"],
  "fa_IR": ["\u062F\u0627\u0631\u0627\u06CC \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0645\u0627\u0644\u06CC", ""],
  "ne_NP": ["\u092A\u094D\u0930\u093E\u092F\u094B\u091C\u093F\u0924", ""],
  "hi_IN": ["\u092A\u094D\u0930\u093E\u092F\u094B\u091C\u093F\u0924", "\u{935}\u{93F}\u{91C}\u{94D}\u{91E}\u{93E}\u{92A}\u{928}\u{926}\u{93E}\u{924}\u{93E} \u{926}\u{94D}\u{935}\u{93E}\u{930}\u{93E} \u{932}\u{93F}\u{902}\u{915}"],
  "bn_IN": ["\u09B8\u09CC\u099C\u09A8\u09CD\u09AF\u09C7", ""],
  "pa_IN": ["\u0A38\u0A30\u0A2A\u0A4D\u0A30\u0A38\u0A24\u0A40 \u0A2A\u0A4D\u0A30\u0A3E\u0A2A\u0A24", ""],
  "gu_IN": ["\u0AAA\u0ACD\u0AB0\u0ABE\u0AAF\u0ACB\u0A9C\u0ABF\u0AA4", ""],
  "ta_IN": ["\u0BB8\u0BCD\u0BAA\u0BBE\u0BA9\u0BCD\u0BB8\u0BB0\u0BCD \u0B9A\u0BC6\u0BAF\u0BCD\u0BAF\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1", ""],
  "ml_IN": ["\u0D38\u0D4D\u0D2A\u0D4B\u0D7A\u0D38\u0D7C \u0D1A\u0D46\u0D2F\u0D4D\u0D24\u0D24\u0D4D", ""],
  "th_TH": ["\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E01\u0E32\u0E23\u0E2A\u0E19\u0E31\u0E1A\u0E2A\u0E19\u0E38\u0E19", "\u{E25}\u{E34}\u{E07}\u{E01}\u{E4C}\u{E1C}\u{E39}\u{E49}\u{E25}\u{E07}\u{E42}\u{E06}\u{E29}\u{E13}\u{E32}"],
  "my_MM": ["\u1015\u1036\u1037\u1015\u102D\u102F\u1038\u1011\u102C\u1038\u101E\u100A\u103A", ""],
  "ko_KR": ["Sponsored", "\u{AD11}\u{ACE0}\u{C8FC} \u{B9C1}\u{D06C}"],
  "ja_JP": ["\u5E83\u544A", "\u{5E83}\u{544A}\u{4E3B}\u{306B}\u{3088}\u{308B}\u{30EA}\u{30F3}\u{30AF}"],
  "ja_KS": ["\u5E83\u544A", "\u{5E83}\u{544A}\u{4E3B}\u{306B}\u{3088}\u{308B}\u{30EA}\u{30F3}\u{30AF}"],
  "zh_CN": ["\u8D5E\u52A9\u5185\u5BB9", "\u{5E7F}\u{544A}\u{4E3B}\u{94FE}\u{63A5}"],
  "zh_TW": ["\u8D0A\u52A9", "\u{5EE3}\u{544A}\u{5546}\u{9023}\u{7D50}"],
  "zh_HK": ["\u8D0A\u52A9", "\u{5EE3}\u{544A}\u{5546}\u{9023}\u{7D50}"]
};

PF.defaultappwhitelist = "6628568379,48119224995,2915120374,74769995908,2238752371,21370137768,350685531728,2330519541,183319479511,189818072392,105130332854716,79763977758,139682082719810,135892916448833,165907476854626,124024574287414,283116811738331,318117675023626,800871226593160,87741124305,219885578217768,180444840287";

PF.fbpoptslist = 'becamefriends,becamefan,joinedgroup,attendevent,attendedevent,createdevent,commentlikeslink,commentwall,updatedprofile,changedprofilepic,changedrelationship,recommendations,suggestionsbox,connectbox,sponsoredbox,pokebox,newstoriesbutt,typingcomment,offlinefriends,groupconvos,requestsbox,eventsbox,questionsbox,checkedin,uploadedphoto,threedphoto,sharedphoto,uploadedvideo,taggedinvideo,livevideo,productshown,commentedonthis,likedthis,taggedthis,postedlink,trendingstory,fontfix,fontcolourfix,linkcolourfix,fontbgcolourfix,fbpfont,fbpfontfix,fbpwebfontfix,topnavcolourfix,topnavfontcolourfix,backgroundimagefix,flogoimagefix,topnavimagefix,homelink,homelinkcounter,leftcolumncounters,newsfeed,filterappmessages,recentactivity,smileys,reactions,sortmostrecent,fixarticleredirects,upcomingevents,sharedevent,likedlink,sharedpage,commentedlink,likepagebutton,hideallphotos,taggedphoto,likedphoto,commentedphoto,sharedvideo,likedvideo,commentedvideo,youtubevideo,sharedstatus,likedstatus,commentedstatus,taggedstatus,hideallvideos,hidealllinks,wholeleftcolumn,colouredbg,lcadvertmgr,lcconnect,lcallpages,lcpagesfeed,lclikepages,lcallapps,lcappcenter,lcevents,lcgamesfeed,lcpokes,lcprofile,lcmusic,lcplaceseditor,lcallgroups,lccreategroup,lccreateframe,lccreatepage,lcfindfriends,lcfindnewgroups,lcdeveloper,lcfundraisers,lcfriends,lconthisday,lcbrowse,lcwelcome,lcweather,lcoculus,lccreatorstudio,lclinks,lcoffers,lcmanagegroups,lcsaved,lcshops,lcmarketplace,rcmarketplace,lcsuggested,lcsuggestedits,lccreateevent,lcphotos,lcsalegroups,lcpayments,lcdiscovergroups,lcyourposts,lcmovies,lcmessages,lcmessengerkids,lcrecommendations,lccreate,lcshortcuts,lcinsights,lcjobs,lctownhall,lcorderfood,lcsafetycheck,lcexplorefeed,lcwatch,lcrecentadactivity,lcmoves,lcgreetings,lcgamingvideos,lcvotinginfo,lccommunityhelp,lcnews,lcemohealth,lcbusinessdiscovery,lclivevideos,lccampus,lcblood,lcfavorites,lcadcenter,lcclimatescience,lcreels,lcdigitalcollectibles,lcraybans,suggestedcomments,notificationpopup,wholerightcolumn,rcrecommendedpages,rcrelatedgroups,rcpokes,rcbirthdays,rcfriendrequests,rcgamerequests,rctodaysgames,rcyourpages,rclive,rcstories,rcwatchlist,rcrelatedvids,rcsavedlinks,deletedfriendalerts,namechangealerts,condensedchat,fulltimestamps,highlightpublicposts,fullURL,tlgamesapps,tlinvitefriendslikepage,tllikesbox,pymk,nonags,fbpnewsnotifier,stretchbkgimg,transnewsfeed,showsetasbackgbutt,colouredbackgsquares,hidesearchbox,topnavwatch,topnavnews,topnavevents,topnavgroups,topnavgaming,topnavmarketplace,hideaccountswitcher,hidepagestopnav,tagsuggestions,hidesearchpopup,hidesearchtrending,hidefriendreqtopnav,hidemesstopnav,hidenotiftopnav,hidecreatetopnav,watchinglistening,topnavbarlogout,startcallbutt,sharedmemory,yourmemories,hovercards,reactionsimagepack,reactionsimagepackfix,reactionsboost,freezetopnav,cookiespolicy,catphoto,dogphoto,babyphoto,childphoto,memephoto,selfiephoto,couplephoto,foodphoto,drinkphoto,smokingphoto,carphoto,customphotoblocklist,customphotoblocklistfix,imagetagsonhover,seemoreexplore,seemoreshortcuts,squareprofilepics,commentbubbles,textanimations,hideanimatedgifs,showfbpvidplayerlink,lcliftblackvoices,relateddiscussions,donatedfundraiser,reelsvideo,sortfriendfeed,sortfavorites,lcmetaai,rcmetaai,suggestedposts,lcaichats,commentsortnewest,commentsortall';

})(window);
