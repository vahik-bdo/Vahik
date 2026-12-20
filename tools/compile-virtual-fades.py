"""Compile only exact active virtual chapter pairs from a conservative
machine-reviewed report. Loopback-only until separately accepted; no audio edit."""
import json,collections,math,pathlib,sys
P=pathlib.Path
d=json.load(open(sys.argv[1]));allow=json.load(open(sys.argv[2]));cat=json.load(open('audio-v2/manifest.json'))
assert d['catalogRevisionId']==allow['catalogRevision']==cat['revisionId']
assert d['earReviewed'] is False and d['errorFiles']==0 and d['scannedWindows']==1394
anchors={a['anchorId']:a for a in allow['anchors'] if a['exact']};assert len(anchors)==1394
by=collections.defaultdict(lambda:collections.defaultdict(list));seen=set();skip=collections.Counter()
for r in d['items']:
 if not r['exact']:skip['nonexact']+=1;continue
 a=anchors[r['anchorId']];assert r['anchorId'] not in seen;seen.add(r['anchorId'])
 assert a['fileId']==r['fileId'] and a['workId']==r['workId'] and a['sha256']==r['sourceSha256'] and a['fileRevision']==r['fileRevisionId'] and round(a['atSec']*1000)==r['anchorMs']
 if r['decision']!='machine_candidate':skip[r['decision']]+=1;continue
 assert r['earReviewed'] is False and r['vadSpeechOverlapsAnchor'] is False and r['guardMs']>=250 and set(r['vadByThreshold'])=={'0.25','0.4'} and r['historicalAsrReadySec'] is not None
 at=r['anchorMs'];guard=r['guardMs'];prior=math.ceil(r['priorSpeechEndOrWindowStartSec']*1000);nxt=math.floor(r['nextProtectedSpeechStartSec']*1000)
 fo=min(r['fadeOutMs'],at-prior-guard);fi=min(r['fadeInMs'],nxt-at-guard)
 if fo<100 or fi<100:skip['conservative rounded margin']+=1;continue
 assert at-fo>=prior+guard and at+fi<=nxt-guard
 # All detected VAD speech must be outside the fade and guarded region.
 for start,end in r['vadUnionSec']:
  assert math.ceil(end*1000)<=at-fo-guard+1 or math.floor(start*1000)>=at+fi+guard-1,(r['anchorId'],start,end)
 by[a['workId']][a['fileId']].append({'anchorId':a['anchorId'],'beforeMs':at-fo,'atMs':at,'afterMs':at+fi,'reviewed':False,'machineEvidence':{'method':'historical confirmed ASR + two-threshold VAD','guardMs':guard,'priorSpeechEndMs':prior,'nextSpeechStartMs':nxt}})
assert seen==set(anchors)
out=P('audio-v2/fades');out.mkdir(exist_ok=True);count=0;filesCount=0
for wid,files in by.items():
 work=json.load(open(P('audio-v2/works')/(wid+'.json')));records={}
 for fid,items in files.items():
  f=work['files'][fid];r=f['revision'];records[fid]={'status':'machine-consensus','earReviewed':False,'fileRevision':r['id'],'sha256':r['sha256'],'windows':sorted(items,key=lambda i:i['atMs'])};count+=len(items);filesCount+=1
 (out/(wid+'.json')).write_text(json.dumps({'schema':'vahe.speech-fades/1','status':'machine-consensus','catalogRevision':cat['revisionId'],'workId':wid,'files':records},ensure_ascii=False,separators=(',',':'))+'\n')
P('js/audio-fade-coverage.js').write_text('/* Local machine-review snapshot, never a production approval. */\nconst audioFadeCoverage=new Set('+json.dumps(sorted(by)) +');\n')
print(json.dumps({'usablePairs':count,'sourceFiles':filesCount,'works':len(by),'skipped':dict(skip)},ensure_ascii=False))
