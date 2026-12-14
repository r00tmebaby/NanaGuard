/* Scriptlet runtime (template). scripts/update-filters.mjs embeds per-site data and
 * writes rules/<category>-scriptlets.js, which background.js registers in the MAIN
 * world at document_start on the hosts that have scriptlets.
 * Implements the most used uBlock Origin / ABP scriptlets (clean-room). */
(() => {
  "use strict";
  const DATA = {"calls":{"0gomovies.co.uk":[["aeld","","break;case $."]],"123mkv.de":[["nowoif"],["acs","document.documentElement","break;case $."]],"123moviesfree.es":[["nowoif"],["acs","parseInt","break;case $."],["acs","document.documentElement","break;case $."]],"123moviesfree.net":[["nowoif"],["acs","parseInt","break;case $."],["acs","document.documentElement","break;case $."]],"123moviesfree.org":[["nowoif"],["acs","parseInt","break;case $."],["acs","document.documentElement","break;case $."]],"123movieshub.pl":[["acs","JSON.parse","atob"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","document.documentElement","break;case $."],["aopr","zfgstorage"]],"123moviesme.ru":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","parseInt","break;case $."],["aopr","decodeURI"]],"16powers.com":[["rmnt","script","/__adblocker|html-load/"]],"18adultgames.com":[["acs","document.querySelectorAll","popMagic"],["set","URLlist","[]"]],"1madrasdub.de":[["aeld","","break;case $."]],"2017tube.com":[["acs","document.dispatchEvent","myEl"]],"2embed.net":[["rmnt","script",";}}};break;case $."],["aeld","","break;case $."],["acs","navigator","break;case $."],["aopr","mm"],["nowoif","","1"],["aeld","click","/sandbox/i"],["set-attr","iframe#iframesrc","src","[data-src]"]],"2gomovies.fr":[["acs","JSON.parse","break;case $."]],"2kmovie.net":[["acs","document.documentElement","break;case $."]],"398fitus.com":[["acs","EventTarget.prototype.addEventListener","delete window"],["nostif","readyWait"],["nowoif"]],"3sk.org":[["acs","Math","zfgloaded"]],"4filmyzilla.ru":[["acs","JSON.parse","break;case $."]],"5play.ru":[["nano-sib","countdown","*"]],"5xmovies.org":[["acs","parseInt","break;case $."]],"69games.xxx":[["nowoif"],["set","puShown","true"],["acs","document.querySelectorAll","popMagic"]],"69hoshudaana.ru":[["acs","JSON.parse","break;case $."]],"720pstream.es":[["rmnt","script",";}}};break;case $."],["acs","parseInt","break;case $."],["nowoif"],["nostif","admc"],["rmnt","script","adserverDomain"]],"8xmovies.net":[["nowoif"]],"9hentai.nl":[["aeld","click","saveLastEvent"]],"9xbuddy.ru":[["nowoif"]],"9xflix.ru":[["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."]],"9xmovie.net":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","parseInt","break;case $."],["nowoif"]],"aagmaal.org":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["rmnt","script",";}}};break;case $."],["set","univresalP","noopFunc"]],"abendzeitung-muenchen.de":[["nostif",".call(null)","10"]],"abezara.com":[["rmnt","script","/popunder/i"]],"acutetube.net":[["aopr","Aloader.serve"]],"adbull.org":[["ra","onclick"]],"adcorto.com":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","Math","break;case $."],["aopr","app_vars.force_disable_adblock"],["aopw","atOptions"],["set","blurred","false"]],"agedvideos.com":[["noeval"],["aopr","Aloader.serve"]],"agoudalife.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"aitoolsfree.org":[["noeval-if","/chp_?ad/"]],"akwam.nl":[["acs","Math","break;case $."],["acs","addEventListener","blocker"],["aopw","afScript"],["nosiif","visibility","1000"]],"aliancapes.org":[["nostif","nextFunction","2000"]],"aliontherunblog.com":[["rmnt","script","`/\"v4ac1eiZr0\"|\"\"\\)\\.split\\(\"","\\)\\[4\\]|(\\.localStorage\\)|JSON\\.parse\\(\\w)\\.getItem\\(|[\"']_aQS0\\w+[\"']|decodeURI\\(decodeURI\\(\"|<a href=\"https:\\/\\/getad%|\"cmp\\.updated\"/`"]],"alittleinsanity.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"allfeeds.net":[["nowoif"]],"allpurposeveggies.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"animeblix.nl":[["nowoif"]],"animeblix.ru":[["nowoif"]],"animeflv.fr":[["acs","jQuery","pp12"],["acs","EventTarget.prototype.addEventListener","delete window"]],"animekb.com":[["nowebrtc"]],"animetak.org":[["acs","JSON.parse","break;case $."]],"animeunity.to":[["rmnt","script","Popup"]],"animixplay.com":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","document.documentElement","break;case $."]],"anitube.es":[["aopr","exoJsPop101"],["set","adBlockDetected","noopFunc"],["acs","EventTarget.prototype.addEventListener","delete window"],["aeld","DOMContentLoaded","btoa"]],"anitube.net":[["aopr","exoJsPop101"],["set","adBlockDetected","noopFunc"],["acs","EventTarget.prototype.addEventListener","delete window"],["aeld","DOMContentLoaded","btoa"]],"archivebate.org":[["acs","WebAssembly","atob"]],"arzyelbuilds.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"asd.de":[["acs","EventTarget.prototype.addEventListener","delete window"]],"ashemaletube.net":[["set","openPopunder","noopFunc"]],"asiaflix.com":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["rmnt","script","adserverDomain"]],"asianhdplay.nl":[["acs","document.documentElement","break;case $."]],"asmroger.nl":[["acs","document.querySelectorAll","popMagic"],["acs","document.createElement","l.parentNode.insertBefore(s"]],"astraownersnetwork.co.uk":[["rmnt","script","html-load.com"]],"atlantisscan.com":[["noeval-if","/chp_?ad/"]],"atsloanestable.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"audi-forums.com":[["rmnt","script","html-load.com"]],"audiotools.com.br":[["noeval-if","/chp_?ad/"]],"av1core.ru":[["no-fetch-if","/outbrain\\.com|adligature\\.com|quantserve\\.com|srvtrck\\.com/"],["set","HTMLElement.prototype.offsetHeight","1"],["nowoif","uplcm.com"],["set","document.hidden","false"]],"axleandchassis.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"ayrshire-today.co.uk":[["set","adLight","true"]],"azmen.com":[["acs","document.querySelectorAll","popMagic"],["remove-cookie","videoPlayedNumber"]],"azmovies.to":[["acs","atob","_0x"]],"babla.com":[["rmnt","script","await eval"],["rmnt","script","html-load.com"]],"bakerbynature.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"bakesbybrownsugar.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"barrescueupdates.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"batmanstream.com.br":[["acs","JSON.parse","break;case $."]],"batteryequivalents.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"beinmatch.it":[["nowoif"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"bestblackgay.com":[["acs","document.querySelectorAll","popMagic"]],"bflix.de":[["rmnt","script",";}}};break;case $."],["rmnt","script","popup"]],"bhaai.com":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"bigsmallscreen.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"bitfaucet.net":[["noeval-if","/chp_?ad/"]],"blackberrybabe.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"blackpornhq.com":[["acs","document.querySelectorAll","popMagic"],["aeld","","pop"]],"bloggingawaydebt.com":[["aopr","__eiPb"]],"blogx.almontsf.com":[["acs","document.addEventListener","google_ad_client"]],"bluebuddies.com":[["noeval-if","/chp_?ad/"]],"bluedrake42.com":[["nostif","adb"]],"bluerabbitrx.com":[["set","_etmc","{}"],["set","_etmc.push","noopFunc"]],"blurayufr.de":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["aopr","adsBlocked"],["no-xhr-if","googlesyndication"]],"bolly4u.com":[["aopr","open"],["aopr","XMLHttpRequest"]],"bombuj.com":[["no-fetch-if","ads"]],"boyfuck.me":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["noeval-if","/chp_?ad/"],["no-fetch-if","/googlesyndication|doubleclick/","length:10","{\"type\": \"cors\"}"],["no-xhr-if","/googlesyndication|doubleclick/","length:10"]],"brasshero.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"brianakdesigns.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"browneyedbaker.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"buffstreams.de":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","document.documentElement","break;case $."],["acs","navigator","FingerprintJS"]],"butterandbaggage.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"butternutrition.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"bykelseysmith.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"bysebuho.com":[["acs","EventTarget.prototype.addEventListener","delete window"],["nostif","readyWait"],["nowoif"]],"camslib.com":[["acs","WebAssembly","atob"],["acs","onload"]],"cardsayings.net":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"cbs8.com":[["rmnt","script","/admiral|\\[\\]\\)\\.push\\(arguments\\)|adblockerDisabled/","excludes","/,\\\\\"|self\\.__next|pageProps/"]],"cdn.gledaitv.nl":[["aopr","Handlers"],["aopr","Settings"],["nostif","initializeAdblockDetection"],["acs","document.createElement","detection-bait"]],"channel4.com":[["no-xhr-if","/\\/ad\\/g\\/1/"],["json-prune","adverts.breaks"]],"chaturflix.cam":[["acs","Date.prototype.toISOString","wpadmngr.com"],["nostif","/timed out|\\?\\?=/"],["no-fetch-if","method:HEAD","length:10001"]],"chefdenise.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"chicagolandfishing.com":[["rmnt","script","html-load.com"]],"christinamariablog.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"cintateknologi.com":[["acs","document.addEventListener","google_ad_client"]],"cjls.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"clamor.pl":[["no-fetch-if","ads"]],"cn-av.com":[["rmnt","script","/detectAdblock|WebAssembly|pop1stp|popMagic/i"]],"coinbaby8.com":[["noeval-if","/chp_?ad/"]],"colorxs.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"confessionsofagroceryaddict.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"cookeatlivelove.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"cosplayadvice.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"cpmlink.net":[["acs","decodeURI","decodeURIComponent"],["nowebrtc"],["aeld","","_blank"],["nano-sib"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"cricfree.es":[["aeld","","break;case $."],["aopr","afScript"]],"ctsvowners.com":[["rmnt","script","html-load.com"]],"daddyfuckmovies.com":[["aopr","popit"],["aeld","popstate","noPop"]],"daddylive1.fr":[["acs","document.documentElement","break;case $."],["rmnt","script","popundersPerIP"]],"daftporn.com":[["aopr","document.dispatchEvent"],["acs","WebAssembly","atob"]],"dailylocal.com":[["set","CnnXt.Event.fire","noopFunc"]],"dailysport.com":[["acs","String.fromCharCode","atob"],["aopr","AaDetector"],["aopr","open"]],"databasegdriveplayer.org":[["acs","EventTarget.prototype.addEventListener","delete window"]],"ddlvalley.it":[["acs","decodeURI","getScriptFromCss"],["aopw","Fingerprint2"]],"desbloqueador.fr":[["aeld","mousedown","trigger"],["set","Ok","true"],["nowoif","given"]],"descarga-animex.pl":[["aopw","adBlockDetected"]],"desivideos.co.uk":[["aopr","document.dispatchEvent"]],"dessertnowdinnerlater.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"dfast.app":[["nano-stb","countdown","*","0.001"]],"dfiles.com":[["acs","decodeURI","decodeURIComponent"]],"dinheirocursosdownload.com":[["noeval-if","/chp_?ad/"]],"direct-cloud.me":[["acs","navigator","break;case $."]],"diudemy.com":[["nano-stb","div_form"],["aeld","load","htmls"],["rmnt","script","onerror"],["set","private","false"]],"diypete.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"dl-protect.net":[["acs","String.fromCharCode","/btoa|break/"],["nowoif"]],"dlstreams.pl":[["rmnt","script","/key in document|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],["aopr","aclib"]],"dodge-nitro.com":[["rmnt","script","html-load.com"]],"dodgersway.com":[["rmnt","script","\"data-sdk\""],["nostif","[native code]","500"]],"dogvills.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"dood.nl":[["rmnt","script",";}}};break;case $."],["aeld","","break;case $."],["acs","document.documentElement","break;case $."],["rmnt","script","/adblock|popunder|openedPop|WebAssembly|wpadmngr/"],["aopr","__aaZoneid"],["aopw","DoodPop"],["acs","decodeURI","decodeURIComponent"],["nowoif"]],"doood.es":[["nowoif"]],"doply.net":[["acs","EventTarget.prototype.addEventListener","delete window"],["rmnt","script","/adblock|popunder|openedPop|WebAssembly|wpadmngr/"],["aopr","__aaZoneid"],["aopw","DoodPop"],["acs","decodeURI","decodeURIComponent"],["nowoif"]],"dotflix.nl":[["acs","EventTarget.prototype.addEventListener","delete window"]],"dotflix.org":[["acs","EventTarget.prototype.addEventListener","delete window"]],"dramamate.pl":[["nowebrtc"]],"earncash.com.br":[["aopr","app_vars.force_disable_adblock"]],"easy-coin.de":[["acs","Math.random","banner"]],"eatingwitherica.com":[["rmnt","script","/__adblocker|html-load/"]],"effortlessgent.com":[["rmnt","script","/__adblocker|html-load/"]],"egoallstars.com":[["rmnt","script","`/\"v4ac1eiZr0\"|\"\"\\)\\.split\\(\"","\\)\\[4\\]|(\\.localStorage\\)|JSON\\.parse\\(\\w)\\.getItem\\(|[\"']_aQS0\\w+[\"']|decodeURI\\(decodeURI\\(\"|<a href=\"https:\\/\\/getad%|\"cmp\\.updated\"/`"]],"egybest.com":[["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."]],"egybest.es":[["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."]],"electsex.com":[["noeval"],["aopr","Aloader.serve"]],"embedmoon.fr":[["nowoif"],["acs","document.querySelectorAll","popMagic"],["acs","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"]],"emfcaution.com":[["rmnt","script","/__adblocker|html-load/"]],"emissions.org":[["rmnt","script","/__adblocker|html-load/"]],"eodev.com":[["nostif","trigger","0"]],"erothots1.com":[["rmnt","script","/popMagic|pop1stp/"]],"erowall.com":[["aopr","document.dispatchEvent"],["aopr","loadTool"]],"etownbluejays.com":[["set","blockAdBlock","trueFunc"]],"everydaydishes.com":[["rmnt","script","/__adblocker|html-load/"]],"extramovies.com":[["rmnt","script",";}}};break;case $."]],"eztv.com.br":[["nowebrtc"],["rmnt","script","adserverDomain"],["nowoif"],["nostif","adb"]],"f-typeclub.com":[["rmnt","script","html-load.com"]],"f1stream.com":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","JSON.parse","break;case $."],["acs","parseInt","break;case $."],["aeld","","break;case $."],["acs","Math","break;case $."]],"f4scdn.com":[["no-fetch-if","adsbygoogle"],["nowoif","_blank"]],"f6cforum.com":[["rmnt","script","html-load.com"]],"farmwifedrinks.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"fastilinks.org":[["acs","parseInt","break;case $."]],"fatimacooks.net":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"feastingnotfasting.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"fembed.com.br":[["aopr","__Y"],["aopw","adcashMacros"],["aopr","mm"],["nowoif"]],"ffmovies.nl":[["acs","String.fromCharCode","break;"],["nowoif"]],"file4go.com.br":[["acs","document.getElementById","ad_block"],["set","time","0"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","EventTarget.prototype.addEventListener","delete window"]],"filemoon.fr":[["rmnt","script",";}}};break;case $."],["aeld","","break;case $."],["nowoif"],["acs","navigator","popunder"],["nano-sib","seconds"],["aopr","FMPoopS"],["acs","document.querySelectorAll","popMagic"],["acs","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"],["acs","EventTarget.prototype.addEventListener","delete window"],["nostif","readyWait"]],"filmygod6.pl":[["nowoif"]],"filmyhitlink.xyz":[["acs","mMcreateCookie"],["nano-sib","downloadButton"]],"filmypur.co.uk":[["aost","Math.random","/\\st\\.[a-zA-Z]*\\s/"]],"financialjuice.com":[["acs","jQuery","modal"]],"findporn.com":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"flixbaba.ru":[["aeld","click","popMagic"]],"flizmovies.es":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"flordeloto.site":[["noeval-if","/chp_?ad/"]],"florgeous.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"fmoviesto.fr":[["acs","EventTarget.prototype.addEventListener","delete window"]],"foodsharkmarfa.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"formel1.de":[["nostif",".call(null)","10"],["rmnt","script","DisplayAcceptableAdIfAdblocked"],["rmnt","script",".cmd.unshift","excludes",",\\\""]],"freeadultvideos.cc":[["acs","decodeURI","decodeURIComponent"],["aopr","exoJsPop101"],["acs","document.querySelectorAll","popMagic"]],"freemomstube.com":[["aopr","Aloader.serve"],["noeval"]],"freewsad.com":[["no-fetch-if","googlesyndication"],["set-local-storage-item","email","true"]],"freshcoasteats.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"freyalist.com":[["aopr","loadTool"]],"frugalmomeh.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"fuckingfast.com":[["set","window.adLink","null"],["acs","JSON.parse","localStorage._d"],["aeld","click","blank"],["rmnt","script","\"+\""],["rmnt","script","\"+\"","excludes","/self\\.__next|recaptcha|document|window|const|var|let/"],["acs","RegExp.prototype.exec.constructor","\"+\""],["acs","Function.prototype.constructor","\"+\""],["aost","document.addEventListener","anonymous@https"],["aost","Document.prototype.addEventListener.call","anonymous@https"],["set","HTMLElement.prototype.click.call","noopFunc"],["set","HTMLElement.prototype.click.apply","noopFunc"],["set","Element.prototype.closest","falseFunc"],["aeld","click","/document.createElement|window.open/"],["nowoif",".cfd"],["rmnt","script","/\"\\+\"g|\"\\+\"'a|self\\.__next.*?,typeof document|self\\.__next&&|\\|\\|self\\.__next,\\(|\\(\"\\+\"t|'\\+'F|0\\|\\|window|\\}\\)\\(\\),typeof|'\\+'s|this\\['F.*\\('\\+'\"|\\)\\)\"'\\)\\(\\);\\(\\(\\)\\=>|\\('\\+'\"|\\}\\)\\(\\);window\\|\\||\",\"[^\"]+\":(?:\"[^\"]*\"|-?\\d+)(?:,\"[^\"]+\":(?:\"[^\"]*\"|-?\\d+)){2","}\\};/g","excludes","/^self\\.__next_f\\.push/"]],"fuckingfast.ru":[["set","window.adLink","null"],["acs","JSON.parse","localStorage._d"],["aeld","click","blank"],["rmnt","script","\"+\""],["rmnt","script","\"+\"","excludes","/self\\.__next|recaptcha|document|window|const|var|let/"],["acs","RegExp.prototype.exec.constructor","\"+\""],["acs","Function.prototype.constructor","\"+\""],["aost","document.addEventListener","anonymous@https"],["aost","Document.prototype.addEventListener.call","anonymous@https"],["set","HTMLElement.prototype.click.call","noopFunc"],["set","HTMLElement.prototype.click.apply","noopFunc"],["set","Element.prototype.closest","falseFunc"],["aeld","click","/document.createElement|window.open/"],["nowoif",".cfd"],["rmnt","script","/\"\\+\"g|\"\\+\"'a|self\\.__next.*?,typeof document|self\\.__next&&|\\|\\|self\\.__next,\\(|\\(\"\\+\"t|'\\+'F|0\\|\\|window|\\}\\)\\(\\),typeof|'\\+'s|this\\['F.*\\('\\+'\"|\\)\\)\"'\\)\\(\\);\\(\\(\\)\\=>|\\('\\+'\"|\\}\\)\\(\\);window\\|\\||\",\"[^\"]+\":(?:\"[^\"]*\"|-?\\d+)(?:,\"[^\"]+\":(?:\"[^\"]*\"|-?\\d+)){2","}\\};/g","excludes","/^self\\.__next_f\\.push/"]],"fucktube4k.com":[["acs","document.querySelectorAll","popMagic"]],"fulltube.es":[["acs","JSON.parse","break;case $."]],"fullymaza.pl":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"fun-a-day.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"fun-squared.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"gadgetspidy.com":[["noeval-if","/chp_?ad/"]],"game-owl.com":[["aost","String.prototype.charCodeAt","ai_"]],"games.kansas.com":[["set","__INITIAL_STATE__.config.theme.ads.isAdBlockerEnabled","false"],["nano-sib","generalTimeLeft","*","0.001"]],"games.wkb.jp":[["set","gWkbAdVert","true"],["set","noblock","true"]],"ganool.com.br":[["aeld","/^(?:click|mousedown)$/","_0x"],["nowebrtc"]],"ganool.es":[["aeld","/^(?:click|mousedown)$/","_0x"],["nowebrtc"]],"gardeningproductsreview.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"gcertificationcourse.com":[["acs","eval","replace"],["no-xhr-if","adsbygoogle"]],"gdirect.it":[["acs","Math","break;case $."]],"gdriveplayer.com":[["aopr","AaDetector"],["nowoif","!gdrivedownload"],["acs","EventTarget.prototype.addEventListener","delete window"]],"geeksofcolor.co":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"genealogyspeaks.com":[["rmnt","script","html-load.com"]],"gentletummy.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"getarazor.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"getmodsapk.ru":[["nowoif","_blank"],["nano-sib","download","*","0.02"]],"gigaho.com":[["aopr","onload"]],"glodls.com.br":[["nowebrtc"],["rmnt","script","popLink"]],"glodls.it":[["nowebrtc"],["rmnt","script","popLink"]],"gomoviesc.ru":[["nowoif"]],"goplay.ml":[["json-prune","*","rot_url"]],"gowatchseries.nl":[["rmnt","script",";}}};break;case $."]],"gplinks.it":[["set","blurred","false"],["aopr","clickCount"]],"grantorrent.com.br":[["aopr","getUrlParameter"],["acs","onload","btoa"],["aopr","LieDetector"],["nano-stb"],["aopw","Fingerprint2"],["acs","decodeURI","decodeURIComponent"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["aeld","click","popMagic"]],"gsurl.de":[["aeld","mousedown","preventDefault"]],"hailstate.com":[["set","blockAdBlock","trueFunc"]],"halsteadgazette.co.uk":[["set","adLight","true"]],"handgunsandammunition.com":[["rmnt","script","html-load.com"]],"handypornos.net":[["set","dclm_ajax_var.disclaimer_redirect_url",""]],"happilyeverafteretc.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"haryanaalert.de":[["noeval-if","/chp_?ad/"]],"hattiesburgamerican.com":[["set","gnt.x.uam","undefined","runAt","interactive"]],"hd21.pl":[["nowoif"]],"hdeuropix.it":[["aopr","AaDetector"],["aopr","LieDetector"],["popads-dummy"]],"hdmoviehub.es":[["acs","document.documentElement","break;case $."]],"hdmovies23.nl":[["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."]],"headlinerpost.com":[["noeval-if","/chp_?ad/"]],"heavenlyspiced.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"heavyfetish.com":[["set","flashvars.adv_pre_src",""]],"helpfixthat.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"hentaiasmr.moe":[["acs","document.querySelectorAll","popMagic"],["acs","document.createElement","l.parentNode.insertBefore(s"]],"hentaipins.com":[["acs","document.querySelectorAll","popMagic"],["aopr","loadTool"],["acs","pop_init"],["aopr","popundrCheck"]],"hermanathome.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"herpaperroute.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"herzporno.ru":[["aeld","getexoloader"]],"highdefdiscnews.com":[["noeval-if","/chp_?ad/"]],"hihihaha1.xyz":[["acs","document.documentElement","break;case $."],["aost","HTMLElement.prototype.click","_0x"]],"hilltoprecipes.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"hindilinks4u.it":[["acs","document.querySelectorAll","popMagic"],["rmnt","script",";}}};break;case $."],["acs","Math","zfgloaded"],["aeld","","break;case $."],["aopr","zfgstorage"]],"hipointfirearmsforums.com":[["rmnt","script","html-load.com"]],"historyofroyalwomen.com":[["aeld","DOMContentLoaded","daadb_get_data_fetch"]],"holaporno.xxx":[["acs","document.querySelectorAll","popMagic"]],"hollymoviehd.de":[["acs","document.documentElement","break;case $."]],"homecookedroots.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"hotmovs.net":[["acs","adver"]],"hotstar.com":[["json-prune","success.page.spaces.player.widget_wrappers.[].widget.data.intervention_data"]],"housedigest.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"howtobuildit.org":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"hubcdn.vip":[["aeld","","history.go"]],"huddlegame.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"huffpost.com":[["json-prune","RT-1562-AdShield-script-on-Huffpost"],["set","disableAdShield","true"],["set","HP_Scout.adBlocked","false"]],"huoqwk.com":[["nostif","touchstart","1000"]],"hydracdn.it":[["acs","String.fromCharCode","/btoa|break/"]],"hyundaikonaforum.com":[["rmnt","script","html-load.com"]],"icutlink.com":[["aopr","open"],["set","blurred","false"],["nano-sib","time"],["set","sec","0"]],"iflixmovies.nl":[["acs","document.documentElement","break;case $."]],"ilfordrecorder.co.uk":[["set","adLight","true"]],"imgtown.net":[["aopr","CustomEvent"],["aopr","exoJsPop101"],["aopr","ExoLoader.addZone"],["aopr","popjs.init"],["aopw","Fingerprint2"],["nowoif"],["acs","addEventListener","-0x"]],"indecentvideos.com":[["noeval"],["aopr","Aloader.serve"]],"infosgj.free.fr":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"insideevs.com":[["rmnt","script",".cmd.unshift","excludes",",\\\""],["rmnt","script","html-load.com"]],"inspiredtaste.net":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"inwepo.co":[["aopr","b2a"]],"ironysub.nl":[["acs","Math","zfgloaded"]],"isabelledias.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"italpress.com":[["set","td_ad_background_click_link","undefined"]],"itinyhouses.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"jaguarforum.com":[["rmnt","script","html-load.com"]],"jalshamoviezhd.de":[["rmnt","script",";}}};break;case $."],["acs","JSON.parse","break;case $."]],"janjua.com":[["acs","Math","zfgloaded"]],"janjua.pl":[["acs","Math","zfgloaded"]],"javbee.com.br":[["rmnt","script","/detectAdblock|WebAssembly|pop1stp|popMagic/i"]],"javbee.vip":[["acs","document.querySelectorAll","popMagic"]],"javheroine.com":[["acs","document.querySelectorAll","popMagic"]],"javx.fr":[["nowoif","_blank"],["aeld","DOMContentLoaded","window.open"]],"jessicagavin.com":[["rmnt","script","/__adblocker|html-load/"]],"jmanga.org":[["acs","WebAssembly","atob"]],"josieandnina.com":[["rmnt","script","/__adblocker|html-load/"]],"joyofmotioncrochet.com":[["rmnt","script","/__adblocker|html-load/"]],"k-statesports.com":[["set","blockAdBlock","trueFunc"]],"k3forum.com":[["rmnt","script","html-load.com"]],"kat.co.uk":[["aeld","","break;case $."],["aopw","ospen"]],"katbay.com":[["aeld","","break;case $."],["aopw","ospen"]],"katmoviehd.es":[["acs","Math.imul"]],"katmoviehd.net":[["acs","Math.imul"]],"kboards.com":[["rmnt","script","html-load.com"]],"kdvr.com":[["rmnt","script","/admiral|\\[\\]\\)\\.push\\(arguments\\)|adblockerDisabled/","excludes","/,\\\\\"|self\\.__next|pageProps/"]],"keloland.com":[["rmnt","script","/admiral|\\[\\]\\)\\.push\\(arguments\\)|adblockerDisabled/","excludes","/,\\\\\"|self\\.__next|pageProps/"]],"kelseyinlondon.com":[["rmnt","script","/__adblocker|html-load/"]],"khatrimaza.de":[["aeld","","0x"],["acs","puShown","/doOpen|popundr/"],["no-xhr-if","ads"],["nostif","showModal"]],"kickasskat.org":[["aeld","","break;case $."],["aopw","ospen"]],"kickassz.it":[["aeld","","break;case $."],["aopw","ospen"]],"king-pes.co.uk":[["aeld","load","onload"]],"king-pes.ru":[["aeld","load","onload"]],"kinoger.ru":[["aopr","__Y"],["nowoif"],["aopr","my_pop"],["acs","document.documentElement","break;case $."]],"kinox.pl":[["aopr","decodeURI"]],"kiss-anime.co.uk":[["nowebrtc"],["acs","JSON.parse","break;case $."]],"kissasian.ru":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["nowoif"]],"kissmanga.com":[["acs","JSON.parse","break;case $."]],"klmanga.it":[["acs","document.querySelectorAll","popMagic"],["aeld","","break;case $."],["acs","WebAssembly","atob"],["aopw","__aaZoneid"]],"kochamjp.pl":[["set","blockAdBlock._options.baitClass","null"]],"komikcast.it":[["aeld","load","onload"],["aopr","open"],["acs","JSON.parse","Promise"]],"kr18plus.com":[["aeld","","popMagic"]],"kzookids.com":[["rmnt","script","/__adblocker|html-load/"]],"l23movies.ru":[["acs","JSON.parse","atob"]],"lablue.com":[["nostif","push","500"]],"ladypeartree.com":[["rmnt","script","/__adblocker|html-load/"]],"lakeshowlife.com":[["rmnt","script","\"data-sdk\""],["nostif","[native code]","500"]],"lanjutkeun.com":[["aeld","load","2000"]],"largsandmillportnews.com":[["set","adLight","true"]],"laurasia.info":[["acs","document.addEventListener","google_ad_client"]],"lawyersgunsmoneyblog.com":[["rmnt","script","html-load.com"]],"leechall.com.br":[["nano-sib"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"leechall.ru":[["nano-sib"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"leechpremium.net":[["aopr","atob"]],"legacy-wow.com":[["rmnt","script","/__adblocker|html-load/"]],"lglbmm.com":[["noeval-if","/chp_?ad/"]],"lifesambrosia.com":[["rmnt","script","/__adblocker|html-load/"]],"lilymanga.net":[["aeld","","break;case $."],["aopw","ai_front"]],"lindseyeatsla.com":[["rmnt","script","/__adblocker|html-load/"]],"link1s.fr":[["aopr","app_vars.force_disable_adblock"],["aopr","open"],["set","blurred","false"]],"linkjust.com":[["set","blurred","false"]],"linkshub.fr":[["nowoif"],["rmnt","script",";}}};break;case $."]],"littlebitsof.com":[["rmnt","script","/__adblocker|html-load/"]],"livecamrips.co.uk":[["rmnt","script","window.open"]],"lnk.news":[["aopr","popAdsClickCount"],["nano-sib","","","0"],["nostif","redirectPage"]],"londonworld.com":[["rmnt","script","await eval"]],"louisianawomanblog.com":[["rmnt","script","/__adblocker|html-load/"]],"luxmovies.org":[["nowoif"]],"m.timesofindia.com":[["nostif","adb"]],"m4uhd.pl":[["aopr","mm"]],"macreports.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"manga1000.pl":[["aeld","","break;case $."],["aopw","document.ready"]],"mangaku.ru":[["nowebrtc"],["acs","$","onclick"]],"manhwas.net":[["acs","document.querySelectorAll","popMagic"]],"matermea.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"mathcracker.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"maxtubeporn.net":[["acs","document.querySelectorAll","popMagic"],["nowoif"]],"mcdonoughvoice.com":[["set","gnt.x.uam","undefined","runAt","interactive"]],"mcloud.com":[["aopr","AaDetector"]],"michigan-sportsman.com":[["rmnt","script","html-load.com"]],"miiixdrop.nl":[["rmnt","script","/h=decodeURIComponent|popundersPerIP|dtnoppu|adserverDomain/"],["nowoif"]],"minhasdelicias.com":[["noeval-if","/chp_?ad/"]],"mirrorace.it":[["aopr","AaDetector"],["aeld","click","_0x"],["popads-dummy"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"mkvpapa.nl":[["acs","parseInt","break;case $."]],"mommysucks.com":[["acs","decodeURI","decodeURIComponent"]],"moolasavingmom.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"moonembed.de":[["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."],["acs","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"],["acs","JSON.parse","showTrkURL"],["nowoif"],["noeval-if","/popunder/i"]],"mostream.us":[["rmnt","script","{delete window["]],"mov2day.pl":[["aopr","LieDetector"]],"movie123.nl":[["acs","Math","XMLHttpRequest"],["aopw","Fingerprint2"]],"moviedokan.co.uk":[["rmnt","script","{delete window["],["acs","document.addEventListener","popunder"],["nowoif","_blank"]],"movieplex.it":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"movierulzlink.net":[["aopr","String.fromCharCode"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"movierulzs.it":[["nowoif"]],"movierulzs.pl":[["nowoif"]],"moviesapi.club":[["aopr","my_pop"],["nowoif"],["no-fetch-if","googlesyndication"],["set","S_Popup","10"]],"moviesland.com.br":[["acs","parseInt","break;case $."],["aopr","__Y"],["aopr","AaDetector"]],"moviesonlinefree.com.br":[["rmnt","script","_0x"],["nowoif"]],"moviesrulz.org":[["nowoif"],["acs","document.documentElement","break;case $."]],"movieweb.com":[["acs","admiral"],["set","Object.prototype.ads.nopreroll_","true"],["no-fetch-if","googlesyndication"]],"moviezwaphd.es":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"mp3fusion.net":[["acs","parseInt","break;case $."],["acs","document.documentElement","break;case $."]],"mrpiracy.fr":[["acs","document.getElementById","deleted"],["aopr","LieDetector"],["nowoif"]],"mtgdecks.net":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"musicbusinessworldwide.com":[["set","uberad_mode"]],"muztext.com":[["nostif","reachGoal"]],"mydverse.fr":[["rmnt","script","antiAdBlockerHandler"]],"mysexgames.com":[["aopr","loadTool"],["set","createCanvas","noopFunc"]],"myvidmate.co.uk":[["acs","atob","decodeURIComponent"]],"ncdnstm.ru":[["aopr","__Y"]],"netcinebs.lat":[["set","HTMLImageElement.prototype.onerror","undefined"]],"newdmn.org":[["nowoif","!newdmn","1"]],"newdmn.ru":[["nowoif","!newdmn","1"]],"nexdrive.co.uk":[["acs","EventTarget.prototype.addEventListener","delete window"],["nowoif"]],"nextorrent.it":[["acs","jQuery","popunder"],["ra","onclick"]],"ngontinh24.com":[["nostif","aaaaa-modal"]],"nickiswift.com":[["rmnt","script","/__adblocker|html-load/"]],"nikolopaa.com":[["rmnt","script","/__adblocker|html-load/"]],"njwoodsandwater.com":[["rmnt","script","/__adblocker|html-load/"]],"nowmaxtv.com":[["acs","document.documentElement","break;case $."]],"nudevista.fr":[["acs","document.querySelectorAll","popMagic"]],"nudevista.pl":[["acs","document.querySelectorAll","popMagic"]],"nutraingredients-usa.com":[["set","displayInterstitialAdConfig","false"]],"nyahentai.com":[["acs","WebAssembly","atob"],["aeld","load","puTSstrpcht"]],"observer.com":[["rmnt","script","`/\"v4ac1eiZr0\"|\"\"\\)\\.split\\(\"","\\)\\[4\\]|(\\.localStorage\\)|JSON\\.parse\\(\\w)\\.getItem\\(|[\"']_aQS0\\w+[\"']|decodeURI\\(decodeURI\\(\"|<a href=\"https:\\/\\/getad%|\"cmp\\.updated\"/`"]],"okanime.de":[["acs","$","getElementById"],["nowebrtc"],["nowoif"],["acs","parseInt","break;case $."]],"okanime.xyz":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"online-field-guide.com":[["rmnt","script","/__adblocker|html-load/"]],"onlineweb.tools":[["rmnt","script","adblocker"]],"onlyfams.com.br":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"onlyfams.es":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"onvid.it":[["aopw","Fingerprint2"],["aopw","smrtSB"],["nowebrtc"]],"open3dmodel.com":[["aopr","mdp_deblocker"]],"opvid.fr":[["nowoif"]],"orgasmlist.com":[["aopr","document.dispatchEvent"]],"otakudesu.de":[["nowoif"]],"outletpic.de":[["nowoif"],["acs","addEventListener","-0x"]],"outletpic.fr":[["nowoif"],["acs","addEventListener","-0x"]],"padovaoggi.it":[["nostif","bADBlock"],["rmnt","script","__unfair"]],"pagalworld.video":[["nowoif"]],"paleoleap.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"palmbeachdailynews.com":[["set","gnt.x.uam","undefined","runAt","interactive"]],"palmbeachpost.com":[["set","gnt.x.uam","undefined","runAt","interactive"]],"panlasangpinoymeatrecipes.com":[["aopr","__eiPb"]],"paramountplus.com":[["set","hasAdBlocker","false"]],"parentcircle.com":[["aeld","scroll","function(e)"]],"parking-map.info":[["noeval-if","/chp_?ad/"]],"parksavers.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"pasteit.com":[["noeval-if","AdBlock"]],"pelismart.com":[["acs","JSON.parse","break;case $."]],"pelispedia.com.br":[["acs","allclick_Public"],["nano-stb"],["ra","href","a#clickfakeplayer"],["ra","href","#opfk"],["ra","href",".fake_player > [href][target]"]],"pelobuddy.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"phys.org":[["set-local-storage-item","scxNewsHits","$remove$"]],"picyield.com":[["aost","document.body.appendChild"]],"pipandebby.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"pirateproxy.co.uk":[["aopw","Fingerprint2"],["nowebrtc"],["acs","String.fromCharCode","decodeURIComponent"],["aeld","/^(?:click|mousedown)$/","_0x"],["acs","Object.defineProperty","document.body.appendChild"]],"pistonpowered.com":[["rmnt","script","\"data-sdk\""],["nostif","[native code]","500"]],"pksmovies.com.br":[["aeld","","break;case $."]],"pksmovies.es":[["aeld","","break;case $."]],"placeofmytaste.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"platinmods.ru":[["nano-sib"]],"plattformj.ch":[["set","Object.prototype.special","true"]],"play.tv3.ee":[["set","Object.prototype.isNoAds","{}"]],"player.msmini.de":[["nowoif"]],"popjav.in":[["acs","WebAssembly","atob"]],"porn4f.org":[["rmnt","script","/detectAdblock|WebAssembly|pop1stp|popMagic/i"]],"pornhat.nl":[["aopr","document.dispatchEvent"],["acs","document.querySelectorAll","popMagic"]],"pornomanoir.com":[["acs","document.querySelectorAll","popMagic"]],"pourcesoir.in":[["nostif","/adbl/i"]],"povw1deo.net":[["aopr","jwplayer.vast"],["aopw","adcashMacros"],["aopw","Fingerprent2"],["aopw","Fingerprint2"],["nano-stb","grecaptcha.ready","*"],["nostif","test.remove","100"],["nowoif"],["set","isAdb","false"]],"powellfamilycooking.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"powvibeo.ru":[["aopr","jwplayer.vast"],["aopw","adcashMacros"],["aopw","Fingerprent2"],["aopw","Fingerprint2"],["nano-stb","grecaptcha.ready","*"],["nostif","test.remove","100"],["nowoif"],["set","isAdb","false"]],"practicecnatest.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"pregnantchicken.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"prisjakt.no":[["set","apntag.refresh","noopFunc"]],"prodigygamers.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"prosongs.pl":[["aopr","__Y"]],"pttrns.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"putlocker9.ru":[["aopw","Fingerprint2"],["acs","JSON.parse","break;case $."]],"putlockerc.com.br":[["nowoif"]],"r1.richtoon.top":[["noeval-if","/chp_?ad/"]],"radioitalianmusic.com":[["aopr","adp"]],"rainanime.net":[["aopr","loadRunative"]],"ramblinfan.com":[["rmnt","script","\"data-sdk\""],["nostif","[native code]","500"]],"redecanaishd.org":[["aopr","aclib"]],"redecanaishd.ru":[["aopr","aclib"]],"rediff.com":[["rmnt","script","Symbol.iterator"]],"rendimentibtp.it":[["no-fetch-if","googlesyndication"]],"repelisgoo.nl":[["aost","Math.random","/\\st\\.[a-zA-Z]*\\s/"]],"resplace.com":[["acs","jQuery","this"]],"rgeyyddl.com":[["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."]],"richieashbeck.com":[["aeld","load","abDetectorPro"],["no-xhr-if","googlesyndication"]],"ringelnatz.net":[["aopr","wpsite_clickable_data"]],"rojadirectatv.org":[["aopw","smrtSP"],["acs","Math","break;case $."]],"rophimz.nl":[["set-session-storage-item","ads-clicked-under-last-click","11"]],"rp5.co.uk":[["nostif","0x"]],"rtv.de":[["nostif",".call(null)","10"]],"rupertisdivingintoocean.com":[["acs","EventTarget.prototype.addEventListener","delete window"],["nostif","readyWait"],["nowoif"]],"rzrforums.net":[["rmnt","script","html-load.com"]],"s1000rrforum.com":[["rmnt","script","html-load.com"],["ra","onerror","script[id][onerror]","asap","quitAfter","10"]],"sadisflix.co.uk":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"sadisflix.nl":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"safetxt.com.br":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"sandrives.co.uk":[["nostif","nextFunction","250"]],"savemedia.co.uk":[["nowoif"]],"sbplay2.de":[["aopr","__Y"],["aopr","mm"]],"scimagojr.com":[["aeld","load","adblock"]],"sdmoviespoint.nl":[["acs","JSON.parse","break;case $."],["noeval-if","ads"]],"seekinggoodeats.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"selftattoo.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"series2watch.org":[["acs","document.documentElement","break;case $."]],"seriesly.com.br":[["acs","Math","break;case $."]],"seulink.nl":[["aopr","mm"],["set","blurred","false"]],"seulink.ru":[["aopr","mm"],["set","blurred","false"]],"seuseriado.es":[["acs","Math","break;case $."]],"sexsq.com":[["acs","document.querySelectorAll","popMagic"]],"sexypornpictures.org":[["nowoif"]],"shaheed4u.nl":[["rmnt","script",";}}};break;case $."],["acs","document.documentElement","break;case $."]],"shanelocaldog.com":[["nowoif"],["set","console.clear","undefined"],["acs","globalThis","break;case"],["acs","WebAssembly","atob"]],"sharpen-free-design-generator.netlify.app":[["set","fathom","{}"],["set","fathom.trackGoal","noopFunc"]],"sheikhmovies.com":[["noeval-if","/chp_?ad/"]],"shemalepower.xyz":[["nowoif"]],"shortencash.click":[["nostif","displayAdBlockerMessage"]],"shortzzy.it":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["aopr","app_vars.force_disable_adblock"],["nowoif"],["nostif","ai_adb"],["nosiif","visibility","1000"],["set","blurred","false"]],"shoutouthtx.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"shrinklinker.com":[["noeval-if","/chp_?ad/"]],"shropshirestar.com":[["rmnt","script","await eval"]],"sj-r.com":[["set","gnt.x.uam","undefined","runAt","interactive"]],"skidsteerforum.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"skysetx.pl":[["acs","EventTarget.prototype.addEventListener","delete window"]],"slapthesign.com":[["rmnt","script","\"data-sdk\""],["nostif","[native code]","500"]],"socceronline.fr":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["rmnt","script",";}}};break;case $."]],"softarchive.fr":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"solarmovies.nl":[["aeld","","break;case $."]],"solobari.it":[["aeld","load","blockAdBlock"]],"southpark.nl":[["no-fetch-if","ima3_dai"],["no-fetch-if","dai_iframe"]],"speedostream.nl":[["rmnt","script",";}}};break;case $."],["aost","JSON.parse","computed"]],"speedwake.com":[["rmnt","script","html-load.com"],["ra","onerror","script[id][onerror]","asap","quitAfter","10"]],"spinachandbacon.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"sporting77.com":[["nowoif"]],"sportlive.it":[["ra","onclick"]],"sportsdark.com":[["acs","eval","replace"]],"sportstreamtv.nl":[["acs","JSON.parse","break;case $."]],"stagnes.net":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"starwarsforum.co.uk":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"static.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"stellanspice.com":[["rmnt","script","html-load.com"],["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"stfly.com.br":[["acs","document.documentElement","break;case $."]],"sticktothemodel.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"stormtrakforum.com":[["rmnt","script","html-load.com"],["ra","onerror","script[id][onerror]","asap","quitAfter","10"]],"stream.crichd.vip":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"streamblasters.it":[["acs","EventTarget.prototype.addEventListener","delete window"],["rmnt","script","{delete window["]],"streamcloud.it":[["acs","document.documentElement","break;case $."]],"streamed.com":[["rmnt","script","adserverDomain"]],"streamed.de":[["rmnt","script","adserverDomain"]],"streamhd247.es":[["acs","document.documentElement","break;case $."]],"streaming-french.es":[["aeld","","break;case $."]],"streamingcommunity.nl":[["rmnt","script",";}}};break;case $."],["aeld","","break;case $."],["rmnt","script","{delete window["],["acs","decodeURI","decodeURIComponent"],["no-xhr-if","/thaudray\\.com|putchumt\\.com/"],["set","adBlockDetected","noopFunc"],["aeld","click","popName"],["nowoif","_blank"],["rmnt","script","blockAdBlock"]],"streamobs.net":[["aost","document.createElement","createAgeModal"],["nowoif","_blank","1","obj"]],"streamta.com":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","JSON.parse","Promise"],["rmnt","script","/WebAssembly|forceunder/"],["nosiif","adblock"],["nowoif"],["aopr","Adcash"],["ra","target","#downloadvideo"],["nano-stb","counter"]],"streamtapeadblockuser.nl":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["rmnt","script","/WebAssembly|forceunder/"],["nosiif","adblock"],["nowoif"],["aopr","Adcash"],["nano-stb","counter"]],"streamtapeadblockuser.pl":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["rmnt","script","/WebAssembly|forceunder/"],["nosiif","adblock"],["nowoif"],["aopr","Adcash"],["nano-stb","counter"]],"stressfreemommies.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"stripehype.com":[["rmnt","script","\"data-sdk\""],["nostif","[native code]","500"]],"strongsounds.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"subaruxvforum.com":[["rmnt","script","html-load.com"],["ra","onerror","script[id][onerror]","asap","quitAfter","10"]],"sugarlesscrystals.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"summle.net":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"sunporno.com":[["aopr","ExoLoader.addZone"],["aopr","exoNoExternalUI38djdkjDDJsio96"],["aeld","click","popMagic"]],"superfastrelease.xyz":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["aeld","load","/await|clientHeight/"],["nostif","Function"]],"superhonda.com":[["rmnt","script","html-load.com"],["ra","onerror","script[id][onerror]","asap","quitAfter","10"]],"supforums.com":[["set","adsBlocked","false"],["aopr","htaUrl"],["no-xhr-if","googlesyndication"]],"sussytoons.org":[["no-fetch-if","doubleclick"]],"swatchseries.it":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","document.documentElement","break;case $."]],"swatchseries.pl":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","document.documentElement","break;case $."]],"tamilarasan.pl":[["rmnt","script",";}}};break;case $."],["acs","parseInt","break;case $."]],"tamilfreemp3songs.com.br":[["rmnt","script",";}}};break;case $."],["acs","parseInt","break;case $."]],"tamilfreemp3songs.pl":[["rmnt","script",";}}};break;case $."],["acs","parseInt","break;case $."]],"tamilprint.fr":[["acs","parseInt","break;case $."]],"tamilprinthd.net":[["rmnt","script",";}}};break;case $."],["acs","parseInt","break;case $."]],"tamilyogi.com.br":[["acs","String.fromCharCode","shift"]],"tamilyogis.co.uk":[["acs","JSON.parse","break;case $."]],"tatli.biz":[["acs","document.createElement","l.parentNode.insertBefore(s"]],"techgeek.digital":[["acs","document.documentElement","break;case $."],["aopr","adblockDetector"],["nowoif"],["set","blurred","false"]],"teensex.de":[["aopr","popit"],["aeld","popstate","noPop"]],"teluguonlinemovies.it":[["nowoif"]],"tennisstreams.es":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","JSON.parse","break;case $."],["acs","parseInt","break;case $."],["aeld","","break;case $."],["acs","Math","break;case $."],["acs","navigator","FingerprintJS"],["acs","setTimeout","admc"]],"thaihotmodels.com":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","document.querySelectorAll","popMagic"]],"thebatavian.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"thedailymeal.com":[["rmnt","script","`/\"v4ac1eiZr0\"|\"\"\\)\\.split\\(\"","\\)\\[4\\]|(\\.localStorage\\)|JSON\\.parse\\(\\w)\\.getItem\\(|[\"']_aQS0\\w+[\"']|decodeURI\\(decodeURI\\(\"|<a href=\"https:\\/\\/getad%|\"cmp\\.updated\"/`"]],"thefirstyearblog.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"thefrugalgirls.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"thegay.it":[["acs","adver"]],"thelabradoodlesite.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"thelinkbox.de":[["acs","JSON.parse","break;case $."]],"themoviesflix.it":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["nowoif","_blank"]],"thepiratebay.es":[["aeld","/^(?:click|mousedown)$/","_0x"],["aopw","spot"],["aopr","popjs.init"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"thermo.kitchen":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"thestarpress.com":[["set","gnt.x.uam","undefined","runAt","interactive"]],"thotchicks.com":[["acs","document.createElement","l.parentNode.insertBefore(s"],["acs","WebAssembly","atob"],["nowoif"]],"timeful.app":[["rmnt","script","&&window,"]],"tippsundtricks.co":[["rmnt","script","await eval"]],"to.com.pl":[["aeld","","show"]],"tomshardware.net":[["aopw","tmnramp"]],"toonanime.ru":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","document.querySelectorAll","popMagic"],["aeld","","break;case $."]],"topflix.it":[["nano-sib"],["nowoif"],["aopr","console.clear"],["acs","parseInt","break;case $."]],"tornadomovies.co.uk":[["set","atob","noopFunc"]],"tornadomovies.com.br":[["set","atob","noopFunc"]],"tornadomovies.fr":[["set","atob","noopFunc"]],"totallysnookered.com":[["rmnt","script","await eval"]],"tous-sports.ru":[["acs","EventTarget.prototype.addEventListener","delete window"],["aopr","Adcash"]],"travelwithmeena.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"tube8.co.uk":[["set","showPopunder","false"],["aeld","","_0x"],["aopw","IS_ADBLOCK"],["nowoif"],["set","page_params.holiday_promo","true"]],"tubeon.es":[["nowoif"]],"tubewolf.com":[["set","vastEnabled","false"]],"tubsexer.co.uk":[["nostif","innerText","2000"]],"tubxporn.com":[["aopr","exoJsPop101"]],"tucsonfoodie.com":[["rmnt","script","/__adblocker|html-load/","excludes","self.__next"]],"turbobit.net":[["acs","decodeURI","decodeURIComponent"],["aopr","open"],["popads-dummy"]],"tutelehd.it":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["acs","setTimeout","admc"]],"tvhay.fr":[["set","vidorev_jav_plugin_video_ads_object","{}"],["set","vidorev_jav_plugin_video_ads_object_post","{}"]],"twistedporn.com":[["nowoif"]],"txxx.nl":[["acs","setTimeout","hommy.mutation.mutation"],["aopr","jwplayer.utils.Timer"],["rmnt","script","/nopop|spot\\.url|exoclick|_plBtnExclude|spot_id/"]],"u4m.nl":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"uctnew.com":[["acs","parseInt","break;case $."]],"uhdmovies.ru":[["nowoif"]],"uiiumovie.nl":[["acs","document.readyState","callbackAdsBlocked"]],"uncomplicatedchef.com":[["rmnt","script","/__adblocker|html-load/"]],"undefiningmotherhood.com":[["rmnt","script","/__adblocker|html-load/"]],"uploadev.ru":[["nowoif"],["set","openInNewTab","noopFunc"],["acs","Math","zfgloaded"]],"uploadhaven.com":[["rmnt","script","FingerprintJS"]],"uploadhub.ru":[["acs","document.documentElement","break;case $."],["nowoif"],["no-fetch-if","adsbygoogle"],["nostif","location.href","1000"]],"utepminers.com":[["set","blockAdBlock","trueFunc"]],"v2movies.click":[["nowoif"]],"vanime.de":[["acs","parseInt","break;case $."],["acs","JSON.parse","Promise"]],"vcstar.com":[["set","gnt.x.uam","undefined","runAt","interactive"]],"vedbam.it":[["acs","navigator","break;case $."]],"vegamoviies.net":[["rmnt","script","/h=decodeURIComponent|popundersPerIP/"]],"vegamovvies.to":[["aopr","LieDetector"]],"victor-mochere.com":[["nostif","ai_"]],"vid2faf.fr":[["nowoif"]],"vidcloud.org":[["nowoif"],["aopr","BetterJsPop"],["aopr","decodeURI"],["aopw","adBlockDetected"],["aopr","__Y"],["acs","atob","decodeURIComponent"],["acs","Math","XMLHttpRequest"]],"vidembed.de":[["acs","JSON.parse","break;case $."]],"videoplayer.nl":[["acs","document.documentElement","break;case $."]],"videosinlevels.com":[["set","sgpbCanRunAds","true"]],"vidop.net":[["aeld","/^(?:click|mousedown|mouseup)$/","di()"],["set","console.clear","trueFunc"],["nowoif"]],"viewfr.com":[["set","blurred","false"]],"violacentral.com":[["rmnt","script","/__adblocker|html-load/"]],"vipbox.nl":[["set","path",""],["json-prune","*","*.adserverDomain"],["nowoif","","10"],["acs","JSON.parse","atob"],["rmnt","script","/delete window|adserverDomain|FingerprintJS/"]],"viprow.net":[["set","path",""],["acs","setTimeout","admc"],["nowoif","//"],["rmnt","script","FingerprintJS"],["json-prune","*","*.adserverDomain"],["rmnt","script","/h=decodeURIComponent|popundersPerIP/"],["rmnt","script",";}}};break;case $."],["aeld","","break;case $."],["acs","EventTarget.prototype.addEventListener","delete window"]],"vsembed.nl":[["acs","addEventListener","HTMLAllCollection"]],"vumoo.nl":[["rmnt","script",";}}};break;case $."]],"waaw.fr":[["aopr","BetterJsPop"],["set","adblockcheck","false"],["rmnt","script","self == top"],["aopr","doSecondPop"],["nowoif"],["set","arrvast","[]"]],"warringtonguardian.co.uk":[["set","adLight","true"]],"watchcartoononline.co.uk":[["acs","document.documentElement","break;case $."],["nofab"],["acs","document.createElement","jsc.mgid.com"]],"watchgameofthrones.com":[["aopr","AaDetector"]],"watchomovies.es":[["rmnt","script",";}}};break;case $."],["acs","parseInt","break;case $."],["acs","document.documentElement","break;case $."],["rmnt","script","popunder"]],"wawacity.ru":[["acs","JSON.parse","break;case $."]],"web--spiele-de.translate.goog":[["nostif","wbDeadHinweis"],["nostif","","10000"]],"whatihavelearnedteaching.com":[["rmnt","script","/__adblocker|html-load/"]],"whatsonglasgow.co.uk":[["rmnt","script","/__adblocker|html-load/"]],"windowstip.com":[["rmnt","script","/__adblocker|html-load/"]],"winporn.ru":[["nowoif"]],"witcherhour.com":[["nostif","show"],["no-fetch-if","ads"]],"womenshealth.de":[["nostif",".call(null)","10"]],"woxikon.ru":[["rmnt","script","html-load.com"]],"writedroid.fr":[["nano-stb","shortConfig","15000"],["aopw","akadb"],["nostif","_0x"],["no-xhr-if","ads"]],"writerswrite.co.za":[["rmnt","script","/__adblocker|html-load/"]],"wwd.com":[["aopw","_sp_"],["rmnt","script","adblockerDisabled","excludes",",\\\""],["rmnt","script","/HTMLIFrameElement|JSON\\[|_contentWindow/","excludes","self.__next"],["ra","onerror","script[id][onerror]","asap","quitAfter","10"],["rmnt","script","/\\(async\\s*\\(\\)\\s*=>\\s*\\{\\s*try\\s*\\{\\s*(const|var)/"],["rmnt","script",").join(String.fromCharCode"]],"x-tg.tube":[["aeld","click","popMagic"],["acs","WebAssembly","atob"]],"x.com":[["json-prune","data.threaded_conversation_with_injections_v2.instructions.[].entries.[-].content.items.[].item.content.promotedMetadata"]],"x1337x.net":[["rmnt","script","adserverDomain"],["nowebrtc"],["nostif","location.href"]],"xhamster14.com.br":[["set-cookie","ts_popunder","true","","reload","1"],["aeld","click","[native code]","elements",".main-wrap"],["acs","document.createElement","window.ts"],["rmnt","script","bannerRight"],["remove-cookie","video_view_count"]],"xhamster15.es":[["set-cookie","ts_popunder","true","","reload","1"],["aeld","click","[native code]","elements",".main-wrap"],["acs","document.createElement","window.ts"],["rmnt","script","bannerRight"],["remove-cookie","video_view_count"]],"xhamster20.com":[["set-cookie","ts_popunder","true","","reload","1"],["aeld","click","[native code]","elements",".main-wrap"],["acs","document.createElement","window.ts"],["rmnt","script","bannerRight"],["remove-cookie","video_view_count"]],"xhamster7.net":[["set-cookie","ts_popunder","true","","reload","1"],["aeld","click","[native code]","elements",".main-wrap"],["acs","document.createElement","window.ts"],["rmnt","script","bannerRight"],["remove-cookie","video_view_count"]],"xmovies.nl":[["acs","Math","break;case $."]],"xmovies08.it":[["acs","Math","zfgloaded"]],"xmovies8.it":[["nowoif"],["aeld","/^(?:click|mousedown|mousemove|touchstart|touchend|touchmove)$/","system.popunder"],["set","check_adblock","true"],["acs","JSON.parse","break;case $."]],"xnxx.com.br":[["aeld","DOMContentLoaded","/dyn\\.ads|loadAdsDelayed/"],["set","xv.sda.pp.init","noopFunc"],["set","xv.conf.dyn.ads","undefined"],["set","xv.conf.dyn.excld","undefined"],["rmnt","script","html5player.enableVideoPreRollAds"]],"xnxx.net":[["aeld","DOMContentLoaded","/dyn\\.ads|loadAdsDelayed/"],["set","xv.sda.pp.init","noopFunc"],["set","xv.conf.dyn.ads","undefined"],["set","xv.conf.dyn.excld","undefined"],["rmnt","script","html5player.enableVideoPreRollAds"]],"yarnandchai.com":[["rmnt","script","/__adblocker|html-load/"]],"yesmovies.com":[["rmnt","script",";}}};break;case $."],["acs","JSON.parse","break;case $."],["aeld","","break;case $."],["nowoif"],["aopr","AaDetector"],["nowebrtc"]],"yesmovies4u.es":[["acs","document.documentElement","break;case $."]],"yomovies1.co.uk":[["aeld","","break;case $."]],"youtubedownloader.de":[["nowoif"]],"zdnet.com":[["acs","admiral"]],"zdxowners.com":[["rmnt","script","html-load.com"]],"ziontutorial.com":[["noeval-if","/chp_?ad/"]],"zokaj.com":[["nowoif","","1"],["rmnt","script","popupShown"]],"zone-annuaire.de":[["acs","Math","break;case $."],["nowoif"]],"zoro.pl":[["nowoif"]],"zshort.com":[["set","blurred","false"]]},"off":{"uii.io":["[\"noeval\"]"],"vr.pornhat.com":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.net":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.org":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.de":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.fr":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.es":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.it":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.nl":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.co.uk":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.pl":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.ru":["[\"aopr\",\"document.dispatchEvent\"]"],"vr.pornhat.com.br":["[\"aopr\",\"document.dispatchEvent\"]"],"vidsrc.com":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.net":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.org":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.de":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.fr":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.es":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.it":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.nl":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.co.uk":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.pl":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.ru":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"vidsrc.com.br":["[\"acs\",\"EventTarget.prototype.addEventListener\",\"delete window\"]"],"titulky.com":["[\"set\",\"xmxalr\",\"\"]"],"idnes.cz":["[\"acs\",\"HTMLIFrameElement.prototype.contentWindow\"]"],"money.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]","[\"set\",\"Object.prototype.rekids\",\"undefined\"]","[\"set\",\"Object.prototype.gafSlot\",\"undefined\"]","[\"set\",\"Object.prototype.advViewability\",\"undefined\"]"],"kobieta.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"gadzetomania.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"fotoblogia.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"komorkomania.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"wiadomosci.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"tech.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"dom.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"facet.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"film.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"finanse.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"gry.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"gwiazdy.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"ksiazki.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"kuchnia.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"moto.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"opinie.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"pogoda.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"teleshow.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"turystyka.wp.pl":["[\"nostif\",\"detected\",\"300\"]"],"wideo.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"wawalove.wp.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"autokult.pl":["[\"nostif\",\"detected\",\"300\"]","[\"aost\",\"WP.prebid\",\"onLoad\"]"],"horoskop.wp.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]"],"tv.wp.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]"],"twojeip.wp.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]"],"sportowefakty.wp.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]","[\"set\",\"Object.prototype.loadBunch\",\"noopFunc\"]","[\"aopr\",\"Object.prototype.bodyCode\"]"],"fitness.wp.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]"],"wp.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]","[\"aopr\",\"WP.inline\"]","[\"nostif\",\"/getComputedStyle[\\\\s\\\\S]*?style\\\\.display=\\\"none\\\"[\\\\s\\\\S]*?styleBlocked[\\\\s\\\\S]*?detected/\"]"],"www.wp.pl":["[\"aopr\",\"__headpayload\"]","[\"aost\",\"WP\",\"r https\"]","[\"set\",\"WP.gaf.loadBunch\",\"noopFunc\"]"],"filmweb.pl":["[\"acs\",\"decodeURIComponent\",\"newAdblockBoardDisplayed\"]"],"linkneverdie.net":["[\"nostif\",\"t\"]"],"dziennik.pl":["[\"acs\",\"parseInt\",\"adblock\"]"],"gunauc.net":["[\"no-fetch-if\",\"pagead2.googlesyndication.com\"]"],"daddylive.link":["[\"aopr\",\"require\"]"],"player.pl":["[\"json-prune\",\"movie.advertising.ad_server\"]"],"jobzhub.store":["[\"nano-sib\",\"tid\",\"*\",\"0.02\"]"],"fitdynamos.com":["[\"nano-sib\",\"tid\",\"*\",\"0.02\"]"],"labgame.io":["[\"nano-sib\",\"tid\",\"*\",\"0.02\"]"],"sayphotobooth.com":["[\"nano-sib\",\"tp-time\",\"*\",\"0.001\"]"],"intercelestial.com":["[\"nano-stb\",\"\",\"*\",\"0.1\"]"],"dziennikbaltycki.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"dzienniklodzki.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"dziennikpolski24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"dziennikzachodni.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"echodnia.eu":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"expressbydgoski.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"expressilustrowany.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gazetakrakowska.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gazetalubuska.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gazetawroclawska.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gk24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gloswielkopolski.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gol24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gp24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gra.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"gs24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"kurierlubelski.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"motofakty.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"naszemiasto.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"nowiny24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"nowosci.com.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"nto.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"polskatimes.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"pomorska.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"poranny.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"sportowy24.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"strefaagro.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"strefabiznesu.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"stronakobiet.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"telemagazyn.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"to.com.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"wspolczesna.pl":["[\"set\",\"pp_adblock_is_off\",\"trueFunc\"]"],"abczdrowie.pl":["[\"aost\",\"WP.prebid\",\"onLoad\"]"],"job.mt.de":["[\"nostif\",\".call(null)\",\"10\"]"],"job.nw.de":["[\"nostif\",\".call(null)\",\"10\"]"],"uqload.co":["[\"acs\",\"document.createElement\",\"break;case $.\"]"],"yandex.com":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.net":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.org":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.de":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.fr":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.es":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.it":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.nl":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.co.uk":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.pl":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.ru":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"],"yandex.com.br":["[\"aopr\",\"Object.prototype.renderDirect):matches-path(/\\\\/(?:weather\\\\/|pogoda\\\\/|hava\\\\/)/\"]"]}};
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
