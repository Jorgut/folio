async page=>{
 const errors=[],external=[],results=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4393/'))external.push(r.url());});
 for(const width of [1440,390,320]){
  await page.setViewportSize({width,height:900});await page.goto('http://127.0.0.1:4393/clreq-study/index.html');await page.evaluate(()=>document.fonts.ready);
  const result=await page.evaluate(()=>{
   const p=document.querySelector('#reading'),text=p.textContent,lines=[];
   for(let i=0;i<text.length;i++){const r=document.createRange();r.setStart(p.firstChild,i);r.setEnd(p.firstChild,i+1);const b=r.getBoundingClientRect();let line=lines.find(l=>Math.abs(l.y-b.y)<2);if(!line){line={y:b.y,text:''};lines.push(line);}line.text+=text[i];}
   const wrapped=lines.sort((a,b)=>a.y-b.y).map(l=>l.text),numeric=['−12°C','¥1200','75%'],words=['Folio','Studio'];
   function edge(text,mode){const p=document.createElement('p');p.textContent=text;p.style.cssText='width:24px;font:24px/1.5 sans-serif;white-space:normal;text-autospace:'+mode;document.body.append(p);const i=text.indexOf('A'),r=document.createRange();r.setStart(p.firstChild,i);r.setEnd(p.firstChild,i+1);const b=r.getBoundingClientRect(),box=p.getBoundingClientRect(),value={left:b.left-box.left,width:b.width};p.remove();return value;}
   return {width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth,support:window.clreqStudy.support,cases:window.clreqStudy.measure(),wrapped,numericIntact:numeric.every(t=>wrapped.some(l=>l.includes(t))),wordsIntact:words.every(t=>wrapped.some(l=>l.includes(t))),badPunctuation:wrapped.filter(l=>/^[，。！？、；：）》」』】]/.test(l)||/[（《「『【]$/.test(l)),edges:{startOff:edge('汉A','no-autospace'),startOn:edge('汉A','normal'),endOff:edge('A汉','no-autospace'),endOn:edge('A汉','normal')}};
  });
  if(result.overflow||!result.numericIntact||!result.wordsIntact||result.badPunctuation.length)throw Error(JSON.stringify(result));
  for(const c of result.cases){if(!c.sourcePreserved||result.support.autospace&&(c.expected==='positive'?c.delta<=0:Math.abs(c.delta)>.05))throw Error(JSON.stringify(c));}
  if(Math.abs(result.edges.startOn.left)>.05||Math.abs(result.edges.endOn.width-result.edges.endOff.width)>.05)throw Error('Line-edge spacing mismatch');
  await page.screenshot({path:'clreq-study/output/playwright/clreq-'+width+'.jpg',fullPage:true,type:'jpeg',quality:88});results.push(result);
 }
 // Use the actual revised example, not a reimplementation of its nowrap helper.
 for(const width of [390,320]){
  await page.setViewportSize({width,height:900});await page.goto('http://127.0.0.1:4393/index.html');await page.evaluate(()=>document.fonts.ready);
  await page.evaluate(()=>{for(const p of document.querySelectorAll('.text'))p.style.fontSize=(parseFloat(getComputedStyle(p).fontSize)*2)+'px';});
  await page.waitForTimeout(200);
  const r=await page.evaluate(()=>({kind:'simulated-200-percent-text',width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth,overwide:[...document.querySelectorAll('.text')].filter(p=>p.scrollWidth>p.clientWidth+1).map(p=>p.parentElement.dataset.id),relaxed:[...document.querySelectorAll('.keep.allow-wrap')].map(p=>p.textContent),sourcePreserved:window.folioTypeStudy.samples.every(s=>document.querySelector('.enhanced [data-id="'+s.id+'"] .text').textContent===s.text)}));
  if(r.overflow||r.overwide.length||!r.sourcePreserved)throw Error(JSON.stringify(r));results.push(r);
  await page.screenshot({path:'clreq-study/output/playwright/nowrap-200-'+width+'.jpg',fullPage:true,type:'jpeg',quality:88});
 }
 if(errors.length||external.length)throw Error(JSON.stringify({errors,external}));return {pass:true,checkedAt:new Date().toISOString(),userAgent:await page.evaluate(()=>navigator.userAgent),errors,external,results};
}
