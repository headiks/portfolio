import { WebGLRenderer, Scene, OrthographicCamera, PerspectiveCamera, BufferGeometry, Float32BufferAttribute, ShaderMaterial, Points, Color, Group, LineSegments, LineBasicMaterial, Vector2, Vector3 } from 'three';
import { gsap } from 'gsap';

const root = document.documentElement;
const media = matchMedia('(prefers-reduced-motion: reduce)');
const toggle = document.querySelector('.motion-toggle');
const stage = document.querySelector('.neural-stage');
const selector = 'h1 .ln i, .fact b, .st b, .aw-big b, .sh h2, .foot h2';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
let paused = media.matches, dirty = true, lost = false;
let overlay, renderer, neural, camera, neuralCamera, scene, netScene, netGroup, netPoints;
let raf = 0, last = 0, time = 0, pointer = new Vector2(-1e4,-1e4), tilt = new Vector2(), desired = new Vector2();
let records = [];
const raster = document.createElement('canvas');
const ctx = raster.getContext('2d', {willReadFrequently:true});
const targetVertex = `
attribute vec3 scatter;
attribute float seed;
uniform float morph;
uniform float clock;
uniform float ratio;
uniform float size;
uniform vec2 mouse;
varying float vSeed;
varying float vAlpha;
void main(){
  vec3 p=mix(scatter,position,morph);
  float phase=clock*1.35+seed*37.;
  p.xy+=vec2(sin(phase),cos(phase*1.17))*(.32+.25*seed);
  vec2 d=p.xy-mouse;
  float dist=length(d);
  p.xy+=normalize(d+vec2(.001))*max(0.,1.-dist/72.)*14.*morph;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  gl_PointSize=ratio*size*(.84+.32*seed);
  vSeed=seed;
  vAlpha=.8+.2*sin(phase*.55);
}`;
const pointFragment = `
uniform vec3 tint;
uniform vec3 secondary;
varying float vSeed;
varying float vAlpha;
void main(){
  float d=length(gl_PointCoord-.5);
  float opacity=1.-smoothstep(.25,.5,d);
  if(opacity<.02) discard;
  gl_FragColor=vec4(mix(tint,secondary,smoothstep(.82,1.,vSeed)*.7),opacity*vAlpha);
}`;
const networkVertex = `
attribute float seed;
uniform float clock;
uniform float ratio;
varying float vSeed;
varying float vAlpha;
void main(){
  vec3 p=position*(1.+.035*sin(clock*1.5+seed*20.));
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=ratio*(2.5+4.0*seed)*clamp(4.0/-mv.z,.65,1.8);
  vSeed=seed;
  vAlpha=.64+.36*sin(clock*2.+seed*31.);
}`;
function color(token) {return new Color(getComputedStyle(root).getPropertyValue(token).trim());}
function setMode() {
  root.dataset.motion=paused?'paused':'active';
  toggle.hidden=false; toggle.setAttribute('aria-pressed',String(paused));
  toggle.querySelector('[lang=ru]').textContent=paused?'Движение':'Пауза';
  toggle.querySelector('[lang=en]').textContent=paused?'Motion':'Pause';
  if(paused){cancelAnimationFrame(raf);raf=0;last=0;records.forEach(r=>r.el.classList.remove('particle-ready'));if(overlay)overlay.style.display='none';if(neural)neural.domElement.style.display='none';}
  else {if(overlay)overlay.style.display='';if(neural)neural.domElement.style.display='';dirty=true; wake();}
}
function wake(){if(!paused&&!lost&&!document.hidden&&!raf)raf=requestAnimationFrame(frame);}
function fallback(){lost=true;paused=true;setMode();}
function buildRecord(el){
  const rect=el.getBoundingClientRect();
  if(rect.width<2||rect.height<2||getComputedStyle(el).visibility==='hidden')return null;
  const w=Math.ceil(rect.width), h=Math.ceil(rect.height);
  raster.width=w;raster.height=h;
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){
    const parent=node.parentElement, style=getComputedStyle(parent);
    if(!parent.getClientRects().length||style.display==='none')continue;
    ctx.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
    ctx.textBaseline='middle';ctx.fillStyle='#fff';
    const range=document.createRange();
    for(let i=0;i<node.length;i++){
      if(/\s/.test(node.data[i]))continue;
      range.setStart(node,i);range.setEnd(node,i+1);
      const r=range.getBoundingClientRect();
      if(r.width&&r.height)ctx.fillText(node.data[i],r.left-rect.left,r.top-rect.top+r.height*.5);
    }
  }
  const pixels=ctx.getImageData(0,0,w,h).data;
  const size=parseFloat(getComputedStyle(el).fontSize);
  const step=size>=66?2.6:size>=34?2.1:1.55;
  const pos=[],spread=[],seeds=[];
  for(let y=1;y<h;y+=step)for(let x=1;x<w;x+=step){
    if(pixels[(Math.floor(y)*w+Math.floor(x))*4+3]<122)continue;
    let seed=Math.random();
    pos.push(x,-y,0);spread.push(x+(Math.random()-.5)*Math.min(180,w*.7),-y+(Math.random()-.5)*90,(seed-.5)*40);seeds.push(seed);
  }
  if(pos.length<18)return null;
  const geom=new BufferGeometry();
  geom.setAttribute('position',new Float32BufferAttribute(pos,3));
  geom.setAttribute('scatter',new Float32BufferAttribute(spread,3));
  geom.setAttribute('seed',new Float32BufferAttribute(seeds,1));
  const isAccent=el.matches('h1 .ln i,.fact b,.st b,.aw-big b,.foot h2');
  const mat=new ShaderMaterial({vertexShader:targetVertex,fragmentShader:pointFragment,transparent:true,depthTest:false,depthWrite:false,uniforms:{morph:{value:0},clock:{value:0},ratio:{value:renderer.getPixelRatio()},size:{value:step*1.24},mouse:{value:new Vector2(-1e4,-1e4)},tint:{value:color(isAccent?'--ac':'--fg')},secondary:{value:color('--indigo')}}});
  const obj=new Points(geom,mat);obj.frustumCulled=false;obj.visible=false;scene.add(obj);
  return {el,obj,mat,shown:false};
}
function rebuild(){
  for(const r of records){r.el.classList.remove('particle-ready');gsap.killTweensOf(r.mat.uniforms.morph);scene.remove(r.obj);r.obj.geometry.dispose();r.mat.dispose();}
  records=Array.from(document.querySelectorAll(selector),buildRecord).filter(Boolean);
  root.dataset.particleCount=String(records.reduce((sum,r)=>sum+r.obj.geometry.attributes.position.count,0));
  dirty=false;
}
function makeNetwork(){
  netScene=new Scene();netGroup=new Group();netScene.add(netGroup);
  neuralCamera=new PerspectiveCamera(38,1,.1,30);neuralCamera.position.z=5.2;
  const p=[],seed=[],edges=[],list=[];const n=innerWidth<720?150:240;
  for(let i=0;i<n;i++){
    const y=1-2*(i+.5)/n,a=i*2.39996323,r=Math.sqrt(1-y*y),radius=1.15+.18*Math.sin(i*7.7);
    const v=new Vector3(Math.cos(a)*r*radius,y*radius,Math.sin(a)*r*radius);
    list.push(v);p.push(v.x,v.y,v.z);seed.push(Math.random());
  }
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    const d=list[i].distanceTo(list[j]);if(d<.40){edges.push(...list[i].toArray(),...list[j].toArray());}
  }
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(p,3));g.setAttribute('seed',new Float32BufferAttribute(seed,1));
  netPoints=new Points(g,new ShaderMaterial({vertexShader:networkVertex,fragmentShader:pointFragment,transparent:true,depthWrite:false,uniforms:{clock:{value:0},ratio:{value:neural.getPixelRatio()},tint:{value:color('--ac')},secondary:{value:color('--indigo')}}}));
  const lines=new BufferGeometry();lines.setAttribute('position',new Float32BufferAttribute(edges,3));
  const lineObj=new LineSegments(lines,new LineBasicMaterial({color:color('--indigo'),transparent:true,opacity:.32,depthWrite:false}));
  netGroup.add(lineObj,netPoints);
  new MutationObserver(()=>{netPoints.material.uniforms.tint.value=color('--ac');netPoints.material.uniforms.secondary.value=color('--indigo');lineObj.material.color=color('--indigo');}).observe(root,{attributes:true,attributeFilter:['data-theme']});
}
function resize(){
  renderer.setSize(innerWidth,innerHeight,false);
  camera.left=0;camera.right=innerWidth;camera.top=0;camera.bottom=-innerHeight;camera.updateProjectionMatrix();
  const r=stage.getBoundingClientRect();neural.setSize(Math.max(r.width,1),Math.max(r.height,1),false);neuralCamera.aspect=r.width/Math.max(r.height,1);neuralCamera.updateProjectionMatrix();
  dirty=true;wake();
}
function frame(now){
  raf=0;if(paused||lost||document.hidden){last=0;return;}
  if(last && now-last < (innerWidth<720?30:14)){wake();return;}
  const dt=last?Math.min(now-last,50):16;last=now;time+=dt/1000;
  if(dirty)rebuild();
  let visible=0;
  for(const r of records){
    const b=r.el.getBoundingClientRect(), shown=b.width>0&&b.height>0&&b.bottom>0&&b.top<innerHeight;
    r.obj.visible=shown;
    if(!shown)continue;
    visible++;
    r.obj.position.set(b.left,-b.top,0);
    r.mat.uniforms.clock.value=time;r.mat.uniforms.mouse.value.set(pointer.x-b.left,-(pointer.y-b.top));
    if(!r.shown){r.shown=true;r.el.classList.add('particle-ready');gsap.to(r.mat.uniforms.morph,{value:1,duration:1.2,ease:'power3.out'});}
  }
  renderer.render(scene,camera);
  const a=stage.getBoundingClientRect();
  if(a.bottom>0&&a.top<innerHeight){
    tilt.lerp(desired,0.055);netGroup.rotation.y=time*.22+tilt.x*.5;netGroup.rotation.x=.22+tilt.y*.35;
    netPoints.material.uniforms.clock.value=time;neural.render(netScene,neuralCamera);
  }
  if(visible || (a.bottom>0&&a.top<innerHeight))wake();else last=0;
}
async function init(){
  if(!stage||!ctx)return;
  toggle.addEventListener('click',()=>{if(lost)return;paused=!paused;setMode();});
  media.addEventListener('change',e=>{paused=e.matches;setMode();});
  try {
    renderer=new WebGLRenderer({alpha:true,antialias:false,powerPreference:'low-power'});
    neural=new WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  } catch(e){return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));neural.setPixelRatio(Math.min(devicePixelRatio,1.5));
  overlay=renderer.domElement;overlay.className='particle-overlay';overlay.setAttribute('aria-hidden','true');document.body.append(overlay);
  neural.domElement.setAttribute('aria-hidden','true');stage.append(neural.domElement);
  [overlay,neural.domElement].forEach(c=>c.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback();}));
  scene=new Scene();camera=new OrthographicCamera(0,innerWidth,0,-innerHeight,-100,100);camera.position.z=50;
  makeNetwork();
  await document.fonts.ready;
  resize();
  new ResizeObserver(resize).observe(stage);
  addEventListener('resize',resize,{passive:true});
  addEventListener('scroll',wake,{passive:true});
  new MutationObserver(()=>{dirty=true;wake();}).observe(root,{attributes:true,attributeFilter:['lang','data-theme']});
  addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;pointer.set(e.clientX,e.clientY);const b=stage.getBoundingClientRect();desired.set(clamp((e.clientX-b.left)/b.width-.5,-.5,.5),clamp((e.clientY-b.top)/b.height-.5,-.5,.5));},{passive:true});
  document.addEventListener('pointerleave',()=>{pointer.set(-1e4,-1e4);desired.set(0,0);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;last=0;}else wake();});
  setMode();
}
init().catch(fallback);
