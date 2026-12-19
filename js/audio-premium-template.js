const vahePremiumTemplate=`<style>
:host{position:fixed;inset:auto max(12px,env(safe-area-inset-right)) max(var(--lift,12px),env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));z-index:44;pointer-events:none;display:block;font:500 14px/1.3 Manrope,system-ui,sans-serif;color:var(--fg);transition:bottom .28s ease}
:host([hidden]),[hidden]{display:none!important}
:host(.panel){z-index:295;left:max(12px,calc(100% - var(--panel-width) + 12px))}
:host([inert]){--orb-rest-display:none}
*{box-sizing:border-box}

.shell.folded #orb{transition:opacity .26s .14s,transform .52s cubic-bezier(.17,.9,.29,1.24) .12s,visibility 0s}

.shell{--spring:cubic-bezier(.21,.85,.23,1);--edge:color-mix(in srgb,var(--head) 24%,transparent);max-width:700px;margin:auto;position:relative}
button,input{appearance:none;cursor:pointer;border:0;padding:0;background:none;color:inherit;touch-action:manipulation}
button{width:44px;height:44px;display:grid;place-items:center;border-radius:50%}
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
#orb{--orb-tone:var(--head);--core:color-mix(in srgb,var(--bg) 87%,var(--orb-tone));--a:color-mix(in srgb,var(--orb-tone) 62%,var(--bg));--b:color-mix(in srgb,var(--orb-tone) 66%,white);--c:color-mix(in srgb,var(--orb-tone) 32%,white);--glyph:var(--c);--glow:color-mix(in srgb,var(--orb-tone) 23%,transparent);pointer-events:none;position:absolute;left:calc(50% - 27px);bottom:0;width:54px;height:54px;border-radius:50%;background:var(--core);isolation:isolate;box-shadow:0 4px 16px rgb(0 0 0 / .20),0 0 18px var(--glow);opacity:0;visibility:hidden;transform:scale(.5);transition:opacity .2s,transform .42s var(--spring),visibility 0s .42s;overflow:hidden}
/* The page supplies both the hue and the paper/ink contrast: parchment is
   champagne, ice is silvery, and a warm night doesn't turn electric blue. */
.shell.light #orb{--orb-tone:color-mix(in srgb,var(--bg) 38%,var(--fg));--core:color-mix(in srgb,var(--bg) 82%,white);--a:var(--orb-tone);--b:color-mix(in srgb,var(--orb-tone) 40%,var(--bg));--c:color-mix(in srgb,var(--bg) 43%,white);--glyph:color-mix(in srgb,var(--fg) 85%,var(--orb-tone))}
#orb:before,#orb:after,#orb i{content:"";position:absolute;inset:0;border-radius:50%;pointer-events:none}
#orb:before{background:conic-gradient(from 35deg,var(--a),var(--b),transparent 24%,var(--a),var(--c) 53%,transparent 70%,var(--a));animation:spin 7s linear infinite}
#orb:after{inset:1.6px;background:radial-gradient(ellipse 31% 8% at 32% 17%,color-mix(in srgb,white 46%,transparent),transparent),radial-gradient(ellipse at 32% 20%,#fff3,transparent 38%),radial-gradient(ellipse,var(--core) 24%,color-mix(in srgb,var(--core) 90%,transparent) 55%,transparent 82%);box-shadow:inset 0 .7px 1px #fff5,inset 0 -1px 1.5px color-mix(in srgb,var(--a) 53%,transparent),inset 0 0 6px var(--glow)}
#orb i{rotate:calc(22deg * var(--pulse,0));scale:1 calc(1 - .22 * var(--pulse,0));inset:4px 1px;z-index:1;box-shadow:inset 1px 2px 3px var(--a),0 -1px 1px var(--b),0 -3px 8px var(--a);animation:drift 5.6s ease-in-out infinite alternate}
#orb i+i{rotate:calc(-32deg * var(--pulse,0));animation-delay:-3.7s;animation-direction:alternate-reverse;animation-duration:7.1s;inset:2px 5px;opacity:.8}
.light #orb i{opacity:.5;filter:blur(1.2px)}
#orb svg{z-index:2;color:var(--glyph);width:15px;opacity:.96}
.shell[data-play] #orb svg{display:none}
.shell:not([data-play]) #orb *,.shell:not([data-play]) #orb:before,.shell:not(.folded) #orb *,.shell:not(.folded) #orb:before{animation-play-state:paused}
/* Reflections slide along opposite edges instead of circling like a spinner.
   The mask keeps the play mark and the quiet core still. */
.orb-sheen{--facet:color-mix(in srgb,var(--orb-tone) 64%,var(--c));--catch:var(--c);display:none;position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit;overflow:hidden;
 -webkit-mask-image:radial-gradient(circle closest-side,transparent 35%,#000a 58%,#000 78%);mask-image:radial-gradient(circle closest-side,transparent 35%,#000a 58%,#000 78%)}
.light .orb-sheen{--facet:var(--a);--catch:color-mix(in srgb,var(--bg) 24%,white)}
.shell.folded:not(.expanded):not([data-play]) #orb[data-in-view] .orb-sheen{display:var(--orb-rest-display,block)}
.orb-sheen::before,.orb-sheen::after{content:"";position:absolute;inset:-4px;opacity:.72}
.orb-sheen::before{background:
 radial-gradient(ellipse 26% 6% at 31% 22%,var(--catch),transparent 97%),
 radial-gradient(ellipse 43% 21% at 35% 24%,var(--b) 4%,transparent 100%);
 transform:translate(-2px,2px) rotate(-16deg)}
.orb-sheen::after{background:
 radial-gradient(ellipse 28% 9% at 69% 78%,color-mix(in srgb,var(--facet) 47%,var(--b)),transparent 100%),
 radial-gradient(ellipse 49% 22% at 71% 78%,var(--facet) 3%,transparent 100%);
 transform:translate(2px,-1px) rotate(-19deg)}
@media(prefers-reduced-motion:no-preference){
 .shell:not(.lite) .orb-sheen::before{animation:orb-waterline 5.8s -2.2s ease-in-out infinite alternate}
 .shell:not(.lite) .orb-sheen::after{animation:orb-undertone 7.4s -1.4s ease-in-out infinite alternate}
}
@keyframes orb-waterline{from{transform:translate(-4px,3px) rotate(-24deg);opacity:.46}to{transform:translate(4px,-2px) rotate(12deg);opacity:.86}}
@keyframes orb-undertone{from{transform:translate(3px,-2px) rotate(-25deg);opacity:.87}to{transform:translate(-6px,3px) rotate(14deg);opacity:.42}}
.folded #pl{transform:translateY(8px) scale(.08,.57);opacity:0;visibility:hidden;transition:opacity .26s ease,transform .42s var(--spring),visibility 0s .42s;pointer-events:none}
.folded #orb{scale:calc(1 + .13 * var(--pulse,0));translate:0 calc(-3px * var(--pulse,0));box-shadow:0 4px 16px rgb(0 0 0 / .20),0 0 calc(14px + 16px * var(--pulse,0)) calc(5px * var(--pulse,0)) var(--glow);opacity:1;visibility:visible;pointer-events:auto;transform:scale(1);}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes drift{0%{transform:rotate(-60deg) scaleY(.92);border-radius:58% 42% 50% 50%}50%{transform:rotate(25deg) scaleY(.52);border-radius:38% 62% 34% 66%}100%{transform:rotate(160deg) scaleY(.85);border-radius:50% 60% 40% 60%}}
#toast{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);background:var(--bg);padding:12px;border-radius:16px;opacity:0}
#toast.on{opacity:1}
@media(max-width:430px){#pl{padding-inline:7px}.label{padding-inline:5px}#ms{font-size:11px}#mt{font-size:13px}}
@media(max-width:365px){#prev{display:none}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after,:host{animation:none!important;transition:none!important}}
.lite *,.lite *:before,.lite *:after{animation:none!important;transition:none!important}
.lite #pl{background:var(--bg);backdrop-filter:none}
#mplay{position:relative;background:none;color:var(--bg);isolation:isolate}
#mplay:before{content:"";position:absolute;inset:5px;background:color-mix(in srgb,var(--head) 40%,var(--fg));border-radius:50%;z-index:-1;transition:background-color var(--ui-fast,100ms) ease-out}
/* Even height aligns the raster with the disc; the square viewBox preserves glyph size. */
#mplay svg{width:17px;height:18px}
#mplay path{transition:opacity var(--ui-feedback,160ms) ease-out}
#mplay[data-icon=play] .pause,#mplay[data-icon=pause] .play{opacity:0}
.label{width:auto;height:44px;display:block;text-align:left;color:inherit;font:inherit;border-radius:10px;cursor:pointer}
#handle,#elapsed,#remaining{display:none}
#handle{width:100%;height:32px;touch-action:none;cursor:grab;transform:none}
#handle:before{content:"";display:block;width:48px;height:4px;border-radius:8px;background:currentColor;opacity:.38}
.expanded #pl{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto auto;column-gap:24px;padding:0 24px 18px;align-items:center;max-height:calc(100dvh - var(--lift,12px) - 16px);overflow:auto}
.expanded #handle{display:grid;grid-column:1/-1}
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
#orb{touch-action:none;user-select:none;-webkit-touch-callout:none;cursor:grab}
.shell.folded #orb{transition:opacity .26s .14s,transform .5s cubic-bezier(.18,.9,.27,1.18) .1s,translate .56s cubic-bezier(.22,.85,.3,1.12),visibility 0s}
.shell.folded #orb.dragging{translate:var(--dx,0) var(--dy,0);transform:scale(1.55);cursor:grabbing;transition:translate 70ms linear,transform .29s cubic-bezier(.18,.9,.27,1.2),opacity .15s}
.shell.folded #pl{transform:translateY(10px) scale(.085,.6);transition:opacity .22s .09s,transform .46s cubic-bezier(.45,0,.17,1),visibility 0s .46s}
@media(prefers-reduced-motion:reduce){.shell.folded #orb,.shell.folded #orb.dragging,.shell.folded #pl{transition:none}}
.shell.lite.folded #orb,.shell.lite.folded #pl{transition:none}

.shell #pl,.shell.folded #pl{transition:none}
.shell.folded #pl{opacity:0;visibility:hidden;transform:none}
.shell #orb,.shell.folded #orb{transition:none}
.shell.folded #orb.moving{transition:scale .28s cubic-bezier(.15,.86,.19,1.18);will-change:transform,translate,scale}
.shell.folded #orb.moving.dragging{scale:1.85;translate:none;transform:none;transition:scale .34s cubic-bezier(.16,.84,.25,1.15)}
#pl:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(120deg,#fff1,transparent 38%,transparent 70%,#fff1);border-radius:inherit}
#pl{position:relative;overflow:hidden}.expanded #pl{overflow:auto}.glint{pointer-events:none;position:absolute;inset:0;opacity:0;background:linear-gradient(110deg,transparent 32%,#fff5 47%,transparent 56%);border-radius:inherit}
@media(prefers-reduced-motion:reduce){.shell.folded #orb.moving{transition:none}}
.label{height:auto;min-height:44px;justify-items:stretch}
.label>small,.label>b{width:100%;max-width:100%}
#msource{color:var(--head);font-size:12px;font-weight:600}
.expanded #msource{white-space:normal}
#openChapter{display:none}
.expanded #openChapter{grid-area:5/1;display:inline-flex;align-items:center;justify-content:center;justify-self:center;width:auto;min-height:44px;height:auto;padding:4px 14px;border-radius:14px;color:var(--head);font:600 13px/1.3 Manrope,system-ui,sans-serif}
#orbCaption{display:none;pointer-events:none;position:absolute;left:50%;bottom:59px;transform:translateX(-50%);width:max-content;max-width:calc(100% - 8px);padding:3px 9px;border:1px solid var(--edge);border-radius:12px;background:var(--bg);color:var(--fg);font:600 12px/1.35 Manrope,system-ui,sans-serif;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
/* Caption above the folded orb is intentionally not shown. */
.folded #orb.dragging+#orbCaption{visibility:hidden}

/* Resting orb: a calm glass pearl instead of swirling bands. The audio-reactive
   liquid (#orb i, --pulse) is kept for playback only, and dragging/folding
   behaviour is untouched. */
.shell:not([data-play]) #orb{
 background:
  radial-gradient(circle at 50% 112%,color-mix(in srgb,var(--orb-tone) 46%,transparent),transparent 58%),
  radial-gradient(circle at 50% 46%,color-mix(in srgb,var(--core) 88%,var(--orb-tone)),var(--core) 78%);
 box-shadow:0 6px 18px rgb(0 0 0 / .34),0 0 22px var(--glow),inset 0 0 0 1px color-mix(in srgb,var(--orb-tone) 22%,transparent)}
.shell:not([data-play]) #orb i{display:none}
.shell:not([data-play]) #orb:before{
 animation:none;inset:0;background:linear-gradient(158deg,color-mix(in srgb,var(--b) 92%,white) 0,color-mix(in srgb,var(--a) 28%,transparent) 42%,color-mix(in srgb,var(--a) 70%,transparent) 100%);
 -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 1.6px),#000 calc(100% - 1.1px));mask:radial-gradient(farthest-side,transparent calc(100% - 1.6px),#000 calc(100% - 1.1px));opacity:.85}
.shell:not([data-play]) #orb:after{
 inset:1.6px;box-shadow:inset 0 1px 1px rgb(255 255 255 / .22),inset 0 -6px 12px -4px color-mix(in srgb,var(--a) 55%,transparent);
 background:radial-gradient(ellipse 46% 24% at 36% 17%,rgb(255 255 255 / .34),transparent 100%),radial-gradient(circle at 50% 50%,transparent 58%,color-mix(in srgb,var(--orb-tone) 14%,transparent))}
.shell:not([data-play]) #orb .orb-sheen{-webkit-mask:none;mask:none;overflow:hidden}
.shell:not([data-play]) #orb .orb-sheen::before{background:radial-gradient(ellipse 34% 14% at 34% 20%,var(--catch),transparent 100%);opacity:.38;inset:0;transform:none;animation:none}
.shell:not([data-play]) #orb .orb-sheen::after{background:radial-gradient(ellipse 52% 32% at 50% 92%,color-mix(in srgb,var(--orb-tone) 70%,var(--b)),transparent 100%);inset:0;transform:none;opacity:.5}
@media(prefers-reduced-motion:no-preference){.shell:not(.lite):not([data-play]) #orb .orb-sheen::after{animation:orb-breathe 4.8s ease-in-out infinite alternate}}
@keyframes orb-breathe{from{opacity:.26}to{opacity:.62}}
#orb svg{width:17px;overflow:visible;translate:1px 0;filter:drop-shadow(0 1px 2px rgb(0 0 0 / .35))}
#orb svg path{stroke:currentColor;stroke-width:2.2;stroke-linejoin:round}
.light #orb svg{filter:none}
#orbCaption{
 bottom:62px;padding:4px 12px;border-color:color-mix(in srgb,var(--head) 20%,transparent);
 background:color-mix(in srgb,var(--bg) 62%,transparent);-webkit-backdrop-filter:blur(12px) saturate(1.3);backdrop-filter:blur(12px) saturate(1.3);
 color:color-mix(in srgb,var(--fg) 90%,transparent);font:600 11.5px/1.35 Manrope,system-ui,sans-serif;letter-spacing:.015em;
 box-shadow:0 2px 12px rgb(0 0 0 / .22)}

/* Curtain: after 30s the orb melts into a thin colour-shifting bar. */
#curtain{display:none;position:absolute;left:calc(50% - 56px);bottom:0;width:112px;height:44px;z-index:3;border-radius:22px;pointer-events:auto;touch-action:manipulation}
.shell.folded.curtain #curtain{display:block}
.shell.folded.curtain #orb{opacity:0;visibility:hidden;pointer-events:none}
#curtain .bar{position:absolute;left:0;right:0;bottom:7px;height:9px;border-radius:9px;background:linear-gradient(90deg,color-mix(in srgb,var(--head) 78%,#fff),color-mix(in srgb,var(--head) 94%,#fff) 50%,color-mix(in srgb,var(--head) 78%,#fff));transform-origin:50% 100%;
 box-shadow:0 0 12px color-mix(in srgb,var(--head) 45%,transparent),0 1px 5px rgb(0 0 0 / .35),inset 0 1px 0 rgb(255 255 255 / .45);animation:cur-in .55s cubic-bezier(.2,.9,.25,1.2) .1s both}
.light #curtain .bar{box-shadow:0 0 0 1px rgb(0 0 0 / .12),0 1px 5px rgb(0 0 0 / .22),inset 0 1px 0 rgb(255 255 255 / .35)}
#curtain .bar i{display:none}
/* Pointer feedback never changes the outline of the control or its SVG. */
#pl button:not(#mplay){transition:color var(--ui-feedback,160ms) ease-out,background-color var(--ui-feedback,160ms) ease-out,box-shadow var(--ui-feedback,160ms) ease-out}
@media(hover:hover) and (pointer:fine){
 #pl button:not(#mplay):not(:disabled):hover{background-color:color-mix(in srgb,var(--head) 14%,transparent)}
 #mplay:not(:disabled):hover::before{background-color:color-mix(in srgb,var(--head) 18%,var(--fg))}
 .shell.folded #orb:not(.moving):hover{box-shadow:0 4px 16px rgb(0 0 0 / .25),0 0 23px var(--glow)}
 #curtain:hover .bar{box-shadow:0 0 16px var(--glow),inset 0 1px 0 #fff7}
}
#pl button:not(#mplay):not(:disabled):active{background-color:color-mix(in srgb,var(--head) 23%,transparent)}
#mplay:not(:disabled):active::before{background-color:color-mix(in srgb,var(--head) 68%,var(--fg))}
#curtain:active .bar{box-shadow:0 0 18px var(--glow),inset 0 2px 0 #fff8}
@media(prefers-reduced-motion:reduce){#pl button,#mplay::before{transition:none!important}}
#curtain:focus-visible{outline:2px solid var(--head);outline-offset:-2px}
@keyframes cur-flow{to{transform:translateX(-50%)}}
@keyframes cur-in{0%{opacity:0;transform:scale(.25,2.6)}55%{opacity:1;transform:scale(1.1,.8)}100%{opacity:1;transform:none}}
/* Drag zone: a soft symmetric pad that fades in while the orb is held. */
#zone{position:fixed;pointer-events:none;opacity:0;border-radius:30px 30px 0 0;transition:opacity .28s;z-index:0;
 background:linear-gradient(to top,rgb(255 255 255 / .15),rgb(255 255 255 / .06) 60%,transparent);
 box-shadow:inset 0 1px 0 rgb(255 255 255 / .16),inset 1px 0 0 rgb(255 255 255 / .07),inset -1px 0 0 rgb(255 255 255 / .07);
 -webkit-mask:linear-gradient(to top,#000 55%,transparent);mask:linear-gradient(to top,#000 55%,transparent)}
.light #zone{background:linear-gradient(to top,rgb(0 0 0 / .08),rgb(0 0 0 / .025) 55%,transparent);box-shadow:inset 0 1px 0 rgb(0 0 0 / .1)}
.shell.zone-on #zone{opacity:1}
.shell.zone-armed #zone{background:linear-gradient(to top,rgb(255 255 255 / .24),rgb(255 255 255 / .05) 60%,transparent)}
</style>
<div class="shell">
<div id="zone" aria-hidden="true"></div>
<aside id="pl" hidden><span class="glint" aria-hidden="true"></span>
 <button id="handle"></button>
 <div class="row">
 <button id="fold"><svg viewBox="0 0 24 30" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M12 3v24M8 7h8M4 12h16M8 22l8-4"/></svg></button>
 <button class="label" aria-expanded="false" aria-describedby="ms"><small id="msource"></small><b id="mt"></b><small id="ms"></small></button>
 <div class="transport"><button id="prev"><svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zm13 0v14L9 12z"/></svg></button>
 <button class="jump" id="rewind"><svg viewBox="0 0 28 28"><path d="M5 9a11 11 0 1 1-1.5 8M5 3v6h6"/><text x="14" y="18">15</text></svg></button>
 <button id="mplay"><svg viewBox="0 0 24 24"><path class="play" d="M6 3v18l15-9z"/><path class="pause" d="M5 4h5v16H5zm9 0h5v16h-5z"/></svg></button>
 <button class="jump" id="forward"><svg viewBox="0 0 28 28"><path transform="translate(28 0) scale(-1 1)" d="M5 9a11 11 0 1 1-1.5 8M5 3v6h6"/><text x="14" y="18">15</text></svg></button>
 <button id="next"><svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM5 5v14l10-7z"/></svg></button>
 </div>
 </div>
 <div class="track"><span id="elapsed"></span><span id="remaining"></span><svg class="voice" aria-hidden="true" preserveAspectRatio="none"><defs><path id="voice-bars"/></defs><use href="#voice-bars" class="quiet-bars"/><use href="#voice-bars" class="heard-bars"/><use href="#voice-bars" class="focus-bars"/></svg><input id="seek" type="range" min="0" step=".1"></div>
 <button type="button" id="openChapter" hidden></button>
</aside>
<button id="orb"><i></i><i></i><span class="orb-sheen" aria-hidden="true"></span><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 3v18l15-9z"/></svg></button>
<span id="orbCaption" aria-hidden="true"></span>
<button id="curtain" type="button" inert><span class="bar"><i></i></span></button>
<div id="toast" role="status"></div>
</div>`;

// The player host lives for the page lifetime. Watch visibility changes, not
// animation frames; gradients are static and only two tiny surfaces move.
function bindOrbVisibility(orb){
 const canObserve=typeof IntersectionObserver==='function';
 let inView=!canObserve;
 const sync=()=>orb.toggleAttribute('data-in-view',inView&&!document.hidden);
 if(canObserve)new IntersectionObserver(entries=>{
  const {isIntersecting,intersectionRect:r}=entries[entries.length-1];
  inView=isIntersecting&&r.width>0&&r.height>0;
  sync();
 }).observe(orb);
 document.addEventListener('visibilitychange',sync);
 sync();
}
