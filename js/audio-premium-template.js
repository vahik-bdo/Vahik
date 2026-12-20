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
#fold{color:var(--head);background:linear-gradient(140deg,var(--edge),transparent);border:1px solid var(--edge);border-radius:16px}
#fold svg{width:24px;height:28px}
#mplay{background:var(--head);color:var(--bg)}

.track{position:relative;display:block;height:26px;margin:0 8px}
.voice,#seek{position:absolute;inset:0;width:100%;height:100%;margin:0}
#seek{opacity:0;touch-action:pan-y}
.track:has(:focus-visible){outline:1px solid var(--head);border-radius:9px}
.voice{top:3px;height:20px;stroke:var(--head);stroke-width:3;stroke-linecap:round;fill:none}
.quiet-bars{opacity:.32}.heard-bars{clip-path:inset(0 calc(100% - var(--f,0)*100%) 0 0);transition:clip-path .24s linear}
.folded #pl{transform:translateY(8px) scale(.08,.57);opacity:0;visibility:hidden;transition:opacity .26s ease,transform .42s var(--spring),visibility 0s .42s;pointer-events:none}
#toast{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);background:var(--bg);padding:12px;border-radius:16px;opacity:0}
#toast.on{opacity:1}
@media(max-width:430px){#pl{padding-inline:7px}.label{padding-inline:5px}#ms{font-size:11px}#mt{font-size:13px}}
@media(max-width:365px){#prev{display:none}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after,:host{animation:none!important;transition:none!important}}
.lite *,.lite *:before,.lite *:after{animation:none!important;transition:none!important}
.lite #pl{background:var(--bg);backdrop-filter:none}
#mplay{position:relative;background:none;color:var(--bg);isolation:isolate}
#mplay:before{content:"";position:absolute;inset:5px;background:color-mix(in srgb,var(--head) 40%,var(--fg));border-radius:50%;z-index:-1}
#mplay svg{width:17px;height:18px}
#mplay path{transition:opacity .24s}
#mplay[data-icon=play] .pause,#mplay[data-icon=pause] .play{opacity:0}
.label{width:auto;height:44px;display:block;text-align:left;color:inherit;font:inherit;border-radius:10px;cursor:pointer}
#handle,#elapsed,#remaining,#dismissPlayer{display:none}
#handle{width:100%;height:32px;touch-action:none;cursor:grab;transform:none}
#handle:before{content:"";display:block;width:48px;height:4px;border-radius:8px;background:currentColor;opacity:.38}
.expanded #pl{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto auto;column-gap:24px;padding:0 24px 18px;align-items:center;max-height:calc(100dvh - var(--lift,12px) - 16px);overflow:auto}
.expanded #handle{display:grid;grid-column:1/-1}
.expanded #dismissPlayer{display:grid;position:absolute;right:4px;top:1px;width:44px;height:40px;z-index:2;font-size:22px;line-height:1;color:var(--fg)}

.expanded .row{display:contents}
.expanded #fold{display:none}
.expanded .label{grid-area:2/1;text-align:center;height:auto;cursor:default;padding:4px}
.expanded #mt{font:500 22px/1.35 Literata,Georgia,serif;white-space:normal;text-wrap:balance}
.expanded #ms{font-size:13px}
.transport{display:flex;align-items:center}
.expanded .transport{grid-area:4/1;justify-content:center;gap:22px}
.expanded #prev{display:grid}
.expanded #mplay{width:54px;height:54px}
.expanded #mplay svg{width:20px;height:20px}
.expanded .track{grid-area:3/1;height:68px;display:flex;align-items:flex-end;justify-content:space-between;margin:6px 0}
.expanded .voice{top:0;height:48px;stroke:var(--fg);stroke-width:3.5}
.track .focus-bars{stroke:var(--fg);opacity:0;transition:opacity .18s;clip-path:inset(0 0 0 0)}
.track.aim .focus-bars{opacity:.95;clip-path:inset(0 max(0%,calc(100% - var(--aim) - 9px)) 0 max(0%,calc(var(--aim) - 9px)))}
.track.aim .heard-bars{transition:none}
.expanded #seek{height:48px;cursor:ew-resize}
.expanded #elapsed,.expanded #remaining{display:block;font-size:12px;opacity:.8;font-variant-numeric:tabular-nums}
#seek::-webkit-slider-thumb{appearance:none;width:1px;height:100%}
@media(max-width:600px),(max-height:450px){
 .expanded #pl{grid-template-columns:1fr;padding:0 16px 10px}
}
@media(prefers-reduced-motion:reduce){#mplay path,.track .focus-bars{transition:none}}

.jump{display:none}
.expanded .jump{display:grid}
.expanded .transport{gap:clamp(0px,min(2.6vw,calc((100vw - 290px)/4)),20px)}
.jump svg{width:24px;height:24px;overflow:visible}
.jump path{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}
.jump text{font:700 10px system-ui;text-anchor:middle}
.shell.folded #pl{transform:translateY(10px) scale(.085,.6);transition:opacity .22s .09s,transform .46s cubic-bezier(.45,0,.17,1),visibility 0s .46s}
@media(prefers-reduced-motion:reduce){.shell.folded #pl{transition:none}}
.shell.lite.folded #pl{transition:none}

.shell #pl,.shell.folded #pl{transition:none}
.shell.folded #pl{opacity:0;visibility:hidden;transform:none}
#pl:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(120deg,#fff1,transparent 38%,transparent 70%,#fff1);border-radius:inherit}
#pl{position:relative;overflow:hidden}.expanded #pl{overflow:auto}.glint{pointer-events:none;position:absolute;inset:0;opacity:0;background:linear-gradient(110deg,transparent 32%,#fff5 47%,transparent 56%);border-radius:inherit}
.label{height:auto;min-height:44px;justify-items:stretch}
.label>small,.label>b{width:100%;max-width:100%}
#msource{color:var(--head);font-size:12px;font-weight:600}
.expanded #msource{white-space:normal}
/* A shorter bar; the expanded sheet keeps its existing layout and source. */
.shell:not(.expanded) #pl{border-radius:30px;padding-block:6px 4px}
.shell:not(.expanded) #msource{display:none}
.shell:not(.expanded) #mt{font-size:15px;line-height:1.22}
.shell:not(.expanded) #ms{margin-top:2px;line-height:1.25}
.shell:not(.expanded) .track{height:18px}
.shell:not(.expanded) .voice{top:1px;height:16px}
@media(max-width:430px){.shell:not(.expanded) #mt{font-size:14px}}
#openChapter{display:none}
.expanded #openChapter{grid-area:5/1;display:inline-flex;align-items:center;justify-content:center;justify-self:center;width:auto;min-height:44px;height:auto;padding:4px 14px;border-radius:14px;color:var(--head);font:600 13px/1.3 Manrope,system-ui,sans-serif}


/* Curtain: the folded player is a thin colour-shifting bar. */
#curtain{display:none;position:absolute;left:calc(50% - 56px);bottom:0;width:112px;height:44px;z-index:3;border-radius:22px;pointer-events:auto;touch-action:manipulation}
.shell.folded.curtain #curtain{display:block}
#curtain .bar{position:absolute;left:0;right:0;bottom:7px;height:9px;border-radius:9px;background:linear-gradient(90deg,color-mix(in srgb,var(--head) 78%,#fff),color-mix(in srgb,var(--head) 94%,#fff) 50%,color-mix(in srgb,var(--head) 78%,#fff));transform-origin:50% 100%;
 box-shadow:0 0 12px color-mix(in srgb,var(--head) 45%,transparent),0 1px 5px rgb(0 0 0 / .35),inset 0 1px 0 rgb(255 255 255 / .45);animation:cur-in .55s cubic-bezier(.2,.9,.25,1.2) .1s both}
.light #curtain .bar{box-shadow:0 0 0 1px rgb(0 0 0 / .12),0 1px 5px rgb(0 0 0 / .22),inset 0 1px 0 rgb(255 255 255 / .35)}
/* One glass silhouette replaces the flat paint only while it has a real waveform. */
#curtain .curtain-wave{position:absolute;display:none;pointer-events:none;inset:-4px auto auto 0;width:112px;height:17px;overflow:visible;filter:drop-shadow(0 1px 4px rgb(0 0 0 / .32)) drop-shadow(0 0 6px color-mix(in srgb,var(--head) 31%,transparent))}
.light #curtain .curtain-wave{filter:drop-shadow(0 1px 3px rgb(0 0 0 / .24))}
.curtain-stop-side{stop-color:color-mix(in srgb,var(--head) 78%,#fff)}
.curtain-stop-mid{stop-color:color-mix(in srgb,var(--head) 94%,#fff)}
@media(prefers-reduced-motion:no-preference){
 #curtain .bar[data-live]{background:none;box-shadow:none}
 #curtain .bar[data-live] .curtain-wave{display:block}
}
/* cur-in is a deliberate fold-in animation; hover only changes paint. */
@media(hover:hover) and (pointer:fine){#curtain:hover .bar:not([data-live]){box-shadow:0 0 12px color-mix(in srgb,var(--head) 55%,transparent),0 1px 5px rgb(0 0 0 / .35),inset 0 1px 0 rgb(255 255 255 / .45)}}
#curtain:focus-visible{outline:2px solid var(--head);outline-offset:-2px}
@keyframes cur-flow{to{transform:translateX(-50%)}}
@keyframes cur-in{0%{opacity:0;transform:scale(.25,2.6)}55%{opacity:1;transform:scale(1.1,.8)}100%{opacity:1;transform:none}}
</style>
<div class="shell">
<aside id="pl" hidden><span class="glint" aria-hidden="true"></span>
 <button id="handle"></button><button type="button" id="dismissPlayer">×</button>
 <div class="row">
 <button id="fold"><svg viewBox="0 0 24 30" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M12 3v24M8 7h8M4 12h16M8 22l8-4"/></svg></button>
 <button class="label" aria-expanded="false" aria-describedby="ms"><small id="msource"></small><b id="mt"></b><small id="ms"></small></button>
 <div class="transport"><button id="prev" aria-disabled="true"><svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zm13 0v14L9 12z"/></svg></button>
 <button class="jump" id="rewind"><svg viewBox="0 0 28 28"><path d="M5 9a11 11 0 1 1-1.5 8M5 3v6h6"/><text x="14" y="18">15</text></svg></button>
 <button id="mplay"><svg viewBox="0 0 24 24"><path class="play" d="M6 3v18l15-9z"/><path class="pause" d="M5 4h5v16H5zm9 0h5v16h-5z"/></svg></button>
 <button class="jump" id="forward"><svg viewBox="0 0 28 28"><path transform="translate(28 0) scale(-1 1)" d="M5 9a11 11 0 1 1-1.5 8M5 3v6h6"/><text x="14" y="18">15</text></svg></button>
 <button id="next" aria-disabled="true"><svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM5 5v14l10-7z"/></svg></button>
 </div>
 </div>
 <div class="track"><span id="elapsed"></span><span id="remaining"></span><svg class="voice" aria-hidden="true" preserveAspectRatio="none"><defs><path id="voice-bars"/></defs><use href="#voice-bars" class="quiet-bars"/><use href="#voice-bars" class="heard-bars"/><use href="#voice-bars" class="focus-bars"/></svg><input id="seek" type="range" min="0" step=".1"></div>
 <button type="button" id="openChapter" hidden></button>
</aside>
<button id="curtain" type="button" inert><span class="bar"><svg class="curtain-wave" viewBox="0 0 112 17" aria-hidden="true" focusable="false"><defs><linearGradient id="curtain-glass" x1="0" x2="112" gradientUnits="userSpaceOnUse"><stop offset="0" class="curtain-stop-side"/><stop offset=".5" class="curtain-stop-mid"/><stop offset="1" class="curtain-stop-side"/></linearGradient><linearGradient id="curtain-rim" x1="0" x2="0" y1="2" y2="15" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".60"/><stop offset=".52" stop-color="#fff" stop-opacity=".23"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs><path fill="url(#curtain-glass)" stroke="url(#curtain-rim)" stroke-width=".75" stroke-linejoin="round"/></svg></span></button>
<div id="toast" role="status"></div>
</div>`;

