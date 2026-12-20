// Differential check: preserve every typo candidate the full OSA matrix accepted.
const {test}=require('node:test'), assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../js/reader.js'),'utf8');
const body=source.match(/function withinEdits\([\s\S]*?\n\}/)?.[0];assert.ok(body);
const current=vm.runInNewContext('('+body+')');
function reference(a,b){
 const d=Array.from({length:a.length+1},(_,i)=>Array.from({length:b.length+1},(_,j)=>i?j?0:i:j));
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){
  d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
 }
 return d[a.length][b.length];
}
test('banded typo distance preserves the original cutoff with shared scratch rows',()=>{
 const short=[''];
 for(let length=1;length<=5;length++)for(const prefix of short.slice().filter(s=>s.length===length-1))for(const ch of ['a','b','c'])short.push(prefix+ch);
 const work=new Map([1,2].map(k=>[k,Array.from({length:3},()=>new Uint8Array(2*k+3))]));
 function agrees(a,b){
  const expected=reference(a,b);
  for(const k of [1,2])if(current(a,b,k,work.get(k))!==(expected<=k))assert.fail(JSON.stringify({a,b,k,expected}));
 }
 for(const a of short)for(const b of short)agrees(a,b);
 let seed=811;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
 for(const alphabet of ['abcdefg','абвдежк','äöüßqwé','աբգդեզէ','a𐐷𐑉ßé'])for(let i=0;i<1300;i++){
  let a='';for(let j=5+rand(28);j>0;j--)a+=alphabet[rand(alphabet.length)];
  let b=a;
  for(let e=rand(5);e>0;e--){
   const at=rand(b.length+1),x=alphabet[rand(alphabet.length)];
   switch(rand(4)){
    case 0:b=b.slice(0,at)+x+b.slice(at);break;
    case 1:b=b.slice(0,at)+b.slice(at+1);break;
    case 2:b=b.slice(0,at)+x+b.slice(at+1);break;
    default:if(at>0&&at<b.length)b=b.slice(0,at-1)+b[at]+b[at-1]+b.slice(at+1);
   }
  }
  agrees(a,b);agrees(b,a);
 }
});
