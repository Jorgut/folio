"""Register notes-master relationships omitted by python-pptx's default writer."""
from pptx.oxml.xmlchemy import OxmlElement
from pptx.oxml.ns import qn

def register_notes_master(prs):
    ids=[r.rId for r in prs.part.rels.values() if r.reltype.endswith('/notesMaster')]
    if not ids:return
    root=prs._element
    listing=root.find(qn('p:notesMasterIdLst'))
    if listing is None:
        listing=OxmlElement('p:notesMasterIdLst')
        masters=root.find(qn('p:sldMasterIdLst'))
        root.insert(root.index(masters)+1 if masters is not None else 0,listing)
    existing={e.get(qn('r:id')) for e in listing}
    for rid in ids:
        if rid not in existing:
            entry=OxmlElement('p:notesMasterId');entry.set(qn('r:id'),rid);listing.append(entry)
