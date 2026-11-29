/* Offline PixiJS presentation + native terrain layer. Legacy gameplay stays intact. */
window.SRPixi={active:false,split:false,groundDirty:true,frames:0,mode:'Canvas fallback',async init(canvas){
 if(!window.PIXI||new URLSearchParams(location.search).get('renderer')==='canvas')return;
 try{
 const app=new PIXI.Application(); await app.init({width:1280,height:720,preference:'webgl',antialias:true,autoStart:false,backgroundAlpha:0,resolution:WORLD_RESOLUTION});
 app.stop();const ground=PIXI.Texture.from(staticGroundCache),frame=PIXI.Texture.from(canvas);
 const groundSprite=new PIXI.Sprite(ground),frameSprite=new PIXI.Sprite(frame);for(const sprite of [groundSprite,frameSprite]){sprite.width=W;sprite.height=H;}app.stage.addChild(groundSprite,frameSprite);groundSprite.visible=false;
 const view=app.canvas;view.id='pixiScene';view.setAttribute('aria-hidden','true');canvas.after(view);
 Object.assign(this,{app,ground,frame,groundSprite,frameSprite,view,active:true,mode:'PixiJS '+PIXI.VERSION+' / WebGL'});
 canvas.style.opacity='0';document.getElementById('rendererInfo').textContent=this.mode+' · '+(WORLD_RESOLUTION===2?'HD':'SD');view.addEventListener('webglcontextlost',()=>this.fallback(canvas));
 }catch(e){console.warn('Pixi init failed',e);this.fallback(canvas);}
 },fallback(canvas){this.active=false;this.split=false;this.mode='Canvas fallback';canvas.style.opacity='';this.view?.remove();document.getElementById('rendererInfo').textContent='Canvas 2D (fallback) · '+(WORLD_RESOLUTION===2?'HD':'SD');},
 beforeFrame(){this.split=!!(this.active&&state.phase==='world'&&state.location!=='natalie'&&!policeDrive&&!policeExit&&getDayCycle().darkness<.005&&(!state.tutorialEnabled||(state.quest!=='tape'&&tutorialFocusQuest!==state.quest)));},
 present(canvas){if(!this.active)return;try{this.groundSprite.visible=this.split;if(this.split&&this.groundDirty){this.ground.source.update();this.groundDirty=false;}this.frame.source.update();this.app.render();this.frames++;}catch(e){console.warn('Pixi presentation failed',e);this.fallback(canvas);}}
};
