async page=>{
 const errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4392/'))external.push(r.url());});
 const results=[];
 for(const width of [1440,768,760,390,320]){
  await page.setViewportSize({width,height:900});await page.goto('http://127.0.0.1:4392/');await page.evaluate(()=>document.fonts.ready);
  const result=await page.evaluate(()=>{
   function lines(p){const walk=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),groups=[];let t;while(t=walk.nextNode()){for(let i=0;i<t.length;i++){const r=document.createRange();r.setStart(t,i);r.setEnd(t,i+1);const b=r.getBoundingClientRect();let g=groups.find(x=>Math.abs(x.y-b.y)<2);if(!g){g={y:b.y,text:''};groups.push(g);}g.text+=t.textContent[i];}}return groups.sort((a,b)=>a.y-b.y).map(g=>g.text);}
   const samples=window.folioTypeStudy.samples.map(s=>{const before=document.querySelector('.baseline [data-id="'+s.id+'"] .text'),after=document.querySelector('.enhanced [data-id="'+s.id+'"] .text');const sel=getSelection(),r=document.createRange();r.selectNodeContents(after);sel.removeAllRanges();sel.addRange(r);const copied=sel.toString();sel.removeAllRanges();return {id:s.id,identical:before.textContent===s.text&&after.textContent===s.text,selectionPreserved:copied===s.text,beforeLines:lines(before),afterLines:lines(after),fontSize:getComputedStyle(after).fontSize,overflow:after.scrollWidth>after.clientWidth+1,protected:[...after.querySelectorAll('.keep')].map(e=>({text:e.textContent,lines:lines(e),relaxed:e.classList.contains('allow-wrap')}))};});
   const probe=document.createElement('span');probe.textContent='用Folio整理TripMind案例。';probe.style.cssText='position:absolute;left:-10000px;white-space:nowrap;font-size:24px;text-autospace:no-autospace';document.body.append(probe);const off=probe.getBoundingClientRect().width;probe.style.textAutospace='normal';const on=probe.getBoundingClientRect().width;probe.remove();
   return {width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth,support:window.folioTypeStudy.support,renderedAutospaceWidth:{off,on,delta:on-off},samples};
  });
  if(result.overflow||result.samples.some(s=>!s.identical||!s.selectionPreserved||s.overflow||s.protected.some(t=>!t.relaxed&&t.lines.length!==1)))throw Error(JSON.stringify(result));
  if(result.support.autospace&&result.renderedAutospaceWidth.delta<=0)throw Error('CSS support advertised but no rendered spacing change');
  await page.screenshot({path:'output/playwright/type-'+width+'.jpg',fullPage:true,type:'jpeg',quality:90});results.push(result);
 }
 if(errors.length||external.length)throw Error(JSON.stringify({errors,external}));
 return {pass:true,checkedAt:new Date().toISOString(),errors,external,results};
}
