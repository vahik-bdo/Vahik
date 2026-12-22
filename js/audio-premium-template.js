const vahePremiumTemplate=`<style>
:host{position:fixed;inset:auto max(12px,env(safe-area-inset-right)) max(var(--lift,12px),env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));z-index:44;pointer-events:none;display:block;font:500 14px/1.3 Manrope,system-ui,sans-serif;color:var(--fg);transition:bottom .28s ease}
:host([hidden]),[hidden]{display:none!important}
:host(.panel){z-index:295;left:max(12px,calc(100% - var(--panel-width) + 12px))}
*{box-sizing:border-box}


.shell{--spring:cubic-bezier(.21,.85,.23,1);--edge:color-mix(in srgb,var(--head) 24%,transparent);max-width:700px;margin:auto;position:relative}
button,input{appearance:none;cursor:pointer;border:0;padding:0;background:none;color:inherit;touch-action:manipulation}
button{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;transition:opacity .15s}
button:active{opacity:.7}
#prev[aria-disabled="true"],#next[aria-disabled="true"]{opacity:.44;cursor:default}
button:focus-visible,input:focus-visible{outline:2px solid var(--head);outline-offset:2px}
svg{width:20px;height:20px;fill:currentColor;display:block}
#pl{background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(26px) saturate(140%);-webkit-backdrop-filter:blur(26px) saturate(140%);border:1px solid var(--edge);border-radius:32px;box-shadow:0 10px 36px -12px #0006,inset 0 1px 1px #fff2;pointer-events:auto;padding:8px 12px 4px;transform-origin:50% 80%;transition:opacity .24s,transform .46s var(--spring),visibility 0s}
.row{display:flex;align-items:center}
.label{flex:1;min-width:0;position:relative;padding:0 8px}
.label>*{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#mt{font-size:14px;letter-spacing:-.02em}
#ms{font-size:12px;margin-top:3px;font-variant-numeric:tabular-nums;opacity:.8}
#mplay{background:var(--head);color:var(--bg)}

.track{position:relative;display:block;height:26px;margin:0 8px}
.voice,#seek{position:absolute;inset:0;width:100%;height:100%;margin:0}
#seek{opacity:0;touch-action:pan-y}
.track:has(:focus-visible){outline:1px solid var(--head);border-radius:9px}
.voice{top:3px;height:20px;stroke:var(--head);stroke-width:3;stroke-linecap:round;fill:none}
.quiet-bars{opacity:.32}.heard-bars{clip-path:inset(0 calc(100% - var(--f,0)*100%) 0 0);transition:clip-path .24s linear}
#toast{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);background:var(--bg);padding:12px;border-radius:16px;opacity:0}
#toast.on{opacity:1}
@media(max-width:430px){#pl{padding-inline:7px}.label{padding-inline:5px}#ms{font-size:11px}#mt{font-size:13px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after,:host{animation:none!important;transition:none!important}}
.lite *,.lite *:before,.lite *:after{animation:none!important;transition:none!important}
.lite #pl{background:var(--bg);backdrop-filter:none}
#mplay{position:relative;background:none;color:var(--bg);isolation:isolate}
#mplay:before{content:"";position:absolute;inset:5px;background:color-mix(in srgb,var(--head) 40%,var(--fg));border-radius:50%;z-index:-1}
#mplay svg{width:17px;height:18px}
#mplay path{transition:opacity .24s}
#mplay[data-icon=play] .pause,#mplay[data-icon=pause] .play{opacity:0}
.label{width:auto;height:44px;display:block;text-align:left;color:inherit;font:inherit;border-radius:10px;cursor:pointer}
#elapsed,#remaining,#openChapter{display:none}
.transport{display:flex;align-items:center;flex:none}
.track .focus-bars{stroke:var(--fg);opacity:0;transition:opacity .18s}
.track.aim .focus-bars{opacity:.95;clip-path:inset(0 max(0%,calc(100% - var(--aim) - 9px)) 0 max(0%,calc(var(--aim) - 9px)))}
.track.aim .heard-bars{transition:none}
#seek::-webkit-slider-thumb{appearance:none;width:1px;height:100%}
#prev{display:grid}
button, .transport button{flex-shrink:0}
.label{height:auto;min-height:44px;justify-items:stretch}
.label>small,.label>b{width:100%;max-width:100%}
#msource{display:none}
#mt{font-size:15px;line-height:1.22}
#ms{margin-top:2px;line-height:1.25}
#pl{position:relative;overflow:hidden;border-radius:30px;padding-block:6px 4px;transform-origin:50% calc(100% - 7px);transform:none;opacity:1;visibility:visible;transition:transform .32s cubic-bezier(.22,.65,.32,1),opacity .24s ease,visibility 0s}
#pl:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(120deg,#fff1,transparent 38%,transparent 70%,#fff1);border-radius:inherit}
.shell.folded #pl{transform:scale(var(--fold-x,.18),.14);opacity:0;visibility:hidden;pointer-events:none;transition:transform .32s cubic-bezier(.22,.65,.32,1),opacity .24s ease,visibility 0s .32s}
.track{height:18px;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:6px;align-items:center}
#elapsed,#remaining{display:block;font-size:10px;opacity:.7;font-variant-numeric:tabular-nums;white-space:nowrap}
.seek-wrap{position:relative;height:18px;min-width:0}
.voice{top:1px;height:16px}
#fold{background:none;border:0;border-radius:50%;font-size:22px;color:var(--fg)}
#fold:before{content:"×";line-height:1}
@media(max-width:880px) and (hover:none),(max-width:880px) and (pointer:coarse){
 #fold{touch-action:none;cursor:grab}
 #fold:before{content:"";width:23px;height:4px;border-radius:4px;background:currentColor;opacity:.62}
}
#playerOptions{font-size:21px;width:36px}
#options{position:absolute;right:0;bottom:calc(100% + 8px);width:min(260px,100%);max-height:min(50dvh,330px);overflow:auto;padding:10px 12px;pointer-events:auto;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(20px);border:1px solid var(--edge);border-radius:18px;box-shadow:0 10px 25px #0003}
/* In short landscape the close button above the player must remain tappable. */
@media (max-width:880px) and (max-height:500px) and (orientation:landscape) and (pointer:coarse){
 :host(.panel){left:max(12px,env(safe-area-inset-left),calc(100% - var(--panel-width) + 12px))}
 :host(.panel) #options{
  max-height:min(50dvh,max(44px,calc(100dvh - max(var(--lift,12px),env(safe-area-inset-bottom)) - var(--player-layout-height,74px) - 16px - max(var(--commentary-head-edge,0px),env(safe-area-inset-top)))));
  overscroll-behavior-y:contain
 }
}
#options button{width:100%;height:auto;min-height:38px;display:flex;text-align:left;justify-content:flex-start;border-radius:8px;padding:4px}
#sourceInfo{display:block;color:var(--head);font-size:12px;padding:5px 4px 8px;border-bottom:1px solid var(--edge);overflow-wrap:anywhere}
#options label{display:flex;align-items:center;gap:8px;justify-content:space-between;min-height:42px;padding:4px}
#options select{max-width:100%;font:inherit;background:var(--bg);color:var(--fg);border:1px solid var(--edge);border-radius:8px;padding:5px}
#options input{appearance:auto;width:100px;accent-color:var(--head)}
#options #openChapter:not([hidden]){display:flex}
.jump-actions{display:flex;gap:8px}
.jump-actions button{justify-content:center!important;flex:1;width:auto}
@media(max-width:430px){#mt{font-size:14px}.label{padding-inline:3px}}
@media(prefers-reduced-motion:reduce){.shell #pl,.shell.folded #pl{transition:none}}
/* Curtain: the folded player is a thin colour-shifting bar. */
#curtain{display:block;position:absolute;left:calc(50% - 56px);bottom:0;width:112px;height:44px;z-index:3;border-radius:22px;pointer-events:none;touch-action:none;opacity:0;visibility:hidden;transition:opacity .24s ease,visibility 0s .32s}
.shell.folded.curtain #curtain{opacity:1;visibility:visible;pointer-events:auto;transition:opacity .24s ease,visibility 0s}
#curtain .bar{position:absolute;left:0;right:0;bottom:7px;height:9px;border-radius:9px;background:linear-gradient(90deg,color-mix(in srgb,var(--head) 35%,transparent),color-mix(in srgb,var(--head) 55%,transparent) 50%,color-mix(in srgb,var(--head) 35%,transparent));border:1px solid color-mix(in srgb,var(--head) 34%,transparent);backdrop-filter:blur(8px);transform-origin:50% 100%;
 box-shadow:0 0 8px color-mix(in srgb,var(--head) 20%,transparent),inset 0 1px 0 rgb(255 255 255 / .25)}
.light #curtain .bar{box-shadow:0 0 0 1px rgb(0 0 0 / .12),0 1px 5px rgb(0 0 0 / .22),inset 0 1px 0 rgb(255 255 255 / .35)}
/* One glass silhouette replaces the flat paint only while it has a real waveform. */
#curtain .curtain-wave{position:absolute;display:none;pointer-events:none;inset:-4px auto auto 0;width:112px;height:17px;overflow:visible;filter:drop-shadow(0 1px 4px rgb(0 0 0 / .32)) drop-shadow(0 0 6px color-mix(in srgb,var(--head) 31%,transparent))}
.light #curtain .curtain-wave{filter:drop-shadow(0 1px 3px rgb(0 0 0 / .24))}
.curtain-stop-side{stop-color:color-mix(in srgb,var(--head) 48%,transparent)}
.curtain-stop-mid{stop-color:color-mix(in srgb,var(--head) 64%,transparent)}
@media(prefers-reduced-motion:no-preference){
 #curtain .bar[data-live]{background:none;box-shadow:none;border-color:transparent;backdrop-filter:none}
 #curtain .bar[data-live] .curtain-wave{display:block}
}
/* Hover changes paint only. */
@media(hover:hover) and (pointer:fine){#curtain:hover .bar:not([data-live]){box-shadow:0 0 12px color-mix(in srgb,var(--head) 55%,transparent),0 1px 5px rgb(0 0 0 / .35),inset 0 1px 0 rgb(255 255 255 / .45)}}
#curtain:focus-visible{outline:2px solid var(--head);outline-offset:-2px}


:host #pl{
 background:linear-gradient(163deg,var(--crystal-lustre),transparent 20%,transparent 76%,var(--crystal-lustre)),var(--crystal-surface)!important;
 border-color:transparent!important;box-shadow:var(--crystal-in),0 12px 26px -18px var(--crystal-shade)!important;
 backdrop-filter:blur(8px) saturate(110%)!important;-webkit-backdrop-filter:blur(8px) saturate(110%)!important;
}
:host #pl::after{display:none}
:host #mplay{box-shadow:none!important}
:host #fold{border-color:transparent!important;background:color-mix(in srgb,var(--head) 10%,transparent)!important;box-shadow:none!important}
:host .shell.lite #pl{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:var(--bg)!important}

</style>
<div class="shell">
<aside id="pl" hidden>
 <div class="row">
 <button id="fold" type="button"></button>
 <button class="label" aria-describedby="ms" aria-expanded="false" aria-controls="options"><small id="msource"></small><b id="mt"></b><small id="ms"></small></button>
 <div class="transport"><button id="prev" aria-disabled="true"><svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zm13 0v14L9 12z"/></svg></button>
 
 <button id="mplay"><svg viewBox="0 0 24 24"><path class="play" d="M6 3v18l15-9z"/><path class="pause" d="M5 4h5v16H5zm9 0h5v16h-5z"/></svg></button>
 
 <button id="next" aria-disabled="true"><svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM5 5v14l10-7z"/></svg></button>
 </div><button id="playerOptions" type="button" aria-expanded="false" aria-controls="options">⋯</button>
 </div>
 <div class="track"><span id="elapsed"></span><div class="seek-wrap"><svg class="voice" aria-hidden="true" preserveAspectRatio="none"><defs><path id="voice-bars"/></defs><use href="#voice-bars" class="quiet-bars"/><use href="#voice-bars" class="heard-bars"/><use href="#voice-bars" class="focus-bars"/></svg><input id="seek" type="range" min="0" step=".1"></div><span id="remaining"></span></div>
</aside>
<div id="options" hidden>
 <small id="sourceInfo"></small>
 <label><span id="rateLabel"></span><select id="rate"></select></label>
 <label id="volumeRow"><span id="volumeLabel"></span><input id="volume" type="range" min="0" max="1" step=".05"></label>
 <div class="jump-actions"><button id="rewind" type="button">−15 s</button><button id="forward" type="button">+15 s</button></div>
 <button type="button" id="openChapter" hidden></button>
 <button type="button" id="stopPlayer"></button>
</div>
<button id="curtain" type="button" inert><span class="bar"><svg class="curtain-wave" viewBox="0 0 112 17" aria-hidden="true" focusable="false"><defs><linearGradient id="curtain-glass" x1="0" x2="112" gradientUnits="userSpaceOnUse"><stop offset="0" class="curtain-stop-side"/><stop offset=".5" class="curtain-stop-mid"/><stop offset="1" class="curtain-stop-side"/></linearGradient><linearGradient id="curtain-rim" x1="0" x2="0" y1="2" y2="15" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".60"/><stop offset=".52" stop-color="#fff" stop-opacity=".23"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs><path fill="url(#curtain-glass)" stroke="url(#curtain-rim)" stroke-width=".75" stroke-linejoin="round"/></svg></span></button>
<div id="toast" role="status"></div>
</div>`;

