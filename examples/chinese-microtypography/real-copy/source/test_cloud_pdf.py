"""Positive and negative tests against real PDF files and native readback."""
from pathlib import Path
import argparse,copy,json,subprocess,sys,tempfile
p=argparse.ArgumentParser();p.add_argument('--presentation',type=Path,required=True);p.add_argument('--geometry',type=Path,required=True);p.add_argument('--pdf',type=Path,required=True);p.add_argument('--negative-pdf',type=Path,required=True);p.add_argument('--output',type=Path,required=True);a=p.parse_args()
source=json.loads(a.presentation.read_text());results=[]
for case in ['valid','compatibility-glyph-pdf','changed-native-text','wrong-native-point-size']:
 with tempfile.TemporaryDirectory(prefix='folio-cloud-pdf-') as tmp:
  root=Path(tmp);d=copy.deepcopy(source)
  frame=next(e for e in d['slides'][0]['pageElements'] if e.get('shape',{}).get('text'))
  run=next(e['textRun'] for e in frame['shape']['text']['textElements'] if 'textRun' in e and e['textRun']['content'].strip())
  if case=='changed-native-text':run['content']='Changed source\n'
  if case=='wrong-native-point-size':run['style']['fontSize']['magnitude']=1
  inp=root/'presentation.json';inp.write_text(json.dumps(d));pdf=a.negative_pdf if case=='compatibility-glyph-pdf' else a.pdf
  command=[sys.executable,str(Path(__file__).with_name('verify_cloud_pdf.py')),'--presentation',str(inp),'--geometry',str(a.geometry.resolve()),'--pdf',str(pdf.resolve()),'--output',str(root/'result.json')]
  r=subprocess.run(command,capture_output=True,text=True,timeout=30)
  wanted=0 if case=='valid' else 1;passed=r.returncode==wanted
  results.append({'case':case,'expectedExit':wanted,'actualExit':r.returncode,'passed':passed})
  if not passed:raise RuntimeError(r.stdout+r.stderr)
a.output.write_text(json.dumps({'passed':True,'cases':results},indent=2)+'\n');print(json.dumps(results))
