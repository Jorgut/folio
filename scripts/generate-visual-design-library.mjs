// Original Folio visual reference boards. MIT. No external assets or packages.
import {mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
function buildAtlas(){
const ink="#161719",paper="#f5f3ed",muted="#62635f",blue="#273cb9",red="#d63e31";
const e=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const n=x=>Number(x.toFixed(2));
const R=(x,y,w,h,c)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${c}"/>`;
const C=(x,y,r,c)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${c}"/>`;
const L=(x,y,X,Y,c=ink,w=1)=>`<path d="M${n(x)} ${n(y)}L${n(X)} ${n(Y)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const P=(a,c=ink,w=1,fill="none")=>`<polyline points="${a.map(([x,y])=>n(x)+","+n(y)).join(" ")}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
const T=(x,y,s,size=20,c=ink,f="Arial, Helvetica, sans-serif",weight=400,extra="")=>`<text x="${x}" y="${y}" font-size="${size}" font-family="${e(f)}" font-weight="${weight}" fill="${c}" ${extra}>${e(s)}</text>`;
const ellipse=(x,y,rx,ry,c,w=1,angle=0)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="none" stroke="${c}" stroke-width="${w}" transform="rotate(${angle} ${n(x)} ${n(y)})"/>`;
const group=(s,x,y)=>`<svg x="${x}" y="${y}" width="320" height="200" viewBox="0 0 320 200" overflow="hidden">${s}</svg>`;
const geom="Futura, Century Gothic, Arial, sans-serif",gro="Helvetica Neue, Arial, sans-serif",mono="IBM Plex Mono, Courier New, monospace",serif="Bodoni MT, Didot, Georgia, serif";
const stack=(x,y,size,c=ink,f=gro)=>T(x,y,"AI",size,c,f,700)+T(x,y+size*.58,"Workshop",size*.42,c,f,400);
const tile=(bg,s)=>R(0,0,320,200,bg)+s;
const style=[
["Swiss Style","Grid / alignment",tile(paper,stack(24,67,54)+R(24,120,272,2,ink)+R(211,139,85,38,red))],
["Bauhaus","Primary geometry",tile("#e9e1ce",C(220,81,56,"#e0ae30")+R(177,103,93,74,blue)+stack(22,66,49,ink,geom))],
["Minimalism","Single form / space",tile("#f7f6f1",C(220,110,32,ink)+T(23,35,"AI Workshop",20,ink,gro))],
["Neo-Brutalism","Scale / hard contrast",tile("#e4fb42",T(11,119,"AI",145,ink,gro,900)+T(15,175,"Workshop",46,ink,gro,700))],
["New Wave","Offset / disrupted grid",tile(paper,T(32,83,"AI",81,ink,gro,700,'transform="rotate(-12 32 83)"')+T(105,136,"Workshop",36,blue,gro,600,'transform="rotate(9 105 136)"'))],
["Editorial Design","Contrast / hierarchy",tile("#f3e9db",T(23,82,"AI",75,ink,serif)+T(25,120,"Workshop",37,ink,serif)+R(210,22,83,156,"#a18e75"))],
["Retro-Futurism","Space-age geometry",tile("#172b36",ellipse(205,110,84,40,"#e5c58d",9,-25)+stack(24,62,48,"#eee0c1",geom))],
["Japanese Modernism","Reduction / balance",tile("#f5f0e7",C(160,96,54,red)+T(24,177,"AI Workshop",20,ink,gro))],
["Generative Design","Rule-driven geometry",tile("#141719",Array.from({length:22},(_,j)=>ellipse(187,116,40+j*3,16+j*1.6,"#d4d9d3",.65,j*4)).join("")+T(20,30,"AI Workshop",19,paper,mono))]
];
const face=[
["Neo-Grotesque","Helvetica Neue / Univers",gro,600,""],
["Geometric Sans","Futura / Avant Garde",geom,500,""],
["Humanist Sans","Frutiger / Gill Sans","Frutiger, Gill Sans, Trebuchet MS, sans-serif",400,""],
["Condensed","Width treatment","DIN Condensed, Arial Narrow, sans-serif",700,'textLength="158" lengthAdjust="spacingAndGlyphs"'],
["Monospaced","IBM Plex Mono / JetBrains Mono",mono,400,""],
["Modern Serif / Didone","Bodoni / Didot",serif,400,""],
["Extended","Width treatment","Eurostile, Arial, sans-serif",700,'textLength="275" lengthAdjust="spacingAndGlyphs"'],
["Ultra-light","Weight treatment","Helvetica Neue, Arial, sans-serif",200,""]
].map(([name,desc,f,w,a])=>[name,desc,tile(paper,T(22,77,"Aa",62,ink,f,w)+T(22,138,"AI Workshop",34,ink,f,w,a))]);
const treatment=[
["Oversized Typography","Scale as the image",tile(ink,T(-9,165,"AI",216,paper,gro,900))],
["Scale Contrast","Dominant + subordinate",tile(ink,stack(25,105,99,paper))],
["Typographic Repetition","Rhythm / recurrence",tile(ink,Array.from({length:4},(_,i)=>T(30+i*23,48+i*41,"AI",47,"none",gro,700,`stroke="${paper}" stroke-width=".8"`)).join(""))],
["Deconstructed Typography","Segmented glyph",tile(ink,T(33,147,"AI",165,paper,gro,800)+R(0,81,320,9,ink)+R(0,117,320,6,ink))],
["Outline Typography","Stroke-only form",tile(ink,T(48,149,"AI",161,"none",gro,700,`stroke="${paper}" stroke-width="1.5"`))],
["Asymmetric Typography","Displaced anchors",tile(ink,T(27,106,"A",117,paper,gro,800)+T(143,162,"I",117,"#a5a8a4",gro,800)+T(24,172,"Workshop",17,paper))],
["Custom Letterform","Constructed vector glyph",tile(ink,`<path d="M29 148L86 32H111L165 148H132L119 119H77L64 148ZM87 95H109L98 67Z" fill="${paper}" fill-rule="evenodd"/>`+R(182,32,25,116,paper)+T(29,178,"Workshop",21,paper))],
["Variable Typography","Weight axis illustration",tile(ink,[200,400,600,800,900].map((w,i)=>T(20+i*56,126,"A",59,paper,gro,w)).join("")+T(20,173,"wght 200–900",15,paper,mono))]
];
const mechanism=[];
function add(name,desc,art,bg=ink){mechanism.push([name,desc,tile(bg,art)])}
let a="";
for(let j=0;j<28;j++){const v=j*Math.PI*2/28;let pts=[];for(let i=0;i<=90;i++){let u=i*Math.PI*2/90,q=72+25*Math.cos(v),z=25*Math.sin(v);pts.push([160+q*Math.cos(u)+z*.45,100+q*Math.sin(u)*.6+z*.7])}a+=P(pts,"#ecebe4",.65)}add("Parametric Surface","Sampled torus / projection",a);
a="";for(let j=0;j<26;j++){let x=8,y=13+j*6.7,pts=[];for(let i=0;i<100&&x<314&&y>0&&y<200;i++){pts.push([x,y]);let theta=.5*Math.sin(x*.025)+.37*Math.cos(y*.039);x+=3.3*Math.cos(theta);y+=3.3*Math.sin(theta)}a+=P(pts,"#dce2ee",.8)}add("Flow Field","Integrated direction field",a);
a="";for(let i=-40;i<60;i++){a+=L(i*6,0,i*6,200,ink,.8)+L(i*6,0,i*6+48,200,ink,.8)}add("Moiré Pattern","Two rotated line grids",`<defs><clipPath id="moire"><circle cx="160" cy="100" r="84"/></clipPath></defs><g clip-path="url(#moire)">${a}</g>`,paper);
a="";for(let j=0;j<43;j++)for(let i=0;i<58;i++){let x=(i-28.5)/28.5,y=(j-21)/21,r=x*x+y*y;if(r<.8&&((i*61+j*17)%23)>2){let z=Math.sqrt(1-r);a+=C(160+x*93,100+y*93,.55+z*.8,"#f1eee5")}}add("Point Cloud","Projected sphere samples",a);
a="";for(let y=0;y<200;y+=4)for(let x=0;x<320;x+=4){let d=Math.min(Math.hypot(x-127,y-90)-48,Math.hypot(x-190,y-111)-48),edge=Math.abs(d%9);if(d<0&&edge<3||Math.abs(d)<2)a+=R(x,y,3.6,3.6,"#deded5")}add("Signed Distance Field","Union of two circle SDFs",a);
const w=64,h=40;let u=new Float64Array(w*h).fill(1),v=new Float64Array(w*h);for(let j=15;j<25;j++)for(let i=26;i<38;i++){u[j*w+i]=.5;v[j*w+i]=.25+((i*17+j*23)%11)*.014}for(let t=0;t<580;t++){let U=u.slice(),V=v.slice();for(let j=0;j<h;j++)for(let i=0;i<w;i++){let k=j*w+i,nb=[j*w+(i+1)%w,j*w+(i+w-1)%w,((j+1)%h)*w+i,((j+h-1)%h)*w+i],lu=nb.reduce((s,q)=>s+u[q],0)-4*u[k],lv=nb.reduce((s,q)=>s+v[q],0)-4*v[k],r=u[k]*v[k]*v[k];U[k]=Math.max(0,Math.min(1,u[k]+.16*lu-r+.035*(1-u[k])));V[k]=Math.max(0,Math.min(1,v[k]+.08*lv+r-(.035+.062)*v[k]))}u=U;v=V}a="";for(let j=0;j<h;j++)for(let i=0;i<w;i++){let q=v[j*w+i];if(q>.10)a+=R(i*5,j*5,5,5,q>.23?"#f2eee5":"#818783")}add("Reaction-Diffusion","Gray–Scott / finite differences",a);
a="";const chars=" .:+*#@";for(let j=0;j<20;j++)for(let i=0;i<43;i++){let x=(i-21)/18,y=(j-10)/9,r=x*x+y*y;if(r<1){let z=Math.sqrt(1-r),q=Math.max(0,Math.min(6,Math.floor((z*.7+x*.2+.2)*6)));a+=T(9+i*7,13+j*9,chars[q],10,paper,mono)}}add("ASCII Art","Character density / sphere",a);
a="";for(let j=0;j<20;j++)for(let i=0;i<32;i++){let q=Math.max(0,1-Math.hypot((i-15.5)/13,(j-9.5)/9));if(q>0)a+=C(5+i*10,5+j*10,q*4.7,ink)}add("Halftone","Dot radius / luminance",a,paper);
a=`<defs><linearGradient id="optic"><stop stop-color="#25395b"/><stop offset=".4" stop-color="#dce9ed"/><stop offset=".65" stop-color="#526b8b"/><stop offset="1" stop-color="#ecf3ed"/></linearGradient></defs>`+ellipse(160,100,78,49,"url(#optic)",34,-30);add("Optical Refraction","Illustrative gradient ring; not ray tracing",a);
a="";for(let j=0;j<19;j++){let pts=[];for(let i=0;i<=100;i++){let t=i*Math.PI*2/100,r=12+j*4.3+6*Math.sin(t*3+j*.16);pts.push([160+r*Math.cos(t)*1.45,100+r*Math.sin(t)*.94])}a+=P(pts,paper,.8)}add("Isoline / Contour Mapping","Nested polar levels",a);
const seeds=Array.from({length:15},(_,i)=>[20+(i*73)%280,12+(i*47)%174]);a="";const nearest=(x,y)=>{let k=0,b=Infinity;seeds.forEach(([X,Y],i)=>{let d=(x-X)**2+(y-Y)**2;if(d<b){k=i;b=d}});return k};for(let y=0;y<200;y+=3)for(let x=0;x<320;x+=3){let k=nearest(x,y);if(k!==nearest(x+3,y)||k!==nearest(x,y+3))a+=R(x,y,3,3,ink)}for(const [x,y]of seeds)a+=C(x,y,2,red);add("Voronoi Diagram","Nearest-site partition",a,paper);
a="";function recur(x,y,len,ang,depth){if(!depth)return;let X=x+len*Math.cos(ang),Y=y+len*Math.sin(ang);a+=L(x,y,X,Y,paper,depth*.45);recur(X,Y,len*.7,ang-.48,depth-1);recur(X,Y,len*.7,ang+.48,depth-1)}recur(160,187,48,-Math.PI/2,7);add("Recursive Geometry","Binary branching / depth 7",a);
const cp=[
["Asymmetric","Unequal visual weights",R(23,22,126,13,ink)+R(23,44,85,5,muted)+C(218,116,58,ink)],
["Centered","Shared central axis",R(94,20,132,10,ink)+C(160,104,52,ink)+R(118,175,84,5,muted)],
["Modular Grid","Repeating cells",Array.from({length:12},(_,i)=>R(35+(i%4)*65,22+Math.floor(i/4)*54,57,46,i%3===0?ink:"#bbbcb6")).join("")],
["Negative Space","Deliberate empty area",R(23,22,90,8,ink)+C(265,155,21,ink)],
["Full Bleed","Image extends to trim",C(255,120,147,ink)+R(20,20,76,9,muted)],
["Diagonal","Rotated visual axis",`<g transform="rotate(-25 160 100)">${R(40,73,240,45,ink)}${R(40,56,100,7,muted)}</g>`],
["Off-Center","Displaced focal point",R(23,25,100,8,ink)+C(204,78,49,ink)],
["Golden Ratio","Successive 1:φ partitions",R(42,27,236,146,"#deded7")+R(42,27,146,146,ink)+R(188,27,90,90,"#7d807a")+R(188,117,56,56,"#aaaca6")+R(244,117,34,34,ink)],
["Typographic Only","Type is the subject",stack(25,108,100)]
].map(([x,y,z])=>[x,y,tile(paper,z)]);
const sets=[["01","Design Styles","Design movements and working visual languages",style],["02","Typeface Classification","Five classes and three width/weight treatments; system fallback specimens",face],["03","Typographic Techniques","Eight independent ways of shaping a typographic composition",treatment],["04","Generative Visual Techniques","Computed graphics and clearly identified illustrative techniques",mechanism],["05","Composition","Nine spatial organization studies",cp]];
const filenames=["01-design-styles.svg","02-typeface-classification.svg","03-typographic-techniques.svg","04-generative-visual-techniques.svg","05-composition.svg"];
const files={};
for(let k=0;k<sets.length;k++){let [num,title,subtitle,items]=sets[k];const W=1080,H=155+Math.ceil(items.length/3)*267+30;let s=R(0,0,W,H,"#e9e8e2")+T(36,40,"FOLIO / VISUAL DESIGN LIBRARY",15,muted,mono,400)+T(36,96,title,43,ink,gro,700)+T(36,126,subtitle,17,muted)+T(1000,40,num,21,ink,mono);for(let i=0;i<items.length;i++){let [name,desc,art]=items[i],x=36+i%3*348,y=155+Math.floor(i/3)*267;s+=group(art,x,y)+T(x,y+224,name,19,ink,gro,700)+T(x,y+247,desc,13,muted,gro)}files[filenames[k]]=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${e(title)}"><title>${e(title)}</title>${s}</svg>\n`}
return {files,counts:sets.map(([num,title,subtitle,items])=>({num,title,count:items.length,labels:items.map(x=>x[0])}))};
}
const out=process.argv[2]||'assets/visual-design-library';
const a=buildAtlas(),b=buildAtlas();
mkdirSync(out,{recursive:true});
for(const [name,svg] of Object.entries(a.files)){if(svg!==b.files[name]||!svg.endsWith('</svg>\n')||/(NaN|Infinity|undefined|<script|<image|foreignObject)/.test(svg))throw Error(name);writeFileSync(join(out,name),svg)}
console.log(JSON.stringify(a.counts,null,2));
