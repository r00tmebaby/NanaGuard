/* Scriptlet runtime (template). scripts/update-filters.mjs embeds per-site data and
 * writes rules/<category>-scriptlets.js, which background.js registers in the MAIN
 * world at document_start on the hosts that have scriptlets.
 * Implements the most used uBlock Origin / ABP scriptlets (clean-room). */
(() => {
  "use strict";
  const DATA = {"calls":{"0123movie.fr":[["aopr","AaDetector"],["acs","document.documentElement","break;case $."]],"0gomovies.it":[["aeld","","break;case $."]],"104homestead.com":[["rmnt","script","/__adblocker|html-load/"]],"111movies.com":[["acs","clearTimeout","popundersPerIP"]],"123movies.com":[["aopr","open"],["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."]],"123moviesc.com":[["aopr","mm"],["acs","JSON.parse","break;case $."]],"123moviesme.org":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","parseInt","break;case $."],["aopr","decodeURI"]],"123moviess.com.br":[["acs","JSON.parse","atob"],["aost","document.createElement","inlineScript"]],"1337x.unblockit.es":[["aopr","btoa"],["aopr","open"]],"1direct-cloud.net":[["acs","document.documentElement","break;case $."]],"1direct-cloud.pl":[["acs","document.documentElement","break;case $."]],"1kmovies.de":[["acs","JSON.parse","break;case $."],["aeld","","break;case $."]],"1madrasdub.net":[["aeld","","break;case $."]],"1movierulzhd.pro":[["no-xhr-if","adsbygoogle"]],"1stkissmanga.org":[["acs","Math","break;case $."]],"1stream.it":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","document.documentElement","break;case $."],["acs","setTimeout","admc"],["acs","document.createElement","script"],["nostif","admc"]],"208ownersclub.co.uk":[["rmnt","script","html-load.com"]],"247footballnow.com":[["noeval-if","/chp_?ad/"]],"24bite.com":[["rmnt","script","/__adblocker|html-load/"]],"2the.space":[["noeval-if","/chp_?ad/"]],"3xyaoi.com":[["acs","EventTarget.prototype.addEventListener","delete window"],["noeval-if","adsbygoogle"]],"4thgentacoma.com":[["rmnt","script","html-load.com"]],"5play.app":[["nowoif","_blank"]],"7moviesrulz.net":[["nowoif"],["acs","document.documentElement","break;case $."]],"7starhd.de":[["nowoif"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."],["acs","EventTarget.prototype.addEventListener","delete window"],["acs","String.fromCharCode","/'shift'|break;/"],["aeld","","/_0x|localStorage\\.getItem/"]],"8xmovies.fr":[["nowoif"]],"8xmovies.it":[["nowoif"]],"9xupload.com.br":[["nano-stb"],["acs","parseInt","break;case $."],["aeld","","/_0x|localStorage\\.getItem/"]],"abczdrowie.pl":[["nano-sib","consoleLoaded?clearInterval"]],"abyssplay.pages.dev":[["nowoif","_blank"]],"actvid.pl":[["acs","addEventListener","HTMLAllCollection"]],"adblockeronstape.co.uk":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","navigator","break;case $."],["rmnt","script","/WebAssembly|forceunder/"],["nosiif","adblock"],["nowoif"],["aopr","Adcash"],["nano-stb","counter"]],"adblockeronstape.it":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","navigator","break;case $."],["rmnt","script","/WebAssembly|forceunder/"],["nosiif","adblock"],["nowoif"],["aopr","Adcash"],["nano-stb","counter"]],"adblocktape.de":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","document.documentElement","break;case $."],["rmnt","script","/WebAssembly|forceunder/"],["nosiif","adblock"],["nano-stb","counter"],["nowoif"]],"addictedtovacation.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"adebtfreestressfreelife.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"adsrt.com.br":[["nowoif"],["acs","atob","decodeURIComponent"],["aopw","Fingerprint2"],["aopr","rmVideoPlay"],["set","blurred","false"]],"adultdvdparadise.com":[["aopr","exoNoExternalUI38djdkjDDJsio96"],["nowoif"]],"aegeanews.gr":[["aopr","wpsite_clickable_data"]],"akaihentai.com":[["rmnt","script","popMagic"]],"akihabarahitorigurasiseikatu.com":[["noeval-if","/chp_?ad/"]],"akuebresources.com":[["noeval-if","/chp_?ad/"]],"alexsportss.co.uk":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"aliancapes.ru":[["nostif","nextFunction","2000"]],"allcakeprices.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"allcalidad.com":[["acs","doOnce"],["aeld","","0x"],["aopw","smrtSB"],["set","btoa","null"],["ra","href","#clickfakeplayer"],["aeld","click","popMagic"],["acs","Math","zfgloaded"]],"allcalidad.pl":[["acs","doOnce"],["aeld","","0x"],["aopw","smrtSB"],["set","btoa","null"],["ra","href","#clickfakeplayer"],["aeld","click","popMagic"],["acs","Math","zfgloaded"]],"almanac.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"andreasnotebook.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"anime-torrent.com":[["noeval-if","/chp_?ad/"]],"animefire.es":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"animelek.me":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"animepahe.nl":[["acs","String.fromCharCode","shift"],["aopr","open"],["aopr","PopAds"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","JSON.parse","break;case $."],["no-xhr-if","googlesyndication"]],"animepahe.org":[["acs","String.fromCharCode","shift"],["aopr","open"],["aopr","PopAds"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","JSON.parse","break;case $."],["no-xhr-if","googlesyndication"]],"animeunity.nl":[["acs","EventTarget.prototype.addEventListener","delete window"]],"animevietsub.es":[["rmnt","script","PopupManager"]],"aniwatch.co.uk":[["acs","document.documentElement","break;case $."]],"applefitnessforum.com":[["rmnt","script","html-load.com"]],"ar-atech.blogspot.com":[["aopr","adBlockDetected"]],"arcade.lemonde.fr":[["set","__INITIAL_STATE__.config.theme.ads.isAdBlockerEnabled","false"],["nano-sib","generalTimeLeft","*","0.001"]],"areyouscreening.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"armslocker.com":[["rmnt","script","html-load.com"]],"asianclipdedhd.net":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"asianhdplay.com":[["acs","document.documentElement","break;case $."]],"asianload.com.br":[["acs","Math","break;case $."]],"astyleset.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"basseqwevewcewcewecwcw.xyz":[["nowoif"]],"bdiptv.co.uk":[["aopr","AaDetector"],["nowoif"],["acs","Math","break;case $."]],"beeimg.com":[["nostif","document.cookie","2500"],["nostif","window.open"]],"bellflowerlifestyle.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"belquistwist.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"best18porn.com":[["aopr","exoNoExternalUI38djdkjDDJsio96"]],"bestiefy.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"bestwish.lol":[["nowoif"]],"beurettekeh.com":[["aopr","decodeURI"]],"beyondmeresustenance.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"bhoomtv.it":[["rmnt","script","/adblock/i"]],"big12sports.com":[["set","blockAdBlock","trueFunc"]],"birminghamworld.uk":[["rmnt","script","await eval"]],"blackcitadelrpg.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"blackcunts.org":[["acs","document.querySelectorAll","popMagic"],["acs","onbeforeunload"]],"blackweightlosssuccess.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"bloxyscripts.com":[["noeval-if","/chp_?ad/"]],"bluemediadownload.es":[["aopr","decodeURI"],["aopr","open"],["rmnt","script","FingerprintJS"]],"bluemediastorage.es":[["aopr","decodeURI"],["aopr","open"],["rmnt","script","FingerprintJS"]],"bombuj.fr":[["no-fetch-if","ads"]],"brandeating.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"brmovies.fr":[["aeld","","break;case $."]],"brobokep.org":[["acs","addEventListener","aclib"]],"bunkrr.com.br":[["acs","document.querySelectorAll","popMagic"],["acs","WebAssembly","atob"]],"buyjiocoin.es":[["nowoif"]],"byswiizen.fr":[["noeval-if","/chp_?ad/"]],"canalesportivo.es":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"cancerrehabpt.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"caravaning.de":[["nostif",".call(null)","10"]],"celebretea.com":[["noeval-if","/chp_?ad/"]],"centralboyssp.com.br":[["acs","document.querySelectorAll","popMagic"]],"cgcosplay.org":[["noeval-if","/ads|chp_?ad/"],["acs","b2a","ai_adb"]],"chefjar.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"cigarforums.net":[["rmnt","script","html-load.com"]],"cima-club.co.uk":[["aopr","zfgstorage"]],"classicpornvids.com":[["aopr","document.dispatchEvent"]],"classyclutter.net":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"classyyettrendy.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"clickhole.com":[["set","ga","noopFunc"]],"clk.it":[["nowoif"],["set","blurred","false"]],"cluckclucksew.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"codare.fun":[["acs","document.addEventListener","google_ad_client"]],"code-source.net":[["noeval-if","/chp_?ad/"]],"coldsorescured.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"competitionplus.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"compromath.com":[["no-fetch-if","ads"]],"computercrack.com":[["aeld","","break;case $."],["aopr","open"]],"confessionsofabakingqueen.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"courseleader.net":[["rmnt","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],["aopr","aclib"],["nowoif","!/^\\/|_self|alexsports|nativesurge/"]],"craftyartideas.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"cricstream.es":[["rmnt","script",";}}};break;case $."]],"criticker.com":[["json-prune","bannerad sidebar ti_sidebar"]],"cults3d.com":[["acs","document.createElement","/ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/i"]],"cuse.com":[["set","blockAdBlock","trueFunc"]],"czn.gg":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"daddyhd.org":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["aopr","Adcash"]],"dailypudding.com":[["aopr","Adcash"],["aopr","aclib"]],"daotranslate.fr":[["acs","document.getElementById","deblocker","/^data:text\\/javascript/"]],"databasegdriveplayer.es":[["acs","EventTarget.prototype.addEventListener","delete window"]],"daxfutures.org":[["acs","jQuery","No"]],"dealsfinders.blog":[["no-fetch-if","method:HEAD"],["nostif","show"]],"deepfakeporn.net":[["aopr","open"]],"descarga-animex.ru":[["aopw","adBlockDetected"]],"descargaspcpro.net":[["noeval-if","ads"],["rmnt","script","deblocker"]],"designertrapped.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"dfiles.net":[["acs","decodeURI","decodeURIComponent"]],"diamondfansub.com":[["noeval-if","/chp_?ad/"]],"divxtotal1.nl":[["acs","jQuery","btoa"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"dndsearch.in":[["acs","$","height"]],"doodstream.de":[["rmnt","script","/adblock|popunder|openedPop|WebAssembly|wpadmngr/"],["aopr","__aaZoneid"],["aopw","DoodPop"],["acs","decodeURI","decodeURIComponent"],["nowoif"]],"doooood.com":[["nowoif"]],"dorawatch.net":[["acs","EventTarget.prototype.addEventListener","delete window"]],"downshiftology.com":[["rmnt","script","html-load.com"],["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"dragontea.ink":[["nano-sib","/attachonce == false/","800","0.001"]],"drakerelays.org":[["set","blockAdBlock","trueFunc"]],"dramafren.com":[["noeval-if","/chp_?ad/"]],"dubipc.blogspot.com":[["nostif","displayMessage","2000"]],"dumfriesandgallowaylife.co.uk":[["set","adLight","true"]],"earnbee.xyz":[["aopr","open"]],"easyhomemadelife.com":[["rmnt","script","/__adblocker|html-load/"]],"eazypeazymealz.com":[["rmnt","script","/__adblocker|html-load/"]],"edelwyn.com":[["rmnt","script","/__adblocker|html-load/"]],"eio.io":[["aopr","app_vars.force_disable_adblock"],["set","blurred","false"],["aopr","adBlockDetected"],["no-fetch-if","google"],["acs","JSON.parse","break;case $."]],"elixx.de":[["aopr","AdservingModule"],["aopr","LieDetector"],["aopw","I833"],["json-prune","urls","urls.0"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"embedme.es":[["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."],["acs","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"],["acs","JSON.parse","showTrkURL"],["nowoif"],["noeval-if","/popunder/i"]],"embedrise.com":[["nowoif"]],"emilyaclark.com":[["rmnt","script","/__adblocker|html-load/"]],"empire-anime.pl":[["set","empire.pop","undefined"],["set","empire.direct","undefined"],["set","empire.directHideAds","undefined"],["set","document.hidden","true"],["nano-stb","(!1)","*"],["no-xhr-if","pagead2.googlesyndication.com"],["set","empire.mediaData.advisorMovie","1"],["set","empire.mediaData.advisorSerie","1"]],"empire-stream.co.uk":[["set","empire.pop","undefined"],["set","empire.direct","undefined"],["set","empire.directHideAds","undefined"],["set","document.hidden","true"],["nano-stb","(!1)","*"],["no-xhr-if","pagead2.googlesyndication.com"]],"emugameday.com":[["set","blockAdBlock","trueFunc"]],"entertainingdiva.com":[["rmnt","script","/__adblocker|html-load/"]],"eoreuni.com":[["aopr","adBlockDetected"]],"epicgardening.com":[["rmnt","script","/__adblocker|html-load/"]],"erogarga.com":[["acs","document.querySelectorAll","popMagic"]],"erothots.co":[["nowoif"]],"esportbike.com":[["rmnt","script","html-load.com"]],"ettv.es":[["nowoif"],["aopr","AaDetector"]],"everestowners.com":[["rmnt","script","html-load.com"]],"expatforum.com":[["rmnt","script","html-load.com"]],"extramovies.org":[["rmnt","script",";}}};break;case $."]],"eztv.it":[["nowebrtc"],["rmnt","script","adserverDomain"],["nowoif"],["nostif","adb"]],"f1livegp.es":[["acs","setTimeout","admc"]],"fallbrook247.com":[["aopr","googletag"]],"fapnado.com":[["acs","Math.floor","ExoLoader"]],"fapxl.com":[["acs","document.querySelectorAll","popMagic"]],"faselhd.fr":[["rmnt","script",";}}};break;case $."],["aeld","","break;case $."],["acs","document.documentElement","break;case $."]],"feastandwest.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"fiberglassrv.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"file-upload.com":[["nowoif"],["acs","document.getElementById","undefined"],["aopw","Fingerprint2"],["aopr","start"]],"filmeserialegratis.ru":[["nowoif"]],"filmy4waps.org":[["nowoif"],["rmnt","script","/h=decodeURIComponent|popundersPerIP|window\\.open|\\.createElement/"]],"filmygod13.de":[["nowoif"]],"filmyworlds.it":[["acs","EventTarget.prototype.addEventListener","delete window"]],"filmyzilla.co.uk":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["rmnt","script",";}}};break;case $."],["aeld","","break;case $."]],"findporn.co.uk":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"findporn.it":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"finevids.xxx":[["acs","document.querySelectorAll","popMagic"]],"firestream.pl":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","EventTarget.prototype.addEventListener","delete window"],["rmnt","script","adserverDomain"]],"fishforums.net":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"flightsim.to":[["acs","fetch","status"],["acs","document.getElementById","adsblock"],["nano-sib","timer","1000","0.001"],["no-xhr-if","pub.network"]],"flixrave.me":[["rmnt","script","adserverDomain"],["no-fetch-if","="]],"flvto.com.co":[["nowoif"]],"fmoonembed.co.uk":[["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."]],"fmovie.co.uk":[["acs","Math","zfgloaded"]],"fmovies0.cc":[["nowoif"],["nostif","offsetHeight"],["no-fetch-if","/googlesyndication|googletagservices/"]],"fmoviesfree.fr":[["acs","document.documentElement","break;case $."]],"fmoviesto.it":[["acs","EventTarget.prototype.addEventListener","delete window"]],"focus.de":[["aopr","_sp_.mms.startMsg"],["set","window.__gv_org_tfa","undefined"],["json-prune","enabled","force_disabled"],["nostif",".call(null)"],["rmnt","script","DisplayAcceptableAdIfAdblocked"]],"foodal.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"foragersofhappiness.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"freeload.de":[["acs","Math","break;case $."]],"freepik.com":[["aeld","click","adobeModalTestABenabled"],["set","FEATURE_DISABLE_ADOBE_POPUP_BY_COUNTRY","true"]],"frembed.pl":[["acs","EventTarget.prototype.addEventListener","delete window"],["acs","atob","/popundersPerIP[\\s\\S]*?Date[\\s\\S]*?getElementsByTagName[\\s\\S]*?insertBefore/"]],"frontporchlifemagazine.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"fullreal.fr":[["acs","JSON.parse","break;case $."]],"fxstreet.co.uk":[["rmnt","script","html-load.com"]],"fzmovies.net":[["acs","Math","break;case $."],["rmnt","script","{delete window["],["ra","onclick","[onclick*=\"window.open\"]","stay"],["nosiif","visibility","1000"]],"gamecopyworld.org":[["acs","document.createElement","Tool"]],"gamehub.cam":[["acs","EventTarget.prototype.addEventListener","delete window"],["aeld","click","window.open"]],"gamekult.com":[["aopr","SmartWallSDK"],["nostif","displayCookieWallBanner"]],"games.heraldonline.com":[["set","__INITIAL_STATE__.config.theme.ads.isAdBlockerEnabled","false"],["nano-sib","generalTimeLeft","*","0.001"]],"games.sunherald.com":[["set","__INITIAL_STATE__.config.theme.ads.isAdBlockerEnabled","false"],["nano-sib","generalTimeLeft","*","0.001"]],"games.wordgenius.com":[["set","__INITIAL_STATE__.config.theme.ads.isAdBlockerEnabled","false"],["nano-sib","generalTimeLeft","*","0.001"]],"gaminggorilla.com":[["aopr","history.replaceState"]],"gardenersoasis.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"gardenforindoor.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"gayboyshd.com":[["acs","document.querySelectorAll","popMagic"],["aopr","document.dispatchEvent"]],"gdplayer.net":[["rmnt","script",";}}};break;case $."],["acs","parseInt","break;case $."]],"getmodsapk.org":[["nowoif","_blank"],["nano-sib","download","*","0.02"]],"gingerdivine.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"gobsao8u.com":[["rmnt","script","/h=decodeURIComponent|popundersPerIP|popup|\\.onerror|WebAssembly/i"]],"gogetadoslinks.fr":[["noeval-if","/chp_?ad/"]],"goldendoodleadvice.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"gopornindian.com":[["noeval"],["aopr","Aloader.serve"]],"gostream.pl":[["set","check_adblock","true"]],"grannyfuckxxx.com":[["noeval"],["aopr","Aloader.serve"]],"grazymag.com":[["noeval-if","/chp_?ad/"]],"greatlakes4x4.com":[["rmnt","script","html-load.com"]],"greedygirlgourmet.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"greenvilleonline.com":[["set","gnt.x.uam","undefined","runAt","interactive"]],"grunge.com":[["rmnt","script","`/\"v4ac1eiZr0\"|\"\"\\)\\.split\\(\"","\\)\\[4\\]|(\\.localStorage\\)|JSON\\.parse\\(\\w)\\.getItem\\(|[\"']_aQS0\\w+[\"']|decodeURI\\(decodeURI\\(\"|<a href=\"https:\\/\\/getad%|\"cmp\\.updated\"/`"],["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"guessthemovie.name":[["no-fetch-if","method:/head/i"]],"gunforums.net":[["rmnt","script","html-load.com"]],"halesowennews.co.uk":[["set","adLight","true"]],"hdmoviesfair.ru":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["rmnt","script",";}}};break;case $."],["aeld","","break;case $."]],"hdvid.de":[["aopw","atOptions"],["aost","String.fromCharCode","stackDepth:3"],["aopw","Fingerprint2"],["aopw","smrtSB"],["nowebrtc"]],"hdvid.org":[["aopw","atOptions"],["aost","String.fromCharCode","stackDepth:3"],["aopw","Fingerprint2"],["aopw","smrtSB"],["nowebrtc"]],"heartandsoulhomeschooling.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"hellnaw.co.uk":[["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."],["acs","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"],["acs","JSON.parse","showTrkURL"],["nowoif"],["noeval-if","/popunder/i"]],"hellopharmacist.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"helpnetsecurity.com":[["acs","jQuery","Object"]],"hentaikai.com":[["acs","document.createElement","script.src"],["nowoif"]],"hentaisd.com.br":[["aopr","LieDetector"]],"herefordtimes.com":[["set","adLight","true"]],"hes-goals.ru":[["acs","document.addEventListener","AdBlock"]],"hhesse.de":[["noeval-if","/chp_?ad/"]],"himovies.de":[["nowoif"]],"hindimoviesonline.ru":[["acs","Math","break;case $."]],"historichorizons.com":[["noeval-if","/chp_?ad/"]],"hometheaterreview.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"hornyhill.co.uk":[["acs","document.querySelectorAll","popMagic"],["acs","WebAssembly","atob"],["set","HTMLImageElement.prototype.onerror","undefined"],["nowoif"]],"hummerchat.com":[["rmnt","script","html-load.com"]],"hungryhappens.net":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"hydrax.pl":[["aeld","","_0x"]],"idedroidsafelink.com.br":[["aeld","load","onload"]],"igram.es":[["nano-sib"]],"imgsto.com":[["aopr","CustomEvent"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["aopr","loadTool"]],"incest.co.uk":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"indulgenteats.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"influencersgonewild.com":[["acs","document.querySelectorAll","popMagic"],["aost","Math.round","onload"]],"insidememorial.com":[["noeval-if","/chp_?ad/"]],"ipa-apps.me":[["nano-sib","timer"]],"ipamod.com":[["noeval-if","deblocker"]],"ironysub.com":[["acs","Math","zfgloaded"]],"itavisen.no":[["rmnt","script","()=>eval"]],"ixforums.com":[["rmnt","script","html-load.com"]],"jaguarxeforum.com":[["rmnt","script","html-load.com"]],"jasminemaria.com":[["rmnt","script","`/\"v4ac1eiZr0\"|\"\"\\)\\.split\\(\"","\\)\\[4\\]|(\\.localStorage\\)|JSON\\.parse\\(\\w)\\.getItem\\(|[\"']_aQS0\\w+[\"']|decodeURI\\(decodeURI\\(\"|<a href=\"https:\\/\\/getad%|\"cmp\\.updated\"/`"]],"jav-noni.it":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"jav-noni.pl":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"javbobo.com":[["aopr","ExoLoader.serve"],["aopr","exoNoExternalUI38djdkjDDJsio96"],["rmnt","script","/popMagic|pop1stp/"]],"javdoge.com":[["acs","document.querySelectorAll","popMagic"]],"javpan.net":[["acs","document.querySelectorAll","popMagic"]],"jesseporn.xyz":[["aopr","loadTool"]],"jetanimes.it":[["acs","parseInt","break;case $."],["ra","href","#clickfakeplayer"]],"jnvharidwar.org":[["noeval-if","/chp_?ad/"]],"joinmeinthekitchen.com":[["rmnt","script","/__adblocker|html-load/"]],"joyn.at":[["no-fetch-if","zomap.de"]],"justweather.org":[["rmnt","script","/__adblocker|html-load/"]],"kabeleins.de":[["nostif",".call(null)","10"]],"kawieriders.com":[["rmnt","script","html-load.com"]],"kedoam.com":[["set","google_unique_id","6"]],"kendam.com":[["set","canRunAds","true"]],"kerapoxy.it":[["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."],["nowoif"],["acs","document.querySelectorAll","popMagic"],["acs","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"]],"kerapoxy.pl":[["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."],["nowoif"],["acs","document.querySelectorAll","popMagic"],["acs","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"]],"keroseed.net":[["noeval-if","/chp_?ad/"]],"ketovale.com":[["rmnt","script","/__adblocker|html-load/"]],"kfc.com":[["no-fetch-if","jssdks.mparticle.com"]],"kissasia.cc":[["aeld","","0x"],["aopr","mm"]],"kissasian.nl":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["nowoif"]],"klmanga.com.br":[["acs","document.querySelectorAll","popMagic"],["aeld","","break;case $."],["acs","WebAssembly","atob"],["aopw","__aaZoneid"]],"klrforum.com":[["rmnt","script","html-load.com"]],"kmnt.com":[["set","google_unique_id","6"]],"koyso.es":[["nowoif","!koyso."],["aeld","click","localStorage"]],"l23movies.net":[["acs","JSON.parse","atob"]],"laopiniondemalaga.es":[["set","pr_okvalida","true"],["nostif","sub"]],"laopiniondemurcia.es":[["set","pr_okvalida","true"],["nostif","sub"]],"latesthdmovies.it":[["acs","eval","replace"],["acs","document.createElement","script"]],"lazymanandmoney.com":[["rmnt","script","/__adblocker|html-load/"]],"leaknud.com":[["aopw","afStorage"]],"legiongolife.com":[["rmnt","script","/__adblocker|html-load/"]],"lemino.docomo.ne.jp":[["no-fetch-if","doubleclick.net"]],"libertyvf.pl":[["acs","Math","zfgloaded"]],"lifeloveandsugar.com":[["rmnt","script","/__adblocker|html-load/"]],"lifepathdoc.com":[["rmnt","script","/__adblocker|html-load/"]],"link.get2short.com":[["set","blurred","false"]],"link1s.it":[["aopr","app_vars.force_disable_adblock"],["aopr","open"],["set","blurred","false"]],"linkskat.it":[["acs","Math","break;case $."]],"linkz.fr":[["rmnt","script","{delete window["],["noeval-if","/chp_?ad/"],["nowoif"]],"livestreams.pl":[["nowoif","_blank"]],"lombardiave.com":[["rmnt","script","\"data-sdk\""],["nostif","[native code]","500"]],"lorcanaplayer.com":[["rmnt","script","/__adblocker|html-load/"]],"m-hentai.net":[["aeld","click","popMagic"]],"m1xdrop.com.br":[["acs","EventTarget.prototype.addEventListener","delete window"],["rmnt","script","/h=decodeURIComponent|popundersPerIP|dtnoppu|adserverDomain/"],["nowoif"]],"m4ufree.org":[["nostif","debugger"],["nowebrtc"],["aopr","mm"],["aopr","BetterJsPop"]],"madaboutfood.co":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"mahjongchest.com":[["rmnt","script","html-load.com"]],"makeit-loveit.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"makingthymeforhealth.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"manga1000.ru":[["aeld","","break;case $."],["aopw","document.ready"]],"mangakakalove.com":[["acs","WebAssembly","atob"],["nowoif"]],"mangamanga.de":[["aeld","keydown"],["acs","String.fromCharCode","/btoa|break/"]],"mangasail.co.uk":[["set","adblock","1"]],"manhwas.es":[["acs","document.querySelectorAll","popMagic"]],"masaporn.pl":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"masengwa.com":[["acs","JSON.parse","break;case $."]],"mat6tube.co.uk":[["nano-stb","download","1100"]],"matthewhotelscience.com":[["nowoif"],["set","console.clear","undefined"],["acs","globalThis","break;case"],["acs","WebAssembly","atob"]],"maxicast.co.uk":[["nowoif","_blank"]],"maxisciences.com":[["aopr","_sp_._networkListenerData"],["rmnt","script","()=>eval"]],"mcloud.ru":[["aopr","AaDetector"]],"meanwhileinireland.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"measuringflower.com":[["aopr","__eiPb"]],"megaplayer.bokracdn.run":[["aeld","DOMContentLoaded",".ready"]],"mejortorrents.com":[["nowebrtc"],["aeld","click","popMagic"]],"meong.club":[["nowoif","_blank"]],"mercurynews.com":[["set","CnnXt.Event.fire","noopFunc"]],"mhdsports.com.br":[["acs","document.documentElement","break;case $."],["rmnt","script","deblocker"],["aost","fetch","HTMLDocument"]],"micechat.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"ministryofcurry.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"mixdrop.ru":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["rmnt","script","adserverDomain"],["set","MDCore.adblock","0"],["acs","$","String.fromCharCode"],["nowoif"]],"mjakmama24.pl":[["nostif","removeChild"]],"mkvpapa.fr":[["acs","parseInt","break;case $."]],"mlbbite.net":[["rmnt","script","adserverDomain"]],"mlbstream.es":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","JSON.parse","break;case $."],["acs","parseInt","break;case $."],["aeld","","break;case $."],["acs","Math","break;case $."]],"mma-core.it":[["nostif","displayAdBlockedVideo"],["acs","$","/undefined|displayAdBlockedVideo/"]],"mma-core.pl":[["nostif","displayAdBlockedVideo"],["acs","$","/undefined|displayAdBlockedVideo/"]],"mmsbee.pl":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["aost","Element.prototype.matches","litespeed"]],"mmsmasala27.com":[["acs","document.createElement","l.parentNode.insertBefore(s"],["rmnt","script","function(error)"]],"momdoesreviews.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"momsextube.pro":[["aopr","popit"],["aeld","popstate","noPop"]],"momtastic.com":[["rmnt","script","adblockerDisabled","excludes",",\\\""]],"momzr.com":[["acs","document.querySelectorAll","popMagic"]],"moviehdf.co.uk":[["aopr","popUp"],["nowoif"]],"moviehdf.com":[["aopr","popUp"],["nowoif"]],"moviehdf.pl":[["aopr","popUp"],["nowoif"]],"moviemad.com.br":[["nowoif"]],"movierulzhd.net":[["acs","JSON.parse","break;case $."],["acs","document.getElementById","adsBlocked"],["aost","document.createElement","/(?=^(?!.*(http)))/"]],"movies4u.fr":[["acs","document.documentElement","break;case $."],["acs","EventTarget.prototype.addEventListener","delete window"],["noeval-if","/chp_?ad/"],["nowoif"],["aopr","antiAdBlockerHandler"],["aopw","app_advert"],["href-sanitizer","a[href^=\"https://linkshortify.com/\"][href*=\"url=http\"]","?url"]],"moviesapi.to":[["acs","EventTarget.prototype.addEventListener","delete window"],["acs","addEventListener","HTMLAllCollection"]],"moviesden.org":[["aeld","","break;case $."]],"movieshub.ru":[["acs","String.fromCharCode","/btoa|break/"]],"moviesland.org":[["acs","parseInt","break;case $."],["aopr","__Y"],["aopr","AaDetector"]],"moviesmon.de":[["acs","Math","break;case $."]],"moviesonlinefree.it":[["rmnt","script","_0x"],["nowoif"]],"moviezwap.net":[["acs","document.documentElement","break;case $."],["acs","EventTarget.prototype.addEventListener","delete window"],["nowoif"]],"mp4moviez.com.br":[["rmnt","script",";}}};break;case $."],["nowoif"]],"mrpiracy.org":[["acs","document.getElementById","deleted"],["aopr","LieDetector"],["nowoif"]],"multicanais.co.uk":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","document.documentElement","break;case $."]],"myfoodstory.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"myincrediblerecipes.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"mykoreankitchen.com":[["rmnt","script","html-load.com"],["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"mymp3song.com.br":[["nowoif"]],"mysexgamer.com":[["nostif","/out.php"]],"naasongsfree.com":[["acs","JSON.parse","break;case $."]],"naasongsfree.nl":[["acs","JSON.parse","break;case $."]],"naijanowell.com":[["acs","document.documentElement","break;case $."]],"naijauncut.com":[["acs","document.createElement","l.parentNode.insertBefore(s"]],"ncdnstm.fr":[["aopr","__Y"]],"nemenlake.it":[["nowoif"]],"netxwatch.com.br":[["aopr","__Y"]],"newjerseyhunter.com":[["rmnt","script","html-load.com"]],"newsyou.info":[["rmnt","script","html-load.com"]],"nhlstream.ru":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","JSON.parse","break;case $."],["acs","parseInt","break;case $."],["aeld","","break;case $."],["acs","Math","break;case $."]],"nicematin.com":[["nostif","document.body.style.overflow"]],"nickishomemadecrafts.com":[["rmnt","script","/__adblocker|html-load/"]],"notiziemusica.it":[["aopw","adBlockDetected"]],"nourishingpursuits.com":[["rmnt","script","/__adblocker|html-load/"]],"novostrong.com":[["aopr","AaDetector"]],"nudevista.de":[["acs","document.querySelectorAll","popMagic"]],"nupload.top":[["rmnt","script","wpadmngr.com"]],"nutmegnanny.com":[["rmnt","script","/__adblocker|html-load/"]],"nybass.com":[["rmnt","script","html-load.com"]],"o2tvseries.pl":[["rmnt","script",";}}};break;case $."]],"ogomovies.es":[["acs","document.documentElement","break;case $."]],"onlineporn24.com":[["acs","document.querySelectorAll","popMagic"],["acs","decodeURI","decodeURIComponent"]],"onlinetutorium.com":[["acs","addEventListener","google_ad_client"]],"onlinevideoconverter.de":[["nowoif"],["acs","JSON.parse","break;case $."]],"onlyfullporn.video":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"onmovies.pl":[["aopw","Fingerprint2"]],"onolicioushawaii.com":[["rmnt","script","/__adblocker|html-load/"]],"op-online.de":[["nostif",".call(null)","10"],["rmnt","script","html-load.com"]],"openloadmov.ru":[["nowoif"]],"order-order.com":[["acs","Math.random","bait"]],"organizeyourselfskinny.com":[["rmnt","script","/__adblocker|html-load/"]],"ostreaming.tv":[["acs","JSON.parse","break;case $."]],"osuskins.net":[["no-xhr-if","/googlesyndication|nitropay/"],["nostif","height"],["aopw","uBlockActive"]],"ourzestylife.com":[["rmnt","script","/__adblocker|html-load/"]],"overclock.net":[["rmnt","script","html-load.com"]],"pandamovie.org":[["aopr","exoNoExternalUI38djdkjDDJsio96"],["nowoif"]],"panlasangpinoy.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"pasteboard.co":[["set","nads.createAd","trueFunc"]],"pattyplates.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"pawchive.co.uk":[["acs","document.createElement","no-referrer-when-downgrade"]],"paylaterin.com":[["aost","decodeURIComponent","autoptimize"]],"pdfstandards.net":[["noeval-if","/chp_?ad/"]],"peanutbutterandjulie.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"pelis28.net":[["nowoif"],["ra","href","#clickfakeplayer"],["aost","Math.random","/\\st\\.[a-zA-Z]*\\s/"]],"pelisflix2.net":[["acs","EventTarget.prototype.addEventListener","delete window"]],"pelisflix2.org":[["acs","EventTarget.prototype.addEventListener","delete window"]],"pelispedia.co.uk":[["acs","allclick_Public"],["nano-stb"],["ra","href","a#clickfakeplayer"],["ra","href","#opfk"],["ra","href",".fake_player > [href][target]"]],"pennypinchinmom.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"pensacolafishingforum.com":[["rmnt","script","html-load.com"]],"perfectgirls.net":[["acs","ExoLoader"],["aopw","ads_priv"],["noeval"],["acs","document.querySelectorAll","popMagic"]],"perfectgirls.org":[["acs","ExoLoader"],["aopw","ads_priv"],["noeval"],["acs","document.querySelectorAll","popMagic"]],"perfektdamen.co":[["acs","document.querySelectorAll","popMagic"]],"pharmaceutical-technology.com":[["acs","jQuery","click"]],"pianmanga.pl":[["acs","document.querySelectorAll","popMagic"]],"pigeons.biz":[["rmnt","script","html-load.com"]],"pirate.co.uk":[["aeld","/^(?:click|mousedown)$/","_0x"]],"pixlev.it":[["aopr","console.clear"],["nano-sib","timer"],["nowoif","!/prcf.fiyar|themes|pixsense|.jpg/"]],"planthebestvacation.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"platinmods.fr":[["nano-sib"]],"player-cdn.com":[["aeld","","break;case $."],["set","console.clear","undefined"],["ra","style","#over"],["nowoif","/^/","1"],["aost","HTMLElement.prototype.click","_0x"]],"playhydrax.com":[["set","console.clear","undefined"],["ra","style","#over"],["nowoif","/^/","1"],["set","document.ontouchend","null"],["set","document.onclick","null"],["aost","HTMLElement.prototype.click","_0x"]],"plusupload.fr":[["acs","Math","break;case $."]],"plusupload.it":[["acs","Math","break;case $."]],"pockettactics.com":[["acs","Math.floor","iframeTestTimeMS"],["rmnt","script","()=>eval"]],"pornfay.co.uk":[["nowoif"]],"pornhat.fr":[["aopr","document.dispatchEvent"],["acs","document.querySelectorAll","popMagic"]],"pornktube.es":[["acs","document.querySelectorAll","popMagic"],["aeld","","popMagic"]],"pornohelm.com":[["aeld","getexoloader"],["nostif","appendChild"],["aopr","open"]],"pornomoll.fr":[["nostif","innerText","2000"],["aeld","","_blank"]],"pornoreino.com":[["aopr","ExoLoader"],["aopr","open"],["acs","document.querySelectorAll","popMagic"]],"pornpapa.com":[["aost","$","inlineScript"]],"poscitech.nl":[["rmnt","script",";}}};break;case $."],["acs","parseInt","break;case $."],["aeld","","break;case $."],["nowoif"],["acs","setTimeout","admc"]],"pouvideo.net":[["aopr","jwplayer.vast"],["aopw","adcashMacros"],["aopw","Fingerprent2"],["aopw","Fingerprint2"],["nano-stb","grecaptcha.ready","*"],["nostif","test.remove","100"],["nowoif"],["set","isAdb","false"]],"powvideo.net":[["aopr","jwplayer.vast"],["aopw","adcashMacros"],["aopw","Fingerprent2"],["aopw","Fingerprint2"],["nano-stb","grecaptcha.ready","*"],["nostif","test.remove","100"],["nowoif"],["set","isAdb","false"]],"ppatour.com":[["rmnt","script","()=>eval"]],"prbay.it":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"primandprep.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"prmovies.pl":[["rmnt","script","{delete window["]],"prostoporno.com":[["aopr","ExoLoader.serve"]],"punisoku.blogo.jp":[["acs","url","Math.random"]],"putlocker.fr":[["aopw","open"],["aopw","adcashMacros"],["acs","Math","zfgloaded"],["acs","document.documentElement","break;case $."],["acs","EventTarget.prototype.addEventListener","delete window"],["acs","Math","XMLHttpRequest"]],"putlocker9.net":[["aopw","Fingerprint2"],["acs","JSON.parse","break;case $."]],"putlockertv.it":[["nowoif"]],"queenofmature.com":[["aopr","document.dispatchEvent"]],"querofilmehd.it":[["acs","JSON.parse","break;case $."]],"quoka.de":[["nostif",".call(null)","10"]],"rabbitdogs.net":[["rmnt","script","html-load.com"]],"rackusreads.com":[["set","DHAntiAdBlocker","true"]],"ragnarokscanlation.ru":[["noeval-if","/chp_?ad/"]],"rc51forums.com":[["rmnt","script","html-load.com"]],"read.amazon.nl":[["set","canRunAds","1"],["set","ue_adb_chk","1"]],"readcomiconline.net":[["acs","addEventListener","HTMLAllCollection"],["no-xhr-if","/adskeeper|bidgear|googlesyndication|mgid/"],["aopr","adblockDetector"],["aeld","mousedown","localStorage"]],"readingchronicle.co.uk":[["set","adLight","true"]],"realestateinfoguide.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"recon-forum.com":[["rmnt","script","html-load.com"]],"recording.de":[["nostif",".call(null)","10"]],"redding.com":[["set","gnt.x.uam","undefined","runAt","interactive"]],"redisex.org":[["aopr","__Y"],["aopr","onkeydown"],["aopr","document.onkeydown"],["aopr","document.oncontextmenu"],["aopr","close"]],"remaxhd.co.uk":[["aopr","decodeURI"],["nowoif"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"renoconcrete.ca":[["aeld","load","abDetectorPro"],["no-xhr-if","googlesyndication"]],"riderforums.com":[["rmnt","script","html-load.com"]],"rlxoff.com":[["aeld","DOMContentLoaded","Popunder"]],"rnbxclusive1.com":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"rojadirectatvlive.nl":[["nowoif"]],"rumbunter.com":[["rmnt","script","\"data-sdk\""],["nostif","[native code]","500"]],"s2dfree.de":[["acs","Math","break;case $."]],"s2dfree.org":[["acs","Math","break;case $."]],"s2dfree.to":[["acs","navigator","FingerprintJS"]],"sadisflix.net":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"saint.to":[["acs","document.querySelectorAll","popMagic"]],"samfw.com":[["acs","jQuery","banner"]],"sammibrondo.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"sandrarose.com":[["rmnt","script","`/\"v4ac1eiZr0\"|\"\"\\)\\.split\\(\"","\\)\\[4\\]|(\\.localStorage\\)|JSON\\.parse\\(\\w)\\.getItem\\(|[\"']_aQS0\\w+[\"']|decodeURI\\(decodeURI\\(\"|<a href=\"https:\\/\\/getad%|\"cmp\\.updated\"/`"]],"sandrives.pl":[["nostif","nextFunction","250"]],"sbplay2.com":[["aopr","__Y"],["aopr","mm"]],"scrolller.com":[["no-fetch-if","doubleclick"]],"sctoon.net":[["aopr","alert"]],"send-anywhere.com":[["nano-sib","skipOptions"]],"seriemega.net":[["nowoif"]],"series2watch.com":[["acs","document.documentElement","break;case $."]],"seriesyonkis.de":[["acs","document.querySelectorAll","popMagic"]],"sexdiaryz.com":[["acs","document.createElement","l.parentNode.insertBefore(s"],["acs","decodeURI","decodeURIComponent"]],"sexgay18.com":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","document.querySelectorAll","popMagic"]],"shahed4u.net":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["rmnt","script",";}}};break;case $."]],"shahid4uu.co.uk":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"shemalez.it":[["rmnt","script","/_plBtn|__native_l|_offerwalls/"]],"simple-nourished-living.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"simplemadepretty.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"simplykinder.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"singingdalong.net":[["aeld","load","2000"]],"skymovieshd.co.uk":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","navigator","break;case $."]],"smartwebsolutions.org":[["acs","$",".show"]],"softdroid4u.blogspot.com":[["acs","addEventListener","blocker"]],"softonic.de":[["set-cookie","softonic-r2d2-view-state","1"]],"solarmovies.com.br":[["aeld","","break;case $."]],"solveyourtech.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"son.co.za":[["aopr","googletag"]],"soundpark-club.it":[["acs","$","open"],["acs","document.createElement","script"]],"southpark.pl":[["no-fetch-if","ima3_dai"],["no-fetch-if","dai_iframe"]],"spanishmama.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"spigotunlocked.org":[["nostif","show"]],"sportlerfrage.net":[["rmnt","script","await eval"],["rmnt","script","html-load.com"]],"sports-stream.es":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["aeld","","break;case $."]],"sports24.ru":[["acs","String.fromCharCode","/btoa|break/"]],"sshkit.com":[["no-fetch-if","/adsbygoogle|doubleclick/"]],"stardima.com.br":[["acs","parseInt","break;case $."]],"stardima.fr":[["acs","parseInt","break;case $."]],"statesmanjournal.com":[["set","gnt.x.uam","undefined","runAt","interactive"]],"stocktitan.net":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"streamadblockplus.ru":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","JSON.parse","Promise"],["rmnt","script","/WebAssembly|forceunder/"],["nosiif","adblock"],["nowoif"],["aopr","Adcash"],["nano-stb","counter"]],"streamango.pl":[["acs","Math","zfgloaded"]],"streamango.ru":[["acs","Math","zfgloaded"]],"streamblasters.de":[["acs","EventTarget.prototype.addEventListener","delete window"],["rmnt","script","{delete window["]],"streamcdn.com.br":[["aopr","AaDetector"],["aopr","open"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"streamhd247.ru":[["acs","document.documentElement","break;case $."]],"streaming-community.com.br":[["acs","EventTarget.prototype.addEventListener","delete window"]],"streaming-french.org":[["aeld","","break;case $."]],"streamingworld.co.uk":[["acs","atob","decodeURIComponent"],["aopr","AaDetector"],["aopw","Fingerprint2"],["acs","Math","break;case $."]],"streampiay.com.br":[["nowoif"]],"streamtapeadblockuser.ru":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["rmnt","script","/WebAssembly|forceunder/"],["nosiif","adblock"],["nowoif"],["aopr","Adcash"],["nano-stb","counter"]],"studentofguitar.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"sulleiman.com":[["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."]],"survivedivorce.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"t20cup.ru":[["aeld","","break;case $."]],"t7meel.co.uk":[["acs","parseInt","break;case $."],["aopr","zfgstorage"]],"tabooflix.co.uk":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"tamilarasan.es":[["rmnt","script",";}}};break;case $."],["acs","parseInt","break;case $."]],"tamilfreemp3songs.ru":[["rmnt","script",";}}};break;case $."],["acs","parseInt","break;case $."]],"tamilprinthd.nl":[["rmnt","script",";}}};break;case $."],["acs","parseInt","break;case $."]],"tasteofreality.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"tbib.org":[["aopr","document.dispatchEvent"]],"techtalkcounty.com":[["set-cookie","not-robot","true"]],"telecharger-igli4.nl":[["aopw","adBlockDetected"]],"telerium.ru":[["nostif","KeepOpeningPops","1000"],["nowoif"],["aopr","LieDetector"],["rmnt","script","delete window"]],"teluguflix.it":[["no-xhr-if","googlesyndication"],["rmnt","script","/deblocker|chp_ad/"]],"temp-mail.org":[["set","checkadBlock","noopFunc"]],"tempr.email":[["set","adblock","false"]],"terabox.co.uk":[["set","Object.prototype.isAllAdClose","true"]],"thatballsouttahere.com":[["rmnt","script","\"data-sdk\""],["nostif","[native code]","500"]],"theatretrip.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"theblueclit.com":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"thecut.com":[["aeld","/touchstart|mousedown|click/","latest"]],"thedaddy.pl":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","EventTarget.prototype.addEventListener","delete window"],["rmnt","script","/adserverDomain|\\);break;case /"]],"thedigitaltheater.com":[["noeval-if","/chp_?ad/"]],"thefastlaneforum.com":[["nostif",".show","1000"]],"thefedoralounge.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"thehealthyhoneys.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"themountainkitchen.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"themoviesflix.co.uk":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["nowoif","_blank"]],"thepopularlist.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"theshaderoom.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"thesouthernladycooks.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"thesubaruforums.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"theveglife.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"tiffycooks.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"timesnewsgroup.com.au":[["acs","$","popup"]],"tirexo.nl":[["nowoif"]],"tmail.sys64738.at":[["no-fetch-if","googlesyndication"]],"topflix.com":[["nano-sib"],["nowoif"],["aopr","console.clear"],["acs","parseInt","break;case $."]],"topito.com":[["aopr","document.bridCanRunAds"]],"topshare.in":[["noeval-if","/chp_?ad/"]],"torlock2.org":[["acs","setTimeout","admc"],["nowebrtc"]],"torrentstatus.com":[["aopw","afStorage"],["nowoif"],["aopr","mm"]],"toursetlist.com":[["rmnt","script","ai_adb"]],"trailsportforum.com":[["rmnt","script","html-load.com"]],"trangchu.news":[["rmnt","script","deblocker"],["no-xhr-if","/doubleclick|googlesyndication/"]],"travelingigloo.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"truyenhentaiz.es":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","document.querySelectorAll","popMagic"]],"tubev.sex":[["aopw","displayCache"]],"tunebat.com":[["rmnt","script","html-load.com"]],"tunemovie.fun":[["acs","document.createElement","target.appendChild(s"]],"turbododge.com":[["rmnt","script","html-load.com"]],"tvinfo.de":[["nostif",".call(null)","10"]],"tvtoday.de":[["nosiif","fireEvent","500"],["set","window.__gv_org_tfa","undefined"],["nostif",".call(null)","10"]],"twopurplefigs.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"ucanwatch.it":[["nowoif"]],"underhentai.net":[["nano-sib"],["nowoif","!t.me"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"upi.com":[["aopr","googletag"]],"uploadbuzz.com.br":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"upornia.it":[["acs","adver"],["set","hommy","{}"],["set","hommy.waitUntil","noopFunc"]],"uqload.it":[["rmnt","script",";}}};break;case $."],["aeld","","break;case $."],["acs","EventTarget.prototype.addEventListener","delete window"]],"urlbluemedia.com":[["aopr","decodeURI"],["aopr","open"],["rmnt","script","FingerprintJS"]],"urlbluemedia.it":[["aopr","decodeURI"],["aopr","open"],["rmnt","script","FingerprintJS"]],"usagoals.co.uk":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","JSON.parse","break;case $."],["nowoif"]],"vandymania.com":[["rmnt","script","/__adblocker|html-load/"]],"vegamoviese.pl":[["acs","WebAssembly","atob"],["noeval-if","/chp_?ad/"]],"vegehomecooking.com":[["rmnt","script","/__adblocker|html-load/"]],"vembed.nl":[["nostif","afterOpen"],["nowoif"],["set","PlayerConfig.config.CustomAdSetting","[]"]],"vertigis.com":[["rmnt","script","/aoAdBlockDetected/i"]],"vev.com":[["aeld","/^(?:click|mousedown|mouseup)$/","di()"],["set","console.clear","trueFunc"],["nowoif","/^/","1"]],"vexmoviex.it":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"vgmlinks.es":[["aopr","initPu"]],"vid2faf.pl":[["nowoif"]],"vidembed.pl":[["acs","JSON.parse","break;case $."]],"vidlo.us":[["acs","JSON.parse","break;case $."],["aeld","","_0x"]],"vidlox.es":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","String.fromCharCode","/btoa|break/"],["aost","Math.random","/\\st\\.[a-zA-Z]*\\s/"]],"vidup.com.br":[["set","console.clear","trueFunc"],["nowoif","/^/","1"]],"viduyy.com":[["no-fetch-if","method:/head/i"],["nowoif","_blank"]],"vik1ngfile.site":[["nowoif","_blank"],["acs","atob","self.Math"],["aeld","click","appendChild"],["aopr","aclib"],["rmnt","script","\"+\"","excludes","/self\\.__next|recaptcha|document|window|const|var|let/"],["acs","RegExp.prototype.exec.constructor","\"+\""],["acs","Function.prototype.constructor","\"+\""],["aost","document.addEventListener","anonymous@https"],["aost","Document.prototype.addEventListener.call","anonymous@https"],["set","HTMLElement.prototype.click.call","noopFunc"],["set","HTMLElement.prototype.click.apply","noopFunc"],["set","Element.prototype.closest","falseFunc"],["aeld","click","/document.createElement|window.open/"],["nowoif",".cfd"],["rmnt","script","/\"\\+\"g|\"\\+\"'a|self\\.__next.*?,typeof document|self\\.__next&&|\\|\\|self\\.__next,\\(|\\(\"\\+\"t|'\\+'F|0\\|\\|window|\\}\\)\\(\\),typeof|'\\+'s|this\\['F.*\\('\\+'\"|\\)\\)\"'\\)\\(\\);\\(\\(\\)\\=>|\\('\\+'\"|\\}\\)\\(\\);window\\|\\||\",\"[^\"]+\":(?:\"[^\"]*\"|-?\\d+)(?:,\"[^\"]+\":(?:\"[^\"]*\"|-?\\d+)){2","}\\};/g","excludes","/^self\\.__next_f\\.push/"]],"vikingf1le.us.to":[["aeld","DOMContentLoaded","history.go"],["nowoif","_blank"],["nowoif","zigi_tag_id"],["aopr","atob"]],"vipboxtv.org":[["json-prune","*","*.adserverDomain"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["rmnt","script",";}}};break;case $."],["aeld","","break;case $."],["acs","navigator","FingerprintJS"],["nowoif","//"],["aopr","Adcash"]],"viperclub.org":[["rmnt","script","/__adblocker|html-load/"]],"vkmp3.es":[["acs","JSON.parse","break;case $."]],"vmaxforum.net":[["rmnt","script","/__adblocker|html-load/"]],"voirseries.nl":[["acs","globalThis","break;case"]],"voyeurpornsex.com":[["aopr","popit"],["aeld","popstate","noPop"]],"vsembed.net":[["acs","addEventListener","HTMLAllCollection"]],"vvtplayer.com":[["nowoif"],["set","adblockcheck","false"]],"vweosclub.com":[["rmnt","script","html-load.com"]],"waaaw.it":[["aopr","doSecondPop"],["aopr","BetterJsPop"]],"waaw.it":[["aopr","BetterJsPop"],["set","adblockcheck","false"],["rmnt","script","self == top"],["aopr","doSecondPop"],["nowoif"],["set","arrvast","[]"]],"waaw1.fr":[["aopr","doSecondPop"],["aopr","BetterJsPop"]],"watch.foodnetwork.com":[["json-prune","data.attributes.ssaiInfo.forecastTimeline data.attributes.ssaiInfo.vendorAttributes.nonLinearAds data.attributes.ssaiInfo.vendorAttributes.videoView data.attributes.ssaiInfo.vendorAttributes.breaks.[].ads.[].adMetadata data.attributes.ssaiInfo.vendorAttributes.breaks.[].ads.[].adParameters data.attributes.ssaiInfo.vendorAttributes.breaks.[].timeOffset"]],"watchanime.video":[["nowoif"],["ra","href","[href=\"/bestporn.html\"]"]],"watchcartoonsonline.nl":[["acs","document.createElement","jsc.mgid.com"]],"watchgameofthrones.ru":[["aopr","AaDetector"]],"watchonlinemoviespk.nl":[["acs","document.documentElement","break;case $."],["nowoif"]],"watchtvchh.nl":[["acs","setTimeout","admc"]],"wcnc.com":[["rmnt","script","`/\"v4ac1eiZr0\"|\"\"\\)\\.split\\(\"","\\)\\[4\\]|(\\.localStorage\\)|JSON\\.parse\\(\\w)\\.getItem\\(|[\"']_aQS0\\w+[\"']|decodeURI\\(decodeURI\\(\"|<a href=\"https:\\/\\/getad%|\"cmp\\.updated\"/`"],["rmnt","script","/admiral|\\[\\]\\)\\.push\\(arguments\\)|adblockerDisabled/","excludes","/,\\\\\"|self\\.__next|pageProps/"]],"westmanga.es":[["rmnt","script","open"]],"wetter.fr":[["nostif","(null)","10"]],"whiskeywatch.com":[["rmnt","script","/__adblocker|html-load/"]],"wieistmeineip.nl":[["nostif",".call(null)","10"],["rmnt","script","html-load.com"]],"winsipedia.com":[["rmnt","script","/__adblocker|html-load/"]],"wonderfuldiy.com":[["rmnt","script","/__adblocker|html-load/"]],"wordcookies.info":[["rmnt","script","/__adblocker|html-load/"]],"wordcounter.icu":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"wordcrushanswer.com":[["rmnt","script","/__adblocker|html-load/"]],"workingfromhomeforum.com":[["rmnt","script","html-load.com"]],"world4ufree1.com.br":[["acs","parseInt","break;case $."]],"worldfootprints.com":[["rmnt","script","/__adblocker|html-load/"]],"worshiphousekids.com":[["rmnt","script","[]).push(arguments)","excludes",",\\\""]],"wplink.fr":[["set","blurred","false"]],"x1337x.com.br":[["rmnt","script","adserverDomain"],["nowebrtc"],["nostif","location.href"]],"xclusivejams.ru":[["aopr","decodeURI"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"xhamster19.com":[["set-cookie","ts_popunder","true","","reload","1"],["aeld","click","[native code]","elements",".main-wrap"],["acs","document.createElement","window.ts"],["rmnt","script","bannerRight"],["remove-cookie","video_view_count"]],"xhamster19.fr":[["set-cookie","ts_popunder","true","","reload","1"],["aeld","click","[native code]","elements",".main-wrap"],["acs","document.createElement","window.ts"],["rmnt","script","bannerRight"],["remove-cookie","video_view_count"]],"xhamster2.fr":[["set-cookie","ts_popunder","true","","reload","1"],["aeld","click","[native code]","elements",".main-wrap"],["acs","document.createElement","window.ts"],["rmnt","script","bannerRight"],["remove-cookie","video_view_count"]],"xhamster42.co.uk":[["set-cookie","ts_popunder","true","","reload","1"],["aeld","click","[native code]","elements",".main-wrap"],["acs","document.createElement","window.ts"],["rmnt","script","bannerRight"],["remove-cookie","video_view_count"]],"xhamster46.co.uk":[["set-cookie","ts_popunder","true","","reload","1"],["aeld","click","[native code]","elements",".main-wrap"],["acs","document.createElement","window.ts"],["rmnt","script","bannerRight"],["remove-cookie","video_view_count"]],"xhamster46.com":[["set-cookie","ts_popunder","true","","reload","1"],["aeld","click","[native code]","elements",".main-wrap"],["acs","document.createElement","window.ts"],["rmnt","script","bannerRight"],["remove-cookie","video_view_count"]],"xmovies.pl":[["acs","Math","break;case $."]],"xvideos.pl":[["aeld","DOMContentLoaded","/dyn\\.ads|loadAdsDelayed|\\bf\\(\\)/"],["set","xv.sda.pp.init","noopFunc"],["set","xv.conf.dyn.ads","undefined"],["set","xv.conf.dyn.excld","undefined"],["rmnt","script","html5player.enableVideoPreRollAds"]],"xxnx.it":[["aopr","exoJsPop101"]],"xxxindianporn.it":[["aopr","exoJsPop101"]],"xxxmovies.fr":[["aopr","popit"],["aeld","popstate","noPop"]],"xxxvideohd.net":[["aeld","click","popMagic"]],"yariscrossclub.com":[["rmnt","script","html-load.com"]],"yjiur.xyz":[["noeval-if","/chp_?ad/"],["nano-stb","/.?/","*","0.001"],["nano-sib","/.?/","*","0.001"]],"ymovies.it":[["acs","Math","break;case $."]],"youngbelle.net":[["acs","document.querySelectorAll","popMagic"]],"youtubedownloader.pl":[["nowoif"]],"ytmp3.pl":[["nowoif"]],"zimmysnook.ca":[["rmnt","script","/__adblocker|html-load/"]],"zitss.xyz":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"zona-leros.com":[["nostif","Adb"]],"zyromod.com":[["noeval-if","/chp_?ad/"]]},"off":{"uii.io":["[\"noeval\"]"],"vr.pornhat.com":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.net":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.org":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.de":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.fr":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.es":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.it":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.nl":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.co.uk":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.pl":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.ru":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.com.br":["[\"aopr\",\"document.dispatchEvent\"]"],"vidsrc.com":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.net":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.org":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.de":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.fr":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.es":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.it":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.nl":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.co.uk":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.pl":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.ru":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.com.br":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"titulky.com":["[\"set\",\"xmxalr\",\"\"]"],"idnes.cz":["[\"acs\",\"HTMLIFrameElement.prototype.contentWindow\"]"],"money.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]","[\"set\",\"Object.prototype.rekids\",\"undefined\"]","[\"set\",\"Object.prototype.gafSlot\",\"undefined\"]","[\"set\",\"Object.prototype.advViewability\",\"undefined\"]"],"kobieta.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"gadzetomania.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"fotoblogia.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"komorkomania.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"wiadomosci.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"tech.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"dom.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"facet.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"film.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"finanse.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"gry.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"gwiazdy.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"ksiazki.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"kuchnia.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"moto.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"opinie.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"pogoda.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"teleshow.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"turystyka.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"wideo.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"wawalove.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"autokult.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"horoskop.wp.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]"],"tv.wp.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]"],"twojeip.wp.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]"],"sportowefakty.wp.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]","[\"set\",\"Object.prototype.loadBunch\",\"noopFunc\"]","[\"aopr\",\"Object.prototype.bodyCode\"]"],"fitness.wp.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]"],"wp.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]","[\"aopr\",\"WP.inline\"]","[\"nostif\",\"/getComputedStyle[\\\\s\\\\S]*?style\\\\.display=\\\"none\\\"[\\\\s\\\\S]*?styleBlocked[\\\\s\\\\S]*?detected/\"]"],"www.wp.pl":["[\"aopr\",\"__headpayload\"]","[\"aost\",\"WP\",\"r https\"]","[\"set\",\"WP.gaf.loadBunch\",\"noopFunc\"]"],"filmweb.pl":["[\"acs\",\"decodeURIComponent\",\"newAdblockBoardDisplayed\"]"],"linkneverdie.net":["[\"nostif\",\"t\"]"],"dziennik.pl":["[\"acs\",\"parseInt\",\"adblock\"]"],"gunauc.net":["[\"no-fetch-if\",\"pagead2.googlesyndication.com\"]"],"daddylive.link":["[\"aopr\",\"require\"]"],"player.pl":["[\"json-prune\",\"movie.advertising.ad_server\"]"],"jobzhub.store":["[\"nano-sib\",\"tid\",\"*\",\"0.02\"]"],"fitdynamos.com":["[\"nano-sib\",\"tid\",\"*\",\"0.02\"]"],"labgame.io":["[\"nano-sib\",\"tid\",\"*\",\"0.02\"]"],"sayphotobooth.com":["[\"nano-sib\",\"tp-time\",\"*\",\"0.001\"]"],"intercelestial.com":["[\"nano-stb\",\"\",\"*\",\"0.1\"]"],"aii.sh":["[\"no-fetch-if\",\"googlesyndication\"]","[\"set\",\"blurred\",\"false\"]","[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"lnbzi.com":["[\"no-fetch-if\",\"googlesyndication\"]","[\"set\",\"blurred\",\"false\"]","[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"clksz.com":["[\"no-fetch-if\",\"googlesyndication\"]","[\"set\",\"blurred\",\"false\"]","[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"tpi.li":["[\"no-fetch-if\",\"googlesyndication\"]","[\"set\",\"blurred\",\"false\"]","[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"oii.la":["[\"no-fetch-if\",\"googlesyndication\"]","[\"set\",\"blurred\",\"false\"]","[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"srnky.com":["[\"no-fetch-if\",\"googlesyndication\"]","[\"set\",\"blurred\",\"false\"]","[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"dziennikbaltycki.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"dzienniklodzki.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"dziennikpolski24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"dziennikzachodni.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"echodnia.eu":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"expressbydgoski.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"expressilustrowany.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gazetakrakowska.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gazetalubuska.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gazetawroclawska.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gk24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gloswielkopolski.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gol24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gp24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gra.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gs24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"kurierlubelski.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"motofakty.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"naszemiasto.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"nowiny24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"nowosci.com.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"nto.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"polskatimes.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"pomorska.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"poranny.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"sportowy24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"strefaagro.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"strefabiznesu.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"stronakobiet.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"telemagazyn.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"to.com.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"wspolczesna.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"abczdrowie.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]"],"job.mt.de":["[\"nostif\",\".call(null)\",\"10\"]"],"job.nw.de":["[\"nostif\",\".call(null)\",\"10\"]"],"uqload.co":["[\"acs\",\"document.createElement\",\"break;case $.\"]"],"yandex.com":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.net":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.org":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.de":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.fr":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.es":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.it":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.nl":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.co.uk":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.pl":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.ru":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.com.br":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"]}};
  if (!DATA) return;

  /* ---------- pick calls for this host ---------- */
  const host = location.hostname.replace(/^www\./, "");
  const parts = host.split(".");
  const chain = [host];
  for (let i = 1; i < parts.length - 1; i++) chain.push(parts.slice(i).join("."));
  const off = new Set();
  for (const d of chain) for (const o of DATA.off[d] || []) off.add(o);
  if (off.has("*")) return;
  const calls = [];
  const seen = new Set();
  for (const d of chain) {
    for (const c of DATA.calls[d] || []) {
      const k = JSON.stringify(c);
      if (!seen.has(k) && !off.has(k)) { seen.add(k); calls.push(c); }
    }
  }
  if (!calls.length) return;

  /* ---------- helpers ---------- */
  const MAGIC = "blk" + Math.random().toString(36).slice(2, 9);
  const noop = () => {};
  const toRegex = (s, flags = "") => {
    if (s === undefined || s === null || s === "" || s === "*") return /^/;
    const m = /^\/(.+)\/([gimsuy]*)$/.exec(s);
    if (m) { try { return new RegExp(m[1], m[2] || flags); } catch { return /^\b$/; } }
    return new RegExp(String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), flags);
  };
  /** needle with optional leading "!" negation → (text) => boolean */
  const matcher = (needle) => {
    if (!needle) return () => true;
    const neg = needle.startsWith("!");
    const re = toRegex(neg ? needle.slice(1) : needle);
    return (text) => re.test(String(text)) !== neg;
  };
  const fnText = (fn) => { try { return typeof fn === "function" ? Function.prototype.toString.call(fn) : String(fn); } catch { return ""; } };

  const natives = new WeakMap();
  const nativeToString = Function.prototype.toString;
  const toStringProxy = function toString() { return nativeToString.call(natives.get(this) || this); };
  natives.set(toStringProxy, nativeToString);
  try { Object.defineProperty(Function.prototype, "toString", { value: toStringProxy, writable: true, configurable: true }); } catch { /* ignore */ }
  const wrap = (obj, key, factory) => {
    if (!obj || typeof obj[key] !== "function") return;
    const orig = obj[key];
    const fn = factory(orig);
    natives.set(fn, orig);
    try { Object.defineProperty(obj, key, { value: fn, writable: true, configurable: true }); } catch { obj[key] = fn; }
  };

  // Swallow errors thrown by abort-* scriptlets so the page console stays clean.
  window.addEventListener("error", (e) => {
    if (String(e.message).includes(MAGIC)) e.preventDefault();
  }, true);

  const parseValue = (raw) => {
    const map = {
      undefined: undefined, false: false, true: true, null: null,
      noopFunc: () => {}, trueFunc: () => true, falseFunc: () => false,
      throwFunc: () => { throw new Error(MAGIC); },
      emptyObj: {}, emptyArr: [], emptyStr: "", "''": "", '""': "", "[]": [], "{}": {},
      yes: "yes", no: "no", "-1": -1, NaN: NaN, Infinity: Infinity,
    };
    if (raw in map) return { ok: true, v: map[raw] };
    if (/^-?\d+(\.\d+)?$/.test(raw) && Math.abs(Number(raw)) <= 0x7fff) return { ok: true, v: Number(raw) };
    if (raw === "noopCallbackFunc") return { ok: true, v: () => noop };
    return { ok: false };
  };

  /** Installs `handler` on the last property of a dotted chain, even before the chain exists. */
  function trapChain(chain, handler, owner = window) {
    const dot = chain.indexOf(".");
    if (dot === -1) { handler(owner, chain); return; }
    const prop = chain.slice(0, dot);
    const rest = chain.slice(dot + 1);
    let v = owner[prop];
    if (v !== undefined && v !== null && (typeof v === "object" || typeof v === "function")) {
      trapChain(rest, handler, v);
      return;
    }
    const d = Object.getOwnPropertyDescriptor(owner, prop);
    if (d && !d.configurable) return;
    try {
      Object.defineProperty(owner, prop, {
        configurable: true,
        get: () => v,
        set: (a) => {
          v = a;
          if (a !== null && (typeof a === "object" || typeof a === "function")) trapChain(rest, handler, a);
        },
      });
    } catch { /* ignore */ }
  }
  const defineSafe = (owner, prop, desc) => {
    const d = Object.getOwnPropertyDescriptor(owner, prop);
    if (d && !d.configurable) return;
    try { Object.defineProperty(owner, prop, { configurable: true, ...desc }); } catch { /* ignore */ }
  };
  const whenReady = (fn) => {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  };
  const observe = (fn) => {
    fn();
    let t = 0;
    const mo = new MutationObserver(() => { if (!t) t = setTimeout(() => { t = 0; fn(); }, 50); });
    const start = () => mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
    if (document.documentElement) start(); else whenReady(start);
  };

  /* JSON pruning: paths like "a.b", "a.[].c", "[].x" */
  function prunePath(obj, segs) {
    if (!obj || typeof obj !== "object") return false;
    const [head, ...rest] = segs;
    if (head === "[]" || head === "*") {
      let hit = false;
      for (const k of Object.keys(obj)) hit = (rest.length ? prunePath(obj[k], rest) : (delete obj[k], true)) || hit;
      return hit;
    }
    if (!(head in obj)) return false;
    if (!rest.length) { delete obj[head]; return true; }
    return prunePath(obj[head], rest);
  }
  function hasPath(obj, segs) {
    if (!obj || typeof obj !== "object") return false;
    const [head, ...rest] = segs;
    if (head === "[]" || head === "*") return Object.keys(obj).some((k) => (rest.length ? hasPath(obj[k], rest) : true));
    if (!(head in obj)) return false;
    return rest.length ? hasPath(obj[head], rest) : true;
  }
  const splitPath = (p) => p.replace(/\.\[\]/g, ".[]").split(".").filter(Boolean);
  function pruner(rawPrune, rawNeedles) {
    const prune = String(rawPrune || "").split(/\s+/).filter(Boolean).map(splitPath);
    const needles = String(rawNeedles || "").split(/\s+/).filter(Boolean).map(splitPath);
    return (obj) => {
      if (!prune.length || !obj || typeof obj !== "object") return obj;
      if (needles.length && !needles.every((n) => hasPath(obj, n))) return obj;
      for (const p of prune) prunePath(obj, p);
      return obj;
    };
  }

  /* ---------- scriptlets ---------- */
  const S = {
    set(chain, raw) {
      if (!chain) return;
      const p = parseValue(raw);
      if (!p.ok) return;
      trapChain(chain, (owner, prop) => defineSafe(owner, prop, { get: () => p.v, set: noop }));
    },
    aopr(chain) {
      if (!chain) return;
      trapChain(chain, (owner, prop) => defineSafe(owner, prop, {
        get() { throw new ReferenceError(MAGIC); }, set: noop,
      }));
    },
    aopw(chain) {
      if (!chain) return;
      trapChain(chain, (owner, prop) => {
        let v = owner[prop];
        defineSafe(owner, prop, { get: () => v, set() { throw new ReferenceError(MAGIC); } });
      });
    },
    acs(chain, needle, context) {
      if (!chain) return;
      const test = matcher(needle);
      const ctx = context ? toRegex(context) : null;
      trapChain(chain, (owner, prop) => {
        let v = owner[prop];
        const check = () => {
          const s = document.currentScript;
          if (!s) return;
          const text = s.src ? s.src + "\n" + s.textContent : s.textContent;
          if (ctx && !ctx.test(text)) return;
          if (test(text)) throw new ReferenceError(MAGIC);
        };
        defineSafe(owner, prop, { get() { check(); return v; }, set(a) { check(); v = a; } });
      });
    },
    aost(chain, needle) {
      if (!chain) return;
      const test = matcher(needle);
      trapChain(chain, (owner, prop) => {
        let v = owner[prop];
        const check = () => { if (test(new Error().stack || "")) throw new ReferenceError(MAGIC); };
        defineSafe(owner, prop, { get() { check(); return v; }, set(a) { check(); v = a; } });
      });
    },
    aeld(type, needle) {
      const typeRe = matcher(type);
      const test = matcher(needle);
      wrap(EventTarget.prototype, "addEventListener", (orig) => function addEventListener(t, fn) {
        if (typeRe(t) && test(fnText(fn && fn.handleEvent ? fn.handleEvent : fn))) return undefined;
        return orig.apply(this, arguments);
      });
    },
    nostif(needle, delay) { timerDefuser("setTimeout", needle, delay); },
    nosiif(needle, delay) { timerDefuser("setInterval", needle, delay); },
    "nano-stb"(needle, delay, boost) { timerBooster("setTimeout", needle, delay, boost); },
    "nano-sib"(needle, delay, boost) { timerBooster("setInterval", needle, delay, boost); },
    nowoif(needle) {
      const test = matcher(needle);
      wrap(window, "open", (orig) => function open(url) {
        if (!test(url || "")) return orig.apply(this, arguments);
        const fake = { closed: false, close() { this.closed = true; }, focus: noop, blur: noop, postMessage: noop,
          document: { write: noop, writeln: noop, close: noop, open: noop }, location: { href: String(url || "") } };
        return fake;
      });
    },
    "no-fetch-if"(props, response) {
      const tests = propTests(props);
      wrap(window, "fetch", (orig) => function fetch(input, init) {
        const details = {
          url: typeof input === "string" ? input : (input && input.url) || String(input),
          method: (init && init.method) || (input && input.method) || "GET",
          body: init && typeof init.body === "string" ? init.body : "",
        };
        if (!tests(details)) return orig.apply(this, arguments);
        const body = response === "emptyArr" ? "[]" : response === "emptyObj" ? "{}" : "";
        return Promise.resolve(new Response(body, { status: 200, statusText: "OK" }));
      });
    },
    "no-xhr-if"(props) {
      const tests = propTests(props);
      const XHR = XMLHttpRequest.prototype;
      const blocked = new WeakSet();
      wrap(XHR, "open", (orig) => function open(method, url) {
        if (tests({ url: String(url), method: String(method) })) blocked.add(this); else blocked.delete(this);
        return orig.apply(this, arguments);
      });
      wrap(XHR, "send", (orig) => function send() {
        if (!blocked.has(this)) return orig.apply(this, arguments);
        const xhr = this;
        for (const [k, v] of [["readyState", 4], ["status", 200], ["statusText", "OK"], ["response", ""], ["responseText", ""]]) {
          defineSafe(xhr, k, { value: v });
        }
        setTimeout(() => {
          for (const t of ["readystatechange", "load", "loadend"]) xhr.dispatchEvent(new Event(t));
        }, 1);
        return undefined;
      });
    },
    "json-prune"(rawPrune, rawNeedles) {
      const prune = pruner(rawPrune, rawNeedles);
      wrap(JSON, "parse", (orig) => function parse() { return prune(orig.apply(this, arguments)); });
      wrap(Response.prototype, "json", (orig) => function json() { return orig.apply(this, arguments).then(prune); });
    },
    ra(attrs, selector) {
      const list = String(attrs || "").split(/\s*\|\s*/).filter(Boolean);
      if (!list.length) return;
      const sel = selector || list.map((a) => `[${CSS.escape(a)}]`).join(",");
      observe(() => {
        try { for (const el of document.querySelectorAll(sel)) for (const a of list) el.removeAttribute(a); } catch { /* bad selector */ }
      });
    },
    rc(classes, selector) {
      const list = String(classes || "").split(/\s*\|\s*/).filter(Boolean);
      if (!list.length) return;
      const sel = selector || list.map((c) => "." + CSS.escape(c)).join(",");
      observe(() => {
        try { for (const el of document.querySelectorAll(sel)) el.classList.remove(...list); } catch { /* bad selector */ }
      });
    },
    "set-attr"(selector, attr, value = "") {
      if (!selector || !attr || /^on/i.test(attr)) return;
      if (!/^(?:\d+|true|false|)$/.test(value) && !/^\[.+\]$/.test(value)) return;
      observe(() => {
        try {
          for (const el of document.querySelectorAll(selector)) {
            const v = /^\[.+\]$/.test(value) ? el.getAttribute(value.slice(1, -1)) || "" : value;
            if (el.getAttribute(attr) !== v) el.setAttribute(attr, v);
          }
        } catch { /* ignore */ }
      });
    },
    rmnt(nodeName, needle) {
      if (!nodeName) return;
      const name = nodeName.toUpperCase();
      const test = matcher(needle);
      const check = (n) => {
        if (n.nodeName === name && test(n.textContent || "")) n.remove();
      };
      const mo = new MutationObserver((muts) => {
        for (const m of muts) for (const n of m.addedNodes) check(n);
      });
      const start = () => mo.observe(document.documentElement, { childList: true, subtree: true });
      if (document.documentElement) start(); else whenReady(start);
      whenReady(() => {
        const it = document.createNodeIterator(document.documentElement, NodeFilter.SHOW_ALL);
        for (let n = it.nextNode(); n; n = it.nextNode()) check(n);
      });
    },
    "set-local-storage-item"(key, value) { setStorage(localStorage, key, value); },
    "set-session-storage-item"(key, value) { setStorage(sessionStorage, key, value); },
    "set-cookie"(name, value, path = "/") {
      const allowed = /^(?:true|false|yes|no|y|n|on|off|ok|accept|accepted|reject|rejected|allow|allowed|deny|denied|necessary|required|hide|hidden|dismiss|dismissed|essential|nonessential|-?\d{1,5}|)$/i;
      if (!name || !allowed.test(value)) return;
      const cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;
      if (!document.cookie.split(/;\s*/).includes(cookie)) {
        document.cookie = `${cookie}; path=${path === "none" ? "/" : path}; max-age=31536000`;
      }
    },
    "remove-cookie"(needle) {
      const test = matcher(needle);
      const remove = () => {
        for (const c of document.cookie.split(";")) {
          const name = c.split("=")[0].trim();
          if (!name || !test(name)) continue;
          for (const domain of ["", location.hostname, "." + location.hostname.split(".").slice(-2).join(".")]) {
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? "; domain=" + domain : ""}`;
          }
        }
      };
      remove();
      window.addEventListener("beforeunload", remove);
      document.addEventListener("visibilitychange", remove);
    },
    noeval() { wrap(window, "eval", () => function () { return undefined; }); },
    "noeval-if"(needle) {
      const test = matcher(needle);
      wrap(window, "eval", (orig) => function (code) { return test(code) ? undefined : orig.apply(this, arguments); });
    },
    nowebrtc() {
      for (const k of ["RTCPeerConnection", "webkitRTCPeerConnection"]) {
        if (!window[k]) continue;
        const Fake = function () {
          return { close: noop, createDataChannel: () => ({}), createOffer: () => Promise.resolve({}),
            setLocalDescription: () => Promise.resolve(), addEventListener: noop, removeEventListener: noop };
        };
        natives.set(Fake, window[k]);
        window[k] = Fake;
      }
    },
    nofab() {
      const Fab = function () {};
      Fab.prototype = { check: noop, clearEvent: noop, emitEvent: noop, on() { return this; }, onDetected() { return this; },
        onNotDetected(fn) { if (typeof fn === "function") fn(); return this; }, setOption: noop };
      for (const k of ["FuckAdBlock", "BlockAdBlock", "SniffAdBlock"]) defineSafe(window, k, { value: Fab });
      for (const k of ["fuckAdBlock", "blockAdBlock", "sniffAdBlock"]) defineSafe(window, k, { value: new Fab() });
    },
    "popads-dummy"() {
      for (const k of ["PopAds", "popns"]) defineSafe(window, k, { get() { throw new ReferenceError(MAGIC); }, set: noop });
    },
    "href-sanitizer"(selector, source = "text") {
      if (!selector) return;
      const valid = (u) => { try { const x = new URL(u, location.href); return /^https?:$/.test(x.protocol) ? x.href : ""; } catch { return ""; } };
      observe(() => {
        try {
          for (const a of document.querySelectorAll(selector)) {
            let target = "";
            if (source === "text") target = valid(a.textContent.trim());
            else if (/^\[.+\]$/.test(source)) target = valid(a.getAttribute(source.slice(1, -1)) || "");
            else if (source.startsWith("?")) {
              try { target = valid(new URL(a.href).searchParams.get(source.slice(1)) || ""); } catch { /* ignore */ }
            }
            if (target && a.href !== target) a.href = target;
          }
        } catch { /* ignore */ }
      });
    },
  };

  function timerDefuser(kind, needle, delay) {
    const test = matcher(needle);
    let delayTest = () => true;
    if (delay) {
      const neg = delay.startsWith("!");
      const n = Number(neg ? delay.slice(1) : delay);
      if (!Number.isNaN(n)) delayTest = (d) => (Number(d) === n) !== neg;
    }
    wrap(window, kind, (orig) => function (fn, d) {
      if (test(fnText(fn)) && delayTest(d)) return orig.call(this, noop, d);
      return orig.apply(this, arguments);
    });
  }
  function timerBooster(kind, needle, delay = "1000", boost = "0.05") {
    const test = matcher(needle);
    const target = delay === "*" ? null : Number(delay);
    let factor = Number(boost);
    if (!(factor >= 0.001 && factor <= 50)) factor = 0.05;
    wrap(window, kind, (orig) => function (fn, d) {
      if ((target === null || Number(d) === target) && test(fnText(fn))) {
        const args = Array.from(arguments);
        args[1] = Number(d) * factor;
        return orig.apply(this, args);
      }
      return orig.apply(this, arguments);
    });
  }
  function propTests(props) {
    const s = String(props || "").trim();
    if (!s || s === "*") return () => true;
    const pairs = [];
    for (const token of s.split(/\s+/)) {
      const m = /^(url|method|body|mode|headers|credentials|cache|redirect|referrer|integrity):(.*)$/.exec(token);
      if (m) pairs.push([m[1], matcher(m[2])]);
      else pairs.push(["url", matcher(token)]);
    }
    return (details) => pairs.every(([k, t]) => t(details[k] === undefined ? "" : details[k]));
  }
  function setStorage(store, key, value) {
    if (!key) return;
    try {
      if (value === "$remove$") { store.removeItem(key); return; }
      const allowed = { undefined: "undefined", false: "false", true: "true", null: "null", emptyArr: "[]", emptyObj: "{}", "": "",
        yes: "yes", no: "no", on: "on", off: "off", accept: "accept", accepted: "accepted", reject: "reject", rejected: "rejected" };
      let v;
      if (value in allowed) v = allowed[value];
      else if (/^-?\d{1,5}$/.test(value)) v = value;
      else return;
      store.setItem(key, v);
    } catch { /* storage blocked */ }
  }

  for (const [name, ...args] of calls) {
    const fn = S[name];
    if (fn) { try { fn(...args); } catch { /* one broken call must not stop the rest */ } }
  }
})();
