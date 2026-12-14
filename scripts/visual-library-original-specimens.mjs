// Faithful reconstruction of the original conversation SVG specimens. MIT.
// Keep original local viewBoxes and coordinates; outer tile ratios are 4:3 and 3:4.
// System font rendering may differ from the original UI; do not stretch artwork.
export function restoredBoards(){
  // Original in-conversation specimen coordinates, recovered as SVG, not cropped UI screenshots.
  const type=[
    ["Oversized Typography","超尺度字体",'<text x="-8" y="102" font-family="Arial, sans-serif" font-size="148" font-weight="900" fill="#ffffff" letter-spacing="-12">AI</text>'],
    ["Scale Contrast","字体尺度对比",'<text x="20" y="59" font-family="Arial, sans-serif" font-size="65" font-weight="900" fill="white">AI</text><text x="22" y="80" font-family="Arial, sans-serif" font-size="14" font-weight="400" fill="white" letter-spacing="2">WORKSHOP</text>'],
    ["Typographic Repetition","字体重复与节奏",[0,1,2,3].map(i=>`<text x="${24+i*8}" y="${40+i*23}" font-size="33" font-weight="800" font-family="Arial, sans-serif" fill="none" stroke="white" stroke-width="0.7">AI</text>`).join("")],
    ["Deconstructed Typography","解构字体",'<text x="20" y="97" font-family="Arial, sans-serif" font-size="110" font-weight="800" fill="white">AI</text><rect x="0" y="44" width="180" height="8" fill="#101010"/><rect x="0" y="76" width="180" height="6" fill="#101010"/>'],
    ["Outline Typography","轮廓字体",'<text x="25" y="93" font-family="Arial, sans-serif" font-size="100" font-weight="800" fill="none" stroke="white" stroke-width="0.9">AI</text>'],
    ["Asymmetric Typography","非对称字体构成",'<text x="14" y="80" font-family="Arial, sans-serif" font-size="80" font-weight="900" fill="white">A</text><text x="75" y="104" font-family="Arial, sans-serif" font-size="80" font-weight="900" fill="#888888">I</text><text x="19" y="105" font-family="Arial, sans-serif" font-size="11" fill="white">Workshop</text>'],
    ["Custom Letterform","定制字形与字母重构",'<text x="18" y="89" font-family="Arial, sans-serif" font-size="94" font-weight="900" fill="white" letter-spacing="-15">AI</text><text x="15" y="105" font-size="12" font-family="Arial, sans-serif" fill="white" letter-spacing="4">WORKSHOP</text>'],
    ["Variable Typography","可变字体与字重演化",[100,300,500,700,900].map((w,i)=>`<text x="${18+i*29}" y="80" font-family="Arial, sans-serif" font-size="38" font-weight="${w}" fill="white">A</text>`).join("")]
  ];
  const comp=[
    ["Asymmetric","非对称构图",'<rect x="10" y="10" width="45" height="8" fill="#171717"/><rect x="10" y="22" width="30" height="4" fill="#777"/><circle cx="68" cy="86" r="25" fill="#222"/>'],
    ["Centered","中心构图",'<rect x="25" y="17" width="50" height="7" fill="#222"/><circle cx="50" cy="71" r="27" fill="#222"/><rect x="33" y="111" width="34" height="3" fill="#777"/>'],
    ["Modular Grid","模块化网格",[0,1,2].flatMap(a=>[0,1,2,3].map(b=>`<rect x="${9+a*29}" y="${10+b*29}" width="24" height="24" fill="${(a+b)%3===0?"#222":"#c9c9c5"}"/>`)).join("")],
    ["Negative Space","负空间构图",'<rect x="10" y="11" width="33" height="5" fill="#222"/><circle cx="70" cy="102" r="13" fill="#222"/>'],
    ["Full Bleed","满版出血",'<circle cx="84" cy="91" r="74" fill="#222"/><rect x="9" y="12" width="30" height="6" fill="#222"/>'],
    ["Diagonal","对角线构图",'<g transform="rotate(-35 50 67)"><rect x="8" y="56" width="85" height="22" fill="#222"/><rect x="8" y="43" width="43" height="6" fill="#777"/></g>'],
    ["Off-Center","偏心构图",'<rect x="10" y="10" width="40" height="6" fill="#222"/><circle cx="60" cy="53" r="28" fill="#222"/>'],
    ["Golden Ratio","黄金比例构图",'<rect x="9" y="26" width="81" height="51" fill="none" stroke="#999"/><rect x="9" y="26" width="51" height="51" fill="#222"/><rect x="60" y="26" width="31" height="31" fill="#aaa"/><rect x="60" y="57" width="19" height="20" fill="#777"/>'],
    ["Typographic Only","纯字体构图",'<text x="8" y="59" font-size="62" font-weight="900" fill="#222" font-family="Arial, sans-serif">AI</text><text x="8" y="75" font-size="14" font-weight="700" fill="#222" font-family="Arial, sans-serif">Workshop</text>']
  ];
  const sets=[
    {name:"03-typographic-techniques.svg",title:"Typographic Techniques",cn:"字体设计手法",items:type,cols:2,w:480,h:360,gap:24,pad:48,view:"0 0 180 130",bg:"#101010"},
    {name:"05-composition.svg",title:"Composition",cn:"构图方法",items:comp,cols:3,w:320,h:1280/3,gap:24,pad:36,view:"0 0 100 133",bg:"#f1f0eb"}
  ];
  const files={},geometry=[];
  for(const d of sets){
    const W=1080,top=124,step=d.h+88,H=Math.ceil(top+Math.ceil(d.items.length/d.cols)*step+12);
    const font="Arial, Helvetica, sans-serif",cjk="PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif";
    const round=n=>Math.round(n*1000000)/1000000;
    let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${d.title}"><title>${d.title}</title><rect width="${W}" height="${H}" fill="#000000"/><text x="${d.pad}" y="55" font-family="${font}" font-size="34" font-weight="600" fill="#f5f5f5">${d.title}</text><text x="${d.pad}" y="89" font-family="${cjk}" font-size="22" fill="#bcbcbc">${d.cn}</text>`;
    d.items.forEach(([label,cn,art],i)=>{
      const x=d.pad+(i%d.cols)*(d.w+d.gap),y=round(top+Math.floor(i/d.cols)*step);
      const h=round(d.h);
      s+=`<g id="specimen-${i+1}"><rect x="${x}" y="${y}" width="${d.w}" height="${h}" fill="${d.bg}"/><svg x="${x}" y="${y}" width="${d.w}" height="${h}" viewBox="${d.view}" preserveAspectRatio="xMidYMid meet" overflow="hidden">${art}</svg><text x="${x}" y="${round(y+d.h+30)}" font-family="${font}" font-size="${d.cols===2?24:21}" font-weight="600" fill="#f5f5f5">${label}</text><text x="${x}" y="${round(y+d.h+56)}" font-family="${cjk}" font-size="18" fill="#bcbcbc">${cn}</text></g>`;
    });
    files[d.name]=s+"</svg>\n";
    geometry.push({name:d.name,count:d.items.length,columns:d.cols,aspect:d.cols===2?"4:3":"3:4",width:d.w,height:round(d.h),sourceViewBox:d.view,canvas:[W,H],labels:d.items.map(x=>x[0])});
  }
  return {files,geometry};
}
