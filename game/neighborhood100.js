/* Beta 100 — optional neighborhood memory, existing character renders and hand-authored scenery. */
const neighborhood100={x:365,y:545,mode:'off',age:0,stride:0,dir:'left',route:null,check:0,near:false,wave:0,owner:null};
function memoryVisit100(){return state.neighborhood100?.choice==='copies'||state.neighborhood100?.choice==='album';}
function visitEligible100(){return state.phase==='world'&&state.location==='home'&&state.beachReward100===true&&!memoryVisit100()&&state.quest!=='bed'&&!visitor93()&&!parcelAvailable92()&&!policeDrive&&!policeExit&&!policeSearch76()&&!arrival81Active()&&!['police_arrival','police_departure','police_letter','garden_flowers','police_car'].includes(state.quest)&&!MYSTERY_SPOTS[state.quest]&&!TALK69[state.quest]&&!TALK70[state.quest]&&!TALK71[state.quest]&&!INFO72[state.quest]&&!INFO73[state.quest]&&!INFO74[state.quest]&&!INFO75[state.quest]&&!INFO77[state.quest]&&!INFO78[state.quest]&&state.job?.status!=='working';}
function visitVisible100(){return neighborhood100.mode!=='off'&&(visitEligible100()||neighborhood100.mode==='leaving'&&state.phase==='world'&&state.location==='home'&&!policeDrive&&!policeExit&&!arrival81Active());}
function resetVisit100(){Object.assign(neighborhood100,{mode:'off',route:null,age:0,stride:0,near:false,wave:0,check:0,nextCheck:0,lastWaypoint:null,owner:state});}
function visitPath100(a,b){return validNav(a.x,a.y)&&validNav(b.x,b.y)&&pathSegmentIsFree(a,b);}
function updateNeighborhood100(dt){
 const n=neighborhood100;if(n.owner!==state)resetVisit100();
 if(!visitEligible100()&&n.mode!=='leaving'){if(n.mode!=='off')resetVisit100();return;}
 if(n.mode==='leaving'&&(!visitVisible100()||!memoryVisit100())){resetVisit100();return;}
 if(overlay||placing||interaction||activeRoutine||visitTransition||state.job?.status==='working')return;
 if(n.mode==='off'){
  if(time<n.check)return;n.check=time+2;
  const routes=[[[365,545],[390,530],[436,503]],[[340,540],[390,510],[425,500]],[[410,540],[436,503],[460,505]]];
  const route=routes.find(r=>r.every(([x,y],i)=>i?visitPath100({x:r[i-1][0],y:r[i-1][1]},{x,y}):validNav(x,y)));
  if(!route)return;n.route=route.map(([x,y])=>({x,y}));n.x=n.route[0].x;n.y=n.route[0].y;n.index=1;n.mode='arriving';n.age=0;SRRenderedAvatar.warm(NATALIE_AVATAR);SRPhoto99.warm(state.player,pref68.style);
 }
 n.age+=dt;
 if(n.mode==='arriving'||n.mode==='leaving'){
  const dest=n.route[n.index];if(!dest){if(n.mode==='leaving'){resetVisit100();return;}n.mode='waiting';n.age=0;return;}
  if(n.lastWaypoint!==dest||time>=n.nextCheck){n.lastWaypoint=dest;n.nextCheck=time+.2;if(!visitPath100(n,dest)){resetVisit100();n.check=time+2;return;}}
  const dx=dest.x-n.x,dy=dest.y-n.y,d=Math.hypot(dx,dy),step=Math.min(d,42*dt);if(d>.01){n.x+=dx/d*step;n.y+=dy/d*step;n.stride+=step/42;n.dir=dx>=0?'left':'right';}if(d<=step+.01)n.index+=n.mode==='arriving'?1:-1;return;
 }
 if(n.mode==='waiting'){
  if(time>=n.nextCheck){n.nextCheck=time+.25;if(!validNav(n.x,n.y)){resetVisit100();n.check=time+2;return;}}
  const near=Math.hypot(avatarPos.x-n.x,avatarPos.y-n.y)<155;
  if(near&&!n.near)n.wave=.001;n.near=near;
  if(n.wave>0)n.wave=n.wave+dt>=2.2?0:n.wave+dt;
 }
}
function drawNeighborhoodVisitor100(){const n=neighborhood100;if(!visitVisible100())return;const moving=n.mode==='arriving'||n.mode==='leaving';
 if(!moving&&n.wave>0&&!lowEffects68()&&!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches){ctx.save();ctx.translate(n.x,n.y);ctx.scale(1.038,1.038);drawContactShadow(0,0,15,4,.22);const gesture=n.wave<1.25?n.wave:2.2-n.wave;const posed=SRPhoto99.drawNPC(ctx,'natalie',0,0,gesture);ctx.restore();if(!posed)drawAvatar(ctx,n.x,n.y,WORLD_NPC_SCALE48,NATALIE_AVATAR,time,'idle',{previewView:'front',keepFacing:true});}
 else drawAvatar(ctx,n.x,n.y,WORLD_NPC_SCALE48,NATALIE_AVATAR,moving?n.stride:time,moving?'walk':n.near?'smile':'idle',{previewView:moving?n.dir:'front',npcWalk:moving,keepFacing:true});
 if(n.mode==='waiting'){ctx.save();ctx.translate(n.x,n.y-112);ctx.fillStyle='#fffbec';ctx.strokeStyle='#ac977d';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(-41,-13,82,24,7);ctx.fill();ctx.stroke();poly(ctx,[[-4,11],[4,11],[0,16]],'#fffbec','#ac977d',.7);ctx.fillStyle='#805b45';ctx.font='bold 11px Georgia';ctx.textAlign='center';ctx.fillText('Natalie · Visit',0,2);ctx.restore();}
}
function clickNeighborhood100(x,y){const n=neighborhood100;if(!visitEligible100()||n.mode!=='waiting'||placing||interaction||activeRoutine||(Math.abs(x-n.x)>45||y<n.y-132||y>n.y+18))return false;
 const spots=[[26,0],[-26,0],[20,18],[-20,18],[0,26]].map(([dx,dy])=>({x:n.x+dx,y:n.y+dy}));const dest=spots.find(p=>validNav(p.x,p.y)&&visitPath100(p,n));if(!dest){popup('Natalie is waiting nearby. Try another side.');return true;}
 doActionAt(dest.x,dest.y,()=>{if(visitEligible100()&&n.mode==='waiting'&&Math.hypot(avatarPos.x-n.x,avatarPos.y-n.y)<65){n.wave=0;idleFacing63=avatarPos.x>n.x?'right':'left';overlay='memoryVisit100';renderModal();}});return true;
}
function memoryVisitMarkup100(){const photo=state.beachPhoto98?.photo,valid=typeof photo==='string'&&photo.length<180000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(photo);const visual=valid?`<img class="visit100photo" src="${photo}" alt="Our group at Sunset Cove">`:state.beachPhoto98?.poseVersion===99?'<canvas id="visit100photo" class="visit100photo" width="480" height="300" aria-label="Sunset Cove group photo"></canvas>':'<img class="visit100photo" src="assets/beach/shore.png" alt="Sunset Cove">';
 return `<div class="overlay visit100Overlay"><section class="visit100Panel" role="dialog" aria-modal="true" aria-label="Natalie’s visit"><header><small>NEIGHBORHOOD MOMENTS · 01</small><button class="btnRed" data-action="dismiss" aria-label="Close visit">×</button></header><div class="visit100body"><div class="visit100portrait"><img src="${ASSET('natalie_portrait')}" alt="Natalie"><span>NATALIE</span></div><div class="visit100story"><span class="visit100kicker">A little piece of summer</span><h1>Look what we brought home!</h1><p>“Even with the rain, I had such a lovely afternoon. I thought we could keep a copy of the picture from Sunset Cove. What do you think?”</p><div class="visit100choices"><button data-action="memoryChoice100" data-value="copies"><b>Make a copy for everyone</b><small>Share the memory with Evelyn and Daniel.</small></button><button data-action="memoryChoice100" data-value="album"><b>Keep it in our album</b><small>Save a quiet little memory of our afternoon.</small></button></div></div><div class="visit100print">${visual}<b>Sunset Cove</b><small>A day to remember</small></div></div><footer><span>Optional visit · no energy cost</span><button class="btnBlue" data-action="dismiss">TALK LATER</button></footer></section></div>`;
}
function paintVisit100(){const cn=$('visit100photo');if(!cn)return;const bg=new Image();bg.onerror=()=>beachMemoryUnavailable472(cn);bg.src='assets/beach/shore.png';const outfit={...defaultAvatar,...state.beachPhoto98.outfit},style=state.beachPhoto98.photoStyle||pref68.style;SRPhoto99.warm(outfit,style);let attempts=0;function draw(){if(!cn.isConnected)return;if(SRPhoto99.paintFallback(cn.getContext('2d'),outfit,bg,style))return;if(++attempts<30)setTimeout(draw,120);}draw();}
function completeVisit100(choice){if(overlay!=='memoryVisit100'||!visitEligible100()||!['copies','album'].includes(choice))return false;
 const n=neighborhood100;state.neighborhood100={choice};gainMood127(3);const phone=getPhone73();if(!phone.messages.some(m=>m.id==='summerMemory100'))phone.messages.push({id:'summerMemory100',from:'Natalie',time:'18:45',text:choice==='copies'?'Evelyn and Daniel loved their copies! Thank you for making the afternoon special.':'I am glad we have the photo in our album. Some little moments are worth keeping.',read:false});
 n.mode='leaving';n.age=0;n.wave=0;n.index=n.route.length-2;overlay='';persistGameSilently();render();popup('A summer memory saved! +3 mood',4200);return true;
}
// Tiny hand-painted leaves and drifting petals: no obstacle, quest or economy changes.
function appendNeighborhoodDetails100(layers){if(lowEffects68()||window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)return;
 for(const [x,y,seed] of [[292,341,1],[1106,413,3],[1145,566,5]]){const f=((time*.15+seed*.27)%1+1)%1,px=x+28*f+6*Math.sin(f*9+seed),py=y-45+f*49;layers.push({y,draw:()=>{ctx.save();ctx.globalAlpha=Math.min(1,f*7,(1-f)*7)*.8;ctx.translate(px,py);ctx.rotate(f*5+seed);const color=seed===1?'#c3a269':seed===3?'#e4b7c7':'#ead4a6';ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-3,0);ctx.quadraticCurveTo(-1,-4,4,-1);ctx.quadraticCurveTo(4,3,-3,0);ctx.fill();ctx.restore();}});}
}
