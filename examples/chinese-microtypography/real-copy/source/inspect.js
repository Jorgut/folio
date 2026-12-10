async page=>{
 const fs=null,results=[];const base='http://127.0.0.1:4395/';
 for(const width of [1440,390,320]){
  await page.setViewportSize({width,height:1000});await page.goto(base);await page.evaluate(()=>document.fonts.ready);await page.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth));
  const r=await page.evaluate(()=>({width:innerWidth,height:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth>innerWidth,boxes:[...document.querySelectorAll('[data-export]')].map(el=>{const b=el.getBoundingClientRect(),s=getComputedStyle(el);return {role:el.dataset.export,text:el.tagName==='IMG'?'':el.textContent,src:el.getAttribute('src'),href:el.getAttribute('href'),x:b.x,y:b.y,width:b.width,height:b.height,font:s.fontFamily,fontSize:parseFloat(s.fontSize),lineHeight:parseFloat(s.lineHeight),color:s.color,clipped:el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1};})}));
  if(r.overflow||r.boxes.some(b=>b.clipped))throw Error(JSON.stringify(r));
  await page.screenshot({path:'deliverable/output/qa/html-'+width+'.jpg',fullPage:true,type:'jpeg',quality:90});results.push(r);
 }
 await page.setViewportSize({width:1440,height:1000});await page.goto(base);await page.evaluate(()=>document.fonts.ready);const height=await page.evaluate(()=>Math.ceil(document.documentElement.scrollHeight));
 await page.addStyleTag({content:'@page{size:1440px '+height+'px;margin:0}'});await page.pdf({path:'deliverable/output/pdf/tripmind-zh-html.pdf',printBackground:true,preferCSSPageSize:true});
 return {pass:true,checkedAt:new Date().toISOString(),results,canvas:{width:1440,height}};
}
