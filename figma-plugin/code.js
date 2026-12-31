// MOTIF Studio Design Assistant v2
// Creates editable Figma layers, reusable components and exportable assets.
figma.showUI(__html__, { width: 360, height: 620, themeColors: true });

const THEMES = {
  lavender: { ink:{r:.16,g:.14,b:.22}, muted:{r:.43,g:.40,b:.49}, main:{r:.72,g:.66,b:.91}, soft:{r:.86,g:.82,b:.96}, base:{r:.98,g:.96,b:.93}, white:{r:1,g:1,b:1}, accent:{r:.95,g:.84,b:.88}, green:{r:.82,g:.88,b:.81}, line:{r:.88,g:.85,b:.90} },
  peach: { ink:{r:.25,g:.17,b:.15}, muted:{r:.48,g:.37,b:.34}, main:{r:.94,g:.66,b:.53}, soft:{r:.99,g:.83,b:.74}, base:{r:.99,g:.96,b:.92}, white:{r:1,g:1,b:1}, accent:{r:.95,g:.78,b:.65}, green:{r:.83,g:.87,b:.75}, line:{r:.91,g:.84,b:.79} },
  mint: { ink:{r:.12,g:.22,b:.20}, muted:{r:.35,g:.47,b:.43}, main:{r:.53,g:.78,b:.69}, soft:{r:.80,g:.91,b:.85}, base:{r:.96,g:.98,b:.94}, white:{r:1,g:1,b:1}, accent:{r:.91,g:.85,b:.72}, green:{r:.72,g:.86,b:.75}, line:{r:.82,g:.89,b:.85} },
  mono: { ink:{r:.12,g:.12,b:.14}, muted:{r:.43,g:.43,b:.46}, main:{r:.72,g:.72,b:.75}, soft:{r:.90,g:.90,b:.92}, base:{r:.97,g:.97,b:.97}, white:{r:1,g:1,b:1}, accent:{r:.82,g:.82,b:.84}, green:{r:.82,g:.84,b:.82}, line:{r:.86,g:.86,b:.87} }
};
let P = THEMES.lavender;
const solid = c => [{type:"SOLID",color:c}];
const gap = (a,b=48)=>Math.max(a,b);
async function loadFonts(){ for (const style of ["Regular","Medium","Semi Bold","Bold"]) await figma.loadFontAsync({family:"Inter",style}); }
function frame(name,x,y,w,h,fill=P.base,r=22){const n=figma.createFrame();n.name=name;n.resize(w,h);n.x=x;n.y=y;n.fills=solid(fill);n.cornerRadius=r;n.clipsContent=false;return n;}
function rect(parent,name,x,y,w,h,fill,r=14){const n=figma.createRectangle();n.name=name;n.resize(w,h);n.x=x;n.y=y;n.fills=solid(fill);n.cornerRadius=r;parent.appendChild(n);return n;}
function ellipse(parent,name,x,y,w,h,fill){const n=figma.createEllipse();n.name=name;n.resize(w,h);n.x=x;n.y=y;n.fills=solid(fill);parent.appendChild(n);return n;}
function txt(parent,str,x,y,size=16,color=P.ink,style="Regular",w){const n=figma.createText();n.name=str.slice(0,48)||"Text";n.fontName={family:"Inter",style};n.fontSize=size;n.characters=str;n.fills=solid(color);n.x=x;n.y=y;if(w){n.resize(w,Math.max(24,n.height));n.textAutoResize="HEIGHT";}parent.appendChild(n);return n;}
function pill(parent,label,x,y,w,fill=P.main,fg=P.ink){rect(parent,label+" / pill",x,y,w,36,fill,18);txt(parent,label,x+14,y+10,11,fg,"Semi Bold",w-28);}
function addToPage(node){figma.currentPage.appendChild(node);return node;}
function nextX(){return figma.currentPage.children.reduce((v,n)=>Math.max(v,n.x+n.width),0)+100;}
function sectionLabel(parent,label,x,y){txt(parent,label.toUpperCase(),x,y,11,P.muted,"Semi Bold");}
function themeFrom(msg){P=THEMES[msg.theme]||THEMES.lavender;}
async function brandKit(){const f=frame("MOTIF — Brand System",nextX(),0,1200,850);
 txt(f,"MOTIF",64,48,54,P.ink,"Bold");txt(f,"STUDIO  /  CREATIVE DIRECTION & DIGITAL DESIGN",68,114,12,P.muted,"Medium");
 txt(f,"A softer kind of bold.",64,185,42,P.ink,"Semi Bold");txt(f,"A visual identity built around thoughtful details, expressive type and a fresh, confident palette.",68,245,16,P.muted,"Regular",650);
 const colors=[["Primary",P.main],["Soft",P.soft],["Canvas",P.base],["Ink",P.ink],["Accent",P.accent],["Sage",P.green]];
 colors.forEach((s,i)=>{const x=68+(i%3)*350,y=330+Math.floor(i/3)*180;rect(f,s[0],x,y,310,100,s[1],16);txt(f,s[0],x,y+112,14,P.ink,"Semi Bold");txt(f,"RGB "+[s[1].r,s[1].g,s[1].b].map(v=>Math.round(v*255)).join(" / "),x,y+137,11,P.muted);});
 sectionLabel(f,"Typography",760,185);txt(f,"Aa",760,225,78,P.ink,"Bold");txt(f,"Inter / Bold — Display",765,318,14,P.ink,"Medium");txt(f,"The details make
the difference.",760,370,30,P.ink,"Semi Bold",370);txt(f,"Inter / Regular — Body copy",765,465,13,P.muted);
 pill(f,"DESIGN",760,530,100,P.soft);pill(f,"BUILD",870,530,88,P.accent);pill(f,"CREATE",968,530,100,P.green);
 txt(f,"MOTIF STUDIO  •  BRAND FOUNDATIONS",68,790,11,P.muted,"Medium");addToPage(f);return f;}
async function website(){const f=frame("MOTIF — Website Landing Page",nextX(),0,1440,1220);
 rect(f,"Navigation",64,42,1312,68,P.white,22);txt(f,"MOTIF",92,62,22,P.ink,"Bold");txt(f,"STUDIO",160,69,10,P.muted,"Semi Bold");txt(f,"WORK     SERVICES     ABOUT",860,69,12,P.ink,"Medium");pill(f,"LET'S TALK ↗",1190,58,150,P.main);
 pill(f,"INDEPENDENT CREATIVE STUDIO",90,175,235,P.soft);txt(f,"Ideas with",88,250,88,P.ink,"Bold");txt(f,"a little more",88,350,88,P.ink,"Bold");txt(f,"feeling.",88,450,88,P.ink,"Bold");
 txt(f,"We shape thoughtful digital experiences, visual identities and content that help good ideas stand out.",94,590,19,P.muted,"Regular",550);pill(f,"EXPLORE OUR WORK ↗",94,690,190,P.ink,P.white);
 const art=frame("Hero artwork",790,175,520,590,P.soft,28);rect(art,"Editorial card",52,62,416,466,P.base,24);txt(art,"M / 01",82,92,12,P.muted,"Semi Bold");txt(art,"Make it",82,180,58,P.ink,"Bold");txt(art,"memorable.",82,250,58,P.ink,"Bold");ellipse(art,"Lavender orb",280,355,130,130,P.main);txt(art,"CREATIVE  •  DIGITAL  •  CULTURE",82,470,11,P.muted,"Semi Bold");
 sectionLabel(f,"Selected services",90,850);const sv=[["01","Visual identity","Distinctive systems for brands with a point of view."],["02","Web experiences","Clear, responsive websites that feel considered."],["03","Video & content","Scroll-stopping stories with a human touch."]];
 sv.forEach((s,i)=>{const x=90+i*420;rect(f,"Service card "+s[0],x,890,390,190,i===1?P.soft:P.white,18);txt(f,s[0],x+22,912,12,P.muted,"Semi Bold");txt(f,s[1],x+22,950,23,P.ink,"Semi Bold");txt(f,s[2],x+22,995,13,P.muted,"Regular",330);});
 rect(f,"Contact banner",90,1120,1260,70,P.ink,18);txt(f,"Have a good idea? Let's give it a shape.  ↗",120,1142,20,P.white,"Semi Bold");addToPage(f);return f;}
async function social(msg){const size=msg.format==="story"?{w:1080,h:1920}:msg.format==="square"?{w:1080,h:1080}:{w:1080,h:1350};const names=["A little more creative.","Let's make something.","Good ideas deserve to be seen."];const bg=[P.soft,P.base,P.accent];const made=[];let socialX=nextX();
 names.forEach((headline,i)=>{const f=frame("MOTIF — Social "+(i+1),socialX,0,size.w,size.h,bg[i],32);const pad=size.w*.085;txt(f,"MOTIF  /  STUDIO",pad,pad,size.w*.025,P.muted,"Semi Bold");txt(f,"0"+(i+1),size.w-pad-55,pad,14,P.muted,"Medium");const h=txt(f,headline,pad,size.h*.31,size.w*.105,P.ink,"Bold",size.w*.78);ellipse(f,"Graphic accent",size.w*.64,size.h*.62,size.w*.20,size.w*.20,i===1?P.main:P.white);txt(f,"DESIGN  •  VIDEO  •  WEB",pad,size.h*.88,14,P.ink,"Semi Bold");txt(f,"MOTIFSTUDIO",pad,size.h*.92,12,P.muted,"Medium");addToPage(f);made.push(f);socialX+=size.w+80;});return made;}
async function uiKit(){const f=frame("MOTIF — UI Component Library",nextX(),0,1200,900);txt(f,"MOTIF UI KIT",56,48,34,P.ink,"Bold");txt(f,"FOUNDATIONS / REUSABLE COMPONENTS",60,94,12,P.muted,"Medium");sectionLabel(f,"Buttons",60,160);
 const button=figma.createComponent();button.name="Button / Primary";button.resize(190,52);button.cornerRadius=26;button.fills=solid(P.ink);const bt=figma.createText();bt.fontName={family:"Inter",style:"Semi Bold"};bt.fontSize=13;bt.characters="Start a project ↗";bt.fills=solid(P.white);bt.x=25;bt.y=18;button.appendChild(bt);button.x=60;button.y=195;f.appendChild(button);
 const secondary=figma.createComponent();secondary.name="Button / Secondary";secondary.resize(190,52);secondary.cornerRadius=26;secondary.fills=solid(P.soft);const st=figma.createText();st.fontName={family:"Inter",style:"Semi Bold"};st.fontSize=13;st.characters="View our work";st.fills=solid(P.ink);st.x=35;st.y=18;secondary.appendChild(st);secondary.x=280;secondary.y=195;f.appendChild(secondary);
 sectionLabel(f,"Cards",60,300);["Visual identity","Web experiences","Video & content"].forEach((label,i)=>{const x=60+i*350;const c=figma.createComponent();c.name="Card / "+label;c.resize(310,190);c.cornerRadius=18;c.fills=solid(i===1?P.soft:P.white);const a=figma.createText();a.fontName={family:"Inter",style:"Semi Bold"};a.fontSize=12;a.characters="0"+(i+1);a.fills=solid(P.muted);a.x=22;a.y=20;c.appendChild(a);const b=figma.createText();b.fontName={family:"Inter",style:"Semi Bold"};b.fontSize=21;b.characters=label;b.fills=solid(P.ink);b.x=22;b.y=68;c.appendChild(b);const d=figma.createText();d.fontName={family:"Inter",style:"Regular"};d.fontSize=12;d.characters="Thoughtful design, made to connect.";d.fills=solid(P.muted);d.x=22;d.y=120;d.resize(265,40);d.textAutoResize="HEIGHT";c.appendChild(d);c.x=x;c.y=335;f.appendChild(c);});
 sectionLabel(f,"Form elements",60,590);rect(f,"Input field",60,635,340,54,P.white,12);txt(f,"Your email address",80,654,13,P.muted);rect(f,"Dropdown field",430,635,260,54,P.white,12);txt(f,"Select a service     ↓",450,654,13,P.muted);rect(f,"Status tag",730,645,120,32,P.green,16);txt(f,"AVAILABLE",747,655,10,P.ink,"Semi Bold");
 sectionLabel(f,"Spacing & shape",60,750);[8,16,24,32,48].forEach((v,i)=>{rect(f,"Radius "+v,60+i*105,790,70,40,P.soft,v);txt(f,v+" px",60+i*105,840,11,P.muted);});
 addToPage(f);return f;}
async function mobile(){const f=frame("MOTIF — Mobile Website",nextX(),0,390,844,P.base,28);rect(f,"Mobile navigation",16,16,358,54,P.white,18);txt(f,"MOTIF",34,33,19,P.ink,"Bold");txt(f,"MENU  ☰",300,36,10,P.ink,"Semi Bold");pill(f,"CREATIVE STUDIO",24,112,142,P.soft);txt(f,"Ideas with",24,180,43,P.ink,"Bold",340);txt(f,"a little more",24,230,43,P.ink,"Bold",340);txt(f,"feeling.",24,280,43,P.ink,"Bold",340);txt(f,"Thoughtful digital experiences, visual identities and content that help good ideas stand out.",26,365,15,P.muted,"Regular",320);pill(f,"EXPLORE OUR WORK ↗",26,465,190,P.ink,P.white);rect(f,"Feature artwork",24,535,342,230,P.soft,22);txt(f,"M / 01",46,558,12,P.muted,"Semi Bold");txt(f,"Make it",46,610,39,P.ink,"Bold");txt(f,"memorable.",46,655,39,P.ink,"Bold");ellipse(f,"Orb",270,675,62,62,P.main);addToPage(f);return f;}
async function exportSelection(){const node=figma.currentPage.selection[0];if(!node)throw new Error("Select a frame or component first.");const bytes=await node.exportAsync({format:"PNG",constraint:{type:"SCALE",value:2}});figma.ui.postMessage({type:"download",name:node.name.replace(/[^a-z0-9-_]+/gi,"-")+".png",bytes:Array.from(bytes)});return {exported:node.name};}
figma.ui.onmessage=async(msg)=>{try{await loadFonts();themeFrom(msg);let result;
 if(msg.type==="brand")result=await brandKit();
 else if(msg.type==="website")result=await website();
 else if(msg.type==="social")result=await social(msg);
 else if(msg.type==="kit")result=await uiKit();
 else if(msg.type==="mobile")result=await mobile();
 else if(msg.type==="export"){result=await exportSelection();figma.ui.postMessage({type:"status",message:"PNG export prepared."});}
 if(result){const nodes=Array.isArray(result)?result:[result];figma.viewport.scrollAndZoomIntoView(nodes);figma.ui.postMessage({type:"status",message:"Added "+nodes.length+" editable design board(s) to your canvas."});}
 }catch(e){figma.ui.postMessage({type:"status",message:"Error: "+e.message});}};
