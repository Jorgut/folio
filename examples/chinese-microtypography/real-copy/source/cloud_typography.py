"""Build an idempotent Slides patch for this sample from a fresh native API readback.
Does not authenticate, upload, change source text or alter font sizes.
"""
from pathlib import Path
import argparse,json
p=argparse.ArgumentParser();p.add_argument('--presentation',type=Path,required=True);p.add_argument('--geometry',type=Path,required=True);p.add_argument('--output',type=Path,required=True);a=p.parse_args()
d=json.loads(a.presentation.read_text());g=json.loads(a.geometry.read_text())
assert len(d['slides'])==1
frames=[e for e in d['slides'][0]['pageElements'] if e.get('shape',{}).get('text')]
boxes=[b for b in g['results'][0]['boxes'] if b['role']!='image'];assert len(frames)==len(boxes)==20
requests=[]
for e,b in zip(frames,boxes):
 text=''.join(x.get('textRun',{}).get('content','') for x in e['shape']['text']['textElements']).removesuffix('\n');assert text==b['text'],e['objectId']
 requests.append({'updateTextStyle':{'objectId':e['objectId'],'textRange':{'type':'ALL'},'style':{'fontFamily':'Arial'},'fields':'fontFamily'}})
 # Only the two paragraphs whose measured cloud wrapping failed; keep the left anchor,
 # full paragraph, point size, image frame and all other source geometry unchanged.
 if b['role']=='body' and b['text'].startswith(('在现有行程中打开 Translate','提案将 D3')):
  assert e['size']['width']['unit']=='EMU' and e['transform']['unit']=='EMU'
  ratio=.925 if b['text'].startswith('在现有行程中打开 Translate') else .95
  t=dict(e['transform']);t['scaleX']=b['width']*ratio*9525/e['size']['width']['magnitude']
  requests.append({'updatePageElementTransform':{'objectId':e['objectId'],'applyMode':'ABSOLUTE','transform':t}})
result={'presentation_id':d['presentationId'],'requests':requests,'write_control':{'requiredRevisionId':d['revisionId']}}
a.output.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n');print(f'{len(requests)} requests; text and point sizes unchanged')
