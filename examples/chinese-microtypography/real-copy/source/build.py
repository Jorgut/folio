from pathlib import Path
import argparse,json,html,shutil,hashlib
p=argparse.ArgumentParser();p.add_argument('--source',type=Path,required=True);p.add_argument('--output',type=Path,required=True);a=p.parse_args();r=a.output;r.mkdir(parents=True,exist_ok=True);(r/'assets').mkdir(exist_ok=True)
c={
'title':'只调整两天，保留其余五天的安排',
'intro':'TripMind 把「少一点游客感」转为可检查的规则，为北疆 7 天行程提出局部调整。旅行者先看变化，再决定是否采用。',
'why':'重新生成一份行程，容易让人看不清原来的决定是否仍然有效。TripMind 先标出调整范围，再展示具体提案，让旅行者能比较新旧安排，而不用先放弃原计划。',
'steps':[
 {'title':'把偏好转成可检查的规则','body':'在现有行程中打开 Translate，检查降低拥挤程度、增加本地体验、增加自然偏好及预算不变这四项规则。确认规则后，Confirm & replan 才进入提案预览。'},
 {'title':'先说明哪些日期不会变','body':'D3–D4 是可调整窗口；D1–D2 和 D5–D7 保持原有住宿与接驳安排。规则确认不等于立即采用新行程。'},
 {'title':'把变化落到具体安排','body':'提案将 D3 调整为日出活动，并为 D4 提供较晚出发、较短步行的安排。旅行者可以对照两天的变化，再判断是否适合自己。'},
 {'title':'由旅行者确认采用','body':'Keep current 保留当前行程；Use this plan 接受提案。系统展示选择，不替旅行者自动确认。'}],
'scope':'可调整：D3–D4　／　保持原安排：D1–D2、D5–D7',
'try':'打开 Web 原型，选择 Translate，再点 Confirm & replan，比较 Keep current 与 Use this plan。',
'boundary':'自主概念项目；价格为规划估算，不代表实时库存。这一片段展示交互设计，不声称已经证明可用性提升。',
'prototype':'https://altn.vision/projects/tripmind-demo/web.html',
'source':'https://altn.vision/projects/tripmind',
'captions':['规则弹窗：偏好、预算与调整范围同时可见。','提案弹窗：两天的变化与确认选择。']}
(r/'content.json').write_text(json.dumps(c,ensure_ascii=False,indent=2)+'\n')
receipt=[]
for n in ['rules-detail.jpg','proposal-detail.jpg']:
 src=a.source/'assets'/n;shutil.copyfile(src,r/'assets'/n);receipt.append({'file':n,'sha256':hashlib.sha256(src.read_bytes()).hexdigest()})
(r/'provenance.json').write_text(json.dumps({'caseSource':c['source'],'copyBasis':'Chinese editorial translation of the verified TripMind fragment; no new project claims.','images':receipt},indent=2)+'\n')
e=html.escape
def text(tag,value,role,cls=''):
 rendered=e(value)
 for token in ['Confirm & replan','Keep current','Use this plan','D3–D4','D1–D2','D5–D7','自动确认','两天','五天','可检查']:
  escaped=e(token);rendered=rendered.replace(escaped,f'<span class="keep">{escaped}</span>')
 return f'<{tag} data-export="{role}" class="{cls}">{rendered}</{tag}>'
def section(s):return '<section>'+text('h2',s['title'],'heading')+text('p',s['body'],'body')+'</section>'
rows=''
for i,kind in enumerate(['rules','proposal']):
 rows+='<div class="row"><div>'+section(c['steps'][i*2])+section(c['steps'][i*2+1])+'</div><figure>'+f'<img data-export="image" src="assets/{kind}-detail.jpg" alt="TripMind {kind} prototype screenshot">'+text('figcaption',c['captions'][i],'caption')+'</figure></div>'
s='''*{box-sizing:border-box}body{margin:0;background:#f5f2e9;color:#24352f;font-family:"Arial Unicode MS",Arial,sans-serif}main{max-width:1232px;padding:48px 24px 32px;margin:auto}h1,h2,p,figure{margin:0}h1{font-size:56px;line-height:1.15;font-weight:400;max-width:1000px;margin:16px 0 20px}h2{font-size:26px;line-height:1.3;font-weight:400;margin-bottom:12px}p{font-size:18px;line-height:1.55;text-autospace:normal;line-break:strict;word-break:normal}.eyebrow{font-size:14px;line-height:1.5;color:#93462f}.intro{font-size:20px;line-height:1.55;max-width:850px}.head{border-bottom:1px solid #c9cec4;padding-bottom:32px;margin-bottom:28px}.why{margin-bottom:28px;max-width:1000px}.row{display:grid;grid-template-columns:5fr 7fr;gap:32px;padding:28px 0;border-bottom:1px solid #c9cec4}.row section+section{margin-top:28px}img{display:block;width:100%;height:auto}figure{min-width:0}figcaption{font-size:14px;line-height:1.5;color:#59685f;margin-top:12px}.scope{font-size:16px;color:#93462f;margin:24px 0}.try{font-size:16px;line-height:1.6;max-width:900px}.cta{display:block;margin:16px 0 24px;font-size:18px;color:#24352f;text-underline-offset:5px}.boundary{font-size:13px;line-height:1.6;color:#59685f}footer{border-top:2px solid #24352f;padding-top:24px;margin-top:20px}@media(max-width:760px){main{padding:28px 20px}h1{font-size:36px}.row{grid-template-columns:1fr;gap:24px}h2{font-size:26px}.intro{font-size:19px}}@media print{main{padding:48px 24px 32px}body{print-color-adjust:exact;-webkit-print-color-adjust:exact}}'''
s+='h1{line-height:1.45}h1,h2{text-wrap:balance}.cta{line-height:1.55}.keep{white-space:nowrap}.keep.relaxed{white-space:normal}'
body='<main><header class="head">'+text('p','TRIPMIND / 局部调整','label','eyebrow')+text('h1',c['title'],'title')+text('p',c['intro'],'intro','intro')+'</header><div class="why">'+text('h2','为什么先看提案','heading')+text('p',c['why'],'body')+'</div>'+rows+text('p',c['scope'],'scope','scope')+'<footer>'+text('p',c['try'],'instructions','try')+f'<a data-export="link" class="cta" href="{c["prototype"]}">体验 TripMind 原型 ↗</a>'+text('p',c['boundary'],'boundary','boundary')+text('p','图像：TripMind / Altankhuu Jorgutyn；原型截图的局部裁切。','credit','boundary')+'</footer></main>'
script="""<script>function relax(){for(const s of document.querySelectorAll('.keep')){s.classList.remove('relaxed');if(s.getBoundingClientRect().width>s.parentElement.clientWidth)s.classList.add('relaxed');}}addEventListener('resize',relax);document.fonts.ready.then(relax);if('ResizeObserver' in window){const o=new ResizeObserver(relax);for(const p of document.querySelectorAll('[data-export]'))o.observe(p);}document.fonts.addEventListener('loadingdone',relax);</script>"""
(r/'index.html').write_text('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>TripMind / 中文图文实稿</title><style>'+s+'</style><body>'+body+script+'</body></html>')
print(r)
