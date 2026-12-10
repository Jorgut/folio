from pathlib import Path
from register_notes_master import register_notes_master
import json,re,argparse
from pptx import Presentation
from pptx.util import Inches,Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import MSO_AUTO_SIZE,MSO_ANCHOR
from pptx.oxml.xmlchemy import OxmlElement

parser=argparse.ArgumentParser();parser.add_argument('--root',type=Path,required=True);root=parser.parse_args().root
g=json.loads((root/'geometry.json').read_text());desktop=g['results'][0]
prs=Presentation();prs.slide_width=Inches(g['canvas']['width']/96);prs.slide_height=Inches(g['canvas']['height']/96)
slide=prs.slides.add_slide(prs.slide_layouts[6]);slide.background.fill.solid();slide.background.fill.fore_color.rgb=RGBColor.from_string('F5F2E9')
for i,b in enumerate(desktop['boxes']):
 x,y,w,h=[Inches(b[k]/96) for k in ['x','y','width','height']]
 if b['role']=='image':
  s=slide.shapes.add_picture(str(root/b['src']),x,y,w,h);s.name='Original evidence image '+str(i);continue
 s=slide.shapes.add_textbox(x,y,w,h);s.name=b['role']+' '+str(i)
 tf=s.text_frame;tf.clear();tf.word_wrap=True;tf.auto_size=MSO_AUTO_SIZE.NONE
 tf.margin_left=tf.margin_right=tf.margin_top=tf.margin_bottom=0;tf.vertical_anchor=MSO_ANCHOR.TOP
 p=tf.paragraphs[0];p.space_before=p.space_after=Pt(0);p.line_spacing=b['lineHeight']/b['fontSize']
 run=p.add_run();run.text=b['text'];run.font.name='Arial Unicode MS';run.font.size=Pt(b['fontSize']*.75)
 rgb=re.findall(r'\d+',b['color']);run.font.color.rgb=RGBColor(*map(int,rgb[:3]))
 props=run._r.get_or_add_rPr();props.set('lang','zh-CN');ea=OxmlElement('a:ea');ea.set('typeface','Arial Unicode MS');props.append(ea)
 if b['href']:run.hyperlink.address=b['href'];run.font.underline=True
slide.notes_slide.notes_text_frame.text='Source: https://altn.vision/projects/tripmind\nChinese editorial translation of verified TripMind fragment. Original UI screenshots remain pictures; authored text is native and editable. No new business or usability claims.'
register_notes_master(prs)
output=root/'output/pptx/tripmind-zh-native.pptx';prs.save(output);print(output)
