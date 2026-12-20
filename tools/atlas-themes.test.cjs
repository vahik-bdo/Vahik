const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');const root=path.join(__dirname,'..');const data={};
function book(b){if(data[b])return data[b];const ctx={};ctx.window=ctx;require('node:vm').runInNewContext(fs.readFileSync(path.join(root,'data/syn',b+'.js'),'utf8'),ctx);return data[b]=ctx.NTDATA.syn[b]}
function parse(k){const [b,c,v]=k.split('.'),[v1,v2=v1]=v.split('-').map(Number);return {b,c:+c,v1,v2}}
function exists(r){for(let i=r.v1;i<=r.v2;i++)assert(book(r.b)[r.c][i],r.b+'.'+r.c+'.'+i)}
test('generated themes: existing Synodal NT verse targets, all positive NT targets, no duplicate reference, no self, no cap',()=>{
 let n=0,sources=0;
 for(const b of 'mt mk lk jn acts rom 1cor 2cor gal eph phil col 1th 2th 1tim 2tim Titus phlm heb jas 1pet 2pet 1jn 2jn 3jn jude rev'.replace('Titus','tit').split(' ')){
 const d=JSON.parse(fs.readFileSync(path.join(root,'js/atlas-links',b+'.json')));
 for(const [k,links]of Object.entries(d)){const s=parse(k);exists(s);assert.equal(s.b,b);assert(links.length>=1);const seen=new Set();for(const x of links){const r=parse(x);exists(r);assert(r.v2-r.v1<20);assert(!seen.has(x),x);seen.add(x);for(let i=r.v1;i<=r.v2;i++){const v=r.b+'.'+r.c+'.'+i;assert.notEqual(v,k)}}n+=links.length;sources++}
 if(b==='acts')assert(d['acts.26.18'].length>=71);
 }
 assert.equal(n,79180);assert.equal(sources,7500);
});

test('known moved and ambiguous NT verse boundaries are handled conservatively',()=>{
 const get=b=>JSON.parse(fs.readFileSync(path.join(root,'js/atlas-links',b+'.json')));
 assert(get('1jn')['1jn.5.7'].includes('2cor.13.13'));
 assert(get('1tim')['1tim.6.16'].includes('rom.14.24-26'));
 for(const [b,keys] of Object.entries({rev:['rev.20.7','rev.20.8','rev.20.9','rev.12.17','rev.13.1'],phil:['phil.1.16','phil.1.17']})){
  for(const k of keys)assert.equal(get(b)[k],undefined,k);
 }
});
