async (page) => {
 const source=await (await page.request.get('http://127.0.0.1:4391/content.json')).json();
 const results=[],errors=[],requests=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4391/'))requests.push(r.url());});
 const started=Date.now();
 for(const width of [1440,390,320])for(const variant of ['baseline','paired','diagram']){
  const begin=Date.now();await page.setViewportSize({width,height:900});
  await page.goto('http://127.0.0.1:4391/'+variant+'.html');await page.evaluate(()=>document.fonts.ready);
  await page.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));
  const result=await page.evaluate(()=>{
   const rect=e=>{let r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom}};
   const blocks=Object.fromEntries([...document.querySelectorAll('[data-block]')].map(e=>[e.dataset.block,e.textContent.replace(/\s+/g,' ').trim()]));
   const text=[...document.querySelectorAll('.step p,.intro,.why p,.experience p')];
   return {width:innerWidth,height:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth>innerWidth,
    images:[...document.images].map(i=>({loaded:i.complete&&i.naturalWidth>0,rect:rect(i)})),
    blocks,bodyFonts:[...new Set(text.map(e=>getComputedStyle(e).fontSize))],
    wordCount:document.querySelector('main').innerText.split(/\s+/).length,
    clipped:text.filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).map(e=>e.textContent),
    order:[...document.querySelectorAll('[data-block]')].map(e=>e.dataset.block),
    cta:rect(document.querySelector('.button')),ctaHref:document.querySelector('.button').href,
    process:[...document.querySelectorAll('.process li')].map(rect),
    nodes:document.querySelectorAll('main *').length};
  });
  if(result.overflow||result.clipped.length||result.images.some(i=>!i.loaded))throw Error('Geometry/image failure '+variant+' '+width);
  if(result.ctaHref!==source.prototype)throw Error('Wrong prototype');
  for(const step of source.steps){if(!result.blocks[step.id].includes(step.text))throw Error('Missing shared text '+step.id);}
  if(width<760&&variant!=='baseline'&&result.order.indexOf('intent')>result.order.indexOf('rules'))throw Error('Wrong mobile order');
  await page.screenshot({path:'output/playwright/'+variant+'-'+width+'.jpg',fullPage:true,type:'jpeg',quality:88});
  result.variant=variant;result.elapsedMs=Date.now()-begin;results.push(result);
 }
 if(errors.length||requests.length)throw Error(JSON.stringify({errors,requests}));
 return {checkedAt:new Date().toISOString(),variants:3,viewports:[1440,390,320],pass:true,errors,externalRequests:requests,elapsedMs:Date.now()-started,results};
}
