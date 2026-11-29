/* Phase 3: continuous, costume-preserving 2D deformation. No extra dependencies.
   Source coordinates remain the existing aligned 220 x 720 costume atlas. */
window.SRAvatarMesh=(()=>{
 const cache=new WeakMap(), recent=[], W=220,H=720, pad=82, NX=12,NY=30;
 const smooth=(a,b,x)=>{let t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
 const rot=(x,y,p,ang)=>{let dx=x-p[0],dy=y-p[1],s=Math.sin(ang),c=Math.cos(ang);return [p[0]+dx*c-dy*s,p[1]+dx*s+dy*c]};
 function warp(x,y,a,J){
  let X=x,Y=y;const bound=(v,n)=>Math.max(-n,Math.min(n,v||0));
  for(const side of ['l','r']){
   const left=side==='l',shoulder=J[side+'Shoulder'],elbow=J[side+'Elbow'],hip=J[side+'Hip'],knee=J[side+'Knee'],ankle=J[side+'Ankle'];
   const u=smooth(245,350,y),edge=left?(shoulder[0]-7)*(1-u)+29*u:(shoulder[0]+7)*(1-u)+196*u;
   const arm=(left?1-smooth(edge-10,edge+12,x):smooth(edge-10,edge+10,x))*smooth(shoulder[1]-18,shoulder[1]+20,y)*(1-smooth(405,434,y));
   if(arm>0){let q=rot(x,y,elbow,bound(a[side+'Elbow'],.075)),f=smooth(elbow[1]-35,elbow[1]+30,y);let p=rot(x+(q[0]-x)*f,y+(q[1]-y)*f,shoulder,bound(a[side+'Shoulder'],.095));X+=(p[0]-x)*arm;Y+=(p[1]-y)*arm;}
   let w=(left?1-smooth(105,117,x):smooth(105,117,x))*smooth(hip[1]-24,hip[1]+34,y)*(1-arm);
   w*=1-(left?1-smooth(45,70,x):smooth(161,184,x))*(1-smooth(414,453,y));
   if(w>0){let p=[x,y];for(const [joint,point,lo,hi] of [['Ankle',ankle,-25,16],['Knee',knee,-35,30],['Hip',hip,-35,25]]){let q=rot(...p,point,bound(a[side+joint],.30)),f=smooth(point[1]+lo,point[1]+hi,y);p=[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f];}p[1]-=(a[side+'Lift']||0)*smooth(knee[1]-70,ankle[1],y);X+=(p[0]-x)*w;Y+=(p[1]-y)*w;}
  }return [X+pad,Y+pad];
 }
 function triangle(c,src,A,B,C,P,Q,R){
  let ux=B[0]-A[0],uy=B[1]-A[1],vx=C[0]-A[0],vy=C[1]-A[1],det=ux*vy-uy*vx;
  let dx=Q[0]-P[0],dy=Q[1]-P[1],ex=R[0]-P[0],ey=R[1]-P[1];
  let a=(dx*vy-ex*uy)/det,b=(dy*vy-ey*uy)/det,d=(ex*ux-dx*vx)/det,e=(ey*ux-dy*vx)/det;
  c.save();c.beginPath();let cx=(P[0]+Q[0]+R[0])/3,cy=(P[1]+Q[1]+R[1])/3;
  [P,Q,R].forEach((p,i)=>{let l=Math.hypot(p[0]-cx,p[1]-cy)||1;let x=p[0]+.65*(p[0]-cx)/l,y=p[1]+.65*(p[1]-cy)/l;i?c.lineTo(x,y):c.moveTo(x,y)});c.closePath();c.clip();
  c.setTransform(a,b,d,e,P[0]-a*A[0]-d*A[1],P[1]-b*A[0]-e*A[1]);
  c.drawImage(src,0,0);c.restore();
 }
 function draw(c,src,angles,J){
  // Quantize pose angles to cache frames per outfit. Static poses are exact.
  let a={};for(const k in angles)a[k]=Math.round(angles[k]*(k.endsWith('Lift')?1:48))/(k.endsWith('Lift')?1:48);
  let key=Object.keys(a).sort().map(k=>k+':'+a[k]).join(',')+'|'+JSON.stringify(J);let rec=cache.get(src);
  if(!rec){rec=new Map();cache.set(src,rec);}
  let im=rec.get(key);if(!im){
   im=document.createElement('canvas');im.width=W+pad*2;im.height=H+pad*2;const p=im.getContext('2d');
   const verts=[];for(let j=0;j<=NY;j++){let row=[];for(let i=0;i<=NX;i++){let x=i*W/NX,y=j*H/NY;row.push([[x,y],warp(x,y,a,J)]);}verts.push(row)}
   for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){
    let A=verts[j][i],B=verts[j][i+1],C=verts[j+1][i],D=verts[j+1][i+1];
    triangle(p,src,A[0],B[0],C[0],A[1],B[1],C[1]);triangle(p,src,B[0],D[0],C[0],B[1],D[1],C[1]);
   }
   rec.set(key,im);recent.push([rec,key]);if(recent.length>36){let [old,k]=recent.shift();old.delete(k);}
  }c.drawImage(im,-pad,-pad);
 }
 return {draw,version:'continuous mesh v3 / gait'};
})();
