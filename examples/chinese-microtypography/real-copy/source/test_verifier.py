"""Exercise the verifier with accepted files and deliberately damaged native copies."""
from pathlib import Path
import argparse,json,shutil,subprocess,sys,tempfile
from pptx import Presentation
from pptx.oxml.ns import qn
from pptx.util import Pt
p=argparse.ArgumentParser();p.add_argument('--root',type=Path,required=True);p.add_argument('--soffice',type=Path,required=True);a=p.parse_args()
results=[]
for case in ['valid','changed-text','wrong-font-size','missing-picture','missing-notes-registration']:
 with tempfile.TemporaryDirectory(prefix='folio-verifier-') as tmp:
  root=Path(tmp)
  for name in ['content.json','geometry.json','output/pdf/tripmind-zh-html.pdf','output/lo/tripmind-zh-native.pdf','output/pptx/tripmind-zh-native.pptx']:
   target=root/name;target.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(a.root/name,target)
  (root/'output/qa').mkdir()
  path=root/'output/pptx/tripmind-zh-native.pptx';prs=Presentation(path)
  text=next(s for s in prs.slides[0].shapes if s.has_text_frame)
  if case=='changed-text':text.text='Unexpected replacement'
  if case=='wrong-font-size':text.text_frame.paragraphs[0].runs[0].font.size=Pt(1)
  if case=='missing-notes-registration':
   entry=prs._element.find(qn('p:notesMasterIdLst'));prs._element.remove(entry)
  if case=='missing-picture':
   pic=next(s for s in prs.slides[0].shapes if s.shape_type==13);pic._element.getparent().remove(pic._element)
  if case!='valid':prs.save(path)
  r=subprocess.run([sys.executable,str(Path(__file__).with_name('verify_formats.py')),'--root',str(root),'--soffice',str(a.soffice)],capture_output=True,text=True,timeout=180)
  passed=(r.returncode==0)==(case=='valid')
  results.append({'case':case,'expected':'accept' if case=='valid' else 'reject','exitCode':r.returncode,'passed':passed})
  if not passed:raise RuntimeError(r.stdout+r.stderr)
report={'passed':True,'cases':results}
(a.root/'output/qa/verifier-tests.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
