// MOTIF Studio Design Assistant — local Figma plugin
figma.showUI(__html__, { width: 340, height: 520, themeColors: true });

const C = {
  ink: {r:0.16,g:0.14,b:0.22},
  muted: {r:0.43,g:0.40,b:0.49},
  lavender: {r:0.72,g:0.66,b:0.91},
  lilac: {r:0.86,g:0.82,b:0.96},
  cream: {r:0.98,g:0.96,b:0.93},
  white: {r:1,g:1,b:1},
  pink: {r:0.95,g:0.84,b:0.88},
  line: {r:0.88,g:0.85,b:0.90},
  green: {r:0.82,g:0.88,b:0.81}
};
const solid = c => [{type:"SOLID",color:c}];
async function fonts() {
  await figma.loadFontAsync({family:"Inter",style:"Regular"});
  await figma.loadFontAsync({family:"Inter",style:"Medium"});
  await figma.loadFontAsync({family:"Inter",style:"Semi Bold"});
  await figma.loadFontAsync({family:"Inter",style:"Bold"});
}
function frame(name,x,y,w,h,fill=C.cream) {
  const f=figma.createFrame(); f.name=name; f.resize(w,h); f.x=x; f.y=y;
  f.fills=solid(fill); f.clipsContent=false; f.cornerRadius=22; return f;
}
function rect(parent,name,x,y,w,h,fill,r=14) {
  const n=figma.createRectangle(); n.name=name; n.resize(w,h); n.x=x; n.y=y;
  n.fills=solid(fill); n.cornerRadius=r; parent.appendChild(n); return n;
}
function text(parent,str,x,y,size=16,color=C.ink,style="Regular",w) {
  const n=figma.createText(); n.name=str.slice(0,40); n.fontName={family:"Inter",style};
  n.fontSize=size; n.characters=str; n.fills=solid(color); n.x=x; n.y=y;
  if(w) { n.resize(w,Math.max(24,n.height)); n.textAutoResize="HEIGHT"; }
  parent.appendChild(n); return n;
}
function pill(parent,label,x,y,w,fill=C.lavender,fg=C.ink) {
  rect(parent,label+" background",x,y,w,34,fill,17);
  text(parent,label,x+13,y+9,11,fg,"Semi Bold",w-26);
}
async function brandKit() {
  const f=frame("MOTIF — Brand Kit",0,0,1200,820);
  text(f,"MOTIF",64,54,52,C.ink,"Bold");
  text(f,"STUDIO  /  CREATIVE DIRECTION & DIGITAL DESIGN",68,116,12,C.muted,"Medium");
  text(f,"A softer kind of bold.",64,190,42,C.ink,"Semi Bold");
  text(f,"A visual identity built around thoughtful details, expressive type and a fresh lavender palette.",68,250,16,C.muted,"Regular",610);
  const swatches=[["Lavender",C.lavender,"#B8A8E8"],["Soft lilac",C.lilac,"#DCD2F5"],["Warm cream",C.cream,"#FAF5ED"],["Ink",C.ink,"#292439"],["Blush",C.pink,"#F2D6E0"],["Sage",C.green,"#D1E0CF"]];
  swatches.forEach((s,i)=>{const x=68+(i%3)*350,y=340+Math.floor(i/3)*170;rect(f,s[0],x,y,310,100,s[1],16);text(f,s[0],x,y+112,14,C.ink,"Semi Bold");text(f,s[2],x,y+135,12,C.muted);});
  text(f,"TYPE SYSTEM",760,190,12,C.muted,"Semi Bold");
  text(f,"Aa",760,225,76,C.ink,"Bold"); text(f,"Inter / Bold · Headlines",765,315,14,C.ink,"Medium");
  text(f,"The details make the difference.",760,365,22,C.ink,"Semi Bold",360);
  text(f,"Inter / Regular · Body copy",765,430,13,C.muted);
  pill(f,"DESIGN",760,500,100,C.lilac); pill(f,"BUILD",870,500,88,C.pink); pill(f,"CREATE",968,500,100,C.green);
  text(f,"MOTIF STUDIO  •  BRAND FOUNDATIONS",68,755,11,C.muted,"Medium");
  figma.currentPage.appendChild(f); figma.viewport.scrollAndZoomIntoView([f]);
}
async function website() {
  const f=frame("MOTIF — Website Landing Page",0,0,1440,1100);
  rect(f,"Navigation capsule",64,42,1312,68,C.white,22);
  text(f,"MOTIF",92,62,22,C.ink,"Bold"); text(f,"STUDIO",160,69,10,C.muted,"Semi Bold");
  text(f,"WORK     SERVICES     ABOUT",860,69,12,C.ink,"Medium"); pill(f,"LET'S TALK ↗",1190,58,150,C.lavender);
  pill(f,"INDEPENDENT CREATIVE STUDIO",90,190,230,C.lilac);
  text(f,"Ideas with",88,265,88,C.ink,"Bold"); text(f,"a little more",88,365,88,C.ink,"Bold");
  text(f,"feeling.",88,465,88,C.ink,"Bold");
  text(f,"We shape thoughtful digital experiences, visual identities and content that help good ideas stand out.",94,600,19,C.muted,"Regular",550);
  pill(f,"EXPLORE OUR WORK ↗",94,700,190,C.ink,C.white);
  const art=frame("Hero artwork",790,190,520,590,C.lilac); art.cornerRadius=28;
  rect(art,"Editorial card",52,62,416,466,C.cream,24);
  text(art,"M / 01",82,92,12,C.muted,"Semi Bold");
  text(art,"Make it",82,180,58,C.ink,"Bold"); text(art,"memorable.",82,250,58,C.ink,"Bold");
  rect(art,"Lavender orb",280,355,130,130,C.lavender,65);
  text(art,"CREATIVE  •  DIGITAL  •  CULTURE",82,470,11,C.muted,"Semi Bold");
  text(f,"SELECTED SERVICES",90,890,13,C.muted,"Semi Bold");
  ["01  Visual identity","02  Website design & build","03  Video & social content"].forEach((s,i)=>{text(f,s,90,930+i*45,22,C.ink,"Medium",600);});
  figma.currentPage.appendChild(f); figma.viewport.scrollAndZoomIntoView([f]);
}
async function social() {
  const f=frame("MOTIF — Social Post Templates",0,0,1100,720);
  text(f,"SOCIAL CONTENT SYSTEM",54,42,14,C.muted,"Semi Bold");
  const cards=[{x:54,bg:C.lilac,k:"A LITTLE",h:"more
creative.",sub:"MOTIF STUDIO"},{x:410,bg:C.cream,k:"NOW BOOKING",h:"Let's make
something.",sub:"DESIGN • VIDEO • WEB"},{x:766,bg:C.pink,k:"THE MOTIF NOTE",h:"Good ideas
deserve to
be seen.",sub:"CREATIVE STUDIO"}];
  cards.forEach((d,i)=>{const c=frame("Social post "+(i+1),d.x,100,300,520,d.bg);c.cornerRadius=18;text(c,d.k,24,28,11,C.muted,"Semi Bold");text(c,d.h,24,150,42,C.ink,"Bold",250);rect(c,"Accent shape",195,360,70,70,i===1?C.lavender:C.white,35);text(c,d.sub,24,474,10,C.ink,"Semi Bold");text(c,"M / "+String(i+1).padStart(2,"0"),24,495,10,C.muted);});
  figma.currentPage.appendChild(f); figma.viewport.scrollAndZoomIntoView([f]);
}
async function uiKit() {
  const f=frame("MOTIF — UI Kit",0,0,1200,850);
  text(f,"MOTIF UI KIT",56,48,34,C.ink,"Bold"); text(f,"FOUNDATIONS / COMPONENT EXPLORATION",60,94,12,C.muted,"Medium");
  text(f,"Buttons",60,170,20,C.ink,"Semi Bold");
  pill(f,"Primary action ↗",60,215,170,C.ink,C.white); pill(f,"Secondary action",250,215,170,C.lilac); pill(f,"Soft accent",440,215,130,C.pink);
  text(f,"Cards",60,310,20,C.ink,"Semi Bold");
  [0,1,2].forEach(i=>{const x=60+i*350;rect(f,"Service card "+(i+1),x,355,310,190,i===1?C.lilac:C.white,18);text(f,"0"+(i+1),x+22,378,12,C.muted,"Semi Bold");text(f,["Visual identity","Web experiences","Video & content"][i],x+22,425,21,C.ink,"Semi Bold");text(f,"Thoughtful design, made to connect.",x+22,470,12,C.muted,"Regular",260);});
  text(f,"Form elements",60,600,20,C.ink,"Semi Bold");
  rect(f,"Input field",60,650,340,54,C.white,12);text(f,"Your email address",80,668,13,C.muted);
  rect(f,"Dropdown field",430,650,260,54,C.white,12);text(f,"Select a service     ↓",450,668,13,C.muted);
  rect(f,"Status tag",730,660,110,32,C.green,16);text(f,"AVAILABLE",746,670,10,C.ink,"Semi Bold");
  figma.currentPage.appendChild(f); figma.viewport.scrollAndZoomIntoView([f]);
}
figma.ui.onmessage=async(msg)=>{
  try { await fonts(); if(msg.type==="brand") await brandKit(); if(msg.type==="website") await website(); if(msg.type==="social") await social(); if(msg.type==="kit") await uiKit(); figma.notify("MOTIF design added to your canvas ✦"); }
  catch(e){ figma.notify("Could not create design: "+e.message,{error:true}); }
};