"""Build one bounded Folio comparison from a single shared content source."""
from pathlib import Path
import json, html, hashlib, time, argparse
from PIL import Image

started=time.perf_counter()
parser=argparse.ArgumentParser()
parser.add_argument('--asset-root',type=Path,required=True,help='Directory containing the two original TripMind PNG screenshots')
parser.add_argument('--output',type=Path,required=True,help='Output directory; use a new directory to preserve accepted versions')
args=parser.parse_args()
root = args.output
root.mkdir(exist_ok=True)
(root/'assets').mkdir(exist_ok=True)
source = args.asset_root
receipt = []
for kind, name in [('rules','tripmind-translate-stage.png'),('proposal','tripmind-agent-proposal.png')]:
    p=source/name
    im=Image.open(p).convert('RGB')
    im.save(root/f'assets/{kind}-full.jpg',quality=94)
    im.crop((416,300,1024,704)).save(root/f'assets/{kind}-detail.jpg',quality=96)
    receipt.append({'source':f'altnvision/images/projects/{name}','sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'size':list(im.size),'detail_crop_xyxy':[416,300,1024,704]})

content = {
 'title':'Change two days. Keep five promises.',
 'intro':'TripMind turns a vague preference into visible rules, then proposes a local change to a seven-day Northern Xinjiang plan.',
 'why':'A fresh itinerary can hide which earlier decisions survived. Showing the affected days before committing lets the traveller judge the change without giving up the original plan.',
 'steps':[
  {'id':'intent','label':'01 / INTENT','title':'Start with a preference','text':'“I don’t want places that feel too touristy.” Open Translate from the existing plan to inspect the rules.'},
  {'id':'rules','label':'02 / TRANSLATE','title':'Make the rules inspectable','text':'Review lower crowds, more local experience, more nature and an unchanged budget. Confirm & replan opens the proposal; the itinerary has not yet been committed.'},
  {'id':'review','label':'03 / REVIEW','title':'See what will move','text':'The proposal shows a sunrise on D3 and a later start with a shorter walk on D4. D1–D2 and D5–D7 keep their stays and transfers.'},
  {'id':'commit','label':'04 / DECIDE','title':'The traveller commits','text':'Keep current declines the proposal. Use this plan accepts it. The choice stays with the traveller rather than committing a new itinerary automatically.'}
 ],
 'scope':'D1–D2 protected · D3–D4 proposed changes · D5–D7 protected',
 'try':'Open the Web prototype → Translate → Confirm & replan → compare Keep current with Use this plan.',
 'boundary':'Self-initiated concept. Planning estimates, not live inventory. This fragment explains an interaction; it does not demonstrate a measured usability improvement.',
 'prototype':'https://altn.vision/projects/tripmind-demo/web.html',
 'case':'https://altn.vision/projects/tripmind',
}
(root/'content.json').write_text(json.dumps(content,ensure_ascii=False,indent=2)+'\n')
(root/'assets.json').write_text(json.dumps(receipt,indent=2)+'\n')
e=html.escape
def step(s):
 return f'<section class="step" data-block="{s["id"]}"><span class="eyebrow">{s["label"]}</span><h3>{s["title"]}</h3><p>{e(s["text"])}</p></section>'
def figure(kind,detail=False):
 label='Editable rules and the protected-day window' if kind=='rules' else 'The D3–D4 proposal with decline and accept actions'
 view='detail' if detail else 'full'
 return f'<figure><a class="image-link" href="assets/{kind}-full.jpg" target="_blank" rel="noopener" aria-label="Open full-size screenshot: {label}"><img src="assets/{kind}-{view}.jpg" width="{608 if detail else 1440}" height="{404 if detail else 1000}" alt="{label}"></a><figcaption>{"01 / RULES" if kind=="rules" else "02 / PROPOSAL"} · Original prototype screenshot{", detail crop" if detail else ""}. <a href="assets/{kind}-full.jpg" target="_blank" rel="noopener">View full size</a></figcaption></figure>'
scope='<p class="scope" data-block="scope">'+content['scope']+'</p>'
why='<section class="why" data-block="why"><span class="eyebrow">WHY THIS DECISION</span><p>'+content['why']+'</p></section>'
head=f'<header class="case-head"><span class="eyebrow">TRIPMIND / LOCAL REPLANNING</span><h1>{content["title"]}</h1><p class="intro" data-block="intro">{content["intro"]}</p><p class="quick-link"><a href="{content["prototype"]}" target="_blank" rel="noopener">Try this change in the prototype ↗</a></p></header>'
footer=f'<footer class="experience" data-block="try"><div><span class="eyebrow">TRY THE DECISION</span><p>{e(content["try"])}</p></div><a class="button" href="{content["prototype"]}" target="_blank" rel="noopener">Try the prototype <span aria-hidden="true">↗</span></a></footer><p class="boundary" data-block="boundary">{content["boundary"]} Images: TripMind / Altankhuu Jorgutyn. Map attribution retained in full screenshots.</p>'
variants={
 'baseline':f'<div class="baseline-board"><div>{why}{"".join(step(s) for s in content["steps"])}{scope}</div><div class="evidence">{figure("rules")}{figure("proposal")}</div></div>',
 'paired':why+f'<div class="paired-row"><div>{step(content["steps"][0])}{step(content["steps"][1])}</div>{figure("rules",True)}</div><div class="paired-row"><div>{step(content["steps"][2])}{step(content["steps"][3])}</div>{figure("proposal",True)}</div>'+scope,
 'diagram':why+'<ol class="process" aria-label="From preference to a traveller-confirmed change">'+''.join('<li>'+step(s)+'</li>' for s in content['steps'])+'</ol><section class="impact" aria-label="Change scope"><h2>Only the flexible window moves.</h2><div class="day-rail">'+''.join(f'<div class="day {"changed" if d in (3,4) else ""}"><strong>D{d}</strong><span>{"Proposed" if d in (3,4) else "Protected"}</span></div>' for d in range(1,8))+'</div>'+scope+'</section><div class="diagram-evidence">'+figure('rules',True)+figure('proposal',True)+'</div>',
}
titles={'baseline':'Baseline / Folio two-column board','paired':'A / Screenshot and explanation','diagram':'B / Process and change scope'}
for key,body in variants.items():
 nav='<nav aria-label="Compare versions"><a href="index.html">Comparison</a>'+''.join(f'<a href="{k}.html" {"aria-current=page" if k==key else ""}>{e(v.split(" / ")[0])}</a>' for k,v in titles.items())+f'<a href="{content["case"]}" target="_blank" rel="noopener">Original case ↗</a></nav>'
 (root/f'{key}.html').write_text(f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>TripMind — {e(titles[key])}</title><link rel="stylesheet" href="study.css"><body>{nav}<main class="{key}">{head}{body}{footer}</main></body></html>')
print(json.dumps({'output':str(root),'buildSeconds':round(time.perf_counter()-started,3),'variants':3}))
