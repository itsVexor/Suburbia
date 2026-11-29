/* Beta 99 - photo choreography. Original pre-rendered costumes + joint-authored 2D pose atlases. */
(function(root){
 'use strict';
 const M=root.SR_PHOTO99_MANIFEST, tiles=M.tile, cache=new Map();
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
 const group=Object.freeze({natalie:[775,395],evelyn:[831,386],daniel:[889,394],player:[950,390]});
 const crop=Object.freeze([727,248,270,168.75]);
 function image(path){if(!path)return null;let im=cache.get(path);if(!im){im=new Image();im.src=path;cache.set(path,im);}return im;}
 function ready(im){return !!(im?.complete&&im.naturalWidth===tiles*3&&im.naturalHeight===tiles*3);}
 function entry(outfit,style){const styles=M.players[SRRenderedAvatar.key(outfit)];const p=styles?.[style]||styles?.classic||null;return p&&outfit?.holiday110&&root.SR_HOLIDAY110?.[p.atlas]?{...p,atlas:root.SR_HOLIDAY110[p.atlas]}:p;}
 function warm(outfit,style){for(const path of Object.values(M.npcs))image(path);const p=entry(outfit,style);if(p)image(p.atlas);}
 function isReady(outfit,style){const p=entry(outfit,style);return Object.values(M.npcs).every(x=>ready(image(x)))&&(!p||ready(image(p.atlas)));}
 function frame(age,who){if(age>=3.65)return 6;const offsets={natalie:0,evelyn:.16,daniel:.25,player:.08};const t=Math.max(0,age-(offsets[who]||0));if(t<.95)return clamp(Math.floor(t/.95*7),0,6);const phase=(t-.95)%1.25;return phase<.4?6:phase<.8?7:8;}
 function blit(c,im,f,x,y,w,h){if(!ready(im))return false;c.drawImage(im,(f%3)*tiles,Math.floor(f/3)*tiles,tiles,tiles,x,y,w,h);return true;}
 function drawNPC(c,who,x,y,age){const h={natalie:112,evelyn:115,daniel:114}[who];if(!h)return false;return blit(c,image(M.npcs[who]),frame(age,who),x-h/2,y-h*370/384,h,h);}
 function drawPlayer(c,outfit,x,y,age,style){const p=entry(outfit,style);if(!p)return false;const k=.136*720/p.height,dx=x-p.anchor[0]*k,dy=y-p.anchor[1]*k,f=frame(age,'player');if(!blit(c,image(p.atlas),f,dx,dy,tiles*k,tiles*k))return false;
  // Retain registered iris, cosmetics and beard for fashion64; arm-only deformation leaves face coordinates intact.
  if(root.SRFace65)SRFace65.draw(c,outfit,f<2?p.idle:p.source,'front',dx,dy,k);return true;
 }
 function paintFallback(c,outfit,bg,style){if(!bg?.complete||!bg.naturalWidth)return false;const [x,y,w,h]=crop;c.save();c.scale(c.canvas.width/w,c.canvas.height/h);c.translate(-x,-y);c.drawImage(bg,0,0,1280,720);for(const [who,[px,py]] of Object.entries(group)){c.save();c.fillStyle='rgba(65,49,32,.20)';c.beginPath();c.ellipse(px,py,15,4,0,0,Math.PI*2);c.fill();c.restore();if(who==='player')drawPlayer(c,outfit,px,py,4,style);else drawNPC(c,who,px,py,4);}c.restore();return isReady(outfit,style);}
 root.SRPhoto99={group,crop,warm,isReady,drawNPC,drawPlayer,paintFallback,frame,version:99};
})(window);
