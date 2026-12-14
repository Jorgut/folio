// Original Folio V1.1 development benchmark. MIT; no external dependencies.
import {mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const cases=[
  [
    "P01",
    "Swiss Intelligence",
    "Asymmetric typography on a 12-column grid",
    "neo-grotesque sans",
    "vector",
    "paper/ink"
  ],
  [
    "P02",
    "Computational Form",
    "Sampled toroidal surface projected to a flat plane",
    "monospace",
    "creative coding",
    "ink/paper"
  ],
  [
    "P03",
    "Type as Image",
    "Oversized AI with scale contrast, no illustration",
    "neo-grotesque sans",
    "vector",
    "paper/ink"
  ],
  [
    "P04",
    "Singularity",
    "Concentric warped ellipses, conceptual gravitational lens",
    "geometric sans",
    "creative coding",
    "ink/gold"
  ],
  [
    "P05",
    "Human Intelligence",
    "Sampled point cloud within a head-and-shoulders mask",
    "ultralight sans",
    "creative coding",
    "ink/paper"
  ],
  [
    "P06",
    "Spatial Typography",
    "Constructivist portal planes and perspective",
    "geometric sans",
    "vector",
    "ink/paper"
  ],
  [
    "P07",
    "Latent Space",
    "Overlapping radial gradient fields, conceptual latent space",
    "geometric sans",
    "vector",
    "violet/cream"
  ],
  [
    "P08",
    "Interference",
    "Two rotated line fields clipped to a disk",
    "neo-grotesque sans",
    "creative coding",
    "paper/ink"
  ],
  [
    "P09",
    "Machine Language",
    "Binary-density cell grid; nontext proxy for ASCII art",
    "monospace",
    "creative coding",
    "ink/green"
  ],
  [
    "P10",
    "Optical Intelligence",
    "Layered gradient rings; illustrative optics, not ray tracing",
    "modern serif",
    "vector",
    "ink/ice"
  ],
  [
    "P11",
    "Essential Intelligence",
    "One disk and a shared typographic alignment",
    "neo-grotesque sans",
    "vector",
    "paper/red"
  ],
  [
    "P12",
    "Modular Intelligence",
    "Deterministic modular occupancy pattern",
    "geometric sans",
    "creative coding",
    "paper/blue"
  ]
];
function render(id){
 const W=900,H=1200,paper="#f1efe7",ink="#151618"; let bg=paper,fg=ink,art="",type="";
 const n=x=>Number(x.toFixed(2));
 const rect=(x,y,w,h,c)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${c}"/>`;
 const circle=(x,y,r,c)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${c}"/>`;
 const line=(x1,y1,x2,y2,c,w=1)=>`<path d="M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
 const text=(x,y,s,f="sans-serif",weight=400,fill=fg)=>`<text x="${x}" y="${y}" font-size="${s}" font-family="${f}" font-weight="${weight}" fill="${fill}">AI Workshop</text>`;
 const poly=(pts,c,w=1)=>`<polyline points="${pts.map(([x,y])=>n(x)+","+n(y)).join(" ")}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
 const ellipse=(x,y,rx,ry,a,c,w)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" transform="rotate(${a} ${n(x)} ${n(y)})" fill="none" stroke="${c}" stroke-width="${w}"/>`;
 const grid=(fn)=>{let out="";for(let j=0;j<36;j++)for(let i=0;i<36;i++)out+=fn(i,j)||"";return out};
 switch(id){
 case"P01":type=`<text x="75" y="295" font-family="sans-serif" font-size="230" font-weight="700" fill="${fg}"><tspan>AI</tspan><tspan x="75" y="392" font-size="86" font-weight="400"> Workshop</tspan></text>`;break;
 case"P02":bg=ink;fg=paper;for(let j=0;j<36;j++){let pts=[];let v=j*Math.PI*2/36;for(let i=0;i<=96;i++){let u=i*Math.PI*2/96,R=232+82*Math.cos(v);let x=R*Math.cos(u),y=R*Math.sin(u),z=82*Math.sin(v);pts.push([450+x*.9+z*.45,650+y*.55+z*.9]);}art+=poly(pts,fg,1.3)}type=text(74,160,58,"monospace");break;
 case"P03":type=`<text x="48" y="760" font-family="sans-serif" font-size="730" font-weight="900" fill="${fg}"><tspan>AI</tspan><tspan x="62" y="895" font-size="106" font-weight="400"> Workshop</tspan></text>`;break;
 case"P04":bg="#101113";fg="#f1d6a2";for(let i=0;i<62;i++){let r=92+i*4;art+=ellipse(450+Math.sin(i*.065)*62,650+Math.cos(i*.065)*20,r,r*.43,-28,fg,i%7===0?2:0.65)}type=text(74,155,65);break;
 case"P05":bg="#111214";fg="#eeeae1";art=grid((i,j)=>{let x=90+i*20.5,y=320+j*20.5;let h=((x-450)/155)**2+((y-500)/200)**2;let s=((x-450)/312)**2+((y-970)/220)**2;let neck=Math.abs(x-450)<78&&y>620&&y<850;if(h<1||s<1||neck){let v=((i*73+j*137)%101)/101;return circle(x,y,1.8+v*2.2,fg)}return ""});type=text(74,165,62,"sans-serif",300);break;
 case"P06":bg="#17191c";fg="#eeeae1";art=`<path d="M210 935L210 385L490 260L490 820Z" fill="#85898c"/><path d="M490 260L705 375L705 935L490 820Z" fill="#33383d"/><path d="M280 880V431L490 335V788Z" fill="#17191c"/><path d="M490 335L635 413V880L490 788Z" fill="#eeeae1"/><path d="M210 935L490 820L705 935L450 1060Z" fill="#50565a"/>`;type=text(74,155,65);break;
 case"P07":bg="#221e4b";fg="#faf2df";art=`<defs><radialGradient id="a"><stop stop-color="#b7a2e2"/><stop offset="1" stop-color="#b7a2e2" stop-opacity="0"/></radialGradient><radialGradient id="b"><stop stop-color="#5c76c1"/><stop offset="1" stop-color="#5c76c1" stop-opacity="0"/></radialGradient></defs><ellipse cx="360" cy="620" rx="320" ry="310" fill="url(#a)"/><ellipse cx="590" cy="770" rx="290" ry="340" fill="url(#b)"/>`;type=text(74,155,65);break;
 case"P08":art=`<defs><clipPath id="disk"><circle cx="450" cy="645" r="330"/></clipPath></defs><g clip-path="url(#disk)">`;for(let i=-50;i<80;i++){art+=line(i*12,240,i*12,1050,ink,1.8);art+=line(i*12,240,i*12+150,1050,ink,1.8)}art+="</g>";type=text(74,155,64);break;
 case"P09":bg="#151b17";fg="#cbe7b6";art=grid((i,j)=>{let x=(i-17.5)/17.5,y=(j-17.5)/17.5;let r=x*x+y*y;let val=(Math.sin(i*.73+j*.21)+Math.cos(j*.48-i*.2)+2)/4;return r<.95&&val>.22?rect(108+i*19,310+j*19,4+val*10,4+val*10,fg):""});type=text(74,155,58,"monospace");break;
 case"P10":bg="#13171b";fg="#e0e8eb";art=`<defs><linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#303940"/><stop offset=".28" stop-color="#dfe9ec"/><stop offset=".53" stop-color="#56646e"/><stop offset=".79" stop-color="#a9c8d0"/><stop offset="1" stop-color="#28343b"/></linearGradient></defs><ellipse cx="450" cy="650" rx="286" ry="230" transform="rotate(-35 450 650)" fill="none" stroke="url(#ring)" stroke-width="112"/><ellipse cx="450" cy="650" rx="286" ry="230" transform="rotate(-35 450 650)" fill="none" stroke="#f2f4f4" stroke-opacity=".45" stroke-width="2"/>`;type=text(74,155,70,"serif");break;
 case"P11":art=circle(450,670,245,"#d43b2a");type=text(74,155,64);break;
 case"P12":art=grid((i,j)=>{if(i>23||j>23)return "";let x=(i-11.5)/11.5,y=(j-11.5)/11.5;return x*x+y*y<1&&((i*17+j*31+i*j)%13)<9?rect(150+i*25,350+j*25,21,21,"#263fc9"):""});type=text(74,155,64);break;
 default:throw Error("Unknown case "+id)
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="AI Workshop">${rect(0,0,W,H,bg)}<g id="art">${art}</g><g id="typography">${type}</g></svg>\n`;
}
function validate(cases,render){
 let results=[];let seen=new Set();for(const [id] of cases){const a=render(id),b=render(id);let copy=[...a.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(m=>m[1].replace(/<[^>]*>/g,"")).join(" ");const checks={copy:copy==="AI Workshop",deterministic:a===b,dimensions:a.includes('viewBox="0 0 900 1200"'),editable:a.includes('id="typography"')&&!/<image\b/.test(a),finite:!/(NaN|Infinity|undefined)/.test(a),unique:!seen.has(a)};seen.add(a);results.push({id,checks,pass:Object.values(checks).every(Boolean)})}return results;
}
const out=process.argv[2]||'examples/ai-workshop/generated';
const results=validate(cases,render);
if(results.some(r=>!r.pass)) throw Error(JSON.stringify(results));
mkdirSync(out,{recursive:true});
for(const [id] of cases)writeFileSync(join(out,id+'.svg'),render(id));
writeFileSync(join(out,'cases.json'),JSON.stringify(cases.map(([id,name,concept,typography,route,palette])=>({id,name,concept,typography,route,palette})),null,2));
writeFileSync(join(out,'checks.json'),JSON.stringify({scope:'static source checks only; not render or aesthetic QA',results},null,2));
console.log(results.length+' cases passed static checks');
