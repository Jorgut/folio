"""Verify this sample's native Slides and PDF independently, without Unicode repair."""
from pathlib import Path
from pypdf import PdfReader
from urllib.parse import urlparse,parse_qs
import argparse,json,re,subprocess,hashlib
p=argparse.ArgumentParser();p.add_argument('--presentation',type=Path,required=True);p.add_argument('--geometry',type=Path,required=True);p.add_argument('--pdf',type=Path,required=True);p.add_argument('--output',type=Path,required=True);a=p.parse_args()
d=json.loads(a.presentation.read_text());g=json.loads(a.geometry.read_text());boxes=g['results'][0]['boxes'];elements=d['slides'][0]['pageElements'];errors=[]
if len(d['slides'])!=1 or len(elements)!=len(boxes):errors.append('Slide/element count differs')
for e,b in zip(elements,boxes):
 if b['role']=='image':
  if 'image' not in e:errors.append('Evidence image missing')
 else:
  runs=[x['textRun'] for x in e.get('shape',{}).get('text',{}).get('textElements',[]) if 'textRun' in x]
  if ''.join(x['content'] for x in runs).removesuffix('\n')!=b['text']:errors.append('Native text differs: '+e['objectId'])
  for r in runs:
   if not r['content'].strip():continue
   if r['style'].get('fontFamily')!='Arial':errors.append('Unexpected font: '+e['objectId'])
   if abs(r['style']['fontSize']['magnitude']-b['fontSize']*.75)>.02:errors.append('Font size changed: '+e['objectId'])
 t=e['transform'];sz=e['size'];ratio=.925 if b['role']=='body' and b['text'].startswith('在现有行程中打开 Translate') else .95 if b['role']=='body' and b['text'].startswith('提案将 D3') else 1
 actual=[t.get('translateX',0)/9525,t.get('translateY',0)/9525,sz['width']['magnitude']*t['scaleX']/9525,sz['height']['magnitude']*t['scaleY']/9525]
 expected=[b['x'],b['y'],b['width']*ratio,b['height']]
 if any(abs(x-y)>1 for x,y in zip(actual,expected)):errors.append('Unexpected frame geometry: '+e['objectId'])
normalize=lambda s:re.sub(r'\s+','',s)  # Layout whitespace ONLY; no NFKC or glyph replacement.
expected=[b['text'] for b in boxes if b['role']!='image'];pdf=PdfReader(a.pdf)
if len(pdf.pages)!=1:errors.append('PDF page count differs')
texts={'pypdf':''.join(p.extract_text() or '' for p in pdf.pages),'poppler':subprocess.check_output(['pdftotext','-layout',str(a.pdf),'-'],text=True)}
coverage={}
for name,text in texts.items():
 missing=[i for i,b in enumerate(expected) if normalize(b) not in normalize(text)];coverage[name]={'expectedBlocks':len(expected),'missingBlockIndices':missing}
 if missing:errors.append(name+' source characters missing or changed')
bad=[s for s in texts['poppler'].splitlines() if s.lstrip().startswith(tuple('，。、；：！？）》」』】'))]
if bad:errors.append('Prohibited punctuation line start')
targets=[]
for page in pdf.pages:
 for e in page.get('/Annots',[]):
  action=e.get_object().get('/A',{});action=action.get_object() if hasattr(action,'get_object') else action;uri=action.get('/URI');uri=uri.get_object() if hasattr(uri,'get_object') else uri
  if uri:targets.append(parse_qs(urlparse(str(uri)).query).get('q',[str(uri)])[0])
if 'https://altn.vision/projects/tripmind-demo/web.html' not in targets:errors.append('Prototype link missing')
font_report=subprocess.check_output(['pdffonts',str(a.pdf)],text=True)
fonts=[re.search(r'\s+(yes|no)\s+(yes|no)\s+(yes|no)\s+\d+\s+\d+\s*$',line) for line in font_report.splitlines()[2:]]
if not fonts or any(m is None or m[1]!='yes' for m in fonts):errors.append('PDF fonts not embedded')
report={'passed':not errors,'errors':errors,'sourceNativeTextExact':not any('Native text' in x for x in errors),'pdfCharacterCoverage':coverage,'normalization':'layout whitespace only; no Unicode normalization, glyph substitution or OCR','fontRequested':'Arial','actualPdfFonts':font_report,'badLineStarts':bad,'prototypeLinkTargets':targets,'pdfSha256':hashlib.sha256(a.pdf.read_bytes()).hexdigest(),'nativeUrl':'https://docs.google.com/presentation/d/'+d['presentationId']+'/edit'}
a.output.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps({'passed':report['passed'],'errors':errors,'coverage':coverage},ensure_ascii=False));raise SystemExit(0 if report['passed'] else 1)
