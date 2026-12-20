const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');const root=path.join(__dirname,'..');const data={};
function book(b){if(data[b])return data[b];const ctx={};ctx.window=ctx;require('node:vm').runInNewContext(fs.readFileSync(path.join(root,'data/syn',b+'.js'),'utf8'),ctx);return data[b]=ctx.NTDATA.syn[b]}
function parse(k){const [b,c,v]=k.split('.'),[v1,v2=v1]=v.split('-').map(Number);return {b,c:+c,v1,v2}}
function exists(r){for(let i=r.v1;i<=r.v2;i++)assert(book(r.b)[r.c][i],r.b+'.'+r.c+'.'+i)}
test('generated themes: existing Synodal verse targets, supported books, no duplicate reference, no self, no cap',()=>{
 let n=0,sources=0;
 for(const b of fs.readdirSync(path.join(root,'js/atlas-links')).filter(x=>x.endsWith('.json')).map(x=>x.slice(0,-5))){
 const d=JSON.parse(fs.readFileSync(path.join(root,'js/atlas-links',b+'.json')));
 for(const [k,links]of Object.entries(d)){const s=parse(k);exists(s);assert.equal(s.b,b);assert(links.length>=1);const seen=new Set();for(const x of links){const r=parse(x);exists(r);assert(r.v2-r.v1<20);assert(!seen.has(x),x);seen.add(x);for(let i=r.v1;i<=r.v2;i++){const v=r.b+'.'+r.c+'.'+i;assert.notEqual(v,k)}}n+=links.length;sources++}
 if(b==='acts')assert(d['acts.26.18'].length>=71);
 }
 assert.equal(n,325618);assert.equal(sources,28806);
});

test('known moved and ambiguous NT verse boundaries are handled conservatively',()=>{
 const get=b=>JSON.parse(fs.readFileSync(path.join(root,'js/atlas-links',b+'.json')));
 assert(get('1jn')['1jn.5.7'].includes('2cor.13.13'));
 assert(get('1tim')['1tim.6.16'].includes('rom.14.24-26'));
 for(const [b,keys] of Object.entries({rev:['rev.20.7','rev.20.8','rev.20.9','rev.12.17','rev.13.1'],phil:['phil.1.16','phil.1.17']})){
  for(const k of keys)assert.equal(get(b)[k],undefined,k);
 }
});

test('cross-covenant examples use actual Synodal numbering; Esther excludes mixed versification',()=>{
 const get=b=>JSON.parse(fs.readFileSync(path.join(root,'js/atlas-links',b+'.json')));
 assert(get('mt')['mt.27.46'].includes('ps.21.2'));
 assert(get('jn')['jn.19.24'].includes('ps.21.19'));
 assert(get('acts')['acts.2.17'].includes('joel.2.28-32'));
 assert(get('mt')['mt.12.40'].includes('jonah.2.1'));
 assert(fs.existsSync(path.join(root,'js/atlas-links/esth.json')));
 assert.equal(fs.readdirSync(path.join(root,'js/atlas-links')).filter(x=>x.endsWith('.json')).length,66);
});
test('Esther adds exactly audited directed links without changing any prior edge order',()=>{
 const pilot=JSON.parse(fs.readFileSync(path.join(root,'tools/atlas/esther-links-reviewed.json'))),actual=[],blocked=new Set(pilot.blocked),files=fs.readdirSync(path.join(root,'js/atlas-links')).filter(n=>n.endsWith('.json')).sort(),h=require('node:crypto').createHash('sha256');
 assert.equal(pilot.allowed.length,152);assert.equal(blocked.size,15);
 for(const name of files){const d=JSON.parse(fs.readFileSync(path.join(root,'js/atlas-links',name)));const original={};for(const [s,ts] of Object.entries(d)){const old=[];for(const t of ts){if(s.startsWith('esth.')||t.startsWith('esth.')){actual.push(s+'|'+t);for(const v of [s,t]){const r=parse(v);if(r.b==='esth')for(let i=r.v1;i<=r.v2;i++)assert(!blocked.has('esth.'+r.c+'.'+i));}}else old.push(t)}if(old.length)original[s]=old;}if(name!=='esth.json')h.update('js/atlas-links/'+name+'\n'+JSON.stringify(original)+'\n')}
 assert.deepEqual(actual.sort(),pilot.links.map(r=>r.source+'|'+r.target).sort());assert.equal(actual.length,1457);
 assert.equal(h.digest('hex'),'f9715409e836f71eb081849368f4a0273408634c426a623724724939a4133f8f');
});
