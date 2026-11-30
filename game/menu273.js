'use strict';
(()=>{
const $=id=>document.getElementById(id),screen=$('start273'),panel=$('menuPanel273'),play=$('menuPlay273'),settings=$('menuSettings273'),status=$('menuStatus273');
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,reduce()?0:ms));
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}
// Beta 292: browser-local introduction preference, separate from the game save.
const INTRO_KEY290='suburbia_trailer_seen290', WORLD_SAVE290='suburbia_demo_087_classic_interactions_save';
function savePhase290(raw){
 try{
  if(typeof raw!=='string'||!raw.length||raw.length>4*1024*1024)return null;
  const data=JSON.parse(raw,(key,value)=>{if(['__proto__','constructor','prototype'].includes(key))throw Error('Unsafe save field.');return value;});
  const v=data?.format==='suburbia-save'?(data.version===1?data.state:null):data;
  const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  if(!obj(v)||!['world','letter','creator','arrival'].includes(v.phase)||!obj(v.player))return null;
  if(v.phase==='world'){
   if(typeof v.quest!=='string'||!v.quest||!Number.isInteger(v.episode)||v.episode<1||v.episode>100)return null;
   for(const k of ['cash','rubies','mood','energy','xp','level'])if(v[k]!==undefined&&(!Number.isFinite(v[k])||v[k]<0))return null;
   for(const k of ['furniture','storedFurniture','collectibles'])if(v[k]!==undefined&&(!Array.isArray(v[k])||v[k].length>10000||v[k].some(x=>!obj(x))))return null;
  }
  return v.phase;
 }catch(_){return null;}
}
function hasWorldSave290(){
 const primary=get(WORLD_SAVE290), phase=savePhase290(primary);
 if(primary&&phase)return phase==='world';
 if(savePhase290(get(WORLD_SAVE290+'_checkpoint271'))==='world')return true;
 if(primary)return false;
 for(const key of ['086_living_world','085_art_polish','084_neighborhood_interaction','083_kitchen_makeover','082_bathroom_restoration','081_stable_story_visual','077_police_story']){
  const old=savePhase290(get('suburbia_demo_'+key+'_save'));if(old)return old==='world';
 }
 return false;
}
function shouldPlayIntro290(){return get(INTRO_KEY290)!=='1'&&!hasWorldSave290();}
function winterQuality303(p,mobile,cores,memory,reduced){
 if(reduced||p.effects==='low')return false;
 if(p.effects==='full')return true;
 if(memory>0&&memory<4)return false;
 return mobile?cores>=6:(Number(p.height)>480&&(!cores||cores>=4));
}
const mobile274=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>1;
const capable377=!mobile274||winterQuality303({effects:'auto',height:720},true,Number(navigator.hardwareConcurrency)||0,Number(navigator.deviceMemory)||0,false);
let prefs={height:capable377?720:480,fps:30,effects:capable377?'auto':'low',style:'illustrated'};try{Object.assign(prefs,JSON.parse(get('suburbia_graphics68')||'{}'))}catch(e){}
if(![480,720,1080,1440].includes(Number(prefs.height)))prefs.height=720;if(![20,30,60].includes(Number(prefs.fps)))prefs.fps=30;if(!['auto','low','full'].includes(prefs.effects))prefs.effects='auto';if(!['illustrated','classic'].includes(prefs.style))prefs.style='illustrated';
if(!get('suburbia_graphics68'))set('suburbia_graphics68',JSON.stringify(prefs));
let soundOn=get('suburbia_sound273')!=='off',busy=false,failed=false;
// Beta 302: same local calendar as winterDate106; presentation only.
function syncChristmas302(now=new Date()){
 const active=now.getMonth()===11&&now.getDate()>=1&&now.getDate()<=26;const coming=now.getMonth()===10&&now.getDate()>=25&&now.getDate()<=30;const teaser=$('christmasComing371');if(teaser){teaser.hidden=!coming;const days=31-now.getDate();teaser.textContent=coming?(days===1?'CHRISTMAS IS COMING · EVENT TOMORROW':'CHRISTMAS IS COMING · EVENT IN '+days+' DAYS') : '';}
 screen.classList.toggle('christmas302',active);
 screen.classList.toggle('quiet302',document.hidden||!winterQuality303(prefs,mobile274,Number(navigator.hardwareConcurrency)||0,Number(navigator.deviceMemory)||0,reduce()));
 const deco=$('christmasMenu302');if(deco)deco.hidden=!active;
}
syncChristmas302();
const winterMotion303=matchMedia('(prefers-reduced-motion: reduce)');winterMotion303.addEventListener?.('change',()=>syncChristmas302());
window.addEventListener('focus',()=>syncChristmas302());
setInterval(()=>{if(!document.hidden&&!screen.hidden)syncChristmas302();},30000);
document.addEventListener('visibilitychange',()=>syncChristmas302());

const click=new Audio();click.preload='none';click.src='assets/audio/click.mp3';click.volume=.21;
function sfx(){if(!soundOn)return;try{click.currentTime=0;click.play().catch(()=>{})}catch(e){}}
const keys={menuRes273:'height',menuFps273:'fps',menuFx273:'effects',menuStyle273:'style'};
for(const [id,k] of Object.entries(keys)){const el=$(id);el.value=String(prefs[k]);el.addEventListener('change',()=>{sfx();prefs[k]=['height','fps'].includes(k)?Number(el.value):el.value;set('suburbia_graphics68',JSON.stringify(prefs));syncChristmas302();});}
$('menuSound273').checked=soundOn;$('menuSound273').onchange=e=>{soundOn=e.target.checked;set('suburbia_sound273',soundOn?'on':'off');if(soundOn)sfx();else click.pause()};
function closeSettings(){panel.hidden=true;settings.focus()}
settings.onclick=()=>{if(busy)return;sfx();panel.hidden=false;$('menuRes273').focus()};$('menuDone273').onclick=()=>{sfx();closeSettings()};panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();sfx();closeSettings()}if(e.key==='Tab'){const a=[...panel.querySelectorAll('button,select,input')];if(e.shiftKey&&document.activeElement===a[0]){e.preventDefault();a.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===a.at(-1)){e.preventDefault();a[0].focus()}}});
window.SRStartPrefs274=prefs;
function load(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');let done=false;const finish=err=>{if(done)return;done=true;clearTimeout(timer);s.onload=s.onerror=null;if(err){s.remove();reject(err)}else resolve()};const timer=setTimeout(()=>finish(Error('Timed out: '+src)),30000);s.src=src+(src.includes('?')?'&':'?')+'v=423';s.async=false;s.onload=()=>finish();s.onerror=()=>finish(Error(src));document.body.appendChild(s)})}
const loading285=$('loading285'),progress285=$('loadingProgress285'),label285=$('loadingLabel285'),percent285=$('loadingPercent285');
function setLoading285(n,total){progress285.max=Math.max(1,total);progress285.value=n;percent285.textContent=Math.floor(100*n/Math.max(1,total))+'%';label285.textContent=n===total?'Starting game…':`Loading game scripts · ${n}/${total}`;}

// Start playback synchronously in the PLAY gesture (required on iOS).
const trailer=$('trailer277'),movie=$('trailerVideo277'),skip=$('trailerSkip277'),resume=$('trailerResume277'),trailerStatus=$('trailerStatus277');
function openingMovie277(){return new Promise(resolve=>{
 let done=false, timer=0, lastTime=0, lastProgress=Date.now();
 const cleanups=[];
 const listen=(el,event,fn)=>{el.addEventListener(event,fn);cleanups.push(()=>el.removeEventListener(event,fn))};
 function finish(remember=false){if(done)return;done=true;if(remember===true)set(INTRO_KEY290,'1');clearInterval(timer);cleanups.forEach(fn=>fn());skip.disabled=true;resume.disabled=true;trailer.classList.remove('visible277');movie.pause();wait(440).then(()=>{trailer.hidden=true;movie.removeAttribute('src');movie.load();resolve()})}
 function offerPlay(){if(done)return;resume.hidden=false;trailerStatus.textContent='Tap to play the trailer, or skip to the game.';}
 function attempt(){if(done)return;try{const promise=movie.play();if(promise&&typeof promise.catch==='function')promise.catch(offerPlay)}catch(e){offerPlay()}}
 function playing(){if(done)return;resume.hidden=true;trailerStatus.textContent='';lastProgress=Date.now()}
 listen(movie,'playing',playing);listen(movie,'ended',()=>finish(true));listen(movie,'error',()=>finish(false));
 listen(movie,'waiting',()=>{if(!done)trailerStatus.textContent='Buffering trailer…'});
 listen(movie,'timeupdate',()=>{if(movie.currentTime>lastTime+.05){lastTime=movie.currentTime;lastProgress=Date.now()}});
 listen(skip,'click',()=>{sfx();finish(true)});listen(resume,'click',attempt);
 listen(document,'keydown',e=>{if(e.key==='Escape'){e.preventDefault();finish(true)}});
 trailer.hidden=false;skip.disabled=false;resume.disabled=false;resume.hidden=true;trailerStatus.textContent='Loading trailer…';movie.muted=!soundOn;movie.src='assets/video/revival_trailer277.mp4?v=278';
 // The menu fade remains black underneath, so finishing/skipping never flashes the menu.
 screen.classList.add('is-loading');requestAnimationFrame(()=>{if(!done)trailer.classList.add('visible277')});
 attempt();skip.focus({preventScroll:true});
 timer=setInterval(()=>{if(done)return;if(document.hidden){lastProgress=Date.now();return;}if(Date.now()-lastProgress>20000)finish()},1000);
})}
async function startGame277(){
 try{const files=JSON.parse($('gameScripts273').textContent);if(new URLSearchParams(location.search).get('renderer')==='pixi')files.unshift('vendor/pixi.min.js');loading285.hidden=false;loading285.setAttribute('aria-busy','true');setLoading285(0,files.length);const preload293=[];for(const src of files){const hint=document.createElement('link');hint.rel='preload';hint.as='script';hint.href=src+(src.includes('?')?'&':'?')+'v=423';document.head.appendChild(hint);preload293.push(hint);}for(let i=0;i<files.length;i++){await load(files[i]);setLoading285(i+1,files.length);}preload293.forEach(h=>h.remove());if(typeof render!=='function'||typeof state==='undefined')throw Error('Game engine');loading285.setAttribute('aria-busy','false');document.body.classList.remove('menu273-active');screen.classList.add('is-revealing');loading285.hidden=true;await wait(30);screen.classList.remove('is-loading');await wait(450);screen.hidden=true;document.getElementById('game').focus?.();}catch(e){console.error('Suburbia could not start',e);loading285.hidden=true;loading285.setAttribute('aria-busy','false');status.textContent='Unable to load the game. Please reload and try again.';screen.classList.remove('is-loading');play.textContent='RETRY';play.disabled=false;busy=false;failed=true;}
}
play.onclick=async()=>{if(busy)return;if(failed){location.reload();return}busy=true;sfx();play.disabled=true;settings.disabled=true;status.textContent='Entering Libertine Heights…';if(shouldPlayIntro290()){await openingMovie277()}else{screen.classList.add('is-loading');await wait(300)}await startGame277()};
})();
