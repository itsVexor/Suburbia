/* Full-costume rendered frames, no flat clothing overlays. Local file compatible. */
window.SRRenderedAvatar=(()=>{
 const fields=['gender','skin','hair','hairColor','eye','top','pants','shoes','accessory'];
 const images=new Map(), portraits=new Map(), warmed=new Set(),lastReady84=new Map();
 const preloaded80=new Map();let sequenceLoads80=0;
 // Beta 266: prioritize visible frames, queue speculative loads, bound cache memory.
 const pending266=new Set(), queue266=new Map(), failed266=new Set(), bytes266=new Map();let total266=0;
 const limit266=()=>matchMedia('(pointer:coarse)').matches?120:typeof pref68!=='undefined'&&pref68.height<=480?200:320;
 const byteLimit266=()=>matchMedia('(pointer:coarse)').matches?48*1024*1024:typeof pref68!=='undefined'&&pref68.height<=480?96*1024*1024:160*1024*1024;
 function path266(path,a){path=styledPath68(path);return a?.holiday110&&window.SR_HOLIDAY110?.[path]||path;}
 function trim266(keep){for(const [k,v] of images){if(images.size<=limit266()&&total266<=byteLimit266())break;if(k===keep||pending266.has(k))continue;images.delete(k);total266-=bytes266.get(k)||0;bytes266.delete(k);}}
 function drain266(){while(queue266.size&&pending266.size<24){const k=queue266.keys().next().value;queue266.delete(k);if(!images.has(k)&&!failed266.has(k))request266(k);}}
 function request266(path){const i=new Image();images.set(path,i);pending266.add(path);
  function settle(ok){if(!pending266.delete(path))return;if(ok&&i.naturalWidth){const b=i.naturalWidth*i.naturalHeight*4;bytes266.set(path,b);total266+=b;}else{images.delete(path);failed266.add(path);if(failed266.size>512)failed266.delete(failed266.values().next().value);}trim266(path);drain266();}
  i.addEventListener('load',()=>settle(true),{once:true});i.addEventListener('error',()=>settle(false),{once:true});i.src=path;
  // Cached/local images may already be available when src is assigned.
  if(i.complete&&i.naturalWidth)settle(true);return i;
 }
 function prefetch266(path,a){path=path266(path,a);if(!path||images.has(path)||failed266.has(path)||queue266.has(path))return;if(queue266.size>=192)queue266.delete(queue266.keys().next().value);queue266.set(path,true);drain266();}
 function prepare80(seq,a){if(!seq?.length)return;const k=styledPath68(seq[0])+"/"+Number(!!a?.holiday110);const now=performance.now();if(now-(preloaded80.get(k)??-Infinity)<2500)return;preloaded80.set(k,now);if(preloaded80.size>128)preloaded80.delete(preloaded80.keys().next().value);const missing=seq.filter(path=>{const p=styledPath68(path);const q=a?.holiday110&&window.SR_HOLIDAY110?.[p]||p;return !images.has(q)&&!queue266.has(q)&&!failed266.has(q);});if(!missing.length)return;sequenceLoads80++;for(const path of missing)prefetch266(path,a);}
 const key=a=>fields.map(k=>Number(a[k]??0)).join('-');
 const packs=new Map();
 for(const p of [...(window.SR_RENDERED_PACKS||[]),...(window.SR_NPC_PACKS||[])]){if(p&&p.version===1&&p.outfit&&p.clips&&p.clips.idle&&(p.clips.walk||Number(p.outfit.accessory)===99))packs.set(key(p.outfit),p);}
 function styledPath68(path){return typeof pref68!=='undefined'&&pref68.style==='illustrated'&&path?.includes('beta64_')&& !path.endsWith('_thumb.png')?path.replace('beta64_','illustrated68_'):path;}
 function image(path,a){path=path266(path,a);if(!path||failed266.has(path))return null;let i=images.get(path);if(!i){queue266.delete(path);i=request266(path);}else{images.delete(path);images.set(path,i);}trim266(path);return i.complete&&i.naturalWidth?i:null;}
 function warm(a){const k=key(a),p=packs.get(k),wk=k+"/"+Number(!!a?.holiday110)+"/"+(typeof pref68!=="undefined"?pref68.style:"");if(!p||warmed.has(wk))return;warmed.add(wk);if(warmed.size>128)warmed.delete(warmed.values().next().value);
  // Only the selected costume needs full motion frames; thumbnails use idle.
  for(const kind of ['idle','walk'])for(const seq of Object.values(p.clips[kind]?.views||{}))for(const path of seq)prefetch266(path,a);
  if(p.sleep)prefetch266(p.sleep.path,a);
 }
 function frame(a,pose,view,clock=0,phase=null){
  const p=packs.get(key(a));
  // A short, infrequent blink uses a real full-body render, not a face overlay.
  const blinkTime=((Math.max(0,clock)%4.3)+4.3)%4.3;
  if(pose==='idle'&&p?.clips?.blink&&blinkTime>=3.72&&blinkTime<3.84)pose='blink';
  const clip=p?.clips?.[pose]||(['pickup','mow','wash','repair','reach','peel','guitar'].includes(pose)?p?.clips?.cook:null)||p?.clips?.idle;const seq=clip?.views?.[view];if(!seq?.length)return null;
  const n=seq.length, ix=phase===null?Math.floor(Math.max(0,clock)*(clip.fps||12))%n:Math.min(n-1,Math.floor(Math.max(0,Math.min(.999999,phase))*n));
  const cacheKey=styledPath68(seq[0])+"/"+Number(!!a?.holiday110);let img=image(seq[ix],a);if(img){lastReady84.set(cacheKey,ix);if(lastReady84.size>96)lastReady84.delete(lastReady84.keys().next().value);}if(!img){const near=lastReady84.get(cacheKey);const previousIx=Number.isInteger(near)&&near>=0&&near<seq.length?near:0;const previous=image(seq[previousIx],a);if(previous)return {img:previous,p,clip,ix:previousIx,view};img=image(p.clips.idle.views[view]?.[0],a);if(!img){for(const [v,paths] of Object.entries(p.clips.idle.views)){img=image(paths[0],a);if(img)return {img,p,clip:p.clips.idle,ix:0,view:v};}return null;}return {img,p,clip:p.clips.idle,ix:0,view};}
  return {img,p,clip,ix,view};
 }
 function draw(c,a,pose,view,clock,phase=null,seat=false){const pack=packs.get(key(a));const seq=pack?.clips?.[pose]?.views?.[view];prepare80(seq,a);const f=frame(a,pose,view,clock,phase);if(!f||seat&&f.clip!==pack?.clips?.sit)return false;const {img,p,clip,ix}=f;const q=(seat&&clip.anchors?.[f.view]?.[ix])||p.anchor||[384,720],h=p.height||768;const s=720/h; // height = standing head-to-floor pixels, not full frame
 const dx=110-q[0]*s,dy=(seat?377:720)-q[1]*s;c.drawImage(img,dx,dy,img.naturalWidth*s,img.naturalHeight*s);SRFace65.draw(c,a,clip.views[f.view]?.[ix],f.view,dx,dy,s);return true;}
 // Beta132: reuse rear torso pixels and articulate the visible forearm in 2D.
 function rearMeal(c,a,x,y,s,beat,turn,lift186=null){
  const f=frame(a,'idle','back',0);if(!f||f.view!=='back'||f.img.naturalWidth!==384)return false;
  const female=Number(a.gender)===1,hip=female?190:203,elbow=female?[224,152]:[233,169],crop=female?[215,150,24,44]:[224,167,19,66];
  const k=.136*s*720/f.p.height,cycle=(beat%2.8)/2.8,lift=cycle<.23?0:cycle<.53?(cycle-.23)/.30:cycle<.68?1:Math.max(0,1-(cycle-.68)/.32),u=lift186===null?lift*lift*(3-2*lift):Math.max(0,Math.min(1,lift186));
  c.save();c.translate(x,y-1);c.scale(k*(turn<0?-1:1),k);c.translate(-192,-hip);c.transform(1,0,-.18,1,.18*hip,0);
  const angle=1.48+u*1.05,length=crop[3]-5;
  c.save();c.translate(elbow[0],elbow[1]);c.rotate(angle);c.drawImage(f.img,...crop,crop[0]-elbow[0],crop[1]-elbow[1],crop[2],crop[3]);
  c.strokeStyle='#c9d5db';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,length-3);c.lineTo(0,length+22);c.stroke();c.strokeStyle='#758b95';c.lineWidth=1.5;for(const dx of [-3,0,3]){c.beginPath();c.moveTo(dx,length+21);c.lineTo(dx,length+28);c.stroke();}c.restore();
  // Viewed from behind, the working arm is in front of the torso, so the body occludes it.
  c.save();c.beginPath();c.rect(0,0,384,hip+15);c.rect(crop[0],crop[1],crop[2],hip+15-crop[1]);c.clip('evenodd');c.drawImage(f.img,0,0);c.restore();
  c.restore();return true;
 }
 // Beta186: a full seated sprite with its existing forearm articulated around the elbow.
 function sideMeal186(c,a,x,y,s,turn,lift,mode="eat",gesture=null){
  const f=frame(a,'sit','left',0,.999);if(!f||f.view!=='left'||f.img.naturalWidth!==384||!frame(a,'idle','back',0))return false;
  const female=Number(a.gender)===1,anchor=f.clip.anchors?.left?.[f.ix];if(!anchor)return false;
  const elbow=female?[228,202]:[235,198],hand=female?[281,217]:[288,211];
  const shape=female?[[222,193],[237,197],[251,203],[272,208],[280,203],[299,207],[300,231],[270,224],[247,217],[224,213]]:[[229,189],[243,194],[264,200],[281,198],[307,192],[309,222],[283,226],[268,219],[247,213],[231,207]];
  const k=.136*s*720/f.p.height,angle=-(mode==='drink'?1.72:1.85)*lift,sign=turn>0?1:-1;
  const path=()=>{c.moveTo(...shape[0]);for(const pt of shape.slice(1))c.lineTo(...pt);c.closePath();};
  c.save();c.translate(x,y);c.scale(k*sign,k);c.translate(-anchor[0],-anchor[1]);
  c.save();c.beginPath();c.rect(0,0,384,384);path();c.clip('evenodd');c.drawImage(f.img,0,0);c.restore();
  c.save();c.translate(...elbow);c.rotate(angle);c.translate(-elbow[0],-elbow[1]);c.save();c.beginPath();path();c.clip();c.drawImage(f.img,0,0);c.restore();
  // Fork handle starts inside the actual rendered palm, and moves with it.
  if(gesture&&!gesture.prop){c.restore();c.restore();return true;}c.save();c.translate(...hand);c.rotate(-.16+lift*.28);if(mode==='drink'){c.rotate(-angle);c.fillStyle='#b8d5db';c.strokeStyle='#728e95';c.lineWidth=1.5;c.beginPath();c.moveTo(-7,-17);c.lineTo(7,-17);c.lineTo(5,2);c.lineTo(-5,2);c.closePath();c.fill();c.stroke();c.fillStyle='#d5a56d';c.fillRect(-4,gesture&&gesture.phase==='sip'?-6:-9,8,gesture&&gesture.phase==='sip'?6:9);c.restore();c.restore();c.restore();return true;}c.strokeStyle='#a8bac1';c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(-2,1);c.lineTo(17,1);c.stroke();c.strokeStyle='#879ea7';c.lineWidth=1.15;for(const dy of [-3,0,3]){c.beginPath();c.moveTo(15,dy+1);c.lineTo(22,dy+1);c.stroke();}if(gesture?.food&&lift>.12){c.fillStyle='#b68754';c.beginPath();c.ellipse(20,1,5,3,0,0,Math.PI*2);c.fill();}c.restore();c.restore();c.restore();return true;
 }
 // Genuine rear sprite; fixed feet and subtle reaching motion from the existing texture.
 function rearCook134(c,a,x,y,s,clock,turn,engage=1){
  const f=frame(a,'idle','back',0);if(!f||f.view!=='back'||f.img.naturalWidth!==384)return false;
  const female=Number(a.gender)===1,hip=female?190:203,elbow=female?[224,152]:[233,169],crop=female?[215,150,24,44]:[224,167,19,66];
  const k=.136*s*720/f.p.height,anchor=f.p.anchor||[192,360],sway=Math.sin(clock*4.8),lean=(.10+.018*sway)*engage;
  c.save();c.fillStyle='rgba(12,22,19,.17)';c.beginPath();c.ellipse(x,y,15*s,4*s,0,0,Math.PI*2);c.fill();c.translate(x,y);c.scale(k*(turn<0?-1:1),k);c.translate(-anchor[0],-anchor[1]);
  c.save();c.beginPath();c.rect(0,hip,384,384-hip);c.clip();c.drawImage(f.img,0,0);c.restore();
  c.save();c.transform(1,0,-lean,1,lean*hip,0);c.beginPath();c.rect(0,0,384,hip+1);c.clip();
  c.save();c.translate(elbow[0],elbow[1]);c.rotate((.85+.16*sway)*engage);c.drawImage(f.img,...crop,crop[0]-elbow[0],crop[1]-elbow[1],crop[2],crop[3]);c.restore();
  c.save();c.beginPath();c.rect(0,0,384,hip+1);c.rect(crop[0],crop[1],crop[2],Math.max(0,hip+1-crop[1]));c.clip('evenodd');c.drawImage(f.img,0,0);c.restore();c.restore();c.restore();return true;
 }
 // Beta155: articulated forearms from the same existing avatar render, not floating hands.
 // This is a 2D adaptation of the two modern rear-capable outfits, not a new Blender clip.
 function sinkWork155(c,a,x,y,s,clock,view,target,kind,progress){
  const f=frame(a,'idle',view,0);if(!f||f.view!==view||f.img.naturalWidth!==384||!frame(a,'idle','back',0))return false;
  const female=Number(a.gender)===1,front=view==='front',hip=female?190:203;
  const arm=(ex,ey,points)=>({ex,ey,points,len:Math.max(...points.map(p=>p[1]))-ey});
  const arms=female?(front?[arm(159,162,[[153,161],[168,161],[165,180],[160,195],[155,200],[154,190]]),arm(223,162,[[216,161],[230,161],[230,196],[228,214],[224,205],[222,188]])]:[arm(159,160,[[153,159],[168,159],[166,175],[160,188],[154,192],[154,181]]),arm(224,160,[[216,159],[230,159],[229,181],[228,190],[222,180],[219,171]])]):(front?[arm(152,170,[[144,169],[158,169],[155,188],[155,202],[161,217],[158,222],[151,213],[150,229],[145,225],[144,203]]),arm(232,170,[[225,169],[239,169],[238,198],[236,215],[230,230],[226,226],[229,212],[221,221],[220,217],[226,202]])]:[arm(151,168,[[144,167],[159,167],[158,181],[155,195],[155,207],[158,222],[159,231],[155,231],[150,221],[146,206],[144,188]]),arm(232,168,[[225,167],[240,167],[239,192],[237,208],[232,221],[228,231],[224,229],[226,218],[229,203],[226,190]])]);
  const k=.136*s*720/f.p.height,anchor=f.p.anchor||[192,360],sign=target.rim.x<x?-1:1;
  const lean=-sign*(target.single334?.10:(.23+.022*Math.sin(clock*3.2)))*target.engage,width=1-(target.single334?.035:.12)*target.engage;
  const near=sign>0?1:0,grips=target.grips.slice().sort((a,b)=>a.x-b.x);
  const trace=pts=>{c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.closePath();};
  const body=(top,bottom)=>{c.save();c.beginPath();c.rect(0,top,384,bottom-top);c.clip();c.beginPath();c.rect(0,0,384,384);for(const A of arms)trace(A.points);c.clip('evenodd');c.drawImage(f.img,0,0);c.restore();};
  c.save();c.fillStyle='rgba(12,22,19,.17)';c.beginPath();c.ellipse(x,y,15*s,4*s,0,0,Math.PI*2);c.fill();
  c.translate(x,y);c.scale(k,k);c.translate(-anchor[0],-anchor[1]);body(hip+1,384);
  c.save();c.transform(width,0,lean,1,(1-width)*anchor[0]-lean*hip,0);
  const armDraw=(A,i)=>{const {ex,ey,len,points}=A,G=target.single334?target.grip334:grips[i];
   const gy=anchor[1]+(G.y-y)/k,gx=anchor[0]+((G.x-x)/k-lean*(gy-hip))/width,blend=target.single334&&i!==near?0:target.engage;
   const dx=(gx-ex)*blend,dy=(gy-ey)*blend+len*(1-blend),length=Math.max(len*.45,Math.min(len*1.10,Math.hypot(dx,dy)));
   if(target.single334&&i===near){const d=Math.hypot(dx,dy)||1,gy=ey+dy/d*length*.88,gx=ex+dx/d*length*.88;target.actual334={x:x+k*(width*(gx-anchor[0])+lean*(gy-hip)),y:y+k*(gy-anchor[1])};}
   c.save();c.translate(ex,ey);c.rotate(Math.atan2(-dx,dy));c.scale(1,length/len);c.translate(-ex,-ey);c.beginPath();trace(points);c.clip();c.drawImage(f.img,0,0);c.restore();};
  if(!front)armDraw(arms[1-near],1-near);
  body(0,hip+1);
  if(front)armDraw(arms[1-near],1-near);
  armDraw(arms[near],near);
  c.restore();c.restore();return true;
 }
 // Beta340: cutout articulation of the visible forearm from the original sprite.
 // Coordinates measured on the six verified 384px idle sprite families.
 function socialArm340(c,a,x,y,s,sign,target,engage){
  const f=frame(a,'idle','left',0);if(!f||f.view!=='left'||f.img.naturalWidth!==384)return null;
  const path=f.clip.views.left[0];let profile=null;
  if(/0-1-(0-3-0-0-1-0|5-5-0-0-1-0)\/idle/.test(path))profile={pivot:[237,166],hand:[261,201],poly:[[230,160],[242,159],[259,181],[268,190],[272,205],[266,210],[259,204],[252,188]]};
  else if(path.includes('kurt233/idle'))profile={pivot:[237,167],hand:[261,202],poly:[[229,159],[241,158],[258,181],[268,190],[273,207],[266,211],[259,203],[251,188]]};
  else if(path.includes('beta64_female/idle85'))profile={pivot:[225,163],hand:[229,197],poly:[[220,159],[231,159],[233,183],[237,198],[232,205],[226,201],[223,184]]};
  else if(path.includes('natalie33/idle'))profile={pivot:[225,166],hand:[231,199],poly:[[220,161],[231,160],[233,185],[237,200],[232,207],[227,202],[223,184]]};
  else if(path.includes('1-1-6-0-1-9-5-3-0/beta18/idle'))profile={pivot:[229,164],hand:[232,193],poly:[[223,158],[234,159],[236,185],[238,196],[233,204],[228,198],[225,183]]};
  if(!profile)return null;
  const {pivot:[ex,ey],hand:[hx,hy],poly}=profile,k=.136*s*720/f.p.height,[ax,ay]=f.p.anchor,amt=Math.max(0,Math.min(1,engage));
  const tx=ax+(target.x-x)/(k*sign),ty=ay+(target.y-y)/k,angle0=Math.atan2(hy-ey,hx-ex),wanted=Math.atan2(ty-ey,tx-ex);
  let delta=Math.atan2(Math.sin(wanted-angle0),Math.cos(wanted-angle0));delta=Math.max(-2.85,Math.min(2.85,delta))*amt;
  const trace=()=>{c.moveTo(...poly[0]);for(const p of poly.slice(1))c.lineTo(...p);c.closePath();};
  c.save();c.fillStyle='rgba(12,22,19,.17)';c.beginPath();c.ellipse(x,y,15*s,4*s,0,0,Math.PI*2);c.fill();c.translate(x,y);c.scale(k*sign,k);c.translate(-ax,-ay);
  c.save();c.beginPath();c.rect(0,0,384,384);trace();c.clip('evenodd');c.drawImage(f.img,0,0);c.restore();
  c.save();c.translate(ex,ey);c.rotate(delta);c.translate(-ex,-ey);c.beginPath();trace();c.clip();c.drawImage(f.img,0,0);c.restore();
  c.restore();const u=hx-ex,v=hy-ey;return {x:x+sign*k*(ex+u*Math.cos(delta)-v*Math.sin(delta)-ax),y:y+k*(ey+u*Math.sin(delta)+v*Math.cos(delta)-ay)};
 }
 // Reuse existing full-body cooking grip and actual walking legs; keep the tray on the rendered palm.
 function carryMeal427(c,a,x,y,s,view,phase){const p=packs.get(key(a));if(!p)return null;const v=[view,view==='right'?'right':'left','front'].find(v=>p.clips.walk?.views?.[v]&&(p.clips.cook?.grips?.[v]||p.actionGrip25?.[v]));if(!v)return null;const w=frame(a,'walk',v,0,phase),upper=frame(a,'cook',v,0,.8);if(!w||!upper||w.view!==v||upper.view!==v||w.clip!==p.clips.walk||upper.clip!==p.clips.cook||w.img.naturalWidth!==384||upper.img.naturalWidth!==384)return null;const grip=upper.clip.grips?.[v]?.[upper.ix]||p.actionGrip25?.[v]?.[upper.ix];if(!grip)return null;const [ax,ay]=p.anchor,k=.136*s*720/p.height,hip=Number(a.gender)===1?190:203;c.save();c.fillStyle='rgba(12,22,19,.17)';c.beginPath();c.ellipse(x,y,15*s,4*s,0,0,Math.PI*2);c.fill();c.translate(x,y);c.scale(k,k);c.translate(-ax,-ay);c.save();c.beginPath();c.rect(0,hip,384,384-hip);c.clip();c.drawImage(w.img,0,0);c.restore();c.save();c.beginPath();c.rect(0,0,384,hip+1);c.clip();c.drawImage(upper.img,0,0);c.restore();c.restore();return {x:x+(grip[0]-ax)*k,y:y+(grip[1]-ay)*k};}
 function actionGrip(a,view,clock,s=1.13,pose='cook',phase=null){const f=frame(a,pose,view,clock,phase);if(!f)return null;const q=f.clip.grips?.[f.view]?.[f.ix]||(f.clip===f.p.clips.cook?f.p.actionGrip25?.[f.view]?.[f.ix]:null);if(!q)return null;const [ax,ay]=f.p.anchor;const k=720/f.p.height*.136*s;return {x:(q[0]-ax)*k,y:(q[1]-ay)*k};}
 function dualGrip58(a,view,clock,s=1.13){const f=frame(a,'clank',view,clock);const points=f?.clip?.dualGrips?.[f.view]?.[f.ix];if(!points)return null;const [ax,ay]=f.p.anchor,k=720/f.p.height*.136*s;return points.map(([x,y])=>({x:(x-ax)*k,y:(y-ay)*k}));}
 function detail(c,a,view){const p=packs.get(key(a)),im=image(p?.detail10?.views?.[view],a);if(!im)return false;const q=p.anchor||[192,360],h=p.height||328;const s=720/h;const ratio=im.naturalWidth/384;const dx=110-q[0]*s,dy=720-q[1]*s;c.drawImage(im,dx,dy,im.naturalWidth*s/ratio,im.naturalHeight*s/ratio);SRFace65.draw(c,a,p.detail10.views[view],view,dx,dy,s/ratio);return true;}
 function portrait(a){const k=key(a)+"/"+Number(!!a?.holiday110)+"/"+SRFace65.signature(a)+"/"+(typeof pref68!=='undefined'?pref68.style:'classic');if(portraits.has(k))return portraits.get(k);const f=frame(a,'idle','right',0);if(!f)return null;const c=document.createElement('canvas');c.width=380;c.height=720;const g=c.getContext('2d');g.translate(80,0);const detailed=detail(g,a,'right');if(!detailed){const q=f.p.anchor||[384,720],s=720/(f.p.height||768);g.drawImage(f.img,110-q[0]*s,720-q[1]*s,f.img.naturalWidth*s,f.img.naturalHeight*s);}if(detailed||!f.p.detail10?.views?.right){if(portraits.size>=48)portraits.delete(portraits.keys().next().value);portraits.set(k,c);}return c;}
 function thumb(a,tab,i){const im=portrait({...a,[tab]:i});if(!im)return null;const dims={hair:[25,0,170,175],eye:[55,32,110,105],top:[18,130,184,260],pants:[25,320,170,385],shoes:[10,635,200,85]}[tab];if(!dims)return null;const c=document.createElement('canvas');c.width=c.height=100;const [x,y,w,h]=dims,s=Math.min(90/w,90/h);c.getContext('2d').drawImage(im,x+80,y,w,h,(100-w*s)/2,(100-h*s)/2,w*s,h*s);try{return c.toDataURL();}catch(e){return frame({...a,[tab]:i},'idle','right',0)?.img.src||null;}}
 function sleep(c,a,hx,hy,fx,fy,alpha=1){const sl=packs.get(key(a))?.sleep,im=image(sl?.path,a);if(!im)return false;const [sx,sy]=sl.head,[ex,ey]=sl.foot,dx=fx-hx,dy=fy-hy,scale=Math.hypot(dx,dy)/Math.hypot(ex-sx,ey-sy);c.save();c.globalAlpha*=alpha;c.translate(hx,hy);c.rotate(Math.atan2(dy,dx)-Math.atan2(ey-sy,ex-sx));c.scale(scale,scale);c.drawImage(im,-sx,-sy);c.restore();return true;}
 function faceCloseup(c,a,view='front'){const p=packs.get(key(a)),path=p?.detail10?.views?.[view],im=image(path,a);return im&&SRFace65.closeup(c,a,path,im,view);}
 function status(a){return packs.has(key(a))?'MAKEHUMAN • 2.5D':'LEGACY OUTFIT • SELECT 2.5D COLLECTION';}
 // Startup: only small still-image previews, not hundreds of motion frames.
 for(const p of window.SR_RENDERED_PACKS||[]){
  const idle=p.clips.idle.views.right||Object.values(p.clips.idle.views)[0];if(idle?.length)image(idle[0]);

 }
 function preloadPose(a,pose){const p=packs.get(key(a));for(const seq of Object.values(p?.clips[pose]?.views||{}))for(const path of seq)prefetch266(path,a);}

 function groundPicnic244(c,a,x,y,s,turn,eat,clock){
  const f=frame(a,'idle','front',0);if(!f||f.img.naturalWidth!==384||f.img.naturalHeight!==384)return false;
  const im=f.img,female=Number(a.gender)===1,hip=female?195:205,knee=female?276:281,ankle=347,scale=.136*s*720/f.p.height;
  // Crossed legs are articulated from existing full-costume front sprite.
  const segment=(sx,sy,sw,sh,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy);c.save();c.translate(ax,ay);c.rotate(Math.atan2(dy,dx)-Math.PI/2);c.drawImage(im,sx,sy,sw,sh,-sw*.43,-4,sw*.86,len+8);c.restore();};
  c.save();c.translate(x,y);c.scale(scale,scale);c.scale(turn,1);
  c.fillStyle='#2635212d';c.beginPath();c.ellipse(0,1,71,16,0,0,Math.PI*2);c.fill();
  // Knee and ankle stay close to the blanket; no dangling chair-height feet.
  segment(192,hip+3,47,knee-hip+3,14,-18,53,-3);segment(144,hip+3,48,knee-hip+3,-14,-18,-53,-3);
  segment(192,knee-4,56,384-knee-3,53,-3,-9,10);segment(134,knee-4,58,384-knee-3,-53,-3,9,10);
  const lift=Math.max(0,Math.min(1,eat));const elbow=female?[224,159]:[232,170],arm=female?[[218,157],[230,157],[230,188],[225,214],[217,213],[219,187]]:[[225,168],[239,168],[238,195],[236,215],[228,231],[219,225],[226,201]];
  const armPath=()=>{c.moveTo(...arm[0]);for(const q of arm.slice(1))c.lineTo(...q);c.closePath();};
  c.save();c.translate(-192,-hip-18);c.beginPath();c.rect(0,0,384,hip+12);armPath();c.clip('evenodd');c.drawImage(im,0,0);c.restore();
  c.save();c.translate(elbow[0]-192,elbow[1]-hip-18);c.rotate(-.05+lift*2.02);c.translate(-elbow[0],-elbow[1]);c.beginPath();armPath();c.clip();c.drawImage(im,0,0);c.restore();
  // Small piece of sandwich follows the lifted hand, disappearing at the bite.
  if(lift>.16&&lift<.91){const ang=-.05+lift*2.02,dx=0,dy=female?48:53;const hx=elbow[0]-192+dx*Math.cos(ang)-dy*Math.sin(ang),hy=elbow[1]-hip-18+dx*Math.sin(ang)+dy*Math.cos(ang);c.save();c.translate(hx,hy);c.rotate(ang);c.fillStyle='#e6bb77';c.strokeStyle='#aa7542';c.lineWidth=1.5;c.beginPath();c.moveTo(-7,-5);c.lineTo(6,-6);c.lineTo(0,5);c.closePath();c.fill();c.stroke();c.restore();}
  c.restore();return true;
 }
 return {carryMeal427,socialArm340,groundPicnic244,preloadPose,faceCloseup,draw,rearMeal,sideMeal186,rearCook134,sinkWork155,actionGrip,dualGrip58,detail,warm,stats:()=>({requested:images.size,warmed:warmed.size,sequenceLoads:sequenceLoads80,pending:pending266.size,queued:queue266.size,estimatedDecodedBytes:total266,failed:failed266.size,loaded:[...images.values()].filter(i=>i.complete&&i.naturalWidth).length}),frameCount:(a,pose,view)=>packs.get(key(a))?.clips?.[pose]?.views?.[view]?.length||0,hasDetail:a=>!!packs.get(key(a))?.detail10?.views?.right,sleep,portrait,thumb,status,key,packCount:(window.SR_RENDERED_PACKS||[]).length,has:a=>packs.has(key(a)),hasPose:(a,pose)=>!!packs.get(key(a))?.clips?.[pose]};
})();
