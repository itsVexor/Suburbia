/* Beta 65: manually drawn 2D facial details, registered against existing Blender frames.
   No image generation, no full costume replacement. */
window.SRFace65=(()=>{
 const tracks=window.SR_FACE65_TRACKS||{};
 const fields=['iris65','lash65','brow65','makeup65','beard65','eyeShape66'];
 const palettes=['#825331','#4380a3','#658448','#827d75'];
 // x, y, width, height, slope, visible side. Coordinates on 640 px reference sprites.
 const data={male:{front:{eyes:[[306.4,116,11.2,5.3,-.08,-1],[333.6,116,11.2,5.3,.08,1]],mouth:[320,138,16],cheeks:[[299,130],[341,130]],beard:[320,137,19,15]},right:{eyes:[[282.5,113,7.1,4.7,.1,-1],[304,116,10.5,5.5,.15,1]],mouth:[292,136,14],cheeks:[[286,128],[315,131]],beard:[299,137,18,14]},left:{eyes:[[357.5,113,7.1,4.7,-.1,1],[336,116,10.5,5.5,-.15,-1]],mouth:[348,136,14],cheeks:[[354,128],[325,131]],beard:[341,137,18,14]}},female:{front:{eyes:[[306.4,116,11.3,5.5,-.08,-1],[333.2,116,11.3,5.5,.08,1]],mouth:[320,137,15],cheeks:[[299,130],[334,130]]},right:{eyes:[[285.5,113.5,8.6,5.1,.12,-1],[307,113.5,8.6,5.1,-.08,1]],mouth:[294,135,12],cheeks:[[283,128],[300,130]]},left:{eyes:[[332.5,116,11.4,5.5,-.13,-1],[354,113,8.4,4.8,-.08,1]],mouth:[344,135,13],cheeks:[[324,130],[350,127]]}}};
 const val=(a,k,max)=>Math.max(0,Math.min(max,Number(a[k])||0));
 const sexFor=path=>path?.includes('/beta64_male/')?'male':path?.includes('/beta64_female/')?'female':null;
 function available(a){return (window.SR_RENDERED_PACKS||[]).some(p=>p.fashion64&&window.SRRenderedAvatar?.key(p.outfit)===window.SRRenderedAvatar?.key(a));}
 function oval(c,x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill();}
 function stroke(c,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
 // Beta 66: softer painted lids and independent eye shapes.
 function eye(c,e,a,female){
  const [x,y,w,h,ang,side]=e,lash=val(a,'lash65',2),brow=val(a,'brow65',2),makeup=val(a,'makeup65',3),style=val(a,'eyeShape66',2);
  c.save();c.translate(x,y);c.rotate(ang);
  const small=w<6,r=w*.51,k=h*(style===1?.60:style===2?.44:.51)*(small?.77:1);
  c.save();c.scale(r*1.08,Math.max(1,k*1.48));const soft=c.createRadialGradient(0,.02,.28,0,.02,1);soft.addColorStop(0,female?'#bfa18c':'#bda08a');soft.addColorStop(.53,female?'#d1b7a3':'#ccb19b');soft.addColorStop(1,'#c7ae9b00');oval(c,0,.02,1,1,soft);c.restore();
  if(makeup&&female&&!small){const g=c.createRadialGradient(0,-k*.8,0,0,-k*.8,r*1.10);g.addColorStop(0,makeup===2?'#9b737a66':makeup===3?'#ac79615c':'#c08c8460');g.addColorStop(1,'#c08c8400');oval(c,0,-k*.8,r*1.08,k*1.62,g);}
  const top=()=>{c.moveTo(-r,.05);c.bezierCurveTo(-r*.64,-k*1.33,r*.46,-k*1.48,r,-.12);};
  const shape=()=>{c.beginPath();top();c.bezierCurveTo(r*.62,k*.91,-r*.63,k*1.09,-r,.05);c.closePath();};
  const white=c.createLinearGradient(0,-k,0,k);white.addColorStop(0,'#d7c6bb');white.addColorStop(.43,'#eee4da');white.addColorStop(1,'#f5ede4');shape();c.fillStyle=white;c.fill();
  c.save();shape();c.clip();const ir=Math.min(k*1.11,r*.51),ix=side*.09,iy=-k*.13;
  const pal=[['#513623','#986d47','#d0a873'],['#355d73','#659db4','#b4d2d7'],['#435735','#85a05a','#c5cb7e'],['#53565b','#8b929b','#c4cbd0']][val(a,'iris65',3)];
  const iris=c.createRadialGradient(ix,iy,ir*.13,ix,iy,ir);iris.addColorStop(0,pal[0]);iris.addColorStop(.49,pal[1]);iris.addColorStop(.77,pal[2]);iris.addColorStop(.91,pal[1]);iris.addColorStop(1,pal[0]);
  oval(c,ix,iy,ir,ir*1.10,iris);oval(c,ix,iy,ir*.43,ir*.56,'#2d2825');oval(c,ix-ir*.28,iy-ir*.31,Math.max(.25,ir*.17),Math.max(.24,ir*.18),'#fff9ec');if(!small)oval(c,ix+ir*.26,iy+ir*.35,ir*.075,ir*.075,'#fff5dc88');
  const shade=c.createLinearGradient(0,-k*1.1,0,k*.25);shade.addColorStop(0,'#57403355');shade.addColorStop(1,'#57403300');c.fillStyle=shade;c.fillRect(-r,-k*1.1,r*2,k*1.35);c.restore();
  c.beginPath();top();stroke(c,female&&(lash||makeup)?'#614638':'#856b57',small?.27:lash===2?.69:lash===1?.52:.43);
  c.beginPath();c.moveTo(-r*.78,k*.35);c.quadraticCurveTo(0,k*1.13,r*.79,k*.32);stroke(c,'#a17a65aa',.28);
  if(lash&&!small){for(let i=0;i<lash+1;i++){const t=side*(r*(.55+i*.12));c.beginPath();c.moveTo(t,-k*(.75-i*.08));c.quadraticCurveTo(t+side*.42,-k*(1.12-i*.08),t+side*(.8+lash*.19),-k*(1.35-i*.17));stroke(c,'#5b4038',.36);}}
  if(!small){const br=female?'#795942':'#9a784f';c.beginPath();c.moveTo(-r*.88,-k-2.1);c.quadraticCurveTo(-r*.08,-k-(brow===2?3.9:3.1),r*.88,-k-(brow===1?1.9:2.1));stroke(c,br,brow===2?.92:brow===1?.75:.54);}
  c.restore();
 }
 function cosmetics(c,d,a,sex){const rose=a.fashion112?.makeup==='rose',peach=a.fashion112?.makeup==='peach',makeup=rose?2:peach?3:val(a,'makeup65',3),beard=val(a,'beard65',4);if(sex==='female'&&makeup){for(const [x,y] of d.cheeks){let g=c.createRadialGradient(x,y,0,x,y,5.7);g.addColorStop(0,makeup===2?'#bd65704d':makeup===3?'#c16b554d':'#d18b8535');g.addColorStop(1,'#c16b5500');oval(c,x,y,6,3.4,g);}const [x,y,w]=d.mouth;c.beginPath();c.moveTo(x-w/2,y);c.quadraticCurveTo(x-w*.17,y-2.3,x,y-1.1);c.quadraticCurveTo(x+w*.17,y-2.3,x+w/2,y);c.quadraticCurveTo(x,y+3,x-w/2,y);c.fillStyle=rose?'#ad405cbb':makeup===2?'#aa697c88':makeup===3?'#bd796388':'#c78c8877';c.fill();}
  if(sex==='male'&&beard&&d.beard){const [x,y,w,h]=d.beard;const dark='#80613f';c.save();c.translate(x,y);if(beard===1||beard===2||beard===4){c.beginPath();c.moveTo(-w*.8,-h*.67);c.quadraticCurveTo(-w*.64,h*.68,-w*.22,h*.87);c.quadraticCurveTo(0,h*1.02,w*.22,h*.87);c.quadraticCurveTo(w*.65,h*.68,w*.8,-h*.67);c.quadraticCurveTo(w*.58,h*.17,w*.24,h*.40);c.quadraticCurveTo(0,h*.53,-w*.24,h*.40);c.quadraticCurveTo(-w*.58,h*.17,-w*.8,-h*.67);c.closePath();c.fillStyle=beard===1?'#8a6c494c':'#8a6a47b5';c.fill();}
   if(beard>=2){const [mx,my,mw]=d.mouth;let off=mx-x,oy=my-y-3;c.beginPath();c.moveTo(off-mw*.5,oy+1);c.quadraticCurveTo(off-mw*.23,oy-2,off,oy-.2);c.quadraticCurveTo(off+mw*.23,oy-2,off+mw*.5,oy+1);c.quadraticCurveTo(off+mw*.19,oy+1.6,off,oy+.8);c.quadraticCurveTo(off-mw*.19,oy+1.6,off-mw*.5,oy+1);c.fillStyle=dark;c.fill();if(beard===4)oval(c,off,oy+8,3.6,3.5,'#80613fbd');}c.restore();}
 }
 const cache67=new Map();let builds67=0,hits67=0;
 const faceClip67={front:[[295,89],[336,89],[337,96],[335,103],[332,108],[331,113],[331,118],[333,124],[337,129],[342,132],[339,141],[331,151],[304,155],[298,143],[295,133],[294,121],[295,111]],right:[[282,89],[303,89],[304,96],[303,101],[300,108],[299,114],[300,122],[303,129],[308,134],[315,136],[318,141],[309,150],[291,153],[284,141],[281,132],[280,121],[281,108]],left:[[323,89],[357,89],[358,99],[357,108],[356,115],[357,121],[355,130],[351,143],[344,151],[325,153],[315,145],[313,136],[316,126],[317,116],[316,109],[322,102]]};
 function layer67(a,sex,view){const k=sex+'/'+view+'/'+signature(a);if(cache67.has(k)){hits67++;return cache67.get(k);}
  const d=data[sex]?.[view];if(!d)return null;const buf=document.createElement('canvas');buf.width=200;buf.height=176;const c=buf.getContext('2d');c.scale(2,2);c.translate(-270,-78);
  if(sex==='female'){const poly=faceClip67[view];c.beginPath();poly.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();}
  cosmetics(c,d,a,sex);for(const e of d.eyes)eye(c,e,a,sex==='female');
  if(cache67.size>=72)cache67.delete(cache67.keys().next().value);cache67.set(k,buf);builds67++;return buf;
 }
 function draw(c,a,path,view,dx,dy,scale){const sex=sexFor(path),m=tracks[path];if(!sex||!m)return;const buf=layer67(a,sex,view);if(!buf)return;c.save();c.translate(dx,dy);c.scale(scale,scale);c.transform(...m);c.drawImage(buf,270,78,100,88);c.restore();}
 function signature(a){return fields.map(k=>Number(a[k])||0).join('-')+'-'+(a.fashion112?.makeup||'');}
 function closeup(c,a,path,im,view='front'){const sex=sexFor(path);if(!sex)return false;c.clearRect(0,0,c.canvas.width,c.canvas.height);const box=view==='left'?[302,78,100,100]:view==='right'?[260,78,100,100]:[270,78,100,100],k=Math.min(c.canvas.width/box[2],c.canvas.height/box[3]);c.save();c.translate((c.canvas.width-box[2]*k)/2,(c.canvas.height-box[3]*k)/2);c.scale(k,k);c.translate(-box[0],-box[1]);c.drawImage(im,0,0);draw(c,a,path,view,0,0,1);c.restore();return true;}
 return {draw,available,signature,fields,closeup,tracks,stats:()=>({builds:builds67,hits:hits67,size:cache67.size})};
})();
