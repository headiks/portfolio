import {WebGLRenderer,Scene,PerspectiveCamera,BufferGeometry,Float32BufferAttribute,ShaderMaterial,Points,Vector2,Color} from 'three';
import {gsap} from 'gsap';
import {CONFIG,shape,random,textSurface} from './shapes.js';
const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)'),toggle=document.querySelector('.motion-toggle');
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));

const projects=$$('.tp-body h4, .tl-panel h4');const forms=['layers','core','cube','network'];
const list=$('.project-list');projects.forEach((h,i)=>{const b=document.createElement('button');b.innerHTML=h.innerHTML;b.dataset.project=i;b.setAttribute('aria-pressed',String(i===0));const a=document.createElement('div');a.className='project-entry';a.append(b);list.append(a);b.addEventListener('click',()=>{$$('.project-list button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#project-stage').dataset.shape=forms[i%forms.length];invalidate();});const link=document.createElement('a');link.href='#'+h.closest('.tl-panel').id;link.innerHTML='<span lang="ru">Подробнее ↗</span><span lang="en">Details ↗</span>';link.addEventListener('click',()=>{const t=document.querySelector('[aria-controls="'+h.closest('.tl-panel').id+'"]');if(t&&!t.matches('[aria-expanded=true]'))t.click();});a.append(link);const desc=h.nextElementSibling; if(desc){const summary=document.createElement('p');summary.className='project-summary';summary.innerHTML=desc.matches('ul')?desc.firstElementChild.innerHTML:desc.innerHTML;a.append(summary);}});
$$('[data-shape-select]').forEach(b=>b.onclick=()=>{$$('[data-shape-select]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#expertise-stage').dataset.shape=b.dataset.shapeSelect;$('.expert-label').textContent=b.querySelector('strong').textContent;$('.expert-detail').replaceChildren(...Array.from(b.querySelectorAll('span[lang]'),x=>x.cloneNode(true)));invalidate();});
const stack=$('.stack-stage');for(const tag of $$('#skills .tags li')){tag.tabIndex=0;const change=()=>{stack.dataset.shape=['core','layers','agents','cube','scan'][tag.textContent.length%5];invalidate();};tag.addEventListener('pointerenter',change);tag.addEventListener('focus',change);}
const textSelector='h1,.sh h2,.fact b,.st b,.aw-big b,.foot h2,.expert-label';
const records=[],pointer=new Vector2(-10000,-10000),smooth=new Vector2(-10000,-10000),trail=new Vector2(-10000,-10000);
let renderer,canvas,ctx,scene,camera,raf=0,clock=0,last=0,frame=0,paused=reduce.matches,lost=false,quality=innerWidth<720?.72:1,slow=0,samples=0,dirty=true,previousKind='network',pointerActive=false,pointerStrength=0;
const morphEase=gsap.parseEase('sine.inOut');
const D=CONFIG.projectionDistance,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t*t*t*(t*(t*6-15)+10);
const vertex=`
attribute vec3 aTarget;attribute float aSeed;attribute float aAlpha;attribute float aNextAlpha;
uniform float uMorph,uTime,uDpr,uAngle,uTilt,uIdle,uPoint,uD,uRadius,uForce;
uniform vec2 uAnchor,uPointer,uTrail;
varying float vSeed,vDepth,vAlpha;
void main(){
 float t=smoothstep(aSeed*.12,.88+aSeed*.12,uMorph);vec3 p=mix(position,aTarget,t);
 float arc=sin(t*3.14159265);p+=vec3(cos(aSeed*57.),sin(aSeed*93.),sin(aSeed*37.))*arc*5.;
 float q=aSeed*71.3;float f=.55+aSeed*.75;
 p+=uIdle*vec3(sin(uTime*f+q)+.22*sin(uTime*f*1.71+q*1.9),sin(uTime*f*.83+q*1.3)+.21*cos(uTime*f*1.43+q),cos(uTime*f*.69+q*2.7)+.2*sin(uTime*f*1.35-q));
 float c=cos(uAngle),s=sin(uAngle);p.xz=mat2(c,s,-s,c)*p.xz;
 c=cos(uTilt);s=sin(uTilt);p.yz=mat2(c,s,-s,c)*p.yz;
 float persp=uD/(uD-p.z);vec2 screen=p.xy*persp+uAnchor;
 vec2 d=screen-uPointer, d2=screen-uTrail;
 float w=1.-smoothstep(0.,uRadius,length(d));float w2=1.-smoothstep(0.,uRadius,length(d2));
 vec2 force=(normalize(d+vec2(.01))*w*.65+normalize(d2+vec2(.01))*w2*.35)*uForce;
 p.xy+=(uAnchor+force)/persp;
 vSeed=aSeed;vDepth=p.z;vAlpha=mix(aAlpha,aNextAlpha,t);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=clamp(uPoint*(.76+aSeed*.55)*persp*uDpr,1.,3.8);
}`;
const fragment=`uniform vec3 uColor,uIndigo;uniform float uBrightness;varying float vSeed,vDepth,vAlpha;void main(){float d=length(gl_PointCoord-.5);float a=1.-smoothstep(.20,.50,d);float depth=clamp(.65+vDepth*.004,.40,1.);vec3 c=mix(uColor,uIndigo,smoothstep(.70,.99,vSeed)*.75);gl_FragColor=vec4(c,a*vAlpha*min(1.,depth*(.72+vSeed*.28)*uBrightness));}`;
function invalidate(){dirty=true;wake()}
function labelFor(e){if(e.matches('h1'))return [...e.querySelectorAll('span[lang="'+root.lang+'"] .ln')].map(x=>x.innerText).join('\n');return e.innerText.trim().replace(/\s+/g,' ')}
function bounds(rec){const e=rec.e,b=e.getBoundingClientRect();if(!rec.isText||e.matches('h1,.aw-big b,.expert-label'))return b;
 if(dirty||!rec.measure||Math.abs(rec.measure.boxWidth-b.width)>1){const range=document.createRange();range.selectNodeContents(e);const rects=[...range.getClientRects()].filter(r=>r.width>0&&r.height>0);const left=rects.length?Math.min(...rects.map(r=>r.left)):b.left,right=rects.length?Math.max(...rects.map(r=>r.right)):b.right;rec.measure={offset:left-b.left,width:Math.min(b.width,right-left),boxWidth:b.width}}
 return {left:b.left+rec.measure.offset,top:b.top,width:rec.measure.width,height:b.height,bottom:b.bottom}
}
function makeRecord(e){const isText=e.matches(textSelector),expert=e.id==='expertise-stage',full=e.matches('.aw-big b'),rec={e,isText,expert,full,kind:'',label:'',w:0,h:0,start:0,depth:0,visible:false,anchor:new Vector2(),t:1,rotation:0,capacity:0};
 if(renderer){rec.g=new BufferGeometry();rec.material=new ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,uniforms:{uMorph:{value:1},uTime:{value:0},uDpr:{value:1},uAngle:{value:0},uTilt:{value:0},uIdle:{value:1},uPoint:{value:rec.isText?CONFIG.textPointSize:rec.expert?2.4:CONFIG.pointSize},uBrightness:{value:rec.isText||rec.expert?CONFIG.textBrightness:1},uD:{value:D},uRadius:{value:CONFIG.pointerRadius},uForce:{value:CONFIG.pointerMax},uAnchor:{value:rec.anchor},uPointer:{value:smooth},uTrail:{value:trail},uColor:{value:new Color(CONFIG.turquoise)},uIndigo:{value:new Color(CONFIG.indigo)}},vertexShader:vertex,fragmentShader:fragment});rec.obj=new Points(rec.g,rec.material);rec.obj.frustumCulled=false;rec.obj.visible=false;scene.add(rec.obj)}
 return rec}
function allocate(rec,n){const capacity=Math.max(n,rec.capacity);if(capacity===rec.capacity)return;const old=rec.capacity;
 for(const key of ['from','to','alpha','nextAlpha','seed']){const k=(key==='from'||key==='to')?3:1,a=new Float32Array(capacity*k);if(rec[key])a.set(rec[key]);rec[key]=a}
 const r=random(127);for(let i=0;i<capacity;i++){const seed=r();if(i>=old)rec.seed[i]=seed}
 rec.capacity=capacity;
 if(renderer){for(const [name,key,k] of [['position','from',3],['aTarget','to',3],['aAlpha','alpha',1],['aNextAlpha','nextAlpha',1],['aSeed','seed',1]])rec.g.setAttribute(name,new Float32BufferAttribute(rec[key],k));rec.g.setDrawRange(0,capacity)}
}
function sortedPoints(p){const ids=Array.from({length:p.length/3},(_,i)=>i);ids.sort((a,b)=>{const ia=a*3,ib=b*3;return Math.floor(p[ia]/12)-Math.floor(p[ib]/12)||Math.floor(p[ia+1]/12)-Math.floor(p[ib+1]/12)||p[ia+2]-p[ib+2]});const a=new Float32Array(p.length);ids.forEach((v,i)=>a.set(p.subarray(v*3,v*3+3),i*3));return a}
function retarget(rec,b,kind,label){const charH=Math.min(b.height,120);let next,depth=0,spacing=(rec.full?3.5:Math.max(2.4,Math.min(4.5,charH*.036)))/Math.sqrt(quality);
 if(rec.isText){const s=textSurface(label,b.width,b.height,{spacing,full:rec.full,align:rec.full||rec.e.matches('.expert-label')?'center':'left'});next=s.positions;depth=s.depth}
 else{const n=Math.round(clamp(b.width*b.height/(rec.expert?85:145),rec.expert?1400:420,innerWidth<720?(rec.expert?2200:1450):(rec.expert?4400:2700))*quality);next=shape(kind,n,b.width,b.height);let minZ=Infinity,maxZ=-Infinity;for(let i=2;i<next.length;i+=3){minZ=Math.min(minZ,next[i]);maxZ=Math.max(maxZ,next[i])}depth=maxZ-minZ}
 next=sortedPoints(next);const n=next.length/3,old=rec.capacity;
 // Capture the current interpolated geometry, including stagger, before changing target.
 if(old){for(let i=0;i<old;i++){const s=rec.seed[i],v=clamp((rec.t-s*.12)/.88,0,1),t=v*v*(3-2*v),j=i*3;for(let k=0;k<3;k++)rec.from[j+k]+=(rec.to[j+k]-rec.from[j+k])*t;rec.alpha[i]+=(rec.nextAlpha[i]-rec.alpha[i])*t}}
 allocate(rec,n);
 const source=!old&&!rec.isText&&previousKind!==kind?sortedPoints(shape(previousKind,n,b.width,b.height)):null;
 for(let i=0;i<rec.capacity;i++){const j=i*3,k=Math.min(n-1,i)*3;
  if(i>=old){const p=source||next;rec.from.set(p.subarray(k,k+3),j);rec.alpha[i]=0}
  rec.to.set(next.subarray(k,k+3),j);rec.nextAlpha[i]=i<n?1:0;
 }
 if(!rec.isText)previousKind=kind;
 rec.w=b.width;rec.h=b.height;rec.kind=kind;rec.label=label;rec.depth=depth;rec.n=n;rec.start=clock;rec.t=0;
 if(renderer){for(const name of ['position','aTarget','aAlpha','aNextAlpha']){const attr=rec.g.getAttribute(name);attr.array.set(rec[{position:'from',aTarget:'to',aAlpha:'alpha',aNextAlpha:'nextAlpha'}[name]]);attr.needsUpdate=true}}
 rec.e.dataset.particleDepth=depth.toFixed(1);rec.e.dataset.particleCount=String(n);
}
function init(){if(canvas)return;try{renderer=new WebGLRenderer({alpha:true,antialias:false,powerPreference:'high-performance'});canvas=renderer.domElement;scene=new Scene();camera=new PerspectiveCamera(45,1,.1,3000);camera.position.z=D;root.dataset.engine='webgl';root.dataset.pointerRadius=String(CONFIG.pointerRadius);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;root.dataset.motion='fallback';canvas.style.display='none'});canvas.addEventListener('webglcontextrestored',()=>{lost=false;canvas.style.display='';root.dataset.motion=paused?'paused':'loading';wake()});
 }catch{renderer=null;canvas=document.createElement('canvas');ctx=canvas.getContext('2d');quality*=.72;root.dataset.engine='canvas';root.dataset.pointerRadius=String(CONFIG.pointerRadius)}
 if(!renderer&&!ctx){root.dataset.motion='fallback';return}
 canvas.className='particle-overlay';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);
 for(const e of $$(textSelector+',.morph-stage,.neural-stage'))records.push(makeRecord(e));resize();toggle.hidden=false;toggle.onclick=()=>{paused=!paused;mode()};reduce.addEventListener('change',e=>{paused=e.matches;mode()});mode()
}
function resize(){if(!canvas)return;const dpr=Math.min(devicePixelRatio,CONFIG.dpr);if(renderer){renderer.setPixelRatio(dpr);renderer.setSize(innerWidth,innerHeight);camera.fov=2*Math.atan(innerHeight/(2*D))*180/Math.PI;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}else{canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}dirty=true;wake()}
function mode(){root.dataset.motion=paused?'paused':'loading';toggle.setAttribute('aria-pressed',String(paused));toggle.innerHTML=paused?'<span lang=ru>Запуск</span><span lang=en>Play</span>':'<span lang=ru>Пауза</span><span lang=en>Pause</span>';canvas.style.display=paused?'none':'';if(paused)$$('.particle-ready').forEach(e=>e.classList.remove('particle-ready'));last=0;wake()}
function canvasDraw(rec,angle,tilt,idle){const c=Math.cos(angle),s=Math.sin(angle),ct=Math.cos(tilt),st=Math.sin(tilt),ax=rec.anchor.x,ay=rec.anchor.y;
 for(let i=0;i<rec.capacity;i++){const seed=rec.seed[i],v=clamp((rec.t-seed*.12)/.88,0,1),t=v*v*(3-2*v),alpha=rec.alpha[i]+(rec.nextAlpha[i]-rec.alpha[i])*t;if(alpha<.015)continue;const j=i*3,q=seed*71.3,f=.55+seed*.75;
 let x=rec.from[j]+(rec.to[j]-rec.from[j])*t+idle*Math.sin(clock*f+q),y=rec.from[j+1]+(rec.to[j+1]-rec.from[j+1])*t+idle*Math.sin(clock*f*.83+q*1.3),z=rec.from[j+2]+(rec.to[j+2]-rec.from[j+2])*t+idle*Math.cos(clock*f*.69+q*2.7);
 const xx=x*c-z*s,zz=x*s+z*c,yy=y*ct-zz*st;z=y*st+zz*ct;const p=D/(D-z);x=xx*p+ax;y=yy*p+ay;
 let fx=0,fy=0;for(const m of [smooth,trail]){const dx=x-m.x,dy=y-m.y,dist=Math.hypot(dx,dy),weight=1-ease(clamp(dist/CONFIG.pointerRadius,0,1));if(dist>.01){fx+=dx/dist*weight*CONFIG.pointerMax*.5*pointerStrength;fy+=dy/dist*weight*CONFIG.pointerMax*.5*pointerStrength}}
 ctx.globalAlpha=alpha*Math.min(1,clamp(.65+z*.004,.4,1)*(.72+seed*.28)*(rec.isText||rec.expert?CONFIG.textBrightness:1));ctx.fillStyle=root.dataset.theme==='light'?'#007e76':seed>.85?CONFIG.indigo:CONFIG.turquoise;const dot=(rec.isText?CONFIG.textPointSize:rec.expert?2.4:CONFIG.pointSize)*(.76+seed*.55)*p;ctx.fillRect(innerWidth/2+x+fx-dot/2,innerHeight/2-y-fy-dot/2,dot,dot)
 }ctx.globalAlpha=1
}
function draw(now){raf=0;if(paused||lost||document.hidden)return;const dt=last?Math.min((now-last)/1000,.10):1/60;last=now;clock+=dt;
 if(dt>.034)slow++;if(++samples>=180){if(slow>125&&quality>.49){quality*=.83;dirty=true}samples=slow=0}
 const response=1-Math.exp(-dt*CONFIG.pointerResponse);smooth.lerp(pointer,response);trail.lerp(smooth,1-Math.exp(-dt*CONFIG.returnResponse));pointerStrength+=(Number(pointerActive)-pointerStrength)*(1-Math.exp(-dt*CONFIG.returnResponse));
 if(ctx)ctx.clearRect(0,0,innerWidth,innerHeight);let total=0,focus=null,dist=Infinity;
 for(const rec of records){const b=bounds(rec),visible=b.width>1&&b.height>1&&b.bottom>45&&b.top<innerHeight+40;
  rec.visible=visible;if(rec.obj)rec.obj.visible=visible;if(!visible)continue;
  const kind=rec.isText?'text':rec.e.dataset.shape||'network',label=rec.isText?(dirty||!rec.label?labelFor(rec.e):rec.label):'';
  if(!rec.capacity||rec.kind!==kind||rec.label!==label||Math.abs(rec.w-b.width)>8||Math.abs(rec.h-b.height)>8||dirty&&rec.quality!==quality){retarget(rec,b,kind,label);rec.quality=quality}
  rec.anchor.set(b.left+b.width/2-innerWidth/2,innerHeight/2-b.top-b.height/2);
  rec.t=morphEase(clamp((clock-rec.start)/CONFIG.morph,0,1));const angle=rec.full?clock*2*Math.PI/CONFIG.rotationSeconds:rec.isText?.19*Math.sin(clock*.34):rec.expert?.30*Math.sin(clock*.38):clock*2*Math.PI/CONFIG.rotationSeconds;
  const tilt=(rec.full?.12:rec.isText?.045:.13)*Math.sin(clock*.23),idle=clamp(Math.min(b.width,b.height)*CONFIG.idle,.45,2.4);
  if(frame%8===0||!rec.e.dataset.particleAngle)rec.e.dataset.particleAngle=angle.toFixed(3);
  if(renderer){const u=rec.material.uniforms;u.uMorph.value=rec.t;u.uTime.value=clock;u.uDpr.value=renderer.getPixelRatio();u.uAngle.value=angle;u.uTilt.value=tilt;u.uIdle.value=idle;u.uForce.value=pointerStrength*Math.min(CONFIG.pointerMax,CONFIG.pointerMultiplier*Math.max(1,Math.min(b.width,b.height)*.025));u.uColor.value.set(root.dataset.theme==='light'?'#007e76':CONFIG.turquoise).convertLinearToSRGB();u.uIndigo.value.set(CONFIG.indigo).convertLinearToSRGB()}else canvasDraw(rec,angle,tilt,idle);
  rec.e.classList.add('particle-ready');total+=rec.n;
  const d=Math.abs(b.top+b.height/2-innerHeight*.43)-(rec.isText?0:150);
  if(d<dist){dist=d;focus=rec}
 }
 dirty=false;if(renderer)renderer.render(scene,camera);
 if(root.dataset.motion==='loading'){root.dataset.motion='ready';clearTimeout(window.particleBootTimeout)}else if(root.dataset.motion==='ready')root.dataset.motion='running';
 root.dataset.particleCount=String(total);root.dataset.shape=scrollY<100?'text':focus?.kind||'none';root.dataset.scene=scrollY<100?'top':focus?.e.closest('section,footer')?.id||'top';root.dataset.frames=String(++frame);wake()
}
function wake(){if(canvas&&!raf&&!paused&&!lost&&!document.hidden)raf=requestAnimationFrame(now=>{try{draw(now)}catch(e){console.error('Particle renderer failed',e);root.dataset.motion='fallback';canvas.style.display='none';lost=true}})}
addEventListener('pointermove',e=>{const x=e.clientX-innerWidth/2,y=innerHeight/2-e.clientY;if(!pointerActive){smooth.set(x,y);trail.set(x,y)}pointerActive=true;pointer.set(x,y)},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{pointerActive=false});addEventListener('pointercancel',()=>{pointerActive=false});addEventListener('blur',()=>{pointerActive=false});addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',()=>{last=0;wake()});new MutationObserver(invalidate).observe(root,{attributes:true,attributeFilter:['lang','data-theme']});
document.fonts.ready.then(()=>{try{init()}catch(e){console.error(e);root.dataset.motion='fallback'}});
