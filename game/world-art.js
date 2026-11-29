/* Phase 7: deterministic hand-coded 2D world geometry. No screenshot textures. */
window.SRWorldArt=(()=>{
 const cache=new Map();
 const rand=n=>{let z=Math.sin(n*127.1+311.7)*43758.5453;return z-Math.floor(z)};
 function oval(c,x,y,rx,ry,col,stroke){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke();}}
 function path(c,p,col,stroke,w=1){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
 function line(c,x,y,a,b,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()}
 function leaf(c,x,y,r,a,col){c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(0,-r*.85,r,0);c.quadraticCurveTo(0,r*.85,-r,0);c.fillStyle=col;c.fill();c.restore()}
 function crown(c,x,y,rx,ry,seed,snow=0){
  // Layered clusters with a lit upper surface, shaded undersides and irregular contour.
  const g=c.createRadialGradient(x-rx*.35,y-ry*.42,2,x,y,rx*1.16);g.addColorStop(0,'#a7c951');g.addColorStop(.42,'#669b32');g.addColorStop(.78,'#3f732a');g.addColorStop(1,'#285222');
  let outline=[];for(let i=0;i<60;i++){let a=i*6.283/60,r=.91+.075*Math.sin(i*1.9+seed)+rand(seed+i)*.09;outline.push([x+Math.cos(a)*rx*r,y+Math.sin(a)*ry*r]);}path(c,outline,g);
  const pal=['#355a29','#487b31','#63963a','#83b047','#a2c65a','#c0d77b'];
  let groups=[];for(let i=0;i<58;i++){let a=rand(seed+i*31)*6.283,r=Math.sqrt(rand(seed+i*31+3))*.82;groups.push([x+Math.cos(a)*rx*r,y+Math.sin(a)*ry*r,i]);}groups.sort((a,b)=>b[1]-a[1]);
  for(let [xx,yy,i] of groups){let rr=3+rand(i*7+seed)*4;const light=Math.max(0,Math.min(4,Math.round(2-(yy-y)/ry*1.6-(xx-x)/rx*.8+rand(i+seed)*.65)));const grad=c.createRadialGradient(xx-rr*.35,yy-rr*.4,1,xx,yy,rr*1.15);grad.addColorStop(0,pal[light+1]);grad.addColorStop(1,pal[Math.max(0,light-1)]);oval(c,xx,yy,rr,rr*.78,grad);
   for(let j=0;j<10;j++){const a=rand(seed+i*19+j*7)*6.283,d=Math.sqrt(rand(seed+i*13+j*11))*rr*.83,px=xx+Math.cos(a)*d,py=yy+Math.sin(a)*d;leaf(c,px,py,1.35+rand(i*9+j)*1.75,a,pal[Math.max(0,Math.min(5,light+(py<yy?1:0)+(j%3===0?1:0)))]);if(j%4===0)line(c,px-.8,py,px+.6,py-.4,'#e1e9a845',.4);}
  }
  // Snow sits on each individual foliage cluster, not over the entire silhouette.
  // A scalloped lower edge follows the branch profile; cached with the tree art.
  if(snow>0){
   c.save();c.beginPath();outline.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py));c.closePath();c.clip();
   const cap=(depth,offset)=>{c.beginPath();c.moveTo(x-rx-2,y-ry-4);c.lineTo(x+rx+2,y-ry-4);c.lineTo(x+rx+2,y-ry*.25);for(let j=12;j>=0;j--){const u=j/12*2-1,px=x+u*rx,py=y-ry*(.26+Math.abs(u)*.18)+depth*ry*(1-u*u)+ry*(rand(seed+offset+j*29)-.5)*.24;c.lineTo(px,py);}c.closePath();};
   cap(snow+.08,63);c.fillStyle='#77939b';c.fill();
   cap(snow-.035,63);const sg=c.createLinearGradient(x-rx*.2,y-ry,x+rx*.25,y+ry*.3);sg.addColorStop(0,'#fffefa');sg.addColorStop(.43,'#f3f8f8');sg.addColorStop(.79,'#dae9ec');sg.addColorStop(1,'#b1c7ce');c.fillStyle=sg;c.fill();
   for(let j=0;j<20;j++){const u=(rand(seed+j*53)-.5)*1.5,v=rand(seed+j*61);const px=x+u*rx,py=y-ry*(.79-v*.38);if(u*u+((py-y)/ry)**2>.83)continue;oval(c,px,py,1+rand(seed+j*13)*2.1,.65+rand(j+seed)*1.15,j%3?'#ffffff84':'#c3d8df6b');}
   c.restore();
  }
 }
 function tree(c,seed,small=false,winter=false){
  const bark=c.createLinearGradient(74,0,148,0);bark.addColorStop(0,'#684223');bark.addColorStop(.32,'#b7874c');bark.addColorStop(.54,'#9d6838');bark.addColorStop(1,'#513721');
  path(c,[[75,246],[98,232],[101,159],[74,121],[80,112],[111,151],[113,104],[121,97],[125,146],[151,110],[157,117],[133,160],[128,231],[150,246],[129,243],[114,238],[102,246]],bark,'#67472a',1.2);
  for(let i=0;i<8;i++){const x=104+i*2.9;line(c,x,173+rand(i+seed)*12,x-5+rand(i*3+seed)*9,238,'#68432370',1.1);line(c,x-1,185,x-3,230,'#e1af6c48',.65);}
  for(let i=0;i<17;i++){const x=103+rand(seed+i*13)*22,y=175+rand(seed+i*19)*46;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-3,y+5,x-2,y+11);c.strokeStyle=i%3?'#74492566':'#e2b07870';c.lineWidth=.6+rand(i)*.45;c.stroke();}line(c,98,233,85,242,'#b37b44',1.3);line(c,128,231,141,243,'#80512d',1.3);
  // Branching, uneven canopy silhouette; light from the upper left.
  const parts=small?[[66,111,39,35],[147,104,43,38],[105,103,43,38],[48,79,32,31],[170,72,31,31],[82,47,38,36],[134,37,37,33],[109,23,30,23],[114,75,46,39]]:[[53,103,39,35],[158,96,42,37],[107,110,48,36],[34,72,29,30],[181,68,30,31],[75,40,42,33],[141,36,40,34],[108,21,34,22],[108,67,52,39]];
  parts.forEach(([x,y,rx,ry],i)=>{const a=rand(seed+i*11);crown(c,x+(a-.5)*12,y+(rand(seed+i*17)-.5)*9,rx*(.91+a*.18),ry*(.92+rand(seed+i*3)*.17),seed+23*i,winter?(i<3?.13+i*.04:.28+a*.19):0);});
  for(let i=0;i<26;i++){const x=76+rand(i+seed)*73,y=240+rand(i*9+seed)*6;leaf(c,x,y,3+rand(i*7)*2,rand(i)*3,(winter?['#8fa596','#c9dad2','#eff5ef']:['#63832f','#88a746','#b2c76d'])[i%3]);}
 }
 function weed(c,x,y,w,h,seed){
  const key='weed46:'+seed;
  if(!cache.has(key)){const a=document.createElement('canvas');a.width=280;a.height=200;const q=a.getContext('2d');q.scale(2,2);
   for(let i=0;i<136;i++){let group=i%5, center=30+group*20+(rand(seed+group*17)-.5)*13,bx=center+(rand(seed*17+i*3)-.5)*28,by=77+rand(seed+i*7)*18,len=(14+rand(seed+i*11)*55)*(.67+.33*Math.sin((group+.5)/5*Math.PI)),dx=(rand(i*13+seed)-.5)*30;const g=q.createLinearGradient(bx,by,bx+dx,by-len);g.addColorStop(0,'#476b22');g.addColorStop(.48,['#769e2e','#a2bd3c','#60892c'][i%3]);g.addColorStop(1,['#c6da65','#dce98b','#b3cc4b'][i%3]);q.beginPath();q.moveTo(bx-1.3,by);q.quadraticCurveTo(bx+dx*.18,by-len*.55,bx+dx,by-len);q.quadraticCurveTo(bx+dx*.42+2,by-len*.42,bx+1.3,by);q.closePath();q.fillStyle=g;q.fill();}
   cache.set(key,a);}
  c.drawImage(cache.get(key),x-w/2,y-h,w,h);
 }
 function blossom94(c,x,y,size,rot,colors){for(let j=0;j<5;j++){const a=rot+j*6.283/5,px=x+Math.cos(a)*size,py=y+Math.sin(a)*size*.9;const g=c.createRadialGradient(px-.5,py-.7,.15,px,py,size*1.1);g.addColorStop(0,colors[2]);g.addColorStop(.55,colors[1]);g.addColorStop(1,colors[0]);c.beginPath();c.ellipse(px,py,size*.95,size*.72,a,0,Math.PI*2);c.fillStyle=g;c.fill();}oval(c,x,y,size*.58,size*.51,'#c59a43');oval(c,x-.45,y-.6,size*.29,size*.25,'#f9dfa1');}
 function bush(c,seed,kind,winter=false){oval(c,61,60,48,7,'#30472225');const lumps=[[28,43,24,17],[91,43,26,19],[49,25,29,23],[78,27,29,23],[61,49,42,19]];lumps.forEach((p,i)=>crown(c,...p,seed+i*31,winter?(i===4?.12:.29):0));for(let i=0;i<34;i++){const x=18+rand(seed+i*11)*86,y=48+rand(seed+i*17)*13;leaf(c,x,y,2+rand(i+seed)*3,-.6+rand(i*3)*1.8,['#496f32','#6e9346','#92af55'][i%3]);}for(let i=0;i<22;i++){const x=21+rand(seed+i*31)*80,y=43+rand(seed+i*29)*14,a=-1.1+rand(seed+i*7)*2.2,r=2.2+rand(seed+i*5)*2.7;leaf(c,x,y,r,a,i%2?'#8ba85c':'#72934c');if(i%3===0)line(c,x-Math.cos(a)*r*.6,y-Math.sin(a)*r*.6,x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,'#c7d68c80',.45);}if(kind==='green')return;const colors=kind==='pink'?['#bd627e','#e894ad','#ffdfdf']:kind==='blue'?['#586fa9','#91ace5','#dde6ff']:['#c7c7a2','#f6eed5','#fffdf2'];const blooms=Array.from({length:15},(_,i)=>{const a=rand(seed+i*17)*6.283,r=Math.sqrt(rand(seed+i*19+3));return {x:61+Math.cos(a)*r*43,y:36+Math.sin(a)*r*23,i};}).sort((a,b)=>a.y-b.y);for(const {x,y,i} of blooms){line(c,x,y+5,x-1,y,'#486f37',.75);leaf(c,x-3,y+3,3,-.6,'#82a552');blossom94(c,x,y,2.3+rand(seed+i*8)*1.3,rand(seed+i*5)*6.28,colors);}}
 function plant(c,name,x,y,w,h,variant=0,winter=false){let type=name==='tree'||name.includes('tree')?'tree':name.includes('bush')?'bush':null;if(!type)return false;let key=name+':'+variant+':'+(winter?'winter':'classic');if(!cache.has(key)){let a=document.createElement('canvas');a.width=type==='tree'?440:244;a.height=type==='tree'?500:140;let q=a.getContext('2d');q.scale(2,2);if(type==='tree')tree(q,(name==='sr94_tree_small'?71:19)+variant*113,name==='sr94_tree_small',winter);else bush(q,31+name.length+variant*71,name.split('_').pop()==='bush'?'green':name.split('_').pop(),winter);cache.set(key,a);}let im=cache.get(key);c.drawImage(im,x-w/2,y-h,w,h);return true;}
 function flowers(c,x,y,s=1){const key='flowers94';if(!cache.has(key)){const a=document.createElement('canvas');a.width=150;a.height=100;const q=a.getContext('2d');q.scale(2,2);q.translate(37,39);const roots=Array.from({length:17},(_,i)=>{const th=rand(i*19+12)*6.283,r=Math.sqrt(rand(i*13+2));return {x:Math.cos(th)*r*28,y:Math.sin(th)*r*9,h:8+rand(i*7+6)*15,i};}).sort((a,b)=>a.y-b.y);for(const {x,y,h,i} of roots){const bend=(rand(i*29)-.5)*7;oval(q,x,y,3.8,1.35,'#405f302a');q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+bend*.2,y-h*.55,x+bend,y-h);q.strokeStyle='#557d37';q.lineWidth=1.1;q.stroke();leaf(q,x-2,y-h*.33,3.8,-.5,'#719644');leaf(q,x+3,y-h*.59,4,.65,'#8aaa50');const cols=[['#b95d84','#edb0c5','#ffe6e8'],['#c99239','#f1cd69','#fff0ad'],['#c2bb9f','#f3e8cd','#fffdf0']][i%3];blossom94(q,x+bend,y-h,1.6+rand(i*4+10)*1.4,rand(i*31)*6.28,cols);}cache.set(key,a);}c.drawImage(cache.get(key),x-37*s,y-39*s,75*s,50*s);}
 function mailbox(c,x,y){c.save();c.translate(x,y);oval(c,2,0,14,4,'#34492b44');const post=c.createLinearGradient(-5,0,4,0);post.addColorStop(0,'#805333');post.addColorStop(.4,'#c49a63');post.addColorStop(1,'#765033');path(c,[[-4,-1],[2,1],[2,-33],[-4,-33]],post,'#694329',.7);line(c,-2,-28,-2,-3,'#ead2a26e',.7);line(c,.5,-25,.5,-2,'#61412870',.6);line(c,-3,-5,1,-4,'#a77f52',.8);const side=c.createLinearGradient(-4,-45,15,-26);side.addColorStop(0,'#d15c36');side.addColorStop(1,'#963d2a');path(c,[[-15,-47],[5,-57],[17,-48],[17,-32],[-4,-21],[-15,-29]],side,'#743321',.8);const lid=c.createLinearGradient(-13,-52,12,-39);lid.addColorStop(0,'#f5a263');lid.addColorStop(.5,'#dc683d');lid.addColorStop(1,'#a4432d');c.beginPath();c.moveTo(-15,-47);c.quadraticCurveTo(-15,-54,-6,-57);c.lineTo(5,-62);c.quadraticCurveTo(14,-60,17,-48);c.lineTo(-4,-37);c.quadraticCurveTo(-8,-44,-15,-47);c.fillStyle=lid;c.fill();c.strokeStyle='#943e2a';c.lineWidth=.8;c.stroke();path(c,[[-15,-47],[-4,-37],[-4,-21],[-15,-29]],'#c85232','#8d3824',.8);// Rolled rim and recessed front panel in the original warm red metal.
 path(c,[[-13.2,-43.8],[-5.7,-36.7],[-5.7,-24.3],[-13.2,-30.1]],'#b8472d','#813a29',.55);
 line(c,-13,-43,-6,-37,'#f4ae6e',.85);line(c,-13,-30,-6,-24.8,'#ed9060',.65);
 line(c,-4,-36,16,-47,'#f6ad745e',.85);line(c,-3,-23,16,-32,'#772e255c',.8);
 line(c,14,-43,14,-34,'#eb895b65',.6);line(c,-12,-30,-7,-26,'#782f21',.65);oval(c,-10,-35,1.2,1.5,'#e1ba7a');path(c,[[1,-39],[12,-44],[12,-36],[1,-31]],'#f5e6ca','#9b6b46',.55);c.save();c.transform(1,-.46,0,1,1,-34);c.font='bold 6px Georgia';c.fillStyle='#77513d';c.fillText('17',1,0);c.restore();oval(c,2.4,-37.4,.65,.65,'#98734e');oval(c,10.6,-42.2,.65,.65,'#98734e');
 oval(c,9,-45,2,1.8,'#793e2c');oval(c,9,-45,.8,.8,'#e3a577');line(c,9,-45,9,-61,'#9d2b22',2);path(c,[[9,-62],[18,-66],[18,-58],[9,-54]],'#e66c46','#a13025',.75);line(c,10,-61,16,-64,'#ffd3a0',.7);c.restore()}
 function cat(c,x,y,s,pose,t,facing=1){
  c.save();c.translate(x,y);c.scale(s*(facing<0?-1:1),s);const run=pose==='run',hiss=pose==='hiss',alert=pose==='alert',step=run?Math.sin(t*21):0, crouch=!run&&!hiss&&!alert&&t%8>5.6; oval(c,0,1,30,6,'#324b2725');oval(c,3,1,21,3.8,'#263b2637');c.translate(0,run?-Math.abs(step)*2:0); c.scale(1,crouch?.84:1+(!run&&!hiss?Math.sin(t*2.7)*.012:0));
  const fur=c.createLinearGradient(0,-43,0,0);fur.addColorStop(0,'#b3ae9f');fur.addColorStop(.48,'#858276');fur.addColorStop(1,'#575950');
  const tail=c.createLinearGradient(-51,-40,-20,-10);tail.addColorStop(0,'#555950');tail.addColorStop(1,'#96988a');
  c.beginPath();c.moveTo(-24,-17);c.bezierCurveTo(-43,-14,-52,-31,-42+Math.sin(t*(alert?3.5:2.1))*(alert?8:5),-39+(run?12:alert?-7:0));c.strokeStyle='#62594c';c.lineWidth=8;c.lineCap='round';c.stroke();c.strokeStyle=tail;c.lineWidth=5.8;c.stroke();
  for(let k=0;k<4;k++){const xx=-24+k*13,phase=t*21+([0,2,2,0][k])*Math.PI/2,dy=run?Math.sin(phase)*13:0;const lift=run?Math.max(0,Math.cos(phase))*7:0;line(c,xx,-15,xx+dy,-1-lift,'#55584e',5.5);oval(c,xx+dy+2,-lift,4.5,2.2,'#d9d4c3');}
  c.beginPath();c.moveTo(-29,-16);c.bezierCurveTo(-33,-38,-10,-42,5,-32);c.bezierCurveTo(23,-36,30,-25,24,-15);c.bezierCurveTo(14,-6,-19,-6,-29,-16);c.fillStyle=fur;c.fill();c.strokeStyle='#67584b';c.lineWidth=.9;c.stroke();
  oval(c,18,-16,6.5,9,'#dedbd0');for(let i=0;i<4;i++){const xx=-21+i*10;c.beginPath();c.moveTo(xx,-34);c.quadraticCurveTo(xx-3,-26,xx+3,-21);c.strokeStyle='#44483e68';c.lineWidth=2.2;c.stroke();}
  const hy=run?-27:hiss?-35:alert?-37+Math.sin(t*3)*.65:crouch?-28:-34,hx=alert?21:24;
  path(c,[[hx-10,hy-6],[hx-10,hy-18],[hx-2,hy-11],[hx+6,hy-19],[hx+11,hy-7]],'#9b988b','#5b5e55',.85);
  path(c,[[hx-8,hy-9],[hx-8,hy-15],[hx-4,hy-9]],'#cfaba0');path(c,[[hx+3,hy-10],[hx+6,hy-15],[hx+8,hy-8]],'#cfaba0');
  oval(c,hx,hy,11.3,9.3,fur,'#625b50');oval(c,hx+6,hy+4,5.7,3.8,'#e4d7ba');for(let i=0;i<3;i++)line(c,hx-6+i*4,hy-8,hx-4+i*3,hy-4,'#55584d88',1.15);
  const blink=!run&&!hiss&&!alert&&t%5.1>4.93;
  oval(c,hx-2,hy-2,2.7,blink?.55:1.9,'#a7b570','#5d5644');if(!blink)oval(c,hx-1,hy-2,1.1,2.2,'#303a28');
  oval(c,hx+8,hy-2,1.7,blink?.5:1.6,'#a7b570');if(!blink)oval(c,hx+8.5,hy-2,.65,1.3,'#303a28');
  path(c,[[hx+6,hy+2],[hx+10,hy+2],[hx+8,hy+4]],'#8f655c');line(c,hx+10,hy+5,hx+9,hy+7,'#645147',.6);
  for(let i=0;i<3;i++){line(c,hx+4,hy+5+i,hx-7,hy+3+i*3,'#e6d8bd',.65);line(c,hx+12,hy+5+i,hx+21,hy+3+i*3,'#e6d8bd',.65);}
  if(hiss){oval(c,hx+9,hy+8,3.5,3.2,'#46332d');path(c,[[hx+7,hy+6],[hx+9,hy+6],[hx+8,hy+8]],'#fff0d6');}if(alert){line(c,hx-9,hy-8,hx-11,hy-12,'#b4afa1',1.2);}c.restore();
 }
 function rocks(c,x,y,seed){
  const key='rocks42:'+seed;if(!cache.has(key)){const im=document.createElement('canvas');im.width=144;im.height=90;const q=im.getContext('2d');q.scale(2,2);q.translate(36,34);
   const stones=[[-16,-3,10,7],[8,-10,13,9],[19,1,7,5],[-3,3,11,7],[-24,4,4,3],[8,8,4,3]];
   for(let i=0;i<stones.length;i++){let [xx,yy,rx,ry]=stones[i];xx+=(rand(seed*19+i)-.5)*5;yy+=(rand(seed*23+i)-.5)*3;oval(q,xx+2,yy+2,rx+2,ry*.65,'#30432130');const g=q.createLinearGradient(xx-rx,yy-ry,xx+rx,yy+ry);g.addColorStop(0,'#c7c3a0');g.addColorStop(.45,'#a7a78a');g.addColorStop(1,'#717960');q.beginPath();q.moveTo(xx-rx,yy);q.quadraticCurveTo(xx-rx*.9,yy-ry*.95,xx-rx*.2,yy-ry);q.quadraticCurveTo(xx+rx*.85,yy-ry,xx+rx,yy-.5);q.quadraticCurveTo(xx+rx*.8,yy+ry*.75,xx,yy+ry*.6);q.quadraticCurveTo(xx-rx,yy+ry*.55,xx-rx,yy);q.fillStyle=g;q.fill();line(q,xx-rx*.65,yy-ry*.35,xx-rx*.1,yy-ry*.65,'#e1ddba88',.75);}
   cache.set(key,im);}c.drawImage(cache.get(key),x-30,y-29,60,37.5);
 }
 function litter(c,x,y,i){
  if(i%3===0){c.save();c.translate(x,y);oval(c,0,3,25,7,'#33442b28');
   for(let k=0;k<7;k++){let xx=(rand(i*31+k*5)-.5)*36,yy=(rand(i*31+k*7+1)-.5)*14;c.save();c.translate(xx,yy);c.rotate((rand(k*9+i)-.5)*1.4);let ww=6+rand(k*5+i)*6;path(c,[[-ww/2,-3],[ww/2,-3],[ww/2,1],[-ww/2,1]],'#b9653e','#905234',.5);path(c,[[-ww/2,-3],[-ww/2+3,-6],[ww/2+3,-6],[ww/2,-3]],'#e5a078','#b97851',.4);path(c,[[ww/2,-3],[ww/2+3,-6],[ww/2+3,-2],[ww/2,1]],'#a85131');c.restore();}
   path(c,[[-20,4],[-14,-1],[-6,1],[-9,7],[-18,8]],'#ddd3b7','#b8ac90',.5);line(c,-16,3,-10,2,'#b7a68b',.5);c.restore();return;}
  if(i%3===1){c.save();c.translate(x,y);oval(c,0,3,27,7,'#33442b30');
   const bag=c.createLinearGradient(-20,-18,12,6);bag.addColorStop(0,'#67716a');bag.addColorStop(1,'#343f3b');
   path(c,[[-23,1],[-22,-11],[-13,-19],[-16,-24],[-9,-22],[-6,-26],[-2,-21],[7,-18],[13,-7],[9,3],[-8,7]],bag,'#303d35');line(c,-15,-17,-6,-19,'#9aa69c',1.1);line(c,-18,-10,-12,1,'#828e82',1.1);
   path(c,[[8,1],[17,-7],[25,-3],[18,8],[10,7]],'#e8d7b8','#ac9a7e');c.restore();return;}
  return litterBottles(c,x,y,i);
 }
 function litterBottles(c,x,y,i){c.save();c.translate(x,y);oval(c,0,4,25,7,'#33442b30');path(c,[[-25,4],[-12,-4],[2,0],[-8,10],[-24,9]],'#e9d6b6','#a99172');line(c,-19,3,-9,1,'#aa9272',.9);for(let k=0;k<2;k++){c.save();c.translate(-7+k*24,-5+k*4);c.rotate(-.7+k*1.9);const g=c.createLinearGradient(-5,0,6,0);g.addColorStop(0,'#346c5d');g.addColorStop(.5,'#91c2a3');g.addColorStop(1,'#527c69');path(c,[[-5,7],[-5,-10],[-2,-15],[-2,-21],[2,-21],[2,-15],[5,-10],[5,7]],g,'#426d58');line(c,-2,-8,-2,4,'#dbf2d5',1);path(c,[[-5,-3],[5,-3],[5,3],[-5,3]],'#e2d6b1');c.restore();}c.save();c.translate(12,8);c.rotate(.4);path(c,[[-7,-5],[6,-5],[6,5],[-7,5]],'#b45b43','#823e34');oval(c,6,0,3,5,'#b9c5c6','#727e7e');line(c,-4,-2,3,-2,'#e9bca0',1);c.restore();c.restore()}
 function door(c,left,base,width,height,swing,tape){c.save();c.translate(left,base);c.transform(1,.5,0,1,0,0);if(swing<.04){c.fillStyle='#4d3326';c.fillRect(0,-height,width,height);} // wood jamb, no white frame
 const wood=c.createLinearGradient(0,0,width,0);wood.addColorStop(0,'#49362d');wood.addColorStop(.28,'#b68b65');wood.addColorStop(.58,'#80583c');wood.addColorStop(1,'#50372a');c.fillStyle=wood;c.fillRect(0,-height,4,height);c.fillRect(width-4,-height,4,height);c.fillRect(0,-height,width,4);
 // Recessed trim and a shallow threshold follow the same wall plane.
 line(c,1,-height+1,width-1,-height+1,'#e0b48b',.85);line(c,1,-height+2,1,-1,'#d4ab84',.8);line(c,width-2,-height+4,width-2,-1,'#4e3527',.85);
 path(c,[[-1,-1],[width+1,-1],[width+4,3],[2,3]],'#c1b09a','#817663',.7);line(c,2,2,width+3,2,'#f3e8d5',.8);c.restore();
 c.save();c.translate(left+4,base+2);let theta=-swing*Math.PI*.48,xx=Math.cos(theta)-Math.sin(theta),yy=(Math.cos(theta)+Math.sin(theta))*.5;c.transform(xx,yy,0,1,0,0);let w=width-8,h=height-5;const g=c.createLinearGradient(0,-h,w,0);g.addColorStop(0,'#a77b54');g.addColorStop(.26,'#bc9368');g.addColorStop(.72,'#98704e');g.addColorStop(1,'#72503b');c.fillStyle=g;c.fillRect(0,-h,w,h);c.strokeStyle='#63351f';c.lineWidth=1.4;c.strokeRect(0,-h,w,h);for(let k=0;k<9;k++)line(c,3+k*(w-6)/9,-h+2,3+k*(w-6)/9,h*-0.03,'#edb3741d',.7);for(let [x,y,ww,hh] of [[5,-h+7,w-10,12],[5,-h+23,w-10,40],[5,-h+68,w-10,h-74]]){c.fillStyle='#6d4a36';c.fillRect(x,y,ww,hh);const inset=c.createLinearGradient(x,y,x+ww,y+hh);inset.addColorStop(0,'#d0a47b');inset.addColorStop(.3,'#b88c64');inset.addColorStop(1,'#896043');c.fillStyle=inset;c.fillRect(x+2,y+2,ww-4,hh-4);line(c,x+2,y+2,x+ww-2,y+2,'#e3a36a',1);line(c,x+2,y+2,x+2,y+hh-2,'#dca065',1);}for(let [x,y,ww,hh] of [[5,-h+7,w-10,12],[5,-h+23,w-10,40],[5,-h+68,w-10,h-74]]){line(c,x+3,y+hh-2,x+ww-2,y+hh-2,'#754128',.9);line(c,x+ww-2,y+3,x+ww-2,y+hh-2,'#814727',.9);}const glass=c.createLinearGradient(0,-h+25,w,-h+60);glass.addColorStop(0,'#c9e8ee');glass.addColorStop(.55,'#81aab6');glass.addColorStop(1,'#4c7d91');const gx=w*.34,gy=-h+27,gw=w*.32,gh=37;c.beginPath();c.moveTo(gx,gy+gh);c.lineTo(gx,gy+gw*.5);c.quadraticCurveTo(gx,gy,gx+gw*.5,gy);c.quadraticCurveTo(gx+gw,gy,gx+gw,gy+gw*.5);c.lineTo(gx+gw,gy+gh);c.closePath();c.strokeStyle='#e2aa73';c.lineWidth=3;c.stroke();c.fillStyle=glass;c.fill();c.strokeStyle='#78432b';c.lineWidth=.8;c.stroke();line(c,gx+2,gy+6,gx+2,gy+gh-4,'#e1f8f8',1.3);line(c,gx+4,gy+8,gx+gw-2,gy+18,'#efffff55',.7);c.fillStyle='#694b37';c.fillRect(w-8,-h*.45-5,5,11);c.fillStyle='#c9a264';c.fillRect(w-7.5,-h*.45-4.5,4,10);oval(c,w-5.5,-h*.45+3,.7,.85,'#59412c');line(c,w-6,-h*.45,w-12,-h*.45,'#715533',3);line(c,w-6,-h*.45-.5,w-12,-h*.45-.5,'#f1d697',1.6);for(let z=0;z<2;z++){c.fillStyle='#98734b';c.fillRect(.3,-h+16+z*(h-35),1.8,5);}if(tape){for(let y of [-h*.62,-h*.4]){c.fillStyle='#f5d34b';c.fillRect(-3,y,w+6,7);for(let i=0;i<4;i++)path(c,[[i*11-3,y],[i*11+2,y],[i*11-1,y+7]],'#34322e');}}c.restore();}
 return {plant,flowers,mailbox,cat,litter,door,weed,rocks};
})();
