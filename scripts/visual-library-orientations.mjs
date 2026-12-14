// Folio orientation adaptations: original specimen principles, independently composed for alternate aspect ratios. MIT.
export function orientationBoards(){
 const white="#ffffff", dark="#101010", paper="#f1f0eb",ink="#222",gray="#777";
 const R=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
 const C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const T=(x,y,s,size,weight=400,fill=white,extra="")=>`<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${s}</text>`;
 const type=[
 ["Oversized Typography","超尺度字体",T(-11,153,"AI",158,900,white,'letter-spacing="-12"')],
 ["Scale Contrast","字体尺度对比",T(18,105,"AI",100,900)+T(20,130,"WORKSHOP",14,400,white,'letter-spacing="2"')],
 ["Typographic Repetition","字体重复与节奏",Array.from({length:4},(_,i)=>T(24+10*i,55+43*i,"AI",53,800,"none",'stroke="white" stroke-width="1"')).join("")],
 ["Deconstructed Typography","解构字体",T(19,154,"AI",125,800)+R(0,88,180,9,dark)+R(0,123,180,7,dark)],
 ["Outline Typography","轮廓字体",T(22,148,"AI",120,800,"none",'stroke="white" stroke-width="1.15"')],
 ["Asymmetric Typography","非对称字体构成",T(14,101,"A",110,900)+T(92,176,"I",110,900,"#888888")+T(17,181,"Workshop",15)],
 ["Custom Letterform","定制字形与字母重构",T(14,145,"AI",125,900,white,'letter-spacing="-19"')+T(16,170,"WORKSHOP",13,400,white,'letter-spacing="3"')],
 ["Variable Typography","可变字体与字重演化",[100,300,500,700,900].map((w,i)=>T(16+i*30,126,"A",40,w)).join("")]
 ];
 const comp=[
 ["Asymmetric","非对称构图",R(24,20,92,12,"#171717")+R(24,38,58,6,gray)+C(171,117,40,ink)],
 ["Centered","中心构图",R(66,21,108,9,ink)+C(120,93,40,ink)+R(90,153,60,4,gray)],
 ["Modular Grid","模块化网格",Array.from({length:12},(_,i)=>R(22+(i%4)*50,17+Math.floor(i/4)*50,42,42,(Math.floor(i/4)+i%4)%3===0?ink:"#c9c9c5")).join("")],
 ["Negative Space","负空间构图",R(24,21,66,8,ink)+C(194,137,19,ink)],
 ["Full Bleed","满版出血",C(205,122,115,ink)+R(23,20,65,9,ink)],
 ["Diagonal","对角线构图",`<g transform="rotate(-35 120 90)">${R(38,74,164,34,ink)}${R(38,54,84,9,gray)}</g>`],
 ["Off-Center","偏心构图",R(24,20,83,9,ink)+C(151,72,46,ink)],
 ["Golden Ratio","黄金比例构图",(()=>{const phi=(1+Math.sqrt(5))/2,h=114,w=h*phi,x=(240-w)/2,y=33,r=w-h,q=h-r;return R(x,y,w,h,"#f1f0eb")+R(x,y,h,h,ink)+R(x+h,y,r,r,"#aaa")+R(x+h,y+r,q,q,gray)+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#999" stroke-width="0.8"/>`})()],
 ["Typographic Only","纯字体构图",T(20,99,"AI",94,900,ink)+T(23,132,"Workshop",28,700,ink)]
 ];
 const configs=[
 {file:"03-typographic-techniques-portrait.svg",title:"Typographic Techniques",cn:"字体设计手法 · 竖版 3:4",items:type,cols:3,w:320,h:1280/3,vw:180,vh:240,bg:dark,pad:36,gap:24},
 {file:"05-composition-landscape.svg",title:"Composition",cn:"构图方法 · 横版 4:3",items:comp,cols:3,w:320,h:240,vw:240,vh:180,bg:paper,pad:36,gap:24}
 ];
 const files={},checks=[];
 for(const d of configs){
 const W=1080,top=124,step=d.h+88,H=Math.ceil(top+Math.ceil(d.items.length/d.cols)*step+12),round=n=>Math.round(n*1e6)/1e6;
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${d.title}"><title>${d.title}</title><rect width="${W}" height="${H}" fill="#000000"/><text x="${d.pad}" y="55" font-family="Arial, sans-serif" font-size="34" font-weight="600" fill="#f5f5f5">${d.title}</text><text x="${d.pad}" y="89" font-family="PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif" font-size="22" fill="#bcbcbc">${d.cn}</text>`;
 for(let i=0;i<d.items.length;i++){let [label,cn,art]=d.items[i],x=d.pad+(i%d.cols)*(d.w+d.gap),y=round(top+Math.floor(i/d.cols)*step);s+=`<g id="specimen-${i+1}">${R(x,y,d.w,round(d.h),d.bg)}<svg x="${x}" y="${y}" width="${d.w}" height="${round(d.h)}" viewBox="0 0 ${d.vw} ${d.vh}" preserveAspectRatio="xMidYMid meet" overflow="hidden">${art}</svg><text x="${x}" y="${round(y+d.h+30)}" font-family="Arial, sans-serif" font-size="20" font-weight="600" fill="#f5f5f5">${label}</text><text x="${x}" y="${round(y+d.h+56)}" font-family="PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif" font-size="18" fill="#bcbcbc">${cn}</text></g>`;}
 files[d.file]=s+"</svg>\n";
 checks.push({name:d.file,count:d.items.length,ratio:d.vw/d.vh,aspectMatch:Math.abs(d.w/d.h-d.vw/d.vh)<1e-8,columns:d.cols});
 }
 return {files,checks};
}
