import unittest
from pptx import Presentation
from pptx.oxml.ns import qn
from register_notes_master import register_notes_master
class NotesRegistration(unittest.TestCase):
 def test_no_notes_unchanged(self):
  p=Presentation();before=p._element.xml;register_notes_master(p);self.assertEqual(before,p._element.xml)
 def test_registration_order_and_idempotence(self):
  p=Presentation();s=p.slides.add_slide(p.slide_layouts[6]);s.notes_slide.notes_text_frame.text='Preserved attribution';before=(p.slide_width,p.slide_height,s.notes_slide.notes_text_frame.text)
  self.assertIsNone(p._element.find(qn('p:notesMasterIdLst')))
  register_notes_master(p);listing=p._element.find(qn('p:notesMasterIdLst'));rid=next(r.rId for r in p.part.rels.values() if r.reltype.endswith('/notesMaster'))
  self.assertEqual([e.get(qn('r:id')) for e in listing],[rid]);self.assertLess(p._element.index(listing),p._element.index(p._element.find(qn('p:sldIdLst'))))
  xml=p._element.xml;register_notes_master(p);self.assertEqual(xml,p._element.xml);self.assertEqual(before,(p.slide_width,p.slide_height,s.notes_slide.notes_text_frame.text))
if __name__=='__main__':unittest.main()
