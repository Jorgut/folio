from pathlib import Path
import json,re,subprocess,hashlib,argparse
from pptx import Presentation
from pptx.oxml.ns import qn
from pypdf import PdfReader
parser=argparse.ArgumentParser();parser.add_argument('--root',type=Path,required=True);parser.add_argument('--soffice',type=Path,required=True);args=parser.parse_args();root=args.root
copy=json.loads((root/'content.json').read_text());g=json.loads((root/'geometry.json').read_text())
blocks=[b['text'] for b in g['results'][0]['boxes'] if b['role']!='image']
normal=lambda s:re.sub(r'\s+','',s)
report={'scope':'One real editorial Chinese adaptation of the verified TripMind fragment; not an A4 document or product deployment.','canvasPx':g['canvas'],'htmlViewports':[r['width'] for r in g['results']],'formats':{}}
for name,path in [('html_pdf',root/'output/pdf/tripmind-zh-html.pdf'),('pptx_render_pdf',root/'output/lo/tripmind-zh-native.pdf')]:
 pdf=PdfReader(path);text=subprocess.check_output(['pdftotext','-layout',str(path),'-'],text=True)
 missing=[b for b in blocks if normal(b) not in normal(text)];assert not missing,(name,missing);assert len(pdf.pages)==1
 page=pdf.pages[0];size=[float(page.mediabox.width),float(page.mediabox.height)];expected=[g['canvas'][k]*.75 for k in ['width','height']];assert all(abs(a-b)<1 for a,b in zip(size,expected)),size
 fonts=subprocess.check_output(['pdffonts',str(path)],text=True);assert 'ArialUnicodeMS' in fonts,fonts
 links=[obj.get_object().get('/A',{}).get('/URI') for obj in page.get('/Annots',[])];assert copy['prototype'] in links,links
 words=['TripMind','Translate','Confirm','replan','Keep','current','Use','this','plan'];assert all(word in text for word in words)
 report['formats'][name]={'pages':1,'sizePt':size,'missingBlocks':missing,'expectedBlockCount':len(blocks),'fontReport':fonts,'prototypeLink':True,'sha256':hashlib.sha256(path.read_bytes()).hexdigest()}
pptx=root/'output/pptx/tripmind-zh-native.pptx';prs=Presentation(pptx);assert len(prs.slides)==1
notes_list=prs._element.find(qn('p:notesMasterIdLst'));registered=set() if notes_list is None else {e.get(qn('r:id')) for e in notes_list}
assert all(r.rId in registered for r in prs.part.rels.values() if r.reltype.endswith('/notesMaster')), 'Notes master is not registered for Keynote import'
shapes=prs.slides[0].shapes;texts=[s.text for s in shapes if s.has_text_frame];assert texts==blocks, 'Native paragraph sequence or text differs from HTML';assert len(shapes)==len(g['results'][0]['boxes'])
assert sum(s.shape_type==13 for s in shapes)==2
for s in shapes:assert s.left>=0 and s.top>=0 and s.left+s.width<=prs.slide_width+2 and s.top+s.height<=prs.slide_height+2,s.name
for s,b in zip(shapes,g['results'][0]['boxes']):
 if not s.has_text_frame:continue
 for p in s.text_frame.paragraphs:
  for run in p.runs:assert abs(run.font.size.pt-b['fontSize']*.75)<.02,(s.name,run.font.size.pt)
report['formats']['pptx']={'slides':1,'nativeTextFrames':len(texts),'independentPictures':2,'textExact':True,'sourceFontSizesPreserved':True,'sha256':hashlib.sha256(pptx.read_bytes()).hexdigest(),'renderer':'LibreOffice 26.2.5.2 for this checker; native-app evidence is separate'}
# Disposable file-level edit, never mutate the deliverable.
title=next(s for s in shapes if s.name.startswith('title '));title.text_frame.paragraphs[0].runs[0].text=copy['title'].replace('只','仅',1)
probe=root/'output/qa/edit-probe.pptx';prs.save(probe)
profile=(root/'output/qa/edit-profile').resolve().as_uri()
subprocess.run([str(args.soffice),'-env:UserInstallation='+profile,'--headless','--convert-to','pdf','--outdir',str(probe.parent),str(probe)],check=True,capture_output=True,timeout=120)
probe_pdf=probe.with_suffix('.pdf');probe_text=''.join(p.extract_text() or '' for p in PdfReader(probe_pdf).pages)
changed=copy['title'].replace('只','仅',1);assert normal(changed) in normal(probe_text), 'Edited title absent from independent render'
assert hashlib.sha256(pptx.read_bytes()).hexdigest()==report['formats']['pptx']['sha256'], 'Deliverable changed during edit probe'
report['editProbe']={'passed':True,'kind':'Disposable file-level paragraph edit, not target-app GUI','editedTitle':changed,'renderedPdfSha256':hashlib.sha256(probe_pdf.read_bytes()).hexdigest(),'formalPptxUnchanged':True}

(root/'output/qa/formats.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:{a:b for a,b in v.items() if a not in ['fontReport','sha256']} for k,v in report['formats'].items()},ensure_ascii=False))
