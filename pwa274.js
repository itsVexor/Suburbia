'use strict';
(()=>{
 const inGame=!!document.getElementById('start273');
 const standalone=window.navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
 if(standalone&&!inGame){location.replace(new URL('game/index.html?app=1',document.baseURI).href);return;}
 if(inGame&&standalone){const el=document.getElementById('appSplash274');if(el){el.hidden=false;setTimeout(()=>{el.classList.add('fade274');setTimeout(()=>el.hidden=true,400)},650);}}
 // Network-first shell only; normal HTTP caching handles the thousands of game textures.
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register(inGame?'../sw274.js':'sw274.js').catch(e=>console.warn('App shell cache unavailable',e));
})();
