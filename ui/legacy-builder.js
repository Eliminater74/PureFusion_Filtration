(function(window) {
  'use strict';
  window.PF = window.PF || {};
  var PF = window.PF;

  PF.optionsbox = function(mode) {
    var tinput;
    this.rownum = 1;
    var openallboxes = '<a class="toggleopencloselink" title="Open/Close All" href="" ><span class="fbpclosedlist"></span></a>';
  
    if (typeof mode != 'undefined' && mode == 'extras') {
      this.table = '<table><tr><td>' + openallboxes + '&nbsp;<b>Newsfeed Filters</b>&nbsp;&nbsp;<a title="Help with Extra Posts List" target="_blank" href="https://www.fbpurity.com/extras.htm"><b>?</b></a> </td><td><b>Hide</b></td></tr>';
    } else {
      this.table = "";
    }

  this.addTableHeader = function(title, hint, varname) {
    this.table += '<tbody><tr title=""><td><p style="margin-top:3px;margin-bottom:3px;font-weight:bold"><a id="' + varname + '-menulink' + '"' + ' title="' + hint + '" style="margin-top:2px" href="" onclick=""><span id="' + 'fb' + varname + '" class="fbpclosedlist">' + title + '</span></a></p></td><td></td></tr></tbody><tbody id="' + varname + '" style="display:none">';
    if (PF.leftColHeaderNamesArr) PF.leftColHeaderNamesArr.push(varname);
  };

  this.addTableSubHeader = function(title, hint) {
    this.table += '<tr style="background-color:lightgrey" title="' + hint + '"><td colspan="2"><p style="margin-top:3px;margin-bottom:3px;font-weight:bold">' + title + '</p></td></tr>';
  };

  this.addTableRow = function(title, hint, varname, inputtype) {
    if (inputtype != '')
      tinput = "<input id='" + varname + "' type='" + inputtype + "'/>";
    else
      tinput = "";
    this.table += "<tr title='" + hint + "' style='" + ((this.rownum++ % 2) ? "background-color:#ECEFF5 !important" : "") + "'><td> <label class='fbpoptslabel' for='" + varname + "'>" + title + "</label></td>" + "<td>" + tinput + "</td></tr>";
  };

  this.addTableFooter = function() {
    this.table += "</tbody>";
  };

  this.buildTable = function(endmode) {
    if (typeof endmode == 'undefined')
      return this.table;
    else
      return this.table + '</table>';
  };
};

PF.buildLegacyOptions = function() {
  PF.leftColHeaderNamesArr = [];
  var newoptscolumn = '';
  var v = new PF.optionsbox('extras');

  // Various Options
  v.addTableHeader('Various Post Types', 'Hide Various post types from your newsfeed', 'variousopts');
  v.addTableRow('The Whole Newsfeed', "Completely hide the Newsfeed", "newsfeed", 'checkbox');
  v.addTableRow('Became Friends', 'Hide Became Friends posts', 'becamefriends', 'checkbox');
  v.addTableRow('Watching / Listening to', 'Hide "is watching" / "is listening to" / "playing" posts', 'watchinglistening', 'checkbox');
  v.addTableRow('Changed Location', 'Hide Changed Location Posts', 'checkedin', 'checkbox');
  v.addTableRow('Updated Profile Info', 'Hide Updated Profile Posts', 'updatedprofile', 'checkbox');
  v.addTableRow('Joined a Group', 'Hide Joined Group Posts', 'joinedgroup', 'checkbox');
  v.addTableRow('Products Shown:', 'Hide Posts that have a Products Shown: section', 'productshown', 'checkbox');
  v.addTableRow('Shared a Memory', 'Hide "Shared a Memory" Posts', 'sharedmemory', 'checkbox');
  v.addTableRow('Your Memories', 'Hide "Your Memories on Facebook" posts', 'yourmemories', 'checkbox');
  v.addTableRow('Trending Posts', 'Hide Trending Posts', 'trendingstory', 'checkbox');
  v.addTableRow('Facebook Questions / Polls', 'Hide Facebook Questions / Polls', 'questionsbox', 'checkbox');
  v.addTableRow('Changed Relationship', 'Hide Changed Relationship posts', 'changedrelationship', 'checkbox');
  v.addTableRow('Looking for Recommendations', 'Hide Looking for Recommendations posts', 'recommendations', 'checkbox');
  v.addTableRow('Commented on This', 'Hide "Commented on This" Posts', 'commentedonthis', 'checkbox');
  v.addTableRow('Tagged in This', 'Hide "Tagged in This" Posts', 'taggedthis', 'checkbox');
  v.addTableRow('Liked This', 'Hide "Liked This" Posts', 'likedthis', 'checkbox');
  v.addTableRow('Donated to a Fundraiser', 'Hide "donated to a fundraiser" posts', 'donatedfundraiser', 'checkbox');
  v.addTableRow('Related Discussions', 'Hide "Related Discussions"', 'relateddiscussions', 'checkbox');
  v.addTableFooter();
  newoptscolumn += v.buildTable();

  // Event Options
  v = new PF.optionsbox();
  v.addTableHeader('Event Posts', 'Hide event posts from your newsfeed', 'eventopts');
  v.addTableRow('Upcoming Events', 'Hide Upcoming Events', 'upcomingevents', 'checkbox');
  v.addTableRow('Attending Event', 'Hide Attending Event', 'attendevent', 'checkbox');
  v.addTableRow('Attended Event', 'Hide Attended Event', 'attendedevent', 'checkbox');
  v.addTableRow('Created Event', 'Hide Created Event', 'createdevent', 'checkbox');
  v.addTableRow('Shared Event', 'Hide Shared Events', 'sharedevent', 'checkbox');
  v.addTableFooter();
  newoptscolumn += v.buildTable();

  // Link / Page Options
  v = new PF.optionsbox();
  v.addTableHeader('Link / Page Posts', 'Hide Link / Page Posts from your Newsfeed', 'linkopts');
  v.addTableRow('Liked a Page', 'Hide Friend Liked a Page Posts', 'becamefan', 'checkbox');
  v.addTableRow('Shared a Page', 'Hide Friend Shared a Page Posts', 'sharedpage', 'checkbox');
  v.addTableRow('Liked a Link', 'Hide Friend Liked a Link Posts', 'likedlink', 'checkbox');
  v.addTableRow('Shared a Link', 'Hide Friend Shared a Link Posts', 'postedlink', 'checkbox');
  v.addTableRow('Commented on a Link', 'Hide Friend Commented on a Link Posts', 'commentedlink', 'checkbox');
  v.addTableRow('"Like Page" buttons', 'Hide the "Like Page" buttons', 'likepagebutton', 'checkbox');
  v.addTableFooter();
  newoptscolumn += v.buildTable();

  // Photo Options
  v = new PF.optionsbox();
  v.addTableHeader('Photo Posts', 'Hide photo posts from your newsfeed', 'photoopts');
  v.addTableRow('Hide All Photos', 'Hide All Photo posts', 'hideallphotos', 'checkbox');
  v.addTableRow('Shared Photo', 'Hide Shared Photo posts', 'sharedphoto', 'checkbox');
  v.addTableRow('Updated Profile Picture', 'Hide Updated Profile Picture posts', 'changedprofilepic', 'checkbox');
  v.addTableRow('Uploaded Photo', 'Hide Uploaded Photo posts', 'uploadedphoto', 'checkbox');
  v.addTableRow('3D Photo', 'Hide 3D Photo posts', 'threedphoto', 'checkbox');
  v.addTableRow('Tagged in Photo', 'Hide Tagged in Photo posts', 'taggedphoto', 'checkbox');
  v.addTableRow('Liked Photo', 'Hide Liked Photo posts', 'likedphoto', 'checkbox');
  v.addTableRow('Commented on Photo', 'Hide Commented on Photo posts', 'commentedphoto', 'checkbox');
  v.addTableSubHeader('Image Modifiers', 'Modify the image in some way');
  v.addTableRow('Show Image Classifications on Hover', 'Show AI image classification data', 'imagetagsonhover', 'checkbox');
  v.addTableSubHeader('Hide Images Based on Contents', 'Hide images based on internal AI detection');
  v.addTableRow('Cat Photo', 'Hide photos containing cats', 'catphoto', 'checkbox');
  v.addTableRow('Dog Photo', 'Hide photos containing dogs', 'dogphoto', 'checkbox');
  v.addTableRow('Baby Photo', 'Hide Photos containing babies', 'babyphoto', 'checkbox');
  v.addTableRow('Child Photo', 'Hide Photos containing children', 'childphoto', 'checkbox');
  v.addTableRow('Meme Image', 'Hide Memes / Quotation Images', 'memephoto', 'checkbox');
  v.addTableRow('Smoking Photo', 'Hide photos containing people smoking', 'smokingphoto', 'checkbox');
  v.addTableRow('Selfie Photo', 'Hide "Selfie" photos', 'selfiephoto', 'checkbox');
  v.addTableRow('Happy Couple Photo', 'Hide photos containing happy couples', 'couplephoto', 'checkbox');
  v.addTableRow('Food Photo', 'Hide photos containing food', 'foodphoto', 'checkbox');
  v.addTableRow('Drink Photo', 'Hide photos containing drink', 'drinkphoto', 'checkbox');
  v.addTableRow('Car Photo', 'Hide photos containing cars', 'carphoto', 'checkbox');
  v.addTableSubHeader('Custom List', 'Comma separated list of photo subjects');
  v.addTableRow('<input type="text" id="customphotoblocklist">', 'Custom list', 'customphotoblocklistfix', 'checkbox');
  v.addTableFooter();
  newoptscolumn += v.buildTable();

  // Video Options
  v = new PF.optionsbox();
  v.addTableHeader('Video Posts', 'Hide Video posts from your Newsfeed', 'videoopts');
  v.addTableRow('<a onclick="window.localStorage.turnOffAutoplay=1" target="_blank" href="https://www.facebook.com/settings/?tab=media&setting_id=media_video_auto_play"><b>Click to Disable Autoplay</b></a>', 'Stop videos from playing automatically', 'stopautoplayvideo', '');
  v.addTableRow('Hide All Videos', 'Hide All Video Posts', 'hideallvideos', 'checkbox');
  v.addTableRow('Live Video', 'Hide Live Now Videos', 'livevideo', 'checkbox');
  v.addTableRow('Reels', 'Hide Reels and Short Videos', 'reelsvideo', 'checkbox');
  v.addTableRow('Shared Video', 'Hide Shared Video Posts', 'sharedvideo', 'checkbox');
  v.addTableRow('Uploaded Video', 'Hide Uploaded Video Posts', 'uploadedvideo', 'checkbox');
  v.addTableRow('Tagged in Video', 'Hide Tagged in Video Posts', 'taggedinvideo', 'checkbox');
  v.addTableRow('Liked Video', 'Hide Liked Video Posts', 'likedvideo', 'checkbox');
  v.addTableRow('Commented on Video', 'Hide Commented on Video Posts', 'commentedvideo', 'checkbox');
  v.addTableRow('Youtube / Vimeo Videos', 'Hide Youtube and Vimeo Video Posts', 'youtubevideo', 'checkbox');
  v.addTableFooter();
  newoptscolumn += v.buildTable();

  // Status / Timeline Options
  v = new PF.optionsbox();
  v.addTableHeader('Status / Timeline Posts', 'Hide Status / Timeline posts', 'statusopts');
  v.addTableRow('Shared Status / Post', 'Hide Shared Status posts', 'sharedstatus', 'checkbox');
  v.addTableRow('Liked Status', 'Hide Liked Status Posts', 'likedstatus', 'checkbox');
  v.addTableRow('Commented on Status', 'Hide Commented on Status posts', 'commentedstatus', 'checkbox');
  v.addTableRow('Tagged in Status', 'Hide Tagged in Status Posts', 'taggedstatus', 'checkbox');
  v.addTableRow('Wrote on Timeline', 'Hide "Wrote on Timeline" Posts', 'commentwall', 'checkbox');
  v.addTableFooter();
  newoptscolumn += v.buildTable('complete');

  // Build the "Other Options" HTML string
  var otherOptions = "<table style='padding-top:1px'><tr><td style='font-weight:bold;padding-left:15px' colspan='2'>Other Options</td></tr>";
  
  // Right Column Links section
  otherOptions += '<tr title=""><td colspan="2"><p style="margin-top:3px;margin-bottom:3px;font-weight:bold"><a id="rightcolopts-menulink" style="margin-top:2px" href="#" onclick=""><span id="fbrightcolopts" class="fbpclosedlist">Hide Right Column Links</span></a></p><div id="rightcolopts" style="display:none"><table width="100%"><tr title="Hide the whole right column" style="background-color:lightgrey !important"><td><label class="fbpoptslabel" for="wholerightcolumn">Whole Right Column</td><td><input type="checkbox" id="wholerightcolumn"></td></tr>'+
  '<tr><td><label class="fbpoptslabel" for="rcgamerequests">Game / App Requests</label></td><td><input type="checkbox" id="rcgamerequests"></td></tr><tr><td><label for="rcmarketplace" class="fbpoptslabel">Marketplace</label></td><td><input type="checkbox" id="rcmarketplace"></td></tr><tr><td><label for="rcrecommendedpages" class="fbpoptslabel">Recommended Pages</label></td><td><input type="checkbox" id="rcrecommendedpages"></td></tr><tr><td><label for="rctodaysgames" class="fbpoptslabel">Today\'s Games</label></td><td><input type="checkbox" id="rctodaysgames"></td></tr><tr><td><label for="rcrelatedgroups" class="fbpoptslabel">Suggested Groups</label></td><td><input type="checkbox" id="rcrelatedgroups"></td></tr><tr><td><label for="rcpokes" class="fbpoptslabel">Pokes</label></td><td><input type="checkbox" id="rcpokes"></td></tr><tr><td><label for="rclive" class="fbpoptslabel">Happening Now / Live</label></td><td><input type="checkbox" id="rclive"></td></tr><tr><td><label for="eventsbox" class="fbpoptslabel">Events</label></td><td><input type="checkbox" id="eventsbox"></td></tr><tr><td><label for="rcfriendrequests" class="fbpoptslabel">Friend Requests</label></td><td><input type="checkbox" id="rcfriendrequests"></td></tr><tr><td><label for="rcyourpages" class="fbpoptslabel">Your Pages</label></td><td><input type="checkbox" id="rcyourpages"></td></tr><tr><td><label for="rcbirthdays" class="fbpoptslabel">Birthdays</label></td><td><input type="checkbox" id="rcbirthdays"></td></tr><tr><td><label for="rcwatchlist" class="fbpoptslabel">Watch (Videos)</label></td><td><input type="checkbox" id="rcwatchlist"></td></tr><tr><td><label for="rcsavedlinks" class="fbpoptslabel">Saved Links</label></td><td><input type="checkbox" id="rcsavedlinks"></td></tr><tr><td><label for="rcrelatedvids" class="fbpoptslabel">Related Section</label></td><td><input type="checkbox" id="rcrelatedvids"></td></tr></table></div></td></tr>';

  // Left Column Links section
  otherOptions += '<tr title=""><td colspan="2"><p style="margin-top:3px;margin-bottom:3px;font-weight:bold"><a id="leftcolopts-menulink" style="margin-top:2px" href="#" onclick=""><span id="fbleftcolopts" class="fbpclosedlist">Left Column Links</span></a></p><div id="leftcolopts" style="display:none"><table width="100%">'+
  '<tr><td><label class="fbpoptslabel" for="seemoreexplore">Autoclick "Explore : See More"</label></td><td><input id="seemoreexplore" type="checkbox"></td></tr>'+
  '<tr><td><label class="fbpoptslabel" for="seemoreshortcuts">Autoclick "Shortcuts : See More"</label></td><td><input id="seemoreshortcuts" type="checkbox"></td></tr>'+
  '<tr><td style="text-align:right;font-weight:bold" colspan="2">Hide</td></tr>';

  var hideleftcollinkarr = [
    ['Ads Manager','lcadcenter',''],
    ['Chat with AIs','lcaichats',''],
    ['Blood Donations','lcblood',''],
    ['Browse','lcbrowse',''],
    ['Buy and Sell Groups','lcsalegroups',''],
    ['Business Discovery','lcbusinessdiscovery',''],
    ['Campus','lccampus',''],
    ['Climate Science Center','lcclimatescience',''],
    ['Community Help','lccommunityhelp',''],
    ['Connect Section','lcconnect',''],
    ['Create Section','lccreate',''],
    ['Create Page','lccreatepage',''],
    ['Create Advert','lcadvertmgr',''],
    ['Create Event','lccreateevent',''],
    ['Create a Frame','lccreateframe',''],
    ['Create Group','lccreategroup',''],
    ['Creator Studio','lccreatorstudio',''],
    ['Crisis Response','lcsafetycheck',''],
    ['Digital Collectibles','lcdigitalcollectibles',''],
    ['Discover Groups','lcdiscovergroups',''],
    ['Emotional Health','lcemohealth',''],
    ['Events','lcevents',''],
    ['Explore Feed','lcexplorefeed',''],
    ['Explore Section','lcallapps',''],
    ['Favorites','lcfavorites',''],
    ['Facebook Pay','lcpayments',''],
    ['Find Friends','lcfindfriends',''],
    ['Friends','lcfriends',''],
    ['Fundraisers','lcfundraisers',''],
    ['Gaming','lcappcenter',''],
    ['Games Feed','lcgamesfeed',''],
    ['Gaming Video','lcgamingvideos',''],
    ['Greetings','lcgreetings',''],
    ['Groups','lcallgroups',''],
    ['Insights','lcinsights',''],
    ['Jobs','lcjobs',''],
    ['Lift Black Voices','lcliftblackvoices',''],
    ['Like Pages','lclikepages',''],
    ['Links','lclinks',''],
    ['Live Videos','lclivevideos',''],
    ['Manage Apps','lcdeveloper',''],
    ['Manage Your Groups','lcmanagegroups',''],
    ['Marketplace','lcmarketplace',''],
    ['Memories','lconthisday',''],
    ['Messenger','lcmessages',''],
    ['Messenger Kids','lcmessengerkids',''],
    ['Meta AI','lcmetaai',''],
    ['Meta Quest','lcoculus',''],
    ['Moves','lcmoves',''],
    ['Movies / Films','lcmovies',''],
    ['Music','lcmusic',''],
    ['New Groups','lcfindnewgroups',''],
    ['News','lcnews',''],
    ['Offers','lcoffers',''],
    ['Order Food','lcorderfood',''],
    ['Pages Feed','lcpagesfeed',''],
    ['Pages','lcallpages',''],
    ['Photos','lcphotos',''],
    ['Places Editor','lcplaceseditor',''],
    ['Pokes','lcpokes',''],
    ['Ray-Ban Meta','lcraybans',''],
    ['Reels','lcreels',''],
    ['Recent Ad Activity','lcrecentadactivity',''],
    ['Recommendations','lcrecommendations',''],
    ['Saved','lcsaved',''],
    ['Shops','lcshops',''],
    ['Shortcuts','lcshortcuts',''],
    ['Suggest Edits','lcsuggestedits',''],
    ['Suggested Section','lcsuggested',''],
    ['Town Hall','lctownhall',''],
    ['Voting Information Center','lcvotinginfo',''],
    ['Your Posts','lcyourposts',''],
    ['Your Profile Link','lcprofile',''],
    ['Watch','lcwatch',''],
    ['Weather','lcweather',''],
    ['Welcome','lcwelcome','']
  ];

  for (var i = 0; i < hideleftcollinkarr.length; i++) {
    otherOptions += "<tr><td><label class='fbpoptslabel' for='" + hideleftcollinkarr[i][1] + "'>" + hideleftcollinkarr[i][0] + "</label></td><td><input type='checkbox' id='" + hideleftcollinkarr[i][1] + "'></td></tr>";
  }
  otherOptions += "</table></div></td></tr>";

  // Combine
  newoptscolumn += otherOptions;

  // Timeline Options
  v = new PF.optionsbox();
  v.addTableHeader('Timeline Options', 'Alter the options for Timeline pages', 'timelineopts');
  v.addTableRow('Hide Nagging Questions', 'Hide nagging questions', 'nonags', 'checkbox');
  v.addTableRow('Hide Game + App Posts', 'Hide Games and App Posts', 'tlgamesapps', 'checkbox');
  v.addTableRow('Hide Likes Boxes', 'Hide Likes Boxes', 'tllikesbox', 'checkbox');
  v.addTableRow('Hide Invite Friends', 'Hide Invite Friends', 'tlinvitefriendslikepage', 'checkbox');
  v.addTableFooter();
  newoptscolumn += v.buildTable();

  // Chat Options
  v = new PF.optionsbox();
  v.addTableHeader('Chat Options', 'Choose Your Chat Options', 'chatopts');
  v.addTableRow('Show More Friends', 'Fit more friends into the Chat List', 'condensedchat', 'checkbox');
  v.addTableRow('Hide Meta AI', 'Hide Meta AI at top of contacts', 'rcmetaai', 'checkbox');
  v.addTableRow('Hide Offline Friends', 'Hide Offline Friends', 'offlinefriends', 'checkbox');
  v.addTableRow('Hide Group Chats', 'Hide Group Chats', 'groupconvos', 'checkbox');
  v.addTableRow('Hide Start a Call Button', 'Hide Start Call Button', 'startcallbutt', 'checkbox');
  v.addTableFooter();
  newoptscolumn += v.buildTable();
  
  // Custom Design sections
  newoptscolumn += PF.buildDesignSettingsHTML();

  return newoptscolumn;
};

// Extracted from the complex strings in legacy-script
PF.buildDesignSettingsHTML = function() {
  var html = '<tr><td colspan="2" align="center"><p style="margin-top:3px;margin-bottom:3px;font-weight:bold"><a id="facopts-menulink" href="#" onclick=""><span id="fbfacopts" class="fbpclosedlist">Font, Colour &amp; Design</span></a></p>' +
  '<table id="facopts" style="display:none">' +
  '<tr><td><b>Font Size</b></td><td><b>Set</b></td></tr><tr style="background-color:#ECEFF5 !important"><td><input style="text-align:right;width:40px" id="fontsize" type="number" value="14" min="8" max="60"> px</td><td><input id="fontfix" type="checkbox"></td></tr>' +
  '<tr><td colspan="2"><b>Web Font</b> </td></tr><tr style="background-color:#ECEFF5 !important"><td>[WEBFONT_SELECT] &nbsp;<a id="fontpreview"><i>Preview</i></a></td><td><input id="fbpwebfontfix" type="checkbox"></td></tr>' +
  '<tr><td><b>Installed Font</b></td><td></td></tr><tr style="background-color:#ECEFF5 !important"><td><input style="width:90px" id="fbpfont" value="verdana"></td><td><input id="fbpfontfix" type="checkbox"></td></tr>' +
  '<tr><td><b>Font Colour</b></td><td></td></tr><tr style="background-color:#ECEFF5 !important"><td><input style="width:90px" id="fontcolour" value="#00FF00" type="color"></td><td><input id="fontcolourfix" type="checkbox"></td></tr>' +
  '<tr><td><b>Link Colour</b></td><td></td></tr><tr style="background-color:#ECEFF5 !important"><td><input style="width:90px" id="linkcolour" value="#FF0000" type="color"></td><td><input id="linkcolourfix" type="checkbox"></td></tr>' +
  '<tr><td><b>Background Colour</b></td><td></td></tr><tr style="background-color:#ECEFF5 !important"><td><input style="width:90px" id="fontbgcolour" value="#000000" type="color"></td><td><input id="fontbgcolourfix" type="checkbox"></td></tr>' +
  '<tr><td><b>Background Image</b></td><td></td></tr><tr style="background-color:#ECEFF5 !important"><td><input style="width:98%" id="backgroundimage" value=""></td><td><input id="backgroundimagefix" type="checkbox"></td></tr>' +
  '<tr><td style="background-color:#ECEFF5 !important"><label class="fbpoptslabel" for="stretchbkgimg">Stretch Bkg Image</label></td><td><input id="stretchbkgimg" type="checkbox"></td></tr>' +
  '<tr><td style="background-color:#ECEFF5 !important"><label class="fbpoptslabel" for="transnewsfeed">Transparent Newsfeed</label></td><td><input id="transnewsfeed" type="checkbox"></td></tr>' +
  '<tr><td style="background-color:#ECEFF5 !important"><label class="fbpoptslabel" for="colouredbg">Normalize Colored / Big Fonts</label></td><td><input id="colouredbg" type="checkbox"></td></tr>' +
  '<tr><td style="background-color:#ECEFF5 !important"><label class="fbpoptslabel" for="smileys">Hide Graphical Smileys</label></td><td><input id="smileys" type="checkbox"></td></tr>' +
  '</table></td></tr>';

  // Add Custom Reactions section (Simplified)
  html += '<tr><td colspan="2" align="center"><p style="margin-top:3px;margin-bottom:3px;font-weight:bold"><a id="cropts-menulink" href="#" onclick=""><span id="fbcropts" class="fbpclosedlist">Custom Reactions</span></a></p>' +
  '<table id="cropts" style="display:none"><tr style="background-color:#ECEFF5 !important"><td><label class="fbpoptslabel" for="reactions">Hide Reactions Bar</label></td><td><input id="reactions" type="checkbox"></td></tr></table></td></tr>';

  return html;
};

PF.fbpfirstrunhtml = '<div id="fbpfirstrundiv" style="z-index:400;position:relative;left:200px;top:70px;width:600px;border:solid 3px;margin-left:150px;padding:8px;font-size:14px;font-family:verdana;background:white !important">' +
'<table width="100%"><tr><td style="text-align:right"><img border="0" src="' + chrome.runtime.getURL('purefusion-logo.png') + '" style="max-width:200px"></td><td valign="top" style="text-align:right"><a class="fbpcloselink" href="#" title="Close"><b>X</b></a></td></tr></table>' +
'<br/><div id="firstpara"><p>Hello! Welcome to <b>Purefusion Filtration</b>.</p></div></div>';

})(window);
