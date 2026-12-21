export const CONFIG={desktop:48000,mobile:12000,min:5000,dpr:1.5,morph:1.15,turquoise:'#20E3CF',indigo:'#687DFF',repulsion:85};
const TAU=Math.PI*2;
export function random(seed=12){return()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)/4294967296}}
export function shape(kind,n,w,h,label=''){
 const r=random(), out=new Float32Array(n*3), scale=Math.min(w,h)*.43;
 if(kind==='text'){
 const c=document.createElement('canvas');c.width=Math.max(2,Math.ceil(w));c.height=Math.max(2,Math.ceil(h));const ctx=c.getContext('2d',{willReadFrequently:true});const lines=label.split('\n');let size=Math.min(h/lines.length*.84,w/(Math.max(...lines.map(v=>v.length))*.57));ctx.font='800 '+size+'px system-ui';while(lines.some(t=>ctx.measureText(t).width>w*.98)){size*=.96;ctx.font='800 '+size+'px system-ui';}ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';lines.forEach((v,i)=>ctx.fillText(v,w/2,h/2+(i-(lines.length-1)/2)*size*1.03));const d=ctx.getImageData(0,0,c.width,c.height).data, pts=[];for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4+3]>130)pts.push([x-w/2,h/2-y]);if(pts.length){for(let i=0;i<n;i++){const p=pts[Math.floor(r()*pts.length)];out.set([p[0]+r()*1.5,p[1]+r()*1.5,(r()-.5)*8],i*3)}return out}
 }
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
