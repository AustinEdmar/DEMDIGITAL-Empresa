<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=yes">
  
  <link rel="canonical" href="https://player.vimeo.com/video/821030408">
  <meta name="googlebot" content="noindex,indexifembedded">
  
  
  <title>01 - Instalar o Laravel com Docker on Vimeo</title>
  <style>
      body, html, .player, .fallback {
          overflow: hidden;
          width: 100%;
          height: 100%;
          margin: 0;
          padding: 0;
      }
      .fallback {
          
              background-color: transparent;
          
      }
      .player.loading { opacity: 0; }
      .fallback iframe {
          position: fixed;
          left: 0;
          top: 0;
          width: 100%;
          height: 100%;
      }
  </style>
  <link rel="modulepreload" href="https://f.vimeocdn.com/p/4.46.96/js/player.pt-BR.module.js" crossorigin="anonymous">
  <link rel="modulepreload" href="https://f.vimeocdn.com/p/4.46.96/js/vendor.module.js" crossorigin="anonymous">
  <link rel="preload" href="https://f.vimeocdn.com/p/4.46.96/css/player.css" as="style">
</head>

<body>


<div class="vp-placeholder">
    <style>
        .vp-placeholder,
        .vp-placeholder-thumb,
        .vp-placeholder-thumb::before,
        .vp-placeholder-thumb::after {
            position: absolute;
            top: 0;
            bottom: 0;
            left: 0;
            right: 0;
        }
        .vp-placeholder {
            visibility: hidden;
            width: 100%;
            max-height: 100%;
            height: calc(1080 / 1920 * 100vw);
            max-width: calc(1920 / 1080 * 100vh);
            margin: auto;
        }
        .vp-placeholder-carousel {
            display: none;
            background-color: #000;
            position: absolute;
            left: 0;
            right: 0;
            bottom: -60px;
            height: 60px;
        }
    </style>

    

    
        <style>
            .vp-placeholder-thumb {
                overflow: hidden;
                width: 100%;
                max-height: 100%;
                margin: auto;
            }
            .vp-placeholder-thumb::before,
            .vp-placeholder-thumb::after {
                content: "";
                display: block;
                filter: blur(7px);
                margin: 0;
                background: url(https://i.vimeocdn.com/video/1661030467-ad2af629dec4b92893aa7ba93305676f4f7d9e14e95cf748f58b952ea7a464ba-d?mw=80&q=85) 50% 50% / contain no-repeat;
            }
            .vp-placeholder-thumb::before {
                 
                margin: -30px;
            }
        </style>
    

    <div class="vp-placeholder-thumb"></div>
    <div class="vp-placeholder-carousel"></div>
    <script>function placeholderInit(t,h,d,s,n,o){var i=t.querySelector(".vp-placeholder"),v=t.querySelector(".vp-placeholder-thumb");if(h){var p=function(){try{return window.self!==window.top}catch(a){return!0}}(),w=200,y=415,r=60;if(!p&&window.innerWidth>=w&&window.innerWidth<y){i.style.bottom=r+"px",i.style.maxHeight="calc(100vh - "+r+"px)",i.style.maxWidth="calc("+n+" / "+o+" * (100vh - "+r+"px))";var f=t.querySelector(".vp-placeholder-carousel");f.style.display="block"}}if(d){var e=new Image;e.onload=function(){var a=n/o,c=e.width/e.height;if(c<=.95*a||c>=1.05*a){var l=i.getBoundingClientRect(),g=l.right-l.left,b=l.bottom-l.top,m=window.innerWidth/g*100,x=window.innerHeight/b*100;v.style.height="calc("+e.height+" / "+e.width+" * "+m+"vw)",v.style.maxWidth="calc("+e.width+" / "+e.height+" * "+x+"vh)"}i.style.visibility="visible"},e.src=s}else i.style.visibility="visible"}
</script>
    <script>placeholderInit(document,  false ,  true , "https://i.vimeocdn.com/video/1661030467-ad2af629dec4b92893aa7ba93305676f4f7d9e14e95cf748f58b952ea7a464ba-d?mw=80\u0026q=85",  1920 ,  1080 );</script>
</div>

<div id="player" class="player"></div>
<script>window.playerConfig = {"cdn_url":"https://f.vimeocdn.com","vimeo_api_url":"api.vimeo.com","request":{"files":{"dash":{"cdns":{"akfire_interconnect_quic":{"avc_url":"https://vod-adaptive-ak.vimeocdn.com/exp=1787648856~acl=%2F6afc08bd-6dbd-46fb-ac8c-126447a56799%2Fpsid%3D4c819391217cfadb2e212a825e66ca584836afe31787645256%2F%2A~hmac=39c6d0923024b86d33a9fcfcc2ba7dc51ed966ce8f7079cf0d4ef6d2b5db9db1/6afc08bd-6dbd-46fb-ac8c-126447a56799/psid=4c819391217cfadb2e212a825e66ca584836afe31787645256/v2/playlist/av/primary/prot/cXNyPTE/playlist.json?omit=av1-hevc\u0026pathsig=8c953e4f~3fr6ueMZYsPaTmyIfiwXxP4ZXiwu8mX5dp22t14v6wU\u0026qsr=1\u0026r=dXM%3D\u0026rh=qA8wP","origin":"gcs","url":"https://vod-adaptive-ak.vimeocdn.com/exp=1787648856~acl=%2F6afc08bd-6dbd-46fb-ac8c-126447a56799%2Fpsid%3D4c819391217cfadb2e212a825e66ca584836afe31787645256%2F%2A~hmac=39c6d0923024b86d33a9fcfcc2ba7dc51ed966ce8f7079cf0d4ef6d2b5db9db1/6afc08bd-6dbd-46fb-ac8c-126447a56799/psid=4c819391217cfadb2e212a825e66ca584836afe31787645256/v2/playlist/av/primary/prot/cXNyPTE/playlist.json?pathsig=8c953e4f~3fr6ueMZYsPaTmyIfiwXxP4ZXiwu8mX5dp22t14v6wU\u0026qsr=1\u0026r=dXM%3D\u0026rh=qA8wP"},"fastly_skyfire":{"avc_url":"https://skyfire.vimeocdn.com/1787648856-0x1ecaf9c5fce34eed0de13eba33b147b50447dae3/6afc08bd-6dbd-46fb-ac8c-126447a56799/psid=4c819391217cfadb2e212a825e66ca584836afe31787645256/v2/playlist/av/primary/prot/cXNyPTE/playlist.json?omit=av1-hevc\u0026pathsig=8c953e4f~3fr6ueMZYsPaTmyIfiwXxP4ZXiwu8mX5dp22t14v6wU\u0026qsr=1\u0026r=dXM%3D\u0026rh=qA8wP","origin":"gcs","url":"https://skyfire.vimeocdn.com/1787648856-0x1ecaf9c5fce34eed0de13eba33b147b50447dae3/6afc08bd-6dbd-46fb-ac8c-126447a56799/psid=4c819391217cfadb2e212a825e66ca584836afe31787645256/v2/playlist/av/primary/prot/cXNyPTE/playlist.json?pathsig=8c953e4f~3fr6ueMZYsPaTmyIfiwXxP4ZXiwu8mX5dp22t14v6wU\u0026qsr=1\u0026r=dXM%3D\u0026rh=qA8wP"}},"default_cdn":"fastly_skyfire","separate_av":true,"streams":[{"profile":"164","id":"cacee508-636c-4d57-8df2-5c66f353e701","fps":30,"quality":"360p"},{"profile":"174","id":"58d57c31-06b2-4500-b42c-ecfb5774923d","fps":30,"quality":"720p"},{"profile":"169","id":"36d76472-6945-4d20-9c84-60f7fe7f8116","fps":30,"quality":"1080p"},{"profile":"165","id":"9fc809ce-2e81-497f-aa13-3ac23c0965bd","fps":30,"quality":"540p"},{"profile":"139","id":"bd92c5bc-f9a6-491f-9d0f-c9d617f88f96","fps":30,"quality":"240p"}],"streams_avc":[{"profile":"139","id":"bd92c5bc-f9a6-491f-9d0f-c9d617f88f96","fps":30,"quality":"240p"},{"profile":"164","id":"cacee508-636c-4d57-8df2-5c66f353e701","fps":30,"quality":"360p"},{"profile":"174","id":"58d57c31-06b2-4500-b42c-ecfb5774923d","fps":30,"quality":"720p"},{"profile":"169","id":"36d76472-6945-4d20-9c84-60f7fe7f8116","fps":30,"quality":"1080p"},{"profile":"165","id":"9fc809ce-2e81-497f-aa13-3ac23c0965bd","fps":30,"quality":"540p"}]},"hls":{"cdns":{"akfire_interconnect_quic":{"avc_url":"https://vod-adaptive-ak.vimeocdn.com/exp=1787648856~acl=%2F6afc08bd-6dbd-46fb-ac8c-126447a56799%2Fpsid%3D4c819391217cfadb2e212a825e66ca584836afe31787645256%2F%2A~hmac=39c6d0923024b86d33a9fcfcc2ba7dc51ed966ce8f7079cf0d4ef6d2b5db9db1/6afc08bd-6dbd-46fb-ac8c-126447a56799/psid=4c819391217cfadb2e212a825e66ca584836afe31787645256/v2/playlist/av/primary/prot/cXNyPTE/playlist.m3u8?omit=av1-hevc-opus\u0026pathsig=8c953e4f~hm4YCW16NIp5kQ7PujkDfVrYOj19vHDzyloVr5J7ZJU\u0026qsr=1\u0026r=dXM%3D\u0026rh=qA8wP\u0026sf=fmp4","origin":"gcs","url":"https://vod-adaptive-ak.vimeocdn.com/exp=1787648856~acl=%2F6afc08bd-6dbd-46fb-ac8c-126447a56799%2Fpsid%3D4c819391217cfadb2e212a825e66ca584836afe31787645256%2F%2A~hmac=39c6d0923024b86d33a9fcfcc2ba7dc51ed966ce8f7079cf0d4ef6d2b5db9db1/6afc08bd-6dbd-46fb-ac8c-126447a56799/psid=4c819391217cfadb2e212a825e66ca584836afe31787645256/v2/playlist/av/primary/prot/cXNyPTE/playlist.m3u8?omit=opus\u0026pathsig=8c953e4f~hm4YCW16NIp5kQ7PujkDfVrYOj19vHDzyloVr5J7ZJU\u0026qsr=1\u0026r=dXM%3D\u0026rh=qA8wP\u0026sf=fmp4"},"fastly_skyfire":{"avc_url":"https://skyfire.vimeocdn.com/1787648856-0x1ecaf9c5fce34eed0de13eba33b147b50447dae3/6afc08bd-6dbd-46fb-ac8c-126447a56799/psid=4c819391217cfadb2e212a825e66ca584836afe31787645256/v2/playlist/av/primary/prot/cXNyPTE/playlist.m3u8?omit=av1-hevc-opus\u0026pathsig=8c953e4f~hm4YCW16NIp5kQ7PujkDfVrYOj19vHDzyloVr5J7ZJU\u0026qsr=1\u0026r=dXM%3D\u0026rh=qA8wP\u0026sf=fmp4","origin":"gcs","url":"https://skyfire.vimeocdn.com/1787648856-0x1ecaf9c5fce34eed0de13eba33b147b50447dae3/6afc08bd-6dbd-46fb-ac8c-126447a56799/psid=4c819391217cfadb2e212a825e66ca584836afe31787645256/v2/playlist/av/primary/prot/cXNyPTE/playlist.m3u8?omit=opus\u0026pathsig=8c953e4f~hm4YCW16NIp5kQ7PujkDfVrYOj19vHDzyloVr5J7ZJU\u0026qsr=1\u0026r=dXM%3D\u0026rh=qA8wP\u0026sf=fmp4"}},"default_cdn":"fastly_skyfire","separate_av":true}},"file_codecs":{"av1":[],"avc":["bd92c5bc-f9a6-491f-9d0f-c9d617f88f96","cacee508-636c-4d57-8df2-5c66f353e701","58d57c31-06b2-4500-b42c-ecfb5774923d","36d76472-6945-4d20-9c84-60f7fe7f8116","9fc809ce-2e81-497f-aa13-3ac23c0965bd"],"hevc":{"dvh1":[],"hdr":[],"sdr":[]}},"lang":"pt-BR","referrer":"https://academy.especializati.com.br/","cookie_domain":".vimeo.com","signature":"6ba466033dc19f6d17ae5c75d1541a32","timestamp":1787645256,"expires":3600,"thumb_preview":{"url":"https://videoapi-sprites.vimeocdn.com/video-sprites/image/c580c33f-da4c-407a-a123-39af6e97ba24.0.webp?ClientID=sulu\u0026Expires=1787648782\u0026Signature=f0e0871026156f199727211550077f48ca414609","height":2640,"width":4686,"frame_height":240,"frame_width":426,"columns":11,"frames":120},"currency":"USD","session":"4c819391217cfadb2e212a825e66ca584836afe31787645256","cookie":{"volume":0.688,"quality":null,"hd":0,"captions":null,"transcript":null,"captions_styles":{"color":null,"fontSize":null,"fontFamily":null,"fontOpacity":null,"bgOpacity":null,"windowColor":null,"windowOpacity":null,"bgColor":null,"edgeStyle":null},"audio_language":null,"audio_kind":null,"qoe_survey_vote":0},"build":{"backend":"4ce22c6","js":"4.46.96"},"urls":{"js":"https://f.vimeocdn.com/p/4.46.96/js/player.pt-BR.js","js_base":"https://f.vimeocdn.com/p/4.46.96/js","js_module":"https://f.vimeocdn.com/p/4.46.96/js/player.pt-BR.module.js","js_vendor_module":"https://f.vimeocdn.com/p/4.46.96/js/vendor.module.js","locales_js":{"de-DE":"https://f.vimeocdn.com/p/4.46.96/js/player.de-DE.js","en":"https://f.vimeocdn.com/p/4.46.96/js/player.js","es":"https://f.vimeocdn.com/p/4.46.96/js/player.es.js","fr-FR":"https://f.vimeocdn.com/p/4.46.96/js/player.fr-FR.js","ja-JP":"https://f.vimeocdn.com/p/4.46.96/js/player.ja-JP.js","ko-KR":"https://f.vimeocdn.com/p/4.46.96/js/player.ko-KR.js","pt-BR":"https://f.vimeocdn.com/p/4.46.96/js/player.pt-BR.js","zh-CN":"https://f.vimeocdn.com/p/4.46.96/js/player.zh-CN.js"},"ambisonics_js":"https://f.vimeocdn.com/p/external/ambisonics.min.js","barebone_js":"https://f.vimeocdn.com/p/4.46.96/js/barebone.js","chromeless_js":"https://f.vimeocdn.com/p/4.46.96/js/chromeless.js","three_js":"https://f.vimeocdn.com/p/external/three.rvimeo.min.js","vuid_js":"https://f.vimeocdn.com/js_opt/modules/utils/vuid.min.js","hive_sdk":"https://f.vimeocdn.com/p/external/hive-sdk.js","hive_interceptor":"https://f.vimeocdn.com/p/external/hive-interceptor.js","proxy":"https://player.vimeo.com/static/proxy.html","css":"https://f.vimeocdn.com/p/4.46.96/css/player.css","chromeless_css":"https://f.vimeocdn.com/p/4.46.96/css/chromeless.css","fresnel":"https://arclight.vimeo.com/add/player-stats","player_telemetry_url":"https://arclight.vimeo.com/player-events","telemetry_base":"https://lensflare.vimeo.com"},"flags":{"plays":1,"dnt":0,"autohide_controls":0,"preload_video":"metadata_on_hover","qoe_survey_forced":0,"ai_widget":0,"ecdn_delta_updates":0,"disable_mms":0,"check_clip_skipping_forward":0,"disable_orion_standalone":0,"disable_picox_standalone":0,"picox_sampling":{"fake_door_sample_rate":100},"orion_rollout_percentage":100,"heartbeat_cadence_policy":{"rapid_seek_threshold_ms":2000,"cadence_ladder":[{"video_max_duration_sec":null,"ramp":[10]}]},"picox_session_segment_id_ceiling":500},"country":"US","client":{"ip":"149.40.62.22"},"ab_tests":{"disable_netinfo_startup":{"group":"variant","track":true,"data":{"seed_speed":5}},"hls_js_vod":{"group":"control","track":true,"data":null},"prune_renditions_540p":{"group":"control","track":true,"data":null},"scrub_playback_strategy":{"group":"variant","track":true,"data":null},"starting_stream_bitrate":{"group":"control","track":true,"data":null},"startup_disable_upshifts":{"group":"control","track":true,"data":null},"startup_timeout_downshift":{"group":"variant","track":true,"data":{"timeout_ms":3000}}},"atid":"1375502538.1787645256","ai_widget_signature":"142e408df44fd7d3f740f2c9d67de82f7dab19c4f65c672e0a70115e48ab65bf_1787648856","config_refresh_url":"https://player.vimeo.com/video/821030408/config/request?atid=1375502538.1787645256\u0026expires=3600\u0026referrer=https%3A%2F%2Facademy.especializati.com.br%2F\u0026session=4c819391217cfadb2e212a825e66ca584836afe31787645256\u0026signature=6ba466033dc19f6d17ae5c75d1541a32\u0026time=1787645256\u0026v=1"},"player_url":"player.vimeo.com","video":{"id":821030408,"title":"01 - Instalar o Laravel com Docker","width":1920,"height":1080,"duration":253,"url":"","share_url":"https://vimeo.com/821030408","embed_code":"\u003ciframe title=\"vimeo-player\" src=\"https://player.vimeo.com/video/821030408?h=cee8fd600a\" width=\"640\" height=\"360\" frameborder=\"0\" referrerpolicy=\"strict-origin-when-cross-origin\" allow=\"autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share\"   allowfullscreen\u003e\u003c/iframe\u003e","default_to_hd":0,"privacy":"disable","embed_permission":"whitelist","thumbnail_url":"https://i.vimeocdn.com/video/1661030467-ad2af629dec4b92893aa7ba93305676f4f7d9e14e95cf748f58b952ea7a464ba-d","owner":{"id":36800989,"name":"EspecializaTi","img":"https://i.vimeocdn.com/portrait/59322742_60x60?sig=990a343aee4226e94a90f847bc9a8c5837df76ddb4d49c92220b1bcfdd5ecc41\u0026v=1\u0026region=us","img_2x":"https://i.vimeocdn.com/portrait/59322742_60x60?sig=990a343aee4226e94a90f847bc9a8c5837df76ddb4d49c92220b1bcfdd5ecc41\u0026v=1\u0026region=us","url":"https://vimeo.com/especializati","account_type":"plus"},"spatial":0,"live_event":null,"version":{"current":null,"available":[{"id":547190114,"file_id":3593918532,"is_current":true}]},"unlisted_hash":null,"rating":{"id":3},"fps":30,"bypass_token":"eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJjbGlwX2lkIjo4MjEwMzA0MDgsImV4cCI6MTc4NzY0ODg4MH0.Yr-0zcWZSAUQQirnwjSjexJ12u8tnwgAnkBWb7c0C6g","channel_layout":"stereo","ai":0,"locale":""},"user":{"id":0,"team_id":0,"team_origin_user_id":0,"account_type":"none","liked":0,"watch_later":0,"owner":0,"mod":0,"logged_in":0,"private_mode_enabled":0,"vimeo_api_client_token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzZXNzaW9uX2lkIjoiNGM4MTkzOTEyMTdjZmFkYjJlMjEyYTgyNWU2NmNhNTg0ODM2YWZlMzE3ODc2NDUyNTYiLCJleHAiOjE3ODc2NDg4NTYsImFwcF9pZCI6MTE4MzU5LCJzY29wZXMiOiJwdWJsaWMgc3RhdHMifQ.jI2DniaFVOqsOjETzCMqI7g2ZsLes8FTsNnW9kCn_cI"},"view":1,"vimeo_url":"vimeo.com","embed":{"audio_track":"","autoplay":0,"autopause":1,"dnt":0,"editor":0,"keyboard":1,"log_plays":1,"loop":0,"muted":0,"on_site":0,"texttrack":"","transparent":1,"outro":"text","playsinline":1,"quality":null,"player_id":"","api":null,"app_id":"","color":"ff9933","color_one":"000000","color_two":"ff9933","color_three":"ffffff","color_four":"000000","context":"embed.main","settings":{"auto_pip":1,"badge":0,"byline":0,"collections":0,"color":0,"force_color_one":0,"force_color_two":0,"force_color_three":0,"force_color_four":0,"embed":0,"fullscreen":0,"like":0,"logo":0,"playbar":1,"portrait":0,"pip":1,"share":0,"spatial_compass":0,"spatial_label":0,"speed":1,"title":0,"volume":1,"watch_later":0,"watch_full_video":1,"controls":1,"airplay":1,"audio_tracks":1,"chapters":1,"chromecast":1,"cc":1,"cc_track_menu":1,"transcript":1,"quality":1,"play_button_position":0,"ask_ai":0,"skipping_forward":1,"debug_payload_collection_policy":"default"},"create_interactive":{"has_create_interactive":false,"viddata_url":""},"min_quality":null,"max_quality":null,"initial_quality":null,"prefer_mms":1}}</script>
<script>const fullscreenSupported="exitFullscreen"in document||"webkitExitFullscreen"in document||"webkitCancelFullScreen"in document||"mozCancelFullScreen"in document||"msExitFullscreen"in document||"webkitEnterFullScreen"in document.createElement("video");var isIE=checkIE(window.navigator.userAgent),incompatibleBrowser=!fullscreenSupported||isIE;window.noModuleLoading=!1,window.dynamicImportSupported=!1,window.cssLayersSupported=typeof CSSLayerBlockRule<"u",window.isInIFrame=function(){try{return window.self!==window.top}catch(e){return!0}}(),!window.isInIFrame&&/twitter/i.test(navigator.userAgent)&&window.playerConfig.video.url&&(window.location=window.playerConfig.video.url),window.playerConfig.request.lang&&document.documentElement.setAttribute("lang",window.playerConfig.request.lang),window.loadScript=function(e){var n=document.getElementsByTagName("script")[0];n&&n.parentNode?n.parentNode.insertBefore(e,n):document.head.appendChild(e)},window.loadVUID=function(){if(!window.playerConfig.request.flags.dnt&&!window.playerConfig.embed.dnt){window._vuid=[["pid",window.playerConfig.request.session]];var e=document.createElement("script");e.async=!0,e.src=window.playerConfig.request.urls.vuid_js,window.loadScript(e)}},window.loadCSS=function(e,n){var i={cssDone:!1,startTime:new Date().getTime(),link:e.createElement("link")};return i.link.rel="stylesheet",i.link.href=n,e.getElementsByTagName("head")[0].appendChild(i.link),i.link.onload=function(){i.cssDone=!0},i},window.loadLegacyJS=function(e,n){if(incompatibleBrowser){var i=e.querySelector(".vp-placeholder");i&&i.parentNode&&i.parentNode.removeChild(i);let a=`/video/${window.playerConfig.video.id}/fallback`;window.playerConfig.request.referrer&&(a+=`?referrer=${window.playerConfig.request.referrer}`),n.innerHTML=`<div class="fallback"><iframe title="unsupported message" src="${a}" frameborder="0"></iframe></div>`}else{n.className="player loading";var t=window.loadCSS(e,window.playerConfig.request.urls.css),r=e.createElement("script"),o=!1;r.src=window.playerConfig.request.urls.js,window.loadScript(r),r["onreadystatechange"in r?"onreadystatechange":"onload"]=function(){!o&&(!this.readyState||this.readyState==="loaded"||this.readyState==="complete")&&(o=!0,playerObject=new VimeoPlayer(n,window.playerConfig,t.cssDone||{link:t.link,startTime:t.startTime}))},window.loadVUID()}};function checkIE(e){e=e&&e.toLowerCase?e.toLowerCase():"";function n(r){return r=r.toLowerCase(),new RegExp(r).test(e);return browserRegEx}var i=n("msie")?parseFloat(e.replace(/^.*msie (\d+).*$/,"$1")):!1,t=n("trident")?parseFloat(e.replace(/^.*trident\/(\d+)\.(\d+).*$/,"$1.$2"))+4:!1;return i||t}
</script>
<script nomodule>
  window.noModuleLoading = true;
  var playerEl = document.getElementById('player');
  window.loadLegacyJS(document, playerEl);
</script>
<script type="module">try{import("").catch(()=>{})}catch(t){}window.dynamicImportSupported=!0;
</script>
<script type="module">if(!window.dynamicImportSupported||!window.cssLayersSupported){if(!window.noModuleLoading){window.noModuleLoading=!0;var playerEl=document.getElementById("player");window.loadLegacyJS(document,playerEl)}var moduleScriptLoader=document.getElementById("js-module-block");moduleScriptLoader&&moduleScriptLoader.parentElement.removeChild(moduleScriptLoader)}
</script>
<script type="module" id="js-module-block">if(!window.noModuleLoading&&window.dynamicImportSupported&&window.cssLayersSupported){const n=document.getElementById("player"),e=window.loadCSS(document,window.playerConfig.request.urls.css);import(window.playerConfig.request.urls.js_module).then(function(o){new o.VimeoPlayer(n,window.playerConfig,e.cssDone||{link:e.link,startTime:e.startTime}),window.loadVUID()}).catch(function(o){throw/TypeError:[A-z ]+import[A-z ]+module/gi.test(o)&&window.loadLegacyJS(document,n),o})}
</script>

<script type="application/ld+json">{"embedUrl":"https://player.vimeo.com/video/821030408?h=cee8fd600a","thumbnailUrl":"https://i.vimeocdn.com/video/1661030467-ad2af629dec4b92893aa7ba93305676f4f7d9e14e95cf748f58b952ea7a464ba-d?f=webp","name":"01 - Instalar o Laravel com Docker","description":"This is \"01 - Instalar o Laravel com Docker\" by \"EspecializaTi\" on Vimeo, the home for high quality videos and the people who love them.","duration":"PT253S","uploadDate":"2023-04-25T15:53:27-04:00","@context":"https://schema.org/","@type":"VideoObject"}</script>

</body>
</html>





docker-compose run --rm artisan tinker --execute="
\$signer = app(\App\Services\Agt\SignatureService::class);

\$documentType = 'FR';
\$documentNo = 'FR FR2026S1/1';
\$taxRegistrationNumber = config('agt.tax_registration_number');
\$documentDate = now()->format('Y-m-d');

\$documentTotals = ['taxPayable' => '70.00', 'netTotal' => '500.00', 'grossTotal' => '570.00'];

\$documentForSignature = [
    'documentNo' => \$documentNo,
    'documentType' => \$documentType,
    'documentDate' => \$documentDate,
    'customerTaxID' => '999999999',
    'customerCountry' => 'AO',
    'companyName' => 'DEM DIGITAL',
    'documentTotals' => \$documentTotals,
];

\$jwsDocumentSignature = \$signer->signDocument(\$documentForSignature, \$taxRegistrationNumber, config('agt.private_key_path'));

\$softwareInfoDetail = [
    'productId' => config('agt.software.product_id'),
    'productVersion' => config('agt.software.product_version'),
    'softwareValidationNumber' => config('agt.software.software_validation_number'),
    'signatureVersion' => 1,
];
\$jwsSoftwareSignature = \$signer->signSoftwareInfo(\$softwareInfoDetail, config('agt.software_private_key_path') ?? config('agt.private_key_path'));

\$document = array_merge(\$documentForSignature, [
    'documentStatus' => 'N',
    'jwsDocumentSignature' => \$jwsDocumentSignature,
    'systemEntryDate' => now()->format('Y-m-d\TH:i:s'),
    'lines' => [[
        'lineNumber' => '1',
        'operationType' => 'TB',
        'productCode' => 'PROD001',
        'productDescription' => 'Produto Exemplo',
        'quantity' => '2.000',
        'unitOfMeasure' => 'UN',
        'unitPriceBase' => '250.00',
        'unitPrice' => '250.00',
        'debitAmount' => '500.00',
        'creditAmount' => '0.00',
        'taxes' => [[
            'taxType' => 'IVA',
            'taxCountryRegion' => 'AO',
            'taxCode' => 'NOR',
            'taxPercentage' => '14.00',
            'taxContribution' => '70.00',
        ]],
        'settlementAmount' => '0.00',
    ]],
]);

\$payload = [
    'schemaVersion' => config('agt.schema_version'),
    'submissionUUID' => (string) \Illuminate\Support\Str::uuid(),
    'taxRegistrationNumber' => \$taxRegistrationNumber,
    'submissionTimeStamp' => now()->toIso8601String(),
    'softwareInfo' => ['softwareInfoDetail' => \$softwareInfoDetail, 'jwsSoftwareSignature' => \$jwsSoftwareSignature],
    'numberOfEntries' => '1',
    'documents' => [\$document],
];

file_put_contents(storage_path('app/fr.json'), json_encode(\$payload, JSON_PRETTY_PRINT));
echo 'OK: fr.json gravado';
"
cat ./src/storage/app/fr.json