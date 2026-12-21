import {Font} from 'three/addons/loaders/FontLoader.js';
import {TextGeometry} from 'three/addons/geometries/TextGeometry.js';
import {MeshSurfaceSampler} from 'three/addons/math/MeshSurfaceSampler.js';
import {Mesh,Vector3} from 'three';
import fontData from './particle-font.json';
export const CONFIG={desktop:9500,mobile:4200,min:1800,dpr:1.35,morph:1.35,turquoise:'#20E3CF',indigo:'#687DFF',spacing:3.8,pointSize:1.65,textPointSize:1.95,textBrightness:1.6,depth:.29,idle:.009,rotationSeconds:30,pointerRadius:32,pointerMax:6.4,pointerMultiplier:2,pointerResponse:7,returnResponse:4,projectionDistance:900};
const font=new Font(fontData);
export function textSurface(label,w,h,{spacing=CONFIG.spacing,full=false,align='left'}={}){
 const lines=label.split('\n').filter(Boolean),geos=lines.map(line=>new TextGeometry(line,{font,size:100,depth:100*CONFIG.depth,curveSegments:5,bevelEnabled:false}));
 const bounds=geos.map(g=>{g.computeBoundingBox();return g.boundingBox});
 const sw=Math.max(...bounds.map(b=>b.max.x-b.min.x)),sh=lines.length*100-20;
 const scale=Math.min(w*.96/Math.max(sw,1),h*.88/Math.max(sh,1));
 const points=[],r=random(91),v=new Vector3(),grid=new Map();let area=0,depth=0;
 geos.forEach((g,i)=>{g.translate(-bounds[i].min.x,-(bounds[i].min.y+bounds[i].max.y)/2,-CONFIG.depth*50);g.scale(scale,scale,scale);
  const x=align==='left'?-w/2:(-sw*scale/2);g.translate(x,(lines.length-1-2*i)*50*scale,0);
  const p=g.attributes.position;let a=0;
  for(let j=0;j<p.count;j+=3){const ax=p.getX(j+1)-p.getX(j),ay=p.getY(j+1)-p.getY(j),az=p.getZ(j+1)-p.getZ(j), bx=p.getX(j+2)-p.getX(j),by=p.getY(j+2)-p.getY(j),bz=p.getZ(j+2)-p.getZ(j);a+=.5*Math.hypot(ay*bz-az*by,az*bx-ax*bz,ax*by-ay*bx);}
  area+=a;depth=CONFIG.depth*100*scale;
  const sampler=new MeshSurfaceSampler(new Mesh(g)).setRandomGenerator(r).build(),n=Math.max(70,Math.min(6500,Math.round(a/(spacing*spacing)*.68)));
  let accepted=0;const gap=spacing*.68;
  for(let k=0;k<n*7&&accepted<n;k++){sampler.sample(v);const ix=Math.floor(v.x/gap),iy=Math.floor(v.y/gap),iz=Math.floor(v.z/gap);let okay=true;for(let dx=-1;dx<=1&&okay;dx++)for(let dy=-1;dy<=1&&okay;dy++)for(let dz=-1;dz<=1&&okay;dz++){const p=grid.get([ix+dx,iy+dy,iz+dz].join(','));if(p&&Math.hypot(v.x-p[0],v.y-p[1],v.z-p[2])<gap)okay=false;}if(okay){const p=[v.x,v.y,v.z];grid.set([ix,iy,iz].join(','),p);points.push(...p);accepted++;}}g.dispose();
 });
 // For a true 360° turn, position all glyphs around their own center.
 if(full){let min=Infinity,max=-Infinity;for(let i=0;i<points.length;i+=3){min=Math.min(min,points[i]);max=Math.max(max,points[i]);}const mid=(min+max)/2;for(let i=0;i<points.length;i+=3)points[i]-=mid;}
 return {positions:new Float32Array(points),depth,area};
}

const TAU=Math.PI*2;
export function random(seed=12){return()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)/4294967296}}
export function shape(kind,n,w,h,label=''){
 const r=random(), out=new Float32Array(n*3), scale=Math.min(w,h)*.43;
 const nodes=Array.from({length:48},(_,i)=>{const a=i*2.399963,z=1-2*(i+.5)/48,rr=Math.sqrt(1-z*z);return[Math.cos(a)*rr,Math.sin(a)*rr,z]});
 for(let i=0;i<n;i++){let x,y,z;const a=r()*TAU,b=r()*TAU,q=r(),u=r()*2-1;
 if(kind==='network'||kind==='agents'){const j=Math.floor(r()*nodes.length),p=nodes[j],k=nodes[(j+1+Math.floor(r()*4))%nodes.length],t=r();const knot=q<.35;[x,y,z]=p.map((v,l)=>knot?v+(r()-.5)*.11:v*(1-t)+k[l]*t);}
 else if(kind==='layers'){const level=Math.floor(r()*6);x=(r()*2-1)*.92;y=(level-2.5)*.29+(r()-.5)*.035;z=(r()*2-1)*.65;}
 else if(kind==='cube'){const v=[u,r()*2-1,r()*2-1];v[Math.floor(r()*3)]=q>.5?1:-1;[x,y,z]=v.map(x=>x*.72);}
 else if(kind==='scan'){x=Math.cos(a)*(.65+.13*Math.cos(b));z=Math.sin(a)*(.65+.13*Math.cos(b));y=Math.sin(b)*.75;}
 else {const rr=Math.sqrt(1-u*u)*(.65+.35*q);x=Math.cos(a)*rr;y=Math.sin(a)*rr;z=u*(.65+.35*q);if(kind==='core'){x*=1.08;z*=1.08}}
 out.set([x*scale,y*scale,z*scale],i*3);
 }return out
}
export function sampleGeometry(geometry,n,w,h){const p=geometry.getAttribute('position'),r=random(),out=new Float32Array(n*3);geometry.computeBoundingBox();const b=geometry.boundingBox,scale=Math.min(w,h)*.8/Math.max(b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z);for(let i=0;i<n;i++){const j=Math.floor(r()*p.count);out.set([(p.getX(j)-(b.min.x+b.max.x)/2)*scale,(p.getY(j)-(b.min.y+b.max.y)/2)*scale,(p.getZ(j)-(b.min.z+b.max.z)/2)*scale],i*3)}return out}
// SVG and image targets: rasterize once, never in the render loop. Supply a
// same-origin decoded HTMLImageElement (SVG, PNG, etc.) to preserve canvas access.
export function sampleImage(image,n,w,h){
 const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);const ctx=c.getContext('2d',{willReadFrequently:true});const s=Math.min(w/image.naturalWidth,h/image.naturalHeight);ctx.drawImage(image,(w-image.naturalWidth*s)/2,(h-image.naturalHeight*s)/2,image.naturalWidth*s,image.naturalHeight*s);const d=ctx.getImageData(0,0,c.width,c.height).data,pts=[];for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4+3]>100)pts.push([x-w/2,h/2-y]);if(!pts.length)return shape('core',n,w,h);const out=new Float32Array(n*3),r=random();for(let i=0;i<n;i++){const p=pts[Math.floor(r()*pts.length)];out.set([p[0],p[1],(r()-.5)*8],i*3)}return out;
}
