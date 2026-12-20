/* VAHE theme preference policy, shared by pre-paint and settings. */
(function(root){
'use strict';
const MONTH=[
    ['#f1e8d6','#392e22','#784828', '#16110e','#dfd1bc','#e6b47d'],
    ['#e2ebe9','#233937','#205f60', '#08191b','#cadeda','#82cec5'],
    ['#eae5ef','#342d42','#604575', '#171221','#dbd2e6','#c5a5e0'],
    ['#e5ebdc','#283525','#426035', '#0f1a12','#d2dcc8','#a9cf91'],
    ['#f1e1dc','#412e2b','#893e39', '#200f13','#e4ceca','#ef9f92'],
    ['#e0e8f1','#25344a','#305688', '#0c1525','#d0dbea','#90baf1'],
    ['#efe7d7','#393123','#715323', '#141516','#ded9cd','#e6c484'],
    ['#dfeae4','#253c35','#20614a', '#091915','#c8ded5','#80c9ad'],
    ['#eee2e9','#422d3b','#803f61', '#1d111c','#e0ccd9','#df9dc3'],
    ['#e1e7e9','#28383e','#38596b', '#0e171e','#cddae1','#98c5d9'],
    ['#f3e6ce','#423322','#845020', '#1b140d','#e3d5c1','#e7b673'],
    ['#e4e5f1','#30324a','#494f87', '#101227','#d1d4eb','#a2acf3'],
    ['#e8ebdf','#30372a','#555e2d', '#14180e','#d9ddc6','#bccd88'],
    ['#f1e2d9','#452e26','#85402a', '#20130f','#e4cfc3','#efab83'],
    ['#dee9eb','#21363d','#215d70', '#091820','#c9dfe4','#86cbdc'],
    ['#ebe4dc','#392f2b','#6e4941', '#1b1413','#e0d1ca','#d9aa94'],
    ['#e7e3ed','#382d41','#644365', '#191120','#dbd1e3','#d1a6d1'],
    ['#dfe9df','#253629','#386344', '#0c1911','#cde0cf','#90caa0'],
    ['#ede7da','#3f3224','#785127', '#171311','#dbd4c3','#d5b489'],
    ['#dfe6ef','#27374c','#3c5481', '#0b1320','#cdd8e6','#a1bae2'],
    ['#efe1e1','#442b33','#853756', '#1e0e16','#e3cdd2','#eb99b4'],
    ['#e3ebe6','#243934','#296252', '#0d1c19','#c8ddd5','#96d0bd'],
    ['#eae6de','#373530','#62523b', '#141517','#d6d5cd','#d7bb91'],
    ['#e4e6ee','#303444','#42577a', '#111623','#cfd6e8','#a4bce8'],
    ['#f0e3d4','#3f3023','#75432b', '#1c120f','#e1d0c1','#e6a781'],
    ['#e2ebed','#233941','#295870', '#0a1821','#c7dce5','#8cc3e0'],
    ['#eae8d9','#373522','#5e5b24', '#19180d','#dcd9c1','#d6cb83'],
    ['#ede2eb','#402f41','#77426e', '#1b1020','#e1d1e1','#d8a4cc'],
    ['#e1e8e4','#273a33','#365f54', '#0c1917','#ceddd7','#97c4b7'],
    ['#e7e5f0','#34304a','#584488', '#141126','#d6d2e8','#b6a6ed'],
    ['#f2e9d9','#3b2f23','#774722', '#110f10','#dfd4c4','#ebbe85']
  ];
const BAR={'blue-dark':'#070b14','dark-black':'#000000','nardo-grey':'#4a4c50','warm-parchment':'#f4ebd8','forest':'#08130e','bordeaux':'#16080d','dusk':'#120d1f','ice':'#e3ecf3','dark-sky':'#08182a'};
const HEAD={'blue-dark':'#8fd3c8','dark-black':'#b6b9c4','nardo-grey':'#f2c4a8','warm-parchment':'#8c5a1c','forest':'#a8d98f','bordeaux':'#e8836b','dusk':'#c9a0dc','ice':'#2d5f8b','dark-sky':'#7fd0ff'};/* цвет заголовков и креста в авто-режиме, контраст ≥4.5:1 */

const DAYS=[1,2,3,4,5,6,8,9,10,11,12,13,14,17,18,21,23,26,27,29,31];
const modes=['auto','day','night'],families=['day','night'];
const field=(family,suffix)=>family+suffix;
const custom=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v:'';
function familyOf(k){if(typeof k!=='string')return null;if(Object.hasOwn(BAR,k))return ['ice','warm-parchment'].includes(k)?'day':'night';const m=/^(day|night)-(\d+)$/.exec(k);return m&&DAYS.includes(+m[2])&&!(m[1]==='night'&&+m[2]===31)?m[1]:null}
function normalize(s={}){
 const modern=modes.includes(s.themeMode),oldFamily=familyOf(s.theme),legacyManual=!modern&&s.autoTheme===false&&oldFamily;
 const d={themeMode:modern?s.themeMode:legacyManual?oldFamily:'auto',dayPalette:'',nightPalette:'',dayColor:'',nightColor:'',dayHead:'',nightHead:''};
 for(const f of families){const p=field(f,'Palette');if(modern&&familyOf(s[p])===f)d[p]=s[p];for(const k of ['Color','Head'])if(modern)d[field(f,k)]=custom(s[field(f,k)])}
 if(legacyManual){d[field(oldFamily,'Palette')]=s.theme;d[field(oldFamily,'Color')]=custom(s.color);d[field(oldFamily,'Head')]=custom(s.head)}
 d.autoTheme=d.themeMode==='auto';return d;
}
function resolve(s,now=new Date()){const d=normalize(s),mode=d.themeMode,family=mode==='auto'?(now.getHours()<8||now.getHours()>=19?'night':'day'):mode,dark=family==='night',pin=d[field(family,'Palette')],day=now.getDate();
 const manual=pin&&Object.hasOwn(BAR,pin),n=pin&&!manual?+pin.split('-')[1]:day;
 const [bg,baseFg,baseHead]=manual?[BAR[pin],'',HEAD[pin]]:MONTH[n-1].slice(dark?3:0);
 const lightBase=parseInt(bg.slice(1,3),16)>parseInt(bg.slice(5,7),16)?'warm-parchment':'ice';
 const color=d[field(family,'Color')],head=d[field(family,'Head')];
 return {mode,family,pin,calendar:!manual,base:manual?pin:dark?'blue-dark':lightBase,bg,fg:color||baseFg,head:head||baseHead,settingsHead:baseHead,colorChoice:color,headChoice:head,selected:pin||'auto-'+family,key:JSON.stringify([mode,family,pin||day,day,color,head])};
}
function modePatch(mode){if(!modes.includes(mode))return {};return {themeMode:mode,autoTheme:mode==='auto'}}
function palettePatch(f,key){if(!families.includes(f)||key&&familyOf(key)!==f)return {};const p={[field(f,'Palette')]:key||'',[field(f,'Color')]:'',[field(f,'Head')]:''};if(key)p.theme=key;return p}
function colorPatch(f,key,value){if(!families.includes(f)||!['head','color'].includes(key))return {};return {[field(f,key==='head'?'Head':'Color')]:custom(value)}}
function paint(doc,p){const root=doc.documentElement,style=root.style;root.dataset.theme=p.base;root.toggleAttribute('data-calendar',p.calendar);style.setProperty('--bg',p.calendar?p.bg:'');style.setProperty('--fg',p.fg);style.setProperty('--head',p.head);style.setProperty('--settings-head',p.settingsHead);const meta=doc.querySelector('meta[name=theme-color]');if(meta){meta.dataset.readerColor=p.bg;if(!root.classList.contains('launching'))meta.content=p.bg}}
const api={MONTH,BAR,HEAD,DAYS,familyOf,normalize,resolve,modePatch,palettePatch,colorPatch,paint};root.VAHETheme=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
