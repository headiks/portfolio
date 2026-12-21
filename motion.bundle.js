(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var zh=0,w1=1,kh=2;var A1=1,Vh=2,Nn=3,Qn=0,ze=1,Fn=2,ei=0,Vi=1,C1=2,R1=3,P1=4,Hh=5,xi=100,Gh=101,Wh=102,Xh=103,Yh=104,Zh=200,Jh=201,$h=202,Kh=203,Wa=204,Xa=205,Qh=206,jh=207,tu=208,eu=209,nu=210,iu=211,ru=212,su=213,au=214,qo=0,So=1,bo=2,Hi=3,To=4,Eo=5,wo=6,Ao=7,I1=0,ou=1,lu=2,ni=0,cu=1,hu=2,uu=3,fu=4,du=5,pu=6,mu=7;var D1=300,Zi=301,Ji=302,Co=303,Ro=304,Ys=306,Ya=1e3,gi=1001,Za=1002,_n=1003,gu=1004;var Zs=1005;var Cn=1006,Po=1007;var Si=1008;var On=1009,L1=1010,U1=1011,Or=1012,Io=1013,bi=1014,Bn=1015,Br=1016,Do=1017,Lo=1018,zr=1020,N1=35902,F1=35899,O1=1021,B1=1022,vn=1023,Rr=1026,kr=1027,z1=1028,Uo=1029,k1=1030,No=1031;var Fo=1033,Js=33776,$s=33777,Ks=33778,Qs=33779,Oo=35840,Bo=35841,zo=35842,ko=35843,Vo=36196,Ho=37492,Go=37496,Wo=37808,Xo=37809,Yo=37810,Zo=37811,Jo=37812,$o=37813,Ko=37814,Qo=37815,jo=37816,tl=37817,el=37818,nl=37819,il=37820,rl=37821,sl=36492,al=36494,ol=36495,ll=36283,cl=36284,hl=36285,ul=36286;var xs=2300,Ja=2301,Ga=2302,g1=2400,_1=2401,x1=2402;var _u=3200,xu=3201;var vu=0,yu=1,ii="",rn="srgb",Gi="srgb-linear",vs="linear",te="srgb";var Bi=7680;var v1=519,Mu=512,qu=513,Su=514,V1=515,bu=516,Tu=517,Eu=518,wu=519,y1=35044;var H1="300 es",An=2e3,ys=2001;var jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,$a=180/Math.PI;function Vr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[r&255]+De[r>>8&255]+De[r>>16&255]+De[r>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Wt(r,t,e){return Math.max(t,Math.min(e,r))}function Bf(r,t){return(r%t+t)%t}function Wl(r,t,e){return(1-e)*r+e*t}function hs(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ge(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ft=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[a+0],m=s[a+1],_=s[a+2],g=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=g;return}if(u!==g||l!==f||c!==m||h!==_){let p=1-o,d=l*f+c*m+h*_+u*g,M=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let S=Math.sqrt(v),E=Math.atan2(S,d*M);p=Math.sin(p*E)/S,o=Math.sin(o*E)/S}let x=o*M;if(l=l*p+f*x,c=c*p+m*x,h=h*p+_*x,u=u*p+g*x,p===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],f=s[a+1],m=s[a+2],_=s[a+3];return t[e]=o*_+h*u+l*m-c*f,t[e+1]=l*_+h*f+c*u-o*m,t[e+2]=c*_+h*m+o*f-l*u,t[e+3]=h*_-o*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),f=l(n/2),m=l(i/2),_=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*m*_,this._y=c*m*u-f*h*_,this._z=c*h*_+f*m*u,this._w=c*h*u-f*m*_;break;case"YXZ":this._x=f*h*u+c*m*_,this._y=c*m*u-f*h*_,this._z=c*h*_-f*m*u,this._w=c*h*u+f*m*_;break;case"ZXY":this._x=f*h*u-c*m*_,this._y=c*m*u+f*h*_,this._z=c*h*_+f*m*u,this._w=c*h*u-f*m*_;break;case"ZYX":this._x=f*h*u-c*m*_,this._y=c*m*u+f*h*_,this._z=c*h*_-f*m*u,this._w=c*h*u+f*m*_;break;case"YZX":this._x=f*h*u+c*m*_,this._y=c*m*u+f*h*_,this._z=c*h*_-f*m*u,this._w=c*h*u-f*m*_;break;case"XZY":this._x=f*h*u-c*m*_,this._y=c*m*u-f*h*_,this._z=c*h*_+f*m*u,this._w=c*h*u+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-i)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(s+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(s-c)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-i)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_h.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new L,_h=new ti,Bt=class r{constructor(t,e,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],_=n[8],g=i[0],p=i[3],d=i[6],M=i[1],v=i[4],x=i[7],S=i[2],E=i[5],w=i[8];return s[0]=a*g+o*M+l*S,s[3]=a*p+o*v+l*E,s[6]=a*d+o*x+l*w,s[1]=c*g+h*M+u*S,s[4]=c*p+h*v+u*E,s[7]=c*d+h*x+u*w,s[2]=f*g+m*M+_*S,s[5]=f*p+m*v+_*E,s[8]=f*d+m*x+_*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,m=c*s-a*l,_=e*u+n*f+i*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=f*g,t[4]=(h*e-i*l)*g,t[5]=(i*s-o*e)*g,t[6]=m*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Yl.makeScale(t,e)),this}rotate(t){return this.premultiply(Yl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yl=new Bt;function G1(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ms(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Au(){let r=Ms("canvas");return r.style.display="block",r}var xh={};function Pr(r){r in xh||(xh[r]=!0,console.warn(r))}function Cu(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var vh=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zf(){let r={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===te&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(i.r=Cr(i.r),i.g=Cr(i.g),i.b=Cr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?vs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Gi]:{primaries:t,whitePoint:n,transfer:vs,toXYZ:vh,fromXYZ:yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:te,toXYZ:vh,fromXYZ:yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),r}var Kt=zf();function Kn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Cr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var _r,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_r===void 0&&(_r=Ms("canvas")),_r.width=t.width,_r.height=t.height;let i=_r.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=_r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ms("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Kn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kf=0,Ir=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Zl(i[a].image)):s.push(Zl(i[a]))}else s=Zl(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Zl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ka.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vf=0,Jl=new L,an=class r extends jn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=gi,i=gi,s=Cn,a=Si,o=vn,l=On,c=r.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Vr(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==D1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ya:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ya:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=D1;an.DEFAULT_ANISOTROPY=1;var _e=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],_=l[9],g=l[2],p=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(m+1)/2,S=(d+1)/2,E=(h+f)/4,w=(u+g)/4,C=(_+p)/4;return v>x&&v>S?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=E/n,s=w/n):x>S?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=E/i,s=C/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=w/s,i=C/s),this.set(n,i,s,e),this}let M=Math.sqrt((p-_)*(p-_)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-_)/M,this.y=(u-g)/M,this.z=(f-h)/M,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new an(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qs=class extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(s,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),qa.subVectors(this.max,us),xr.subVectors(t.a,us),vr.subVectors(t.b,us),yr.subVectors(t.c,us),hi.subVectors(vr,xr),ui.subVectors(yr,vr),Ui.subVectors(xr,yr);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ui.z,Ui.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ui.z,0,-Ui.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ui.y,Ui.x,0];return!$l(e,xr,vr,yr,qa)||(e=[1,0,0,0,1,0,0,0,1],!$l(e,xr,vr,yr,qa))?!1:(Sa.crossVectors(hi,ui),e=[Sa.x,Sa.y,Sa.z],$l(e,xr,vr,yr,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new L,new L,new L,new L,new L,new L,new L,new L],Tn=new L,Ma=new vi,xr=new L,vr=new L,yr=new L,hi=new L,ui=new L,Ui=new L,us=new L,qa=new L,Sa=new L,Ni=new L;function $l(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ni.fromArray(r,s);let o=i.x*Math.abs(Ni.x)+i.y*Math.abs(Ni.y)+i.z*Math.abs(Ni.z),l=t.dot(Ni),c=e.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Hf=new vi,fs=new L,Kl=new L,Wi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hf.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);let e=fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(Kl)),this.expandByPoint(fs.copy(t.center).sub(Kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yn=new L,Ql=new L,ba=new L,fi=new L,jl=new L,Ta=new L,t1=new L,Ss=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ql.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(Ql);let s=t.distanceTo(e)*.5,a=-this.direction.dot(ba),o=fi.dot(this.direction),l=-fi.dot(ba),c=fi.lengthSq(),h=Math.abs(1-a*a),u,f,m,_;if(h>0)if(u=a*l-o,f=a*o-l,_=s*h,u>=0)if(f>=-_)if(f<=_){let g=1/h;u*=g,f*=g,m=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ql).addScaledVector(ba,f),m}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),i=Yn.dot(Yn)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,i,s){jl.subVectors(e,t),Ta.subVectors(n,t),t1.crossVectors(jl,Ta);let a=this.direction.dot(t1),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fi.subVectors(this.origin,t);let l=o*this.direction.dot(Ta.crossVectors(fi,Ta));if(l<0)return null;let c=o*this.direction.dot(jl.cross(fi));if(c<0||l+c>a)return null;let h=-o*fi.dot(t1);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class r{constructor(t,e,n,i,s,a,o,l,c,h,u,f,m,_,g,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,f,m,_,g,p)}set(t,e,n,i,s,a,o,l,c,h,u,f,m,_,g,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=_,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Mr.setFromMatrixColumn(t,0).length(),s=1/Mr.setFromMatrixColumn(t,1).length(),a=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=a*h,m=a*u,_=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+_*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,m=l*u,_=c*h,g=c*u;e[0]=f+g*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,m=l*u,_=c*h,g=c*u;e[0]=f-g*o,e[4]=-a*u,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,m=a*u,_=o*h,g=o*u;e[0]=l*h,e[4]=_*c-m,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,m=a*c,_=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=_*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+_,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*l,m=a*c,_=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=a*h,e[9]=m*u-_,e[2]=_*u-m,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gf,t,Wf)}lookAt(t,e,n){let i=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),di.crossVectors(n,en),di.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),di.crossVectors(n,en)),di.normalize(),Ea.crossVectors(en,di),i[0]=di.x,i[4]=Ea.x,i[8]=en.x,i[1]=di.y,i[5]=Ea.y,i[9]=en.y,i[2]=di.z,i[6]=Ea.z,i[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],_=n[2],g=n[6],p=n[10],d=n[14],M=n[3],v=n[7],x=n[11],S=n[15],E=i[0],w=i[4],C=i[8],y=i[12],b=i[1],R=i[5],U=i[9],O=i[13],V=i[2],z=i[6],B=i[10],Y=i[14],k=i[3],at=i[7],dt=i[11],xt=i[15];return s[0]=a*E+o*b+l*V+c*k,s[4]=a*w+o*R+l*z+c*at,s[8]=a*C+o*U+l*B+c*dt,s[12]=a*y+o*O+l*Y+c*xt,s[1]=h*E+u*b+f*V+m*k,s[5]=h*w+u*R+f*z+m*at,s[9]=h*C+u*U+f*B+m*dt,s[13]=h*y+u*O+f*Y+m*xt,s[2]=_*E+g*b+p*V+d*k,s[6]=_*w+g*R+p*z+d*at,s[10]=_*C+g*U+p*B+d*dt,s[14]=_*y+g*O+p*Y+d*xt,s[3]=M*E+v*b+x*V+S*k,s[7]=M*w+v*R+x*z+S*at,s[11]=M*C+v*U+x*B+S*dt,s[15]=M*y+v*O+x*Y+S*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],_=t[3],g=t[7],p=t[11],d=t[15];return _*(+s*l*u-i*c*u-s*o*f+n*c*f+i*o*m-n*l*m)+g*(+e*l*m-e*c*f+s*a*f-i*a*m+i*c*h-s*l*h)+p*(+e*c*u-e*o*m-s*a*u+n*a*m+s*o*h-n*c*h)+d*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],_=t[12],g=t[13],p=t[14],d=t[15],M=u*p*c-g*f*c+g*l*m-o*p*m-u*l*d+o*f*d,v=_*f*c-h*p*c-_*l*m+a*p*m+h*l*d-a*f*d,x=h*g*c-_*u*c+_*o*m-a*g*m-h*o*d+a*u*d,S=_*u*l-h*g*l-_*o*f+a*g*f+h*o*p-a*u*p,E=e*M+n*v+i*x+s*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=M*w,t[1]=(g*f*s-u*p*s-g*i*m+n*p*m+u*i*d-n*f*d)*w,t[2]=(o*p*s-g*l*s+g*i*c-n*p*c-o*i*d+n*l*d)*w,t[3]=(u*l*s-o*f*s-u*i*c+n*f*c+o*i*m-n*l*m)*w,t[4]=v*w,t[5]=(h*p*s-_*f*s+_*i*m-e*p*m-h*i*d+e*f*d)*w,t[6]=(_*l*s-a*p*s-_*i*c+e*p*c+a*i*d-e*l*d)*w,t[7]=(a*f*s-h*l*s+h*i*c-e*f*c-a*i*m+e*l*m)*w,t[8]=x*w,t[9]=(_*u*s-h*g*s-_*n*m+e*g*m+h*n*d-e*u*d)*w,t[10]=(a*g*s-_*o*s+_*n*c-e*g*c-a*n*d+e*o*d)*w,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*m-e*o*m)*w,t[12]=S*w,t[13]=(h*g*i-_*u*i+_*n*f-e*g*f-h*n*p+e*u*p)*w,t[14]=(_*o*i-a*g*i-_*n*l+e*g*l+a*n*p-e*o*p)*w,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,m=s*h,_=s*u,g=a*h,p=a*u,d=o*u,M=l*c,v=l*h,x=l*u,S=n.x,E=n.y,w=n.z;return i[0]=(1-(g+d))*S,i[1]=(m+x)*S,i[2]=(_-v)*S,i[3]=0,i[4]=(m-x)*E,i[5]=(1-(f+d))*E,i[6]=(p+M)*E,i[7]=0,i[8]=(_+v)*w,i[9]=(p-M)*w,i[10]=(1-(f+g))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Mr.set(i[0],i[1],i[2]).length(),a=Mr.set(i[4],i[5],i[6]).length(),o=Mr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],En.copy(this);let c=1/s,h=1/a,u=1/o;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=An,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),m=(n+i)/(n-i),_,g;if(l)_=s/(a-s),g=a*s/(a-s);else if(o===An)_=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===ys)_=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=An,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),m=-(n+i)/(n-i),_,g;if(l)_=1/(a-s),g=a/(a-s);else if(o===An)_=-2/(a-s),g=-(a+s)/(a-s);else if(o===ys)_=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Mr=new L,En=new Me,Gf=new L(0,0,0),Wf=new L(1,1,1),di=new L,Ea=new L,en=new L,Mh=new Me,qh=new ti,Un=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xf=0,Sh=new L,qr=new ti,Zn=new Me,wa=new L,ds=new L,Yf=new L,Zf=new ti,bh=new L(1,0,0),Th=new L(0,1,0),Eh=new L(0,0,1),wh={type:"added"},Jf={type:"removed"},Sr={type:"childadded",child:null},e1={type:"childremoved",child:null},on=class r extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new L,e=new Un,n=new ti,i=new L(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new Bt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(bh,t)}rotateY(t){return this.rotateOnAxis(Th,t)}rotateZ(t){return this.rotateOnAxis(Eh,t)}translateOnAxis(t,e){return Sh.copy(t).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bh,t)}translateY(t){return this.translateOnAxis(Th,t)}translateZ(t){return this.translateOnAxis(Eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(ds,wa,this.up):Zn.lookAt(wa,ds,this.up),this.quaternion.setFromRotationMatrix(Zn),i&&(Zn.extractRotation(i.matrixWorld),qr.setFromRotationMatrix(Zn),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wh),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jf),e1.child=t,this.dispatchEvent(e1),e1.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wh),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,Yf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};on.DEFAULT_UP=new L(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new L,Jn=new L,n1=new L,$n=new L,br=new L,Tr=new L,Ah=new L,i1=new L,r1=new L,s1=new L,a1=new _e,o1=new _e,l1=new _e,Dn=class r{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wn.subVectors(t,e),i.cross(wn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){wn.subVectors(i,e),Jn.subVectors(n,e),n1.subVectors(t,e);let a=wn.dot(wn),o=wn.dot(Jn),l=wn.dot(n1),c=Jn.dot(Jn),h=Jn.dot(n1),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,m=(c*l-o*h)*f,_=(a*h-o*l)*f;return s.set(1-m-_,_,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return a1.setScalar(0),o1.setScalar(0),l1.setScalar(0),a1.fromBufferAttribute(t,e),o1.fromBufferAttribute(t,n),l1.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(a1,s.x),a.addScaledVector(o1,s.y),a.addScaledVector(l1,s.z),a}static isFrontFacing(t,e,n,i){return wn.subVectors(n,e),Jn.subVectors(t,e),wn.cross(Jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),wn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;br.subVectors(i,n),Tr.subVectors(s,n),i1.subVectors(t,n);let l=br.dot(i1),c=Tr.dot(i1);if(l<=0&&c<=0)return e.copy(n);r1.subVectors(t,i);let h=br.dot(r1),u=Tr.dot(r1);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(br,a);s1.subVectors(t,s);let m=br.dot(s1),_=Tr.dot(s1);if(_>=0&&m<=_)return e.copy(s);let g=m*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Tr,o);let p=h*_-m*u;if(p<=0&&u-h>=0&&m-_>=0)return Ah.subVectors(s,i),o=(u-h)/(u-h+(m-_)),e.copy(i).addScaledVector(Ah,o);let d=1/(p+g+f);return a=g*d,o=f*d,e.copy(n).addScaledVector(br,a).addScaledVector(Tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function c1(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Kt.workingColorSpace){if(t=Bf(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=c1(a,s,t+1/3),this.g=c1(a,s,t),this.b=c1(a,s,t-1/3)}return Kt.colorSpaceToWorking(this,i),this}setStyle(t,e=rn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Ru[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Kt.workingToColorSpace(Le.copy(this),t),Math.round(Wt(Le.r*255,0,255))*65536+Math.round(Wt(Le.g*255,0,255))*256+Math.round(Wt(Le.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Le.copy(this),e);let n=Le.r,i=Le.g,s=Le.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=rn){Kt.workingToColorSpace(Le.copy(this),t);let e=Le.r,n=Le.g,i=Le.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Aa);let n=Wl(pi.h,Aa.h,e),i=Wl(pi.s,Aa.s,e),s=Wl(pi.l,Aa.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new Zt;Zt.NAMES=Ru;var $f=0,yi=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Vi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=v1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==v1&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ts=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=I1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new L,Ca=new ft,Kf=0,sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=y1,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ca.fromBufferAttribute(this,e),Ca.applyMatrix3(t),this.setXY(e,Ca.x,Ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==y1&&(t.usage=this.usage),t}};var Es=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ws=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qf=0,gn=new Me,h1=new on,Er=new L,nn=new vi,ps=new vi,Ae=new L,xn=class r extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(G1(t)?ws:Es)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Bt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return h1.lookAt(t),h1.updateMatrix(),this.applyMatrix4(h1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(nn.min,ps.min),nn.expandByPoint(Ae),Ae.addVectors(nn.max,ps.max),nn.expandByPoint(Ae)):(nn.expandByPoint(ps.min),nn.expandByPoint(ps.max))}nn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ae.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ae));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(Er.fromBufferAttribute(t,c),Ae.add(Er)),i=Math.max(i,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;let c=new L,h=new L,u=new L,f=new ft,m=new ft,_=new ft,g=new L,p=new L;function d(C,y,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),f.fromBufferAttribute(s,C),m.fromBufferAttribute(s,y),_.fromBufferAttribute(s,b),h.sub(c),u.sub(c),m.sub(f),_.sub(f);let R=1/(m.x*_.y-_.x*m.y);isFinite(R)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(R),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(R),o[C].add(g),o[y].add(g),o[b].add(g),l[C].add(p),l[y].add(p),l[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,y=M.length;C<y;++C){let b=M[C],R=b.start,U=b.count;for(let O=R,V=R+U;O<V;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new L,x=new L,S=new L,E=new L;function w(C){S.fromBufferAttribute(i,C),E.copy(S);let y=o[C];v.copy(y),v.sub(S.multiplyScalar(S.dot(y))).normalize(),x.crossVectors(E,y);let R=x.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,R)}for(let C=0,y=M.length;C<y;++C){let b=M[C],R=b.start,U=b.count;for(let O=R,V=R+U;O<V;O+=3)w(t.getX(O+0)),w(t.getX(O+1)),w(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let i=new L,s=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,m=t.count;f<m;f+=3){let _=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,_),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),m=0,_=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?m=l[g]*o.data.stride+o.offset:m=l[g]*h;for(let d=0;d<h;d++)f[_++]=c[m++]}return new sn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ch=new Me,Fi=new Ss,Ra=new Wi,Rh=new L,Pa=new L,Ia=new L,Da=new L,u1=new L,La=new L,Ph=new L,Ua=new L,Xe=class extends on{constructor(t=new xn,e=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){La.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(u1.fromBufferAttribute(u,t),a?La.addScaledVector(u1,h):La.addScaledVector(u1.sub(e),h))}e.add(La)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Fi.copy(t.ray).recast(t.near),!(Ra.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Ra,Rh)===null||Fi.origin.distanceToSquared(Rh)>(t.far-t.near)**2))&&(Ch.copy(s).invert(),Fi.copy(t.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){let p=f[_],d=a[p.materialIndex],M=Math.max(p.start,m.start),v=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,S=v;x<S;x+=3){let E=o.getX(x),w=o.getX(x+1),C=o.getX(x+2);i=Na(this,d,t,n,c,h,u,E,w,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){let M=o.getX(p),v=o.getX(p+1),x=o.getX(p+2);i=Na(this,a,t,n,c,h,u,M,v,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){let p=f[_],d=a[p.materialIndex],M=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,S=v;x<S;x+=3){let E=x,w=x+1,C=x+2;i=Na(this,d,t,n,c,h,u,E,w,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let _=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){let M=p,v=p+1,x=p+2;i=Na(this,a,t,n,c,h,u,M,v,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function jf(r,t,e,n,i,s,a,o){let l;if(t.side===ze?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Qn,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:r}}function Na(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Pa),r.getVertexPosition(l,Ia),r.getVertexPosition(c,Da);let h=jf(r,t,e,n,Pa,Ia,Da,Ph);if(h){let u=new L;Dn.getBarycoord(Ph,Pa,Ia,Da,u),i&&(h.uv=Dn.getInterpolatedAttribute(i,o,l,c,u,new ft)),s&&(h.uv1=Dn.getInterpolatedAttribute(s,o,l,c,u,new ft)),a&&(h.normal=Dn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};Dn.getNormal(Pa,Ia,Da,f.normal),h.face=f,h.barycoord=u}return h}var Dr=class r extends xn{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,m=0;_("z","y","x",-1,-1,n,e,t,a,s,0),_("z","y","x",1,-1,n,e,-t,a,s,1),_("x","z","y",1,1,t,n,e,i,a,2),_("x","z","y",1,-1,t,n,-e,i,a,3),_("x","y","z",1,-1,t,e,n,i,s,4),_("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function _(g,p,d,M,v,x,S,E,w,C,y){let b=x/w,R=S/C,U=x/2,O=S/2,V=E/2,z=w+1,B=C+1,Y=0,k=0,at=new L;for(let dt=0;dt<B;dt++){let xt=dt*R-O;for(let It=0;It<z;It++){let Gt=It*b-U;at[g]=Gt*M,at[p]=xt*v,at[d]=V,c.push(at.x,at.y,at.z),at[g]=0,at[p]=0,at[d]=E>0?1:-1,h.push(at.x,at.y,at.z),u.push(It/w),u.push(1-dt/C),Y+=1}}for(let dt=0;dt<C;dt++)for(let xt=0;xt<w;xt++){let It=f+xt+z*dt,Gt=f+xt+z*(dt+1),Ht=f+(xt+1)+z*(dt+1),zt=f+(xt+1)+z*dt;l.push(It,Gt,zt),l.push(Gt,Ht,zt),k+=6}o.addGroup(m,k,y),m+=k,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $i(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ne(r){let t={};for(let e=0;e<r.length;e++){let n=$i(r[e]);for(let i in n)t[i]=n[i]}return t}function td(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function W1(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Pu={clone:$i,merge:Ne},ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},As=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new L,Ih=new ft,Dh=new ft,Ue=class extends As{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Ih,Dh),e.subVectors(Dh,Ih)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wr=-90,Ar=1,to=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ue(wr,Ar,t,e);i.layers=this.layers,this.add(i);let s=new Ue(wr,Ar,t,e);s.layers=this.layers,this.add(s);let a=new Ue(wr,Ar,t,e);a.layers=this.layers,this.add(a);let o=new Ue(wr,Ar,t,e);o.layers=this.layers,this.add(o);let l=new Ue(wr,Ar,t,e);l.layers=this.layers,this.add(l);let c=new Ue(wr,Ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Cs=class extends an{constructor(t=[],e=Zi,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},eo=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Cs(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Dr(5,5,5),s=new ln({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:ei});s.uniforms.tEquirect.value=e;let a=new Xe(i,s),o=e.minFilter;return e.minFilter===Si&&(e.minFilter=Cn),new to(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}},zi=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},id={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),d=this._getHandJoint(c,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(id)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Rs=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var f1=new L,rd=new L,sd=new Bt,In=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=f1.subVectors(n,e).cross(rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(f1),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sd.getNormalMatrix(t),i=this.coplanarPoint(f1).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new Wi,ad=new ft(.5,.5),Fa=new L,Ps=class{constructor(t=new In,e=new In,n=new In,i=new In,s=new In,a=new In){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],m=s[7],_=s[8],g=s[9],p=s[10],d=s[11],M=s[12],v=s[13],x=s[14],S=s[15];if(i[0].setComponents(c-a,m-h,d-_,S-M).normalize(),i[1].setComponents(c+a,m+h,d+_,S+M).normalize(),i[2].setComponents(c+o,m+u,d+g,S+v).normalize(),i[3].setComponents(c-o,m-u,d-g,S-v).normalize(),n)i[4].setComponents(l,f,p,x).normalize(),i[5].setComponents(c-l,m-f,d-p,S-x).normalize();else if(i[4].setComponents(c-l,m-f,d-p,S-x).normalize(),e===An)i[5].setComponents(c+l,m+f,d+p,S+x).normalize();else if(e===ys)i[5].setComponents(l,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);let e=ad.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Fa.x=i.normal.x>0?t.max.x:t.min.x,Fa.y=i.normal.y>0?t.max.y:t.min.y,Fa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var no=class extends yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lh=new Me,M1=new Ss,Oa=new Wi,Ba=new L,Is=class extends on{constructor(t=new xn,e=new no){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(i),Oa.radius+=s,t.ray.intersectsSphere(Oa)===!1)return;Lh.copy(i).invert(),M1.copy(t.ray).applyMatrix4(Lh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=f,g=m;_<g;_++){let p=c.getX(_);Ba.fromBufferAttribute(u,p),Uh(Ba,p,l,i,t,e,this)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,g=m;_<g;_++)Ba.fromBufferAttribute(u,_),Uh(Ba,_,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Uh(r,t,e,n,i,s,a){let o=M1.distanceSqToPoint(r);if(o<e){let l=new L;M1.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ds=class extends an{constructor(t,e,n=bi,i,s,a,o=_n,l=_n,c,h=Rr,u=1){if(h!==Rr&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ls=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let h=n[i],f=n[i+1]-h,m=(a-h)/f;return(i+m)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new ft:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],s=[],a=[],o=new L,l=new Me;for(let m=0;m<=t;m++){let _=m/t;i[m]=this.getTangentAt(_,new L)}s[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(i[m-1],i[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Wt(i[m-1].dot(i[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(i[m],s[m])}if(e===!0){let m=Math.acos(Wt(s[0].dot(s[t]),-1,1));m/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(m=-m);for(let _=1;_<=t;_++)s[_].applyMatrix4(l.makeRotationAxis(i[_],m*_)),a[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ur=class extends cn{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ft){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*u+this.aX,c=f*u+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},io=class extends Ur{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function X1(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,m*=h,i(a,o,f,m)},calc:function(s){let a=s*s,o=a*s;return r+t*s+e*a+n*o}}}var za=new L,d1=new X1,p1=new X1,m1=new X1,ro=class extends cn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(za.subVectors(i[0],i[1]).add(i[0]),c=za);let u=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(za.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);g<1e-4&&(g=1),_<1e-4&&(_=g),p<1e-4&&(p=g),d1.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,g,p),p1.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,g,p),m1.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,g,p)}else this.curveType==="catmullrom"&&(d1.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),p1.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),m1.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(d1.calc(l),p1.calc(l),m1.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nh(r,t,e,n,i){let s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function od(r,t){let e=1-r;return e*e*t}function ld(r,t){return 2*(1-r)*r*t}function cd(r,t){return r*r*t}function gs(r,t,e,n){return od(r,t)+ld(r,e)+cd(r,n)}function hd(r,t){let e=1-r;return e*e*e*t}function ud(r,t){let e=1-r;return 3*e*e*r*t}function fd(r,t){return 3*(1-r)*r*r*t}function dd(r,t){return r*r*r*t}function _s(r,t,e,n,i){return hd(r,t)+ud(r,e)+fd(r,n)+dd(r,i)}var Us=class extends cn{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_s(t,i.x,s.x,a.x,o.x),_s(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends cn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_s(t,i.x,s.x,a.x,o.x),_s(t,i.y,s.y,a.y,o.y),_s(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ns=class extends cn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends cn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fs=class extends cn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(gs(t,i.x,s.x,a.x),gs(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends cn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(gs(t,i.x,s.x,a.x),gs(t,i.y,s.y,a.y),gs(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Os=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Nh(o,l.x,c.x,h.x,u.x),Nh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ft().fromArray(i))}return this}},q1=Object.freeze({__proto__:null,ArcCurve:io,CatmullRomCurve3:ro,CubicBezierCurve:Us,CubicBezierCurve3:so,EllipseCurve:Ur,LineCurve:Ns,LineCurve3:ao,QuadraticBezierCurve:Fs,QuadraticBezierCurve3:oo,SplineCurve:Os}),lo=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new q1[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new q1[i.type]().fromJSON(i))}return this}},Nr=class extends lo{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ns(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Fs(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){let o=new Us(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Os(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){let c=new Ur(t,e,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ki=class extends Nr{constructor(t){super(t),this.uuid=Vr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Nr().fromJSON(i))}return this}};function pd(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Iu(r,0,i,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=vd(r,t,s,e)),r.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let m=r[f],_=r[f+1];m<o&&(o=m),_<l&&(l=_),m>h&&(h=m),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Bs(s,a,e,o,l,c,0),a}function Iu(r,t,e,n,i){let s;if(i===Rd(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=Fh(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Fh(a/n|0,r[a],r[a+1],s);return s&&Fr(s,s.next)&&(ks(s),s=s.next),s}function Xi(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Fr(e,e.next)||fe(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Bs(r,t,e,n,i,s,a){if(!r)return;!a&&s&&bd(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?gd(r,n,i,s):md(r)){t.push(l.i,r.i,c.i),ks(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=_d(Xi(r),t),Bs(r,t,e,n,i,s,2)):a===2&&xd(r,t,e,n,i,s):Bs(Xi(r),t,e,n,i,s,1);break}}}function md(r){let t=r.prev,e=r,n=r.next;if(fe(t,e,n)>=0)return!1;let i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),f=Math.max(i,s,a),m=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=m&&ms(i,o,s,l,a,c,_.x,_.y)&&fe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function gd(r,t,e,n){let i=r.prev,s=r,a=r.next;if(fe(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,f=a.y,m=Math.min(o,l,c),_=Math.min(h,u,f),g=Math.max(o,l,c),p=Math.max(h,u,f),d=S1(m,_,t,e,n),M=S1(g,p,t,e,n),v=r.prevZ,x=r.nextZ;for(;v&&v.z>=d&&x&&x.z<=M;){if(v.x>=m&&v.x<=g&&v.y>=_&&v.y<=p&&v!==i&&v!==a&&ms(o,h,l,u,c,f,v.x,v.y)&&fe(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=m&&x.x<=g&&x.y>=_&&x.y<=p&&x!==i&&x!==a&&ms(o,h,l,u,c,f,x.x,x.y)&&fe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=d;){if(v.x>=m&&v.x<=g&&v.y>=_&&v.y<=p&&v!==i&&v!==a&&ms(o,h,l,u,c,f,v.x,v.y)&&fe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=m&&x.x<=g&&x.y>=_&&x.y<=p&&x!==i&&x!==a&&ms(o,h,l,u,c,f,x.x,x.y)&&fe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function _d(r,t){let e=r;do{let n=e.prev,i=e.next.next;!Fr(n,i)&&Lu(n,e,e.next,i)&&zs(n,i)&&zs(i,n)&&(t.push(n.i,e.i,i.i),ks(e),ks(e.next),e=r=i),e=e.next}while(e!==r);return Xi(e)}function xd(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wd(a,o)){let l=Uu(a,o);a=Xi(a,a.next),l=Xi(l,l.next),Bs(a,t,e,n,i,s,0),Bs(l,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function vd(r,t,e,n){let i=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:r.length,c=Iu(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ed(c))}i.sort(yd);for(let s=0;s<i.length;s++)e=Md(i[s],e);return e}function yd(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Md(r,t){let e=qd(r,t);if(!e)return t;let n=Uu(e,r);return Xi(n,n.next),Xi(e,e.next)}function qd(r,t){let e=t,n=r.x,i=r.y,s=-1/0,a;if(Fr(r,e))return e;do{if(Fr(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Du(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);zs(e,r)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Sd(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Sd(r,t){return fe(r.prev,r,t.prev)<0&&fe(t.next,r,r.next)<0}function bd(r,t,e,n){let i=r;do i.z===0&&(i.z=S1(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Td(i)}function Td(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return r}function S1(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Ed(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Du(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function ms(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&Du(r,t,e,n,i,s,a,o)}function wd(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Ad(r,t)&&(zs(r,t)&&zs(t,r)&&Cd(r,t)&&(fe(r.prev,r,t.prev)||fe(r,t.prev,t))||Fr(r,t)&&fe(r.prev,r,r.next)>0&&fe(t.prev,t,t.next)>0)}function fe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Fr(r,t){return r.x===t.x&&r.y===t.y}function Lu(r,t,e,n){let i=Va(fe(r,t,e)),s=Va(fe(r,t,n)),a=Va(fe(e,n,r)),o=Va(fe(e,n,t));return!!(i!==s&&a!==o||i===0&&ka(r,e,t)||s===0&&ka(r,n,t)||a===0&&ka(e,r,n)||o===0&&ka(e,t,n))}function ka(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Va(r){return r>0?1:r<0?-1:0}function Ad(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Lu(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function zs(r,t){return fe(r.prev,r,r.next)<0?fe(r,t,r.next)>=0&&fe(r,r.prev,t)>=0:fe(r,t,r.prev)<0||fe(r,r.next,t)<0}function Cd(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Uu(r,t){let e=b1(r.i,r.x,r.y),n=b1(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Fh(r,t,e,n){let i=b1(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ks(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function b1(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rd(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var T1=class{static triangulate(t,e,n=2){return pd(t,e,n)}},_i=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Oh(t),Bh(n,t);let a=t.length;e.forEach(Oh);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Bh(n,e[l]);let o=T1.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Oh(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Bh(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Vs=class r extends xn{constructor(t=new ki([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new We(i,3)),this.setAttribute("uv",new We(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:m-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Pd,v,x=!1,S,E,w,C;d&&(v=d.getSpacedPoints(h),x=!0,f=!1,S=d.computeFrenetFrames(h,!1),E=new L,w=new L,C=new L),f||(p=0,m=0,_=0,g=0);let y=o.extractPoints(c),b=y.shape,R=y.holes;if(!_i.isClockWise(b)){b=b.reverse();for(let tt=0,K=R.length;tt<K;tt++){let $=R[tt];_i.isClockWise($)&&(R[tt]=$.reverse())}}function O(tt){let $=10000000000000001e-36,J=tt[0];for(let ct=1;ct<=tt.length;ct++){let nt=ct%tt.length,ht=tt[nt],Ft=ht.x-J.x,Nt=ht.y-J.y,A=Ft*Ft+Nt*Nt,q=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(J.x),Math.abs(J.y)),F=$*q*q;if(A<=F){tt.splice(nt,1),ct--;continue}J=ht}}O(b),R.forEach(O);let V=R.length,z=b;for(let tt=0;tt<V;tt++){let K=R[tt];b=b.concat(K)}function B(tt,K,$){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(K,$)}let Y=b.length;function k(tt,K,$){let J,ct,nt,ht=tt.x-K.x,Ft=tt.y-K.y,Nt=$.x-tt.x,A=$.y-tt.y,q=ht*ht+Ft*Ft,F=ht*A-Ft*Nt;if(Math.abs(F)>Number.EPSILON){let W=Math.sqrt(q),j=Math.sqrt(Nt*Nt+A*A),X=K.x-Ft/W,wt=K.y+ht/W,lt=$.x-A/j,bt=$.y+Nt/j,Tt=((lt-X)*A-(bt-wt)*Nt)/(ht*A-Ft*Nt);J=X+ht*Tt-tt.x,ct=wt+Ft*Tt-tt.y;let it=J*J+ct*ct;if(it<=2)return new ft(J,ct);nt=Math.sqrt(it/2)}else{let W=!1;ht>Number.EPSILON?Nt>Number.EPSILON&&(W=!0):ht<-Number.EPSILON?Nt<-Number.EPSILON&&(W=!0):Math.sign(Ft)===Math.sign(A)&&(W=!0),W?(J=-Ft,ct=ht,nt=Math.sqrt(q)):(J=ht,ct=Ft,nt=Math.sqrt(q/2))}return new ft(J/nt,ct/nt)}let at=[];for(let tt=0,K=z.length,$=K-1,J=tt+1;tt<K;tt++,$++,J++)$===K&&($=0),J===K&&(J=0),at[tt]=k(z[tt],z[$],z[J]);let dt=[],xt,It=at.concat();for(let tt=0,K=V;tt<K;tt++){let $=R[tt];xt=[];for(let J=0,ct=$.length,nt=ct-1,ht=J+1;J<ct;J++,nt++,ht++)nt===ct&&(nt=0),ht===ct&&(ht=0),xt[J]=k($[J],$[nt],$[ht]);dt.push(xt),It=It.concat(xt)}let Gt;if(p===0)Gt=_i.triangulateShape(z,R);else{let tt=[],K=[];for(let $=0;$<p;$++){let J=$/p,ct=m*Math.cos(J*Math.PI/2),nt=_*Math.sin(J*Math.PI/2)+g;for(let ht=0,Ft=z.length;ht<Ft;ht++){let Nt=B(z[ht],at[ht],nt);Ct(Nt.x,Nt.y,-ct),J===0&&tt.push(Nt)}for(let ht=0,Ft=V;ht<Ft;ht++){let Nt=R[ht];xt=dt[ht];let A=[];for(let q=0,F=Nt.length;q<F;q++){let W=B(Nt[q],xt[q],nt);Ct(W.x,W.y,-ct),J===0&&A.push(W)}J===0&&K.push(A)}}Gt=_i.triangulateShape(tt,K)}let Ht=Gt.length,zt=_+g;for(let tt=0;tt<Y;tt++){let K=f?B(b[tt],It[tt],zt):b[tt];x?(w.copy(S.normals[0]).multiplyScalar(K.x),E.copy(S.binormals[0]).multiplyScalar(K.y),C.copy(v[0]).add(w).add(E),Ct(C.x,C.y,C.z)):Ct(K.x,K.y,0)}for(let tt=1;tt<=h;tt++)for(let K=0;K<Y;K++){let $=f?B(b[K],It[K],zt):b[K];x?(w.copy(S.normals[tt]).multiplyScalar($.x),E.copy(S.binormals[tt]).multiplyScalar($.y),C.copy(v[tt]).add(w).add(E),Ct(C.x,C.y,C.z)):Ct($.x,$.y,u/h*tt)}for(let tt=p-1;tt>=0;tt--){let K=tt/p,$=m*Math.cos(K*Math.PI/2),J=_*Math.sin(K*Math.PI/2)+g;for(let ct=0,nt=z.length;ct<nt;ct++){let ht=B(z[ct],at[ct],J);Ct(ht.x,ht.y,u+$)}for(let ct=0,nt=R.length;ct<nt;ct++){let ht=R[ct];xt=dt[ct];for(let Ft=0,Nt=ht.length;Ft<Nt;Ft++){let A=B(ht[Ft],xt[Ft],J);x?Ct(A.x,A.y+v[h-1].y,v[h-1].x+$):Ct(A.x,A.y,u+$)}}}Z(),et();function Z(){let tt=i.length/3;if(f){let K=0,$=Y*K;for(let J=0;J<Ht;J++){let ct=Gt[J];St(ct[2]+$,ct[1]+$,ct[0]+$)}K=h+p*2,$=Y*K;for(let J=0;J<Ht;J++){let ct=Gt[J];St(ct[0]+$,ct[1]+$,ct[2]+$)}}else{for(let K=0;K<Ht;K++){let $=Gt[K];St($[2],$[1],$[0])}for(let K=0;K<Ht;K++){let $=Gt[K];St($[0]+Y*h,$[1]+Y*h,$[2]+Y*h)}}n.addGroup(tt,i.length/3-tt,0)}function et(){let tt=i.length/3,K=0;yt(z,K),K+=z.length;for(let $=0,J=R.length;$<J;$++){let ct=R[$];yt(ct,K),K+=ct.length}n.addGroup(tt,i.length/3-tt,1)}function yt(tt,K){let $=tt.length;for(;--$>=0;){let J=$,ct=$-1;ct<0&&(ct=tt.length-1);for(let nt=0,ht=h+p*2;nt<ht;nt++){let Ft=Y*nt,Nt=Y*(nt+1),A=K+J+Ft,q=K+ct+Ft,F=K+ct+Nt,W=K+J+Nt;Xt(A,q,F,W)}}}function Ct(tt,K,$){l.push(tt),l.push(K),l.push($)}function St(tt,K,$){se(tt),se(K),se($);let J=i.length/3,ct=M.generateTopUV(n,i,J-3,J-2,J-1);P(ct[0]),P(ct[1]),P(ct[2])}function Xt(tt,K,$,J){se(tt),se(K),se(J),se(K),se($),se(J);let ct=i.length/3,nt=M.generateSideWallUV(n,i,ct-6,ct-3,ct-2,ct-1);P(nt[0]),P(nt[1]),P(nt[3]),P(nt[1]),P(nt[2]),P(nt[3])}function se(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function P(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Id(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new q1[i.type]().fromJSON(i)),new r(n,t.options)}},Pd={generateTopUV:function(r,t,e,n,i){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ft(s,a),new ft(o,l),new ft(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],m=t[i*3+1],_=t[i*3+2],g=t[s*3],p=t[s*3+1],d=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ft(a,1-l),new ft(c,1-u),new ft(f,1-_),new ft(g,1-d)]:[new ft(o,1-l),new ft(h,1-u),new ft(m,1-_),new ft(p,1-d)]}};function Id(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hs=class r extends xn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,m=[],_=[],g=[],p=[];for(let d=0;d<h;d++){let M=d*f-a;for(let v=0;v<c;v++){let x=v*u-s;_.push(x,-M,0),g.push(0,0,1),p.push(v/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let v=M+c*d,x=M+c*(d+1),S=M+1+c*(d+1),E=M+1+c*d;m.push(v,x,E),m.push(x,S,E)}this.setIndex(m),this.setAttribute("position",new We(_,3)),this.setAttribute("normal",new We(g,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var co=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ho=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ha(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Dd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Yi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uo=class extends Yi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:g1,endingEnd:g1}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case _1:s=t,o=2*e-n;break;case x1:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _1:a=t,l=2*n-e;break;case x1:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(n-e)/(i-e),g=_*_,p=g*_,d=-f*p+2*f*g-f*_,M=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*_+1,v=(-1-m)*p+(1.5+m)*g+.5*_,x=m*p-m*g;for(let S=0;S!==o;++S)s[S]=d*a[h+S]+M*a[c+S]+v*a[l+S]+x*a[u+S];return s}},fo=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},po=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ha(e,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ha(t.times,Array),values:Ha(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xs:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case Ga:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Dd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ga,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,m=u+n;for(let _=0;_!==n;++_){let g=e[u+_];if(g!==e[f+_]||g!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[u+m]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Ja;var Mi=class extends hn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=xs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};mo.prototype.ValueTypeName="color";var go=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};go.prototype.ValueTypeName="number";var _o=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)ti.slerpFlat(s,0,a,c-o,a,c,l);return s}},Gs=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}};Gs.prototype.ValueTypeName="quaternion";Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends hn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=xs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};xo.prototype.ValueTypeName="vector";var vo=class{constructor(t,e,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],_=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Nu=new vo,Ws=class{constructor(t){this.manager=t!==void 0?t:Nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var yo=class extends As{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Mo=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Y1="\\[\\]\\.:\\/",Ld=new RegExp("["+Y1+"]","g"),Z1="[^"+Y1+"]",Ud="[^"+Y1.replace("\\.","")+"]",Nd=/((?:WC+[\/:])*)/.source.replace("WC",Z1),Fd=/(WCOD+)?/.source.replace("WCOD",Ud),Od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Z1),Bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Z1),zd=new RegExp("^"+Nd+Fd+Od+Bd+"$"),kd=["material","materials","bones","map"],E1=class{constructor(t,e,n){let i=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ld,"")}static parseTrackName(t){let e=zd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);kd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=E1;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x8=new Float32Array(1);var Xs=class{constructor(){this.type="ShapePath",this.color=new Zt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Nr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,s,a){return this.currentPath.bezierCurveTo(t,e,n,i,s,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(d){let M=[];for(let v=0,x=d.length;v<x;v++){let S=d[v],E=new ki;E.curves=S.curves,M.push(E)}return M}function n(d,M){let v=M.length,x=!1;for(let S=v-1,E=0;E<v;S=E++){let w=M[S],C=M[E],y=C.x-w.x,b=C.y-w.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(w=M[E],y=-y,C=M[S],b=-b),d.y<w.y||d.y>C.y)continue;if(d.y===w.y){if(d.x===w.x)return!0}else{let R=b*(d.x-w.x)-y*(d.y-w.y);if(R===0)return!0;if(R<0)continue;x=!x}}else{if(d.y!==w.y)continue;if(C.x<=d.x&&d.x<=w.x||w.x<=d.x&&d.x<=C.x)return!0}}return x}let i=_i.isClockWise,s=this.subPaths;if(s.length===0)return[];let a,o,l,c=[];if(s.length===1)return o=s[0],l=new ki,l.curves=o.curves,c.push(l),c;let h=!i(s[0].getPoints());h=t?!h:h;let u=[],f=[],m=[],_=0,g;f[_]=void 0,m[_]=[];for(let d=0,M=s.length;d<M;d++)o=s[d],g=o.getPoints(),a=i(g),a=t?!a:a,a?(!h&&f[_]&&_++,f[_]={s:new ki,p:g},f[_].s.curves=o.curves,h&&_++,m[_]=[]):m[_].push({h:o,p:g[0]});if(!f[0])return e(s);if(f.length>1){let d=!1,M=0;for(let v=0,x=f.length;v<x;v++)u[v]=[];for(let v=0,x=f.length;v<x;v++){let S=m[v];for(let E=0;E<S.length;E++){let w=S[E],C=!0;for(let y=0;y<f.length;y++)n(w.p,f[y].p)&&(v!==y&&M++,C?(C=!1,u[y].push(w)):d=!0);C&&u[v].push(w)}}M>0&&d===!1&&(m=u)}let p;for(let d=0,M=f.length;d<M;d++){l=f[d].s,c.push(l),p=m[d];for(let v=0,x=p.length;v<x;v++)l.holes.push(p[v].h)}return c}};function J1(r,t,e,n){let i=Vd(n);switch(e){case O1:return r*t;case z1:return r*t/i.components*i.byteLength;case Uo:return r*t/i.components*i.byteLength;case k1:return r*t*2/i.components*i.byteLength;case No:return r*t*2/i.components*i.byteLength;case B1:return r*t*3/i.components*i.byteLength;case vn:return r*t*4/i.components*i.byteLength;case Fo:return r*t*4/i.components*i.byteLength;case Js:case $s:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ks:case Qs:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Bo:case ko:return Math.max(r,16)*Math.max(t,8)/4;case Oo:case zo:return Math.max(r,8)*Math.max(t,8)/2;case Vo:case Ho:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Go:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case $o:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case jo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case tl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case el:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case il:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case sl:case al:case ol:return Math.ceil(r/4)*Math.ceil(t/4)*16;case ll:case cl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case hl:case ul:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vd(r){switch(r){case On:case L1:return{byteLength:1,components:1};case Or:case U1:case Br:return{byteLength:2,components:1};case Do:case Lo:return{byteLength:2,components:4};case bi:case Io:case Bn:return{byteLength:4,components:1};case N1:case F1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function a0(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Wd(r){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=r.HALF_FLOAT:m=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=r.SHORT;else if(c instanceof Uint32Array)m=r.UNSIGNED_INT;else if(c instanceof Int32Array)m=r.INT;else if(c instanceof Int8Array)m=r.BYTE;else if(c instanceof Uint8Array)m=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<u.length;m++){let _=u[f],g=u[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,_=u.length;m<_;m++){let g=u[m];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ap=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,_p=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Op=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,e2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,l2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,h2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,u2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,m2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,M2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,A2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,C2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,R2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,P2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,D2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,U2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,B2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,z2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,k2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,V2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,G2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Q2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,j2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,tm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,am=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,om=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_m=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ym=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Sm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vt={alphahash_fragment:Xd,alphahash_pars_fragment:Yd,alphamap_fragment:Zd,alphamap_pars_fragment:Jd,alphatest_fragment:$d,alphatest_pars_fragment:Kd,aomap_fragment:Qd,aomap_pars_fragment:jd,batching_pars_vertex:tp,batching_vertex:ep,begin_vertex:np,beginnormal_vertex:ip,bsdfs:rp,iridescence_fragment:sp,bumpmap_pars_fragment:ap,clipping_planes_fragment:op,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:cp,clipping_planes_vertex:hp,color_fragment:up,color_pars_fragment:fp,color_pars_vertex:dp,color_vertex:pp,common:mp,cube_uv_reflection_fragment:gp,defaultnormal_vertex:_p,displacementmap_pars_vertex:xp,displacementmap_vertex:vp,emissivemap_fragment:yp,emissivemap_pars_fragment:Mp,colorspace_fragment:qp,colorspace_pars_fragment:Sp,envmap_fragment:bp,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Ep,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Op,envmap_vertex:Ap,fog_vertex:Cp,fog_pars_vertex:Rp,fog_fragment:Pp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Lp,lights_lambert_fragment:Up,lights_lambert_pars_fragment:Np,lights_pars_begin:Fp,lights_toon_fragment:Bp,lights_toon_pars_fragment:zp,lights_phong_fragment:kp,lights_phong_pars_fragment:Vp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Gp,lights_fragment_begin:Wp,lights_fragment_maps:Xp,lights_fragment_end:Yp,logdepthbuf_fragment:Zp,logdepthbuf_pars_fragment:Jp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Kp,map_fragment:Qp,map_pars_fragment:jp,map_particle_fragment:t2,map_particle_pars_fragment:e2,metalnessmap_fragment:n2,metalnessmap_pars_fragment:i2,morphinstance_vertex:r2,morphcolor_vertex:s2,morphnormal_vertex:a2,morphtarget_pars_vertex:o2,morphtarget_vertex:l2,normal_fragment_begin:c2,normal_fragment_maps:h2,normal_pars_fragment:u2,normal_pars_vertex:f2,normal_vertex:d2,normalmap_pars_fragment:p2,clearcoat_normal_fragment_begin:m2,clearcoat_normal_fragment_maps:g2,clearcoat_pars_fragment:_2,iridescence_pars_fragment:x2,opaque_fragment:v2,packing:y2,premultiplied_alpha_fragment:M2,project_vertex:q2,dithering_fragment:S2,dithering_pars_fragment:b2,roughnessmap_fragment:T2,roughnessmap_pars_fragment:E2,shadowmap_pars_fragment:w2,shadowmap_pars_vertex:A2,shadowmap_vertex:C2,shadowmask_pars_fragment:R2,skinbase_vertex:P2,skinning_pars_vertex:I2,skinning_vertex:D2,skinnormal_vertex:L2,specularmap_fragment:U2,specularmap_pars_fragment:N2,tonemapping_fragment:F2,tonemapping_pars_fragment:O2,transmission_fragment:B2,transmission_pars_fragment:z2,uv_pars_fragment:k2,uv_pars_vertex:V2,uv_vertex:H2,worldpos_vertex:G2,background_vert:W2,background_frag:X2,backgroundCube_vert:Y2,backgroundCube_frag:Z2,cube_vert:J2,cube_frag:$2,depth_vert:K2,depth_frag:Q2,distanceRGBA_vert:j2,distanceRGBA_frag:tm,equirect_vert:em,equirect_frag:nm,linedashed_vert:im,linedashed_frag:rm,meshbasic_vert:sm,meshbasic_frag:am,meshlambert_vert:om,meshlambert_frag:lm,meshmatcap_vert:cm,meshmatcap_frag:hm,meshnormal_vert:um,meshnormal_frag:fm,meshphong_vert:dm,meshphong_frag:pm,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:_m,meshtoon_frag:xm,points_vert:vm,points_frag:ym,shadow_vert:Mm,shadow_frag:qm,sprite_vert:Sm,sprite_frag:bm},pt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},zn={basic:{uniforms:Ne([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ne([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ne([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ne([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ne([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ne([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ne([pt.points,pt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ne([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ne([pt.common,pt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ne([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ne([pt.sprite,pt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Ne([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Ne([pt.lights,pt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};zn.physical={uniforms:Ne([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var fl={r:0,b:0,g:0},Ki=new Un,Tm=new Me;function Em(r,t,e,n,i,s,a){let o=new Zt(0),l=s===!0?0:1,c,h,u=null,f=0,m=null;function _(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function g(v){let x=!1,S=_(v);S===null?d(o,l):S&&S.isColor&&(d(S,1),x=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(v,x){let S=_(x);S&&(S.isCubeTexture||S.mapping===Ys)?(h===void 0&&(h=new Xe(new Dr(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:$i(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ki.copy(x.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(Ki)),h.material.toneMapped=Kt.getTransfer(S.colorSpace)!==te,(u!==S||f!==S.version||m!==r.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,m=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Xe(new Hs(2,2),new ln({name:"BackgroundMaterial",uniforms:$i(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(S.colorSpace)!==te,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||m!==r.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,m=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,x){v.getRGB(fl,W1(r)),n.buffers.color.setClear(fl.r,fl.g,fl.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),l=x,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(o,l)},render:g,addToRenderList:p,dispose:M}}function wm(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,a=!1;function o(b,R,U,O,V){let z=!1,B=u(O,U,R);s!==B&&(s=B,c(s.object)),z=m(b,O,U,V),z&&_(b,O,U,V),V!==null&&t.update(V,r.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(b,R,U,O),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return r.createVertexArray()}function c(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function u(b,R,U){let O=U.wireframe===!0,V=n[b.id];V===void 0&&(V={},n[b.id]=V);let z=V[R.id];z===void 0&&(z={},V[R.id]=z);let B=z[O];return B===void 0&&(B=f(l()),z[O]=B),B}function f(b){let R=[],U=[],O=[];for(let V=0;V<e;V++)R[V]=0,U[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:O,object:b,attributes:{},index:null}}function m(b,R,U,O){let V=s.attributes,z=R.attributes,B=0,Y=U.getAttributes();for(let k in Y)if(Y[k].location>=0){let dt=V[k],xt=z[k];if(xt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor)),dt===void 0||dt.attribute!==xt||xt&&dt.data!==xt.data)return!0;B++}return s.attributesNum!==B||s.index!==O}function _(b,R,U,O){let V={},z=R.attributes,B=0,Y=U.getAttributes();for(let k in Y)if(Y[k].location>=0){let dt=z[k];dt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor));let xt={};xt.attribute=dt,dt&&dt.data&&(xt.data=dt.data),V[k]=xt,B++}s.attributes=V,s.attributesNum=B,s.index=O}function g(){let b=s.newAttributes;for(let R=0,U=b.length;R<U;R++)b[R]=0}function p(b){d(b,0)}function d(b,R){let U=s.newAttributes,O=s.enabledAttributes,V=s.attributeDivisors;U[b]=1,O[b]===0&&(r.enableVertexAttribArray(b),O[b]=1),V[b]!==R&&(r.vertexAttribDivisor(b,R),V[b]=R)}function M(){let b=s.newAttributes,R=s.enabledAttributes;for(let U=0,O=R.length;U<O;U++)R[U]!==b[U]&&(r.disableVertexAttribArray(U),R[U]=0)}function v(b,R,U,O,V,z,B){B===!0?r.vertexAttribIPointer(b,R,U,V,z):r.vertexAttribPointer(b,R,U,O,V,z)}function x(b,R,U,O){g();let V=O.attributes,z=U.getAttributes(),B=R.defaultAttributeValues;for(let Y in z){let k=z[Y];if(k.location>=0){let at=V[Y];if(at===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),at!==void 0){let dt=at.normalized,xt=at.itemSize,It=t.get(at);if(It===void 0)continue;let Gt=It.buffer,Ht=It.type,zt=It.bytesPerElement,Z=Ht===r.INT||Ht===r.UNSIGNED_INT||at.gpuType===Io;if(at.isInterleavedBufferAttribute){let et=at.data,yt=et.stride,Ct=at.offset;if(et.isInstancedInterleavedBuffer){for(let St=0;St<k.locationSize;St++)d(k.location+St,et.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let St=0;St<k.locationSize;St++)p(k.location+St);r.bindBuffer(r.ARRAY_BUFFER,Gt);for(let St=0;St<k.locationSize;St++)v(k.location+St,xt/k.locationSize,Ht,dt,yt*zt,(Ct+xt/k.locationSize*St)*zt,Z)}else{if(at.isInstancedBufferAttribute){for(let et=0;et<k.locationSize;et++)d(k.location+et,at.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let et=0;et<k.locationSize;et++)p(k.location+et);r.bindBuffer(r.ARRAY_BUFFER,Gt);for(let et=0;et<k.locationSize;et++)v(k.location+et,xt/k.locationSize,Ht,dt,xt*zt,xt/k.locationSize*et*zt,Z)}}else if(B!==void 0){let dt=B[Y];if(dt!==void 0)switch(dt.length){case 2:r.vertexAttrib2fv(k.location,dt);break;case 3:r.vertexAttrib3fv(k.location,dt);break;case 4:r.vertexAttrib4fv(k.location,dt);break;default:r.vertexAttrib1fv(k.location,dt)}}}}M()}function S(){C();for(let b in n){let R=n[b];for(let U in R){let O=R[U];for(let V in O)h(O[V].object),delete O[V];delete R[U]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let U in R){let O=R[U];for(let V in O)h(O[V].object),delete O[V];delete R[U]}delete n[b.id]}function w(b){for(let R in n){let U=n[R];if(U[b.id]===void 0)continue;let O=U[b.id];for(let V in O)h(O[V].object),delete O[V];delete U[b.id]}}function C(){y(),a=!0,s!==i&&(s=i,c(s.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:p,disableUnusedAttributes:M}}function Am(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_];e.update(m,n,1)}function l(c,h,u,f){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],h[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let _=0;for(let g=0;g<u;g++)_+=h[g]*f[g];e.update(_,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Cm(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==vn&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let C=w===Br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==On&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Bn&&!C)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),d=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=_>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:S,maxSamples:E}}function Rm(r){let t=this,e=null,n=0,i=!1,s=!1,a=new In,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||i;return i=f,n=u.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let _=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,d=r.get(u);if(!i||_===null||_.length===0||s&&!p)s?h(null):c();else{let M=s?0:n,v=M*4,x=d.clippingState||null;l.value=x,x=h(_,f,v,m);for(let S=0;S!==v;++S)x[S]=e[S];d.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,_){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,_!==!0||p===null){let d=m+g*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let v=0,x=m;v!==g;++v,x+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function Pm(r){let t=new WeakMap;function e(a,o){return o===Co?a.mapping=Zi:o===Ro&&(a.mapping=Ji),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Co||o===Ro)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new eo(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Gr=4,Fu=[.125,.215,.35,.446,.526,.582],tr=20,$1=new yo,Ou=new Zt,K1=null,Q1=0,j1=0,tc=!1,ji=(1+Math.sqrt(5))/2,Hr=1/ji,Bu=[new L(-ji,Hr,0),new L(ji,Hr,0),new L(-Hr,0,ji),new L(Hr,0,ji),new L(0,ji,-Hr),new L(0,ji,Hr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Im=new L,ml=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:a=256,position:o=Im}=s;K1=this._renderer.getRenderTarget(),Q1=this._renderer.getActiveCubeFace(),j1=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(K1,Q1,j1),this._renderer.xr.enabled=tc,t.scissorTest=!1,dl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zi||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),K1=this._renderer.getRenderTarget(),Q1=this._renderer.getActiveCubeFace(),j1=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Br,format:vn,colorSpace:Gi,depthBuffer:!1},i=zu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dm(s)),this._blurMaterial=Lm(s,t,e)}return i}_compileMaterial(t){let e=new Xe(this._lodPlanes[0],t);this._renderer.compile(e,$1)}_sceneToCubeUV(t,e,n,i,s){let l=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(Ou),u.toneMapping=ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let g=new Ts({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),p=new Xe(new Dr,g),d=!1,M=t.background;M?M.isColor&&(g.color.copy(M),t.background=null,d=!0):(g.color.copy(Ou),d=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));let S=this._cubeSize;dl(i,x*S,v>2?S:0,S,S),u.setRenderTarget(i),d&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Zi||t.mapping===Ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Xe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let l=this._cubeSize;dl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,$1)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Bu[(i-s-1)%Bu.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xe(this._lodPlanes[i],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*tr-1),g=s/_,p=isFinite(s)?1+Math.floor(h*g):tr;p>tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${tr}`);let d=[],M=0;for(let w=0;w<tr;++w){let C=w/g,y=Math.exp(-C*C/2);d.push(y),w===0?M+=y:w<p&&(M+=2*y)}for(let w=0;w<d.length;w++)d[w]=d[w]/M;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=_,f.mipInt.value=v-n;let x=this._sizeLods[i],S=3*x*(i>v-Gr?i-v+Gr:0),E=4*(this._cubeSize-x);dl(e,S,E,3*x,2*x),l.setRenderTarget(e),l.render(u,$1)}};function Dm(r){let t=[],e=[],n=[],i=r,s=r-Gr+1+Fu.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>r-Gr?l=Fu[a-r+Gr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,_=6,g=3,p=2,d=1,M=new Float32Array(g*_*m),v=new Float32Array(p*_*m),x=new Float32Array(d*_*m);for(let E=0;E<m;E++){let w=E%3*2/3-1,C=E>2?0:-1,y=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];M.set(y,g*_*E),v.set(f,p*_*E);let b=[E,E,E,E,E,E];x.set(b,d*_*E)}let S=new xn;S.setAttribute("position",new sn(M,g)),S.setAttribute("uv",new sn(v,p)),S.setAttribute("faceIndex",new sn(x,d)),t.push(S),i>Gr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zu(r,t,e){let n=new Ln(r,t,e);return n.texture.mapping=Ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dl(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Lm(r,t,e){let n=new Float32Array(tr),i=new L(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function ku(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Vu(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function hc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Um(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Co||l===Ro,h=l===Zi||l===Ji;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new ml(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&i(m)?(e===null&&(e=new ml(r)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Nm(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Pr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Fm(r,t,e,n){let i={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete i[f.id];let m=s.get(f);m&&(t.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],r.ARRAY_BUFFER)}function c(u){let f=[],m=u.index,_=u.attributes.position,g=0;if(m!==null){let M=m.array;g=m.version;for(let v=0,x=M.length;v<x;v+=3){let S=M[v+0],E=M[v+1],w=M[v+2];f.push(S,E,E,w,w,S)}}else if(_!==void 0){let M=_.array;g=_.version;for(let v=0,x=M.length/3-1;v<x;v+=3){let S=v+0,E=v+1,w=v+2;f.push(S,E,E,w,w,S)}}else return;let p=new(G1(f)?ws:Es)(f,1);p.version=g;let d=s.get(u);d&&t.remove(d),s.set(u,p)}function h(u){let f=s.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Om(r,t,e){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,m){r.drawElements(n,m,s,f*a),e.update(m,n,1)}function c(f,m,_){_!==0&&(r.drawElementsInstanced(n,m,s,f*a,_),e.update(m,n,_))}function h(f,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,f,0,_);let p=0;for(let d=0;d<_;d++)p+=m[d];e.update(p,n,1)}function u(f,m,_,g){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/a,m[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,f,0,g,0,_);let d=0;for(let M=0;M<_;M++)d+=m[M]*g[M];e.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bm(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function zm(r,t,e){let n=new WeakMap,i=new _e;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let y=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let x=o.attributes.position.count*v,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*S*4*u),w=new qs(E,x,S,u);w.type=Bn,w.needsUpdate=!0;let C=v*4;for(let b=0;b<u;b++){let R=p[b],U=d[b],O=M[b],V=x*S*4*b;for(let z=0;z<R.count;z++){let B=z*C;m===!0&&(i.fromBufferAttribute(R,z),E[V+B+0]=i.x,E[V+B+1]=i.y,E[V+B+2]=i.z,E[V+B+3]=0),_===!0&&(i.fromBufferAttribute(U,z),E[V+B+4]=i.x,E[V+B+5]=i.y,E[V+B+6]=i.z,E[V+B+7]=0),g===!0&&(i.fromBufferAttribute(O,z),E[V+B+8]=i.x,E[V+B+9]=i.y,E[V+B+10]=i.z,E[V+B+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:w,size:new ft(x,S)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function km(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}var o0=new an,Hu=new Ds(1,1),l0=new qs,c0=new ja,h0=new Cs,Gu=[],Wu=[],Xu=new Float32Array(16),Yu=new Float32Array(9),Zu=new Float32Array(4);function Xr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Gu[i];if(s===void 0&&(s=new Float32Array(i),Gu[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Te(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ee(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function _l(r,t){let e=Wu[t];e===void 0&&(e=new Int32Array(t),Wu[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Vm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Hm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2fv(this.addr,t),Ee(e,t)}}function Gm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;r.uniform3fv(this.addr,t),Ee(e,t)}}function Wm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4fv(this.addr,t),Ee(e,t)}}function Xm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;Zu.set(n),r.uniformMatrix2fv(this.addr,!1,Zu),Ee(e,n)}}function Ym(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;Yu.set(n),r.uniformMatrix3fv(this.addr,!1,Yu),Ee(e,n)}}function Zm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;Xu.set(n),r.uniformMatrix4fv(this.addr,!1,Xu),Ee(e,n)}}function Jm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function $m(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2iv(this.addr,t),Ee(e,t)}}function Km(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;r.uniform3iv(this.addr,t),Ee(e,t)}}function Qm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4iv(this.addr,t),Ee(e,t)}}function jm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function t3(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2uiv(this.addr,t),Ee(e,t)}}function e3(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;r.uniform3uiv(this.addr,t),Ee(e,t)}}function n3(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4uiv(this.addr,t),Ee(e,t)}}function i3(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Hu.compareFunction=V1,s=Hu):s=o0,e.setTexture2D(t||s,i)}function r3(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||c0,i)}function s3(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||h0,i)}function a3(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||l0,i)}function o3(r){switch(r){case 5126:return Vm;case 35664:return Hm;case 35665:return Gm;case 35666:return Wm;case 35674:return Xm;case 35675:return Ym;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return $m;case 35668:case 35672:return Km;case 35669:case 35673:return Qm;case 5125:return jm;case 36294:return t3;case 36295:return e3;case 36296:return n3;case 35678:case 36198:case 36298:case 36306:case 35682:return i3;case 35679:case 36299:case 36307:return r3;case 35680:case 36300:case 36308:case 36293:return s3;case 36289:case 36303:case 36311:case 36292:return a3}}function l3(r,t){r.uniform1fv(this.addr,t)}function c3(r,t){let e=Xr(t,this.size,2);r.uniform2fv(this.addr,e)}function h3(r,t){let e=Xr(t,this.size,3);r.uniform3fv(this.addr,e)}function u3(r,t){let e=Xr(t,this.size,4);r.uniform4fv(this.addr,e)}function f3(r,t){let e=Xr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function d3(r,t){let e=Xr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function p3(r,t){let e=Xr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function m3(r,t){r.uniform1iv(this.addr,t)}function g3(r,t){r.uniform2iv(this.addr,t)}function _3(r,t){r.uniform3iv(this.addr,t)}function x3(r,t){r.uniform4iv(this.addr,t)}function v3(r,t){r.uniform1uiv(this.addr,t)}function y3(r,t){r.uniform2uiv(this.addr,t)}function M3(r,t){r.uniform3uiv(this.addr,t)}function q3(r,t){r.uniform4uiv(this.addr,t)}function S3(r,t,e){let n=this.cache,i=t.length,s=_l(e,i);Te(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o0,s[a])}function b3(r,t,e){let n=this.cache,i=t.length,s=_l(e,i);Te(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||c0,s[a])}function T3(r,t,e){let n=this.cache,i=t.length,s=_l(e,i);Te(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||h0,s[a])}function E3(r,t,e){let n=this.cache,i=t.length,s=_l(e,i);Te(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||l0,s[a])}function w3(r){switch(r){case 5126:return l3;case 35664:return c3;case 35665:return h3;case 35666:return u3;case 35674:return f3;case 35675:return d3;case 35676:return p3;case 5124:case 35670:return m3;case 35667:case 35671:return g3;case 35668:case 35672:return _3;case 35669:case 35673:return x3;case 5125:return v3;case 36294:return y3;case 36295:return M3;case 36296:return q3;case 35678:case 36198:case 36298:case 36306:case 35682:return S3;case 35679:case 36299:case 36307:return b3;case 35680:case 36300:case 36308:case 36293:return T3;case 36289:case 36303:case 36311:case 36292:return E3}}var nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o3(e.type)}},ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w3(e.type)}},rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},ec=/(\w+)(\])?(\[|\.)?/g;function Ju(r,t){r.seq.push(t),r.map[t.id]=t}function A3(r,t,e){let n=r.name,i=n.length;for(ec.lastIndex=0;;){let s=ec.exec(n),a=ec.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ju(e,c===void 0?new nc(o,r,t):new ic(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new rc(o),Ju(e,u)),e=u}}}var Wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);A3(s,a,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function $u(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var C3=37297,R3=0;function P3(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ku=new Bt;function I3(r){Kt._getMatrix(Ku,Kt.workingColorSpace,r);let t=`mat3( ${Ku.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(r)){case vs:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Qu(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+P3(r.getShaderSource(t),o)}else return s}function D3(r,t){let e=I3(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function L3(r,t){let e;switch(t){case cu:e="Linear";break;case hu:e="Reinhard";break;case uu:e="Cineon";break;case fu:e="ACESFilmic";break;case pu:e="AgX";break;case mu:e="Neutral";break;case du:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new L;function U3(){Kt.getLuminanceCoefficients(pl);let r=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N3(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function F3(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function O3(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function js(r){return r!==""}function ju(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function t0(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B3=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(r){return r.replace(B3,k3)}var z3=new Map;function k3(r,t){let e=Vt[t];if(e===void 0){let n=z3.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sc(e)}var V3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e0(r){return r.replace(V3,H3)}function H3(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function n0(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function G3(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===A1?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Vh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function W3(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Zi:case Ji:t="ENVMAP_TYPE_CUBE";break;case Ys:t="ENVMAP_TYPE_CUBE_UV";break}return t}function X3(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ji:t="ENVMAP_MODE_REFRACTION";break}return t}function Y3(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case I1:t="ENVMAP_BLENDING_MULTIPLY";break;case ou:t="ENVMAP_BLENDING_MIX";break;case lu:t="ENVMAP_BLENDING_ADD";break}return t}function Z3(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function J3(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=G3(e),c=W3(e),h=X3(e),u=Y3(e),f=Z3(e),m=N3(e),_=F3(s),g=i.createProgram(),p,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(js).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(js).join(`
`),d.length>0&&(d+=`
`)):(p=[n0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),d=[n0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Vt.tonemapping_pars_fragment:"",e.toneMapping!==ni?L3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,D3("linearToOutputTexel",e.outputColorSpace),U3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),a=sc(a),a=ju(a,e),a=t0(a,e),o=sc(o),o=ju(o,e),o=t0(o,e),a=e0(a),o=e0(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===H1?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===H1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=M+p+a,x=M+d+o,S=$u(i,i.VERTEX_SHADER,v),E=$u(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,E),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function w(R){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(g)||"",O=i.getShaderInfoLog(S)||"",V=i.getShaderInfoLog(E)||"",z=U.trim(),B=O.trim(),Y=V.trim(),k=!0,at=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,S,E);else{let dt=Qu(i,S,"vertex"),xt=Qu(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+dt+`
`+xt)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||Y==="")&&(at=!1);at&&(R.diagnostics={runnable:k,programLog:z,vertexShader:{log:B,prefix:p},fragmentShader:{log:Y,prefix:d}})}i.deleteShader(S),i.deleteShader(E),C=new Wr(i,g),y=O3(i,g)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(g,C3)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R3++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var $3=0,ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new oc(t),e.set(t,n)),n}},oc=class{constructor(t){this.id=$3++,this.code=t,this.usedTimes=0}};function K3(r,t,e,n,i,s,a){let o=new bs,l=new ac,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,m=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,b,R,U,O){let V=U.fog,z=O.geometry,B=y.isMeshStandardMaterial?U.environment:null,Y=(y.isMeshStandardMaterial?e:t).get(y.envMap||B),k=Y&&Y.mapping===Ys?Y.image.height:null,at=_[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let dt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,xt=dt!==void 0?dt.length:0,It=0;z.morphAttributes.position!==void 0&&(It=1),z.morphAttributes.normal!==void 0&&(It=2),z.morphAttributes.color!==void 0&&(It=3);let Gt,Ht,zt,Z;if(at){let jt=zn[at];Gt=jt.vertexShader,Ht=jt.fragmentShader}else Gt=y.vertexShader,Ht=y.fragmentShader,l.update(y),zt=l.getVertexShaderID(y),Z=l.getFragmentShaderID(y);let et=r.getRenderTarget(),yt=r.state.buffers.depth.getReversed(),Ct=O.isInstancedMesh===!0,St=O.isBatchedMesh===!0,Xt=!!y.map,se=!!y.matcap,P=!!Y,tt=!!y.aoMap,K=!!y.lightMap,$=!!y.bumpMap,J=!!y.normalMap,ct=!!y.displacementMap,nt=!!y.emissiveMap,ht=!!y.metalnessMap,Ft=!!y.roughnessMap,Nt=y.anisotropy>0,A=y.clearcoat>0,q=y.dispersion>0,F=y.iridescence>0,W=y.sheen>0,j=y.transmission>0,X=Nt&&!!y.anisotropyMap,wt=A&&!!y.clearcoatMap,lt=A&&!!y.clearcoatNormalMap,bt=A&&!!y.clearcoatRoughnessMap,Tt=F&&!!y.iridescenceMap,it=F&&!!y.iridescenceThicknessMap,_t=W&&!!y.sheenColorMap,Lt=W&&!!y.sheenRoughnessMap,At=!!y.specularMap,mt=!!y.specularColorMap,kt=!!y.specularIntensityMap,I=j&&!!y.transmissionMap,ot=j&&!!y.thicknessMap,ut=!!y.gradientMap,Mt=!!y.alphaMap,rt=y.alphaTest>0,Q=!!y.alphaHash,Et=!!y.extensions,Ot=ni;y.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ot=r.toneMapping);let ae={shaderID:at,shaderType:y.type,shaderName:y.name,vertexShader:Gt,fragmentShader:Ht,defines:y.defines,customVertexShaderID:zt,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:St,batchingColor:St&&O._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&O.instanceColor!==null,instancingMorph:Ct&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?r.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Gi,alphaToCoverage:!!y.alphaToCoverage,map:Xt,matcap:se,envMap:P,envMapMode:P&&Y.mapping,envMapCubeUVHeight:k,aoMap:tt,lightMap:K,bumpMap:$,normalMap:J,displacementMap:f&&ct,emissiveMap:nt,normalMapObjectSpace:J&&y.normalMapType===yu,normalMapTangentSpace:J&&y.normalMapType===vu,metalnessMap:ht,roughnessMap:Ft,anisotropy:Nt,anisotropyMap:X,clearcoat:A,clearcoatMap:wt,clearcoatNormalMap:lt,clearcoatRoughnessMap:bt,dispersion:q,iridescence:F,iridescenceMap:Tt,iridescenceThicknessMap:it,sheen:W,sheenColorMap:_t,sheenRoughnessMap:Lt,specularMap:At,specularColorMap:mt,specularIntensityMap:kt,transmission:j,transmissionMap:I,thicknessMap:ot,gradientMap:ut,opaque:y.transparent===!1&&y.blending===Vi&&y.alphaToCoverage===!1,alphaMap:Mt,alphaTest:rt,alphaHash:Q,combine:y.combine,mapUv:Xt&&g(y.map.channel),aoMapUv:tt&&g(y.aoMap.channel),lightMapUv:K&&g(y.lightMap.channel),bumpMapUv:$&&g(y.bumpMap.channel),normalMapUv:J&&g(y.normalMap.channel),displacementMapUv:ct&&g(y.displacementMap.channel),emissiveMapUv:nt&&g(y.emissiveMap.channel),metalnessMapUv:ht&&g(y.metalnessMap.channel),roughnessMapUv:Ft&&g(y.roughnessMap.channel),anisotropyMapUv:X&&g(y.anisotropyMap.channel),clearcoatMapUv:wt&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&g(y.sheenRoughnessMap.channel),specularMapUv:At&&g(y.specularMap.channel),specularColorMapUv:mt&&g(y.specularColorMap.channel),specularIntensityMapUv:kt&&g(y.specularIntensityMap.channel),transmissionMapUv:I&&g(y.transmissionMap.channel),thicknessMapUv:ot&&g(y.thicknessMap.channel),alphaMapUv:Mt&&g(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(J||Nt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(Xt||Mt),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:O.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:It,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Xt&&y.map.isVideoTexture===!0&&Kt.getTransfer(y.map.colorSpace)===te,decodeVideoTextureEmissive:nt&&y.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(y.emissiveMap.colorSpace)===te,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Fn,flipSided:y.side===ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Et&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&y.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function d(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)b.push(R),b.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(M(b,y),v(b,y),b.push(r.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function v(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let b=_[y.type],R;if(b){let U=zn[b];R=Pu.clone(U.uniforms)}else R=y.uniforms;return R}function S(y,b){let R;for(let U=0,O=h.length;U<O;U++){let V=h[U];if(V.cacheKey===b){R=V,++R.usedTimes;break}}return R===void 0&&(R=new J3(r,b,y,s),h.push(R)),R}function E(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function w(y){l.remove(y)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:x,acquireProgram:S,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:C}}function Q3(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function j3(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function i0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function r0(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,m,_,g,p){let d=r[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},r[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=g,d.group=p),t++,d}function o(u,f,m,_,g,p){let d=a(u,f,m,_,g,p);m.transmission>0?n.push(d):m.transparent===!0?i.push(d):e.push(d)}function l(u,f,m,_,g,p){let d=a(u,f,m,_,g,p);m.transmission>0?n.unshift(d):m.transparent===!0?i.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||j3),n.length>1&&n.sort(f||i0),i.length>1&&i.sort(f||i0)}function h(){for(let u=t,f=r.length;u<f;u++){let m=r[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function t4(){let r=new WeakMap;function t(n,i){let s=r.get(n),a;return s===void 0?(a=new r0,r.set(n,[a])):i>=s.length?(a=new r0,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function e4(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Zt};break;case"SpotLight":e={position:new L,direction:new L,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new L,halfWidth:new L,halfHeight:new L};break}return r[t.id]=e,e}}}function n4(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var i4=0;function r4(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function s4(r){let t=new e4,e=n4(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,s=new Me,a=new Me;function o(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,_=0,g=0,p=0,d=0,M=0,v=0,x=0,S=0,E=0,w=0;c.sort(r4);for(let y=0,b=c.length;y<b;y++){let R=c[y],U=R.color,O=R.intensity,V=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*O,u+=U.g*O,f+=U.b*O;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],O);w++}else if(R.isDirectionalLight){let B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,k=e.get(R);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=R.shadow.matrix,M++}n.directional[m]=B,m++}else if(R.isSpotLight){let B=t.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(U).multiplyScalar(O),B.distance=V,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[g]=B;let Y=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,Y.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[g]=Y.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.spotShadow[g]=k,n.spotShadowMap[g]=z,x++}g++}else if(R.isRectAreaLight){let B=t.get(R);B.color.copy(U).multiplyScalar(O),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=B,p++}else if(R.isPointLight){let B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let Y=R.shadow,k=e.get(R);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,k.shadowCameraNear=Y.camera.near,k.shadowCameraFar=Y.camera.far,n.pointShadow[_]=k,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=R.shadow.matrix,v++}n.point[_]=B,_++}else if(R.isHemisphereLight){let B=t.get(R);B.skyColor.copy(R.color).multiplyScalar(O),B.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[d]=B,d++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==m||C.pointLength!==_||C.spotLength!==g||C.rectAreaLength!==p||C.hemiLength!==d||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==S||C.numLightProbes!==w)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=p,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,C.directionalLength=m,C.pointLength=_,C.spotLength=g,C.rectAreaLength=p,C.hemiLength=d,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=S,C.numLightProbes=w,n.version=i4++)}function l(c,h){let u=0,f=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let v=c[d];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),u++}else if(v.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let x=n.rectArea[_];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),a.identity(),s.copy(v.matrixWorld),s.premultiply(p),a.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let x=n.hemi[g];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function s0(r){let t=new s4(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function a4(r){let t=new WeakMap;function e(i,s=0){let a=t.get(i),o;return a===void 0?(o=new s0(r),t.set(i,[o])):s>=a.length?(o=new s0(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var o4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function c4(r,t,e){let n=new Ps,i=new ft,s=new ft,a=new _e,o=new co({depthPacking:xu}),l=new ho,c={},h=e.maxTextureSize,u={[Qn]:ze,[ze]:Qn,[Fn]:Fn},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:o4,fragmentShader:l4}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new xn;_.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Xe(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=A1;let d=this.type;this.render=function(E,w,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let y=r.getRenderTarget(),b=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),U=r.state;U.setBlending(ei),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=d!==Nn&&this.type===Nn,V=d===Nn&&this.type!==Nn;for(let z=0,B=E.length;z<B;z++){let Y=E[z],k=Y.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let at=k.getFrameExtents();if(i.multiply(at),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/at.x),i.x=s.x*at.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/at.y),i.y=s.y*at.y,k.mapSize.y=s.y)),k.map===null||O===!0||V===!0){let xt=this.type!==Nn?{minFilter:_n,magFilter:_n}:{};k.map!==null&&k.map.dispose(),k.map=new Ln(i.x,i.y,xt),k.map.texture.name=Y.name+".shadowMap",k.camera.updateProjectionMatrix()}r.setRenderTarget(k.map),r.clear();let dt=k.getViewportCount();for(let xt=0;xt<dt;xt++){let It=k.getViewport(xt);a.set(s.x*It.x,s.y*It.y,s.x*It.z,s.y*It.w),U.viewport(a),k.updateMatrices(Y,xt),n=k.getFrustum(),x(w,C,k.camera,Y,this.type)}k.isPointLightShadow!==!0&&this.type===Nn&&M(k,C),k.needsUpdate=!1}d=this.type,p.needsUpdate=!1,r.setRenderTarget(y,b,R)};function M(E,w){let C=t.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ln(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(w,null,C,f,g,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(w,null,C,m,g,null)}function v(E,w,C,y){let b=null,R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=C.isPointLight===!0?l:o,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let U=b.uuid,O=w.uuid,V=c[U];V===void 0&&(V={},c[U]=V);let z=V[O];z===void 0&&(z=b.clone(),V[O]=z,w.addEventListener("dispose",S)),b=z}if(b.visible=w.visible,b.wireframe=w.wireframe,y===Nn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=r.properties.get(b);U.light=C}return b}function x(E,w,C,y,b){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Nn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let O=t.update(E),V=E.material;if(Array.isArray(V)){let z=O.groups;for(let B=0,Y=z.length;B<Y;B++){let k=z[B],at=V[k.materialIndex];if(at&&at.visible){let dt=v(E,at,y,b);E.onBeforeShadow(r,E,w,C,O,dt,k),r.renderBufferDirect(C,null,O,dt,E,k),E.onAfterShadow(r,E,w,C,O,dt,k)}}}else if(V.visible){let z=v(E,V,y,b);E.onBeforeShadow(r,E,w,C,O,z,null),r.renderBufferDirect(C,null,O,z,E,null),E.onAfterShadow(r,E,w,C,O,z,null)}}let U=E.children;for(let O=0,V=U.length;O<V;O++)x(U[O],w,C,y,b)}function S(E){E.target.removeEventListener("dispose",S);for(let C in c){let y=c[C],b=E.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var h4={[qo]:So,[bo]:wo,[To]:Ao,[Hi]:Eo,[So]:qo,[wo]:bo,[Ao]:To,[Eo]:Hi};function u4(r,t){function e(){let I=!1,ot=new _e,ut=null,Mt=new _e(0,0,0,0);return{setMask:function(rt){ut!==rt&&!I&&(r.colorMask(rt,rt,rt,rt),ut=rt)},setLocked:function(rt){I=rt},setClear:function(rt,Q,Et,Ot,ae){ae===!0&&(rt*=Ot,Q*=Ot,Et*=Ot),ot.set(rt,Q,Et,Ot),Mt.equals(ot)===!1&&(r.clearColor(rt,Q,Et,Ot),Mt.copy(ot))},reset:function(){I=!1,ut=null,Mt.set(-1,0,0,0)}}}function n(){let I=!1,ot=!1,ut=null,Mt=null,rt=null;return{setReversed:function(Q){if(ot!==Q){let Et=t.get("EXT_clip_control");Q?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),ot=Q;let Ot=rt;rt=null,this.setClear(Ot)}},getReversed:function(){return ot},setTest:function(Q){Q?et(r.DEPTH_TEST):yt(r.DEPTH_TEST)},setMask:function(Q){ut!==Q&&!I&&(r.depthMask(Q),ut=Q)},setFunc:function(Q){if(ot&&(Q=h4[Q]),Mt!==Q){switch(Q){case qo:r.depthFunc(r.NEVER);break;case So:r.depthFunc(r.ALWAYS);break;case bo:r.depthFunc(r.LESS);break;case Hi:r.depthFunc(r.LEQUAL);break;case To:r.depthFunc(r.EQUAL);break;case Eo:r.depthFunc(r.GEQUAL);break;case wo:r.depthFunc(r.GREATER);break;case Ao:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Mt=Q}},setLocked:function(Q){I=Q},setClear:function(Q){rt!==Q&&(ot&&(Q=1-Q),r.clearDepth(Q),rt=Q)},reset:function(){I=!1,ut=null,Mt=null,rt=null,ot=!1}}}function i(){let I=!1,ot=null,ut=null,Mt=null,rt=null,Q=null,Et=null,Ot=null,ae=null;return{setTest:function(jt){I||(jt?et(r.STENCIL_TEST):yt(r.STENCIL_TEST))},setMask:function(jt){ot!==jt&&!I&&(r.stencilMask(jt),ot=jt)},setFunc:function(jt,Wn,Pn){(ut!==jt||Mt!==Wn||rt!==Pn)&&(r.stencilFunc(jt,Wn,Pn),ut=jt,Mt=Wn,rt=Pn)},setOp:function(jt,Wn,Pn){(Q!==jt||Et!==Wn||Ot!==Pn)&&(r.stencilOp(jt,Wn,Pn),Q=jt,Et=Wn,Ot=Pn)},setLocked:function(jt){I=jt},setClear:function(jt){ae!==jt&&(r.clearStencil(jt),ae=jt)},reset:function(){I=!1,ot=null,ut=null,Mt=null,rt=null,Q=null,Et=null,Ot=null,ae=null}}}let s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,m=[],_=null,g=!1,p=null,d=null,M=null,v=null,x=null,S=null,E=null,w=new Zt(0,0,0),C=0,y=!1,b=null,R=null,U=null,O=null,V=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=Y>=2);let at=null,dt={},xt=r.getParameter(r.SCISSOR_BOX),It=r.getParameter(r.VIEWPORT),Gt=new _e().fromArray(xt),Ht=new _e().fromArray(It);function zt(I,ot,ut,Mt){let rt=new Uint8Array(4),Q=r.createTexture();r.bindTexture(I,Q),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Et=0;Et<ut;Et++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(ot,0,r.RGBA,1,1,Mt,0,r.RGBA,r.UNSIGNED_BYTE,rt):r.texImage2D(ot+Et,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,rt);return Q}let Z={};Z[r.TEXTURE_2D]=zt(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=zt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=zt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=zt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(r.DEPTH_TEST),a.setFunc(Hi),$(!1),J(w1),et(r.CULL_FACE),tt(ei);function et(I){h[I]!==!0&&(r.enable(I),h[I]=!0)}function yt(I){h[I]!==!1&&(r.disable(I),h[I]=!1)}function Ct(I,ot){return u[I]!==ot?(r.bindFramebuffer(I,ot),u[I]=ot,I===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ot),I===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ot),!0):!1}function St(I,ot){let ut=m,Mt=!1;if(I){ut=f.get(ot),ut===void 0&&(ut=[],f.set(ot,ut));let rt=I.textures;if(ut.length!==rt.length||ut[0]!==r.COLOR_ATTACHMENT0){for(let Q=0,Et=rt.length;Q<Et;Q++)ut[Q]=r.COLOR_ATTACHMENT0+Q;ut.length=rt.length,Mt=!0}}else ut[0]!==r.BACK&&(ut[0]=r.BACK,Mt=!0);Mt&&r.drawBuffers(ut)}function Xt(I){return _!==I?(r.useProgram(I),_=I,!0):!1}let se={[xi]:r.FUNC_ADD,[Gh]:r.FUNC_SUBTRACT,[Wh]:r.FUNC_REVERSE_SUBTRACT};se[Xh]=r.MIN,se[Yh]=r.MAX;let P={[Zh]:r.ZERO,[Jh]:r.ONE,[$h]:r.SRC_COLOR,[Wa]:r.SRC_ALPHA,[nu]:r.SRC_ALPHA_SATURATE,[tu]:r.DST_COLOR,[Qh]:r.DST_ALPHA,[Kh]:r.ONE_MINUS_SRC_COLOR,[Xa]:r.ONE_MINUS_SRC_ALPHA,[eu]:r.ONE_MINUS_DST_COLOR,[jh]:r.ONE_MINUS_DST_ALPHA,[iu]:r.CONSTANT_COLOR,[ru]:r.ONE_MINUS_CONSTANT_COLOR,[su]:r.CONSTANT_ALPHA,[au]:r.ONE_MINUS_CONSTANT_ALPHA};function tt(I,ot,ut,Mt,rt,Q,Et,Ot,ae,jt){if(I===ei){g===!0&&(yt(r.BLEND),g=!1);return}if(g===!1&&(et(r.BLEND),g=!0),I!==Hh){if(I!==p||jt!==y){if((d!==xi||x!==xi)&&(r.blendEquation(r.FUNC_ADD),d=xi,x=xi),jt)switch(I){case Vi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case C1:r.blendFunc(r.ONE,r.ONE);break;case R1:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case P1:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Vi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case C1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case R1:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case P1:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,v=null,S=null,E=null,w.set(0,0,0),C=0,p=I,y=jt}return}rt=rt||ot,Q=Q||ut,Et=Et||Mt,(ot!==d||rt!==x)&&(r.blendEquationSeparate(se[ot],se[rt]),d=ot,x=rt),(ut!==M||Mt!==v||Q!==S||Et!==E)&&(r.blendFuncSeparate(P[ut],P[Mt],P[Q],P[Et]),M=ut,v=Mt,S=Q,E=Et),(Ot.equals(w)===!1||ae!==C)&&(r.blendColor(Ot.r,Ot.g,Ot.b,ae),w.copy(Ot),C=ae),p=I,y=!1}function K(I,ot){I.side===Fn?yt(r.CULL_FACE):et(r.CULL_FACE);let ut=I.side===ze;ot&&(ut=!ut),$(ut),I.blending===Vi&&I.transparent===!1?tt(ei):tt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let Mt=I.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),nt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?et(r.SAMPLE_ALPHA_TO_COVERAGE):yt(r.SAMPLE_ALPHA_TO_COVERAGE)}function $(I){b!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),b=I)}function J(I){I!==zh?(et(r.CULL_FACE),I!==R&&(I===w1?r.cullFace(r.BACK):I===kh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):yt(r.CULL_FACE),R=I}function ct(I){I!==U&&(B&&r.lineWidth(I),U=I)}function nt(I,ot,ut){I?(et(r.POLYGON_OFFSET_FILL),(O!==ot||V!==ut)&&(r.polygonOffset(ot,ut),O=ot,V=ut)):yt(r.POLYGON_OFFSET_FILL)}function ht(I){I?et(r.SCISSOR_TEST):yt(r.SCISSOR_TEST)}function Ft(I){I===void 0&&(I=r.TEXTURE0+z-1),at!==I&&(r.activeTexture(I),at=I)}function Nt(I,ot,ut){ut===void 0&&(at===null?ut=r.TEXTURE0+z-1:ut=at);let Mt=dt[ut];Mt===void 0&&(Mt={type:void 0,texture:void 0},dt[ut]=Mt),(Mt.type!==I||Mt.texture!==ot)&&(at!==ut&&(r.activeTexture(ut),at=ut),r.bindTexture(I,ot||Z[I]),Mt.type=I,Mt.texture=ot)}function A(){let I=dt[at];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function q(){try{r.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function F(){try{r.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function W(){try{r.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{r.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{r.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(){try{r.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{r.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{r.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{r.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{r.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _t(I){Gt.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),Gt.copy(I))}function Lt(I){Ht.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),Ht.copy(I))}function At(I,ot){let ut=c.get(ot);ut===void 0&&(ut=new WeakMap,c.set(ot,ut));let Mt=ut.get(I);Mt===void 0&&(Mt=r.getUniformBlockIndex(ot,I.name),ut.set(I,Mt))}function mt(I,ot){let Mt=c.get(ot).get(I);l.get(ot)!==Mt&&(r.uniformBlockBinding(ot,Mt,I.__bindingPointIndex),l.set(ot,Mt))}function kt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},at=null,dt={},u={},f=new WeakMap,m=[],_=null,g=!1,p=null,d=null,M=null,v=null,x=null,S=null,E=null,w=new Zt(0,0,0),C=0,y=!1,b=null,R=null,U=null,O=null,V=null,Gt.set(0,0,r.canvas.width,r.canvas.height),Ht.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:et,disable:yt,bindFramebuffer:Ct,drawBuffers:St,useProgram:Xt,setBlending:tt,setMaterial:K,setFlipSided:$,setCullFace:J,setLineWidth:ct,setPolygonOffset:nt,setScissorTest:ht,activeTexture:Ft,bindTexture:Nt,unbindTexture:A,compressedTexImage2D:q,compressedTexImage3D:F,texImage2D:Tt,texImage3D:it,updateUBOMapping:At,uniformBlockBinding:mt,texStorage2D:lt,texStorage3D:bt,texSubImage2D:W,texSubImage3D:j,compressedTexSubImage2D:X,compressedTexSubImage3D:wt,scissor:_t,viewport:Lt,reset:kt}}function f4(r,t,e,n,i,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,q){return m?new OffscreenCanvas(A,q):Ms("canvas")}function g(A,q,F){let W=1,j=Nt(A);if((j.width>F||j.height>F)&&(W=F/Math.max(j.width,j.height)),W<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let X=Math.floor(W*j.width),wt=Math.floor(W*j.height);u===void 0&&(u=_(X,wt));let lt=q?_(X,wt):u;return lt.width=X,lt.height=wt,lt.getContext("2d").drawImage(A,0,0,X,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+X+"x"+wt+")."),lt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function p(A){return A.generateMipmaps}function d(A){r.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(A,q,F,W,j=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=q;if(q===r.RED&&(F===r.FLOAT&&(X=r.R32F),F===r.HALF_FLOAT&&(X=r.R16F),F===r.UNSIGNED_BYTE&&(X=r.R8)),q===r.RED_INTEGER&&(F===r.UNSIGNED_BYTE&&(X=r.R8UI),F===r.UNSIGNED_SHORT&&(X=r.R16UI),F===r.UNSIGNED_INT&&(X=r.R32UI),F===r.BYTE&&(X=r.R8I),F===r.SHORT&&(X=r.R16I),F===r.INT&&(X=r.R32I)),q===r.RG&&(F===r.FLOAT&&(X=r.RG32F),F===r.HALF_FLOAT&&(X=r.RG16F),F===r.UNSIGNED_BYTE&&(X=r.RG8)),q===r.RG_INTEGER&&(F===r.UNSIGNED_BYTE&&(X=r.RG8UI),F===r.UNSIGNED_SHORT&&(X=r.RG16UI),F===r.UNSIGNED_INT&&(X=r.RG32UI),F===r.BYTE&&(X=r.RG8I),F===r.SHORT&&(X=r.RG16I),F===r.INT&&(X=r.RG32I)),q===r.RGB_INTEGER&&(F===r.UNSIGNED_BYTE&&(X=r.RGB8UI),F===r.UNSIGNED_SHORT&&(X=r.RGB16UI),F===r.UNSIGNED_INT&&(X=r.RGB32UI),F===r.BYTE&&(X=r.RGB8I),F===r.SHORT&&(X=r.RGB16I),F===r.INT&&(X=r.RGB32I)),q===r.RGBA_INTEGER&&(F===r.UNSIGNED_BYTE&&(X=r.RGBA8UI),F===r.UNSIGNED_SHORT&&(X=r.RGBA16UI),F===r.UNSIGNED_INT&&(X=r.RGBA32UI),F===r.BYTE&&(X=r.RGBA8I),F===r.SHORT&&(X=r.RGBA16I),F===r.INT&&(X=r.RGBA32I)),q===r.RGB&&(F===r.UNSIGNED_INT_5_9_9_9_REV&&(X=r.RGB9_E5),F===r.UNSIGNED_INT_10F_11F_11F_REV&&(X=r.R11F_G11F_B10F)),q===r.RGBA){let wt=j?vs:Kt.getTransfer(W);F===r.FLOAT&&(X=r.RGBA32F),F===r.HALF_FLOAT&&(X=r.RGBA16F),F===r.UNSIGNED_BYTE&&(X=wt===te?r.SRGB8_ALPHA8:r.RGBA8),F===r.UNSIGNED_SHORT_4_4_4_4&&(X=r.RGBA4),F===r.UNSIGNED_SHORT_5_5_5_1&&(X=r.RGB5_A1)}return(X===r.R16F||X===r.R32F||X===r.RG16F||X===r.RG32F||X===r.RGBA16F||X===r.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(A,q){let F;return A?q===null||q===bi||q===zr?F=r.DEPTH24_STENCIL8:q===Bn?F=r.DEPTH32F_STENCIL8:q===Or&&(F=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):q===null||q===bi||q===zr?F=r.DEPTH_COMPONENT24:q===Bn?F=r.DEPTH_COMPONENT32F:q===Or&&(F=r.DEPTH_COMPONENT16),F}function S(A,q){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==Cn?Math.log2(Math.max(q.width,q.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?q.mipmaps.length:1}function E(A){let q=A.target;q.removeEventListener("dispose",E),C(q),q.isVideoTexture&&h.delete(q)}function w(A){let q=A.target;q.removeEventListener("dispose",w),b(q)}function C(A){let q=n.get(A);if(q.__webglInit===void 0)return;let F=A.source,W=f.get(F);if(W){let j=W[q.__cacheKey];j.usedTimes--,j.usedTimes===0&&y(A),Object.keys(W).length===0&&f.delete(F)}n.remove(A)}function y(A){let q=n.get(A);r.deleteTexture(q.__webglTexture);let F=A.source,W=f.get(F);delete W[q.__cacheKey],a.memory.textures--}function b(A){let q=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(q.__webglFramebuffer[W]))for(let j=0;j<q.__webglFramebuffer[W].length;j++)r.deleteFramebuffer(q.__webglFramebuffer[W][j]);else r.deleteFramebuffer(q.__webglFramebuffer[W]);q.__webglDepthbuffer&&r.deleteRenderbuffer(q.__webglDepthbuffer[W])}else{if(Array.isArray(q.__webglFramebuffer))for(let W=0;W<q.__webglFramebuffer.length;W++)r.deleteFramebuffer(q.__webglFramebuffer[W]);else r.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&r.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&r.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let W=0;W<q.__webglColorRenderbuffer.length;W++)q.__webglColorRenderbuffer[W]&&r.deleteRenderbuffer(q.__webglColorRenderbuffer[W]);q.__webglDepthRenderbuffer&&r.deleteRenderbuffer(q.__webglDepthRenderbuffer)}let F=A.textures;for(let W=0,j=F.length;W<j;W++){let X=n.get(F[W]);X.__webglTexture&&(r.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(F[W])}n.remove(A)}let R=0;function U(){R=0}function O(){let A=R;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),R+=1,A}function V(A){let q=[];return q.push(A.wrapS),q.push(A.wrapT),q.push(A.wrapR||0),q.push(A.magFilter),q.push(A.minFilter),q.push(A.anisotropy),q.push(A.internalFormat),q.push(A.format),q.push(A.type),q.push(A.generateMipmaps),q.push(A.premultiplyAlpha),q.push(A.flipY),q.push(A.unpackAlignment),q.push(A.colorSpace),q.join()}function z(A,q){let F=n.get(A);if(A.isVideoTexture&&ht(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let W=A.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(F,A,q);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,F.__webglTexture,r.TEXTURE0+q)}function B(A,q){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){Z(F,A,q);return}e.bindTexture(r.TEXTURE_2D_ARRAY,F.__webglTexture,r.TEXTURE0+q)}function Y(A,q){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){Z(F,A,q);return}e.bindTexture(r.TEXTURE_3D,F.__webglTexture,r.TEXTURE0+q)}function k(A,q){let F=n.get(A);if(A.version>0&&F.__version!==A.version){et(F,A,q);return}e.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+q)}let at={[Ya]:r.REPEAT,[gi]:r.CLAMP_TO_EDGE,[Za]:r.MIRRORED_REPEAT},dt={[_n]:r.NEAREST,[gu]:r.NEAREST_MIPMAP_NEAREST,[Zs]:r.NEAREST_MIPMAP_LINEAR,[Cn]:r.LINEAR,[Po]:r.LINEAR_MIPMAP_NEAREST,[Si]:r.LINEAR_MIPMAP_LINEAR},xt={[Mu]:r.NEVER,[wu]:r.ALWAYS,[qu]:r.LESS,[V1]:r.LEQUAL,[Su]:r.EQUAL,[Eu]:r.GEQUAL,[bu]:r.GREATER,[Tu]:r.NOTEQUAL};function It(A,q){if(q.type===Bn&&t.has("OES_texture_float_linear")===!1&&(q.magFilter===Cn||q.magFilter===Po||q.magFilter===Zs||q.magFilter===Si||q.minFilter===Cn||q.minFilter===Po||q.minFilter===Zs||q.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,at[q.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,at[q.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,at[q.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,dt[q.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,dt[q.minFilter]),q.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,xt[q.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(q.magFilter===_n||q.minFilter!==Zs&&q.minFilter!==Si||q.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(q.anisotropy>1||n.get(q).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(q.anisotropy,i.getMaxAnisotropy())),n.get(q).__currentAnisotropy=q.anisotropy}}}function Gt(A,q){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,q.addEventListener("dispose",E));let W=q.source,j=f.get(W);j===void 0&&(j={},f.set(W,j));let X=V(q);if(X!==A.__cacheKey){j[X]===void 0&&(j[X]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[X].usedTimes++;let wt=j[A.__cacheKey];wt!==void 0&&(j[A.__cacheKey].usedTimes--,wt.usedTimes===0&&y(q)),A.__cacheKey=X,A.__webglTexture=j[X].texture}return F}function Ht(A,q,F){return Math.floor(Math.floor(A/F)/q)}function zt(A,q,F,W){let X=A.updateRanges;if(X.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,q.width,q.height,F,W,q.data);else{X.sort((it,_t)=>it.start-_t.start);let wt=0;for(let it=1;it<X.length;it++){let _t=X[wt],Lt=X[it],At=_t.start+_t.count,mt=Ht(Lt.start,q.width,4),kt=Ht(_t.start,q.width,4);Lt.start<=At+1&&mt===kt&&Ht(Lt.start+Lt.count-1,q.width,4)===mt?_t.count=Math.max(_t.count,Lt.start+Lt.count-_t.start):(++wt,X[wt]=Lt)}X.length=wt+1;let lt=r.getParameter(r.UNPACK_ROW_LENGTH),bt=r.getParameter(r.UNPACK_SKIP_PIXELS),Tt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,q.width);for(let it=0,_t=X.length;it<_t;it++){let Lt=X[it],At=Math.floor(Lt.start/4),mt=Math.ceil(Lt.count/4),kt=At%q.width,I=Math.floor(At/q.width),ot=mt,ut=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,kt),r.pixelStorei(r.UNPACK_SKIP_ROWS,I),e.texSubImage2D(r.TEXTURE_2D,0,kt,I,ot,ut,F,W,q.data)}A.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,lt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,bt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Tt)}}function Z(A,q,F){let W=r.TEXTURE_2D;(q.isDataArrayTexture||q.isCompressedArrayTexture)&&(W=r.TEXTURE_2D_ARRAY),q.isData3DTexture&&(W=r.TEXTURE_3D);let j=Gt(A,q),X=q.source;e.bindTexture(W,A.__webglTexture,r.TEXTURE0+F);let wt=n.get(X);if(X.version!==wt.__version||j===!0){e.activeTexture(r.TEXTURE0+F);let lt=Kt.getPrimaries(Kt.workingColorSpace),bt=q.colorSpace===ii?null:Kt.getPrimaries(q.colorSpace),Tt=q.colorSpace===ii||lt===bt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,q.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,q.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let it=g(q.image,!1,i.maxTextureSize);it=Ft(q,it);let _t=s.convert(q.format,q.colorSpace),Lt=s.convert(q.type),At=v(q.internalFormat,_t,Lt,q.colorSpace,q.isVideoTexture);It(W,q);let mt,kt=q.mipmaps,I=q.isVideoTexture!==!0,ot=wt.__version===void 0||j===!0,ut=X.dataReady,Mt=S(q,it);if(q.isDepthTexture)At=x(q.format===kr,q.type),ot&&(I?e.texStorage2D(r.TEXTURE_2D,1,At,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,At,it.width,it.height,0,_t,Lt,null));else if(q.isDataTexture)if(kt.length>0){I&&ot&&e.texStorage2D(r.TEXTURE_2D,Mt,At,kt[0].width,kt[0].height);for(let rt=0,Q=kt.length;rt<Q;rt++)mt=kt[rt],I?ut&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,mt.width,mt.height,_t,Lt,mt.data):e.texImage2D(r.TEXTURE_2D,rt,At,mt.width,mt.height,0,_t,Lt,mt.data);q.generateMipmaps=!1}else I?(ot&&e.texStorage2D(r.TEXTURE_2D,Mt,At,it.width,it.height),ut&&zt(q,it,_t,Lt)):e.texImage2D(r.TEXTURE_2D,0,At,it.width,it.height,0,_t,Lt,it.data);else if(q.isCompressedTexture)if(q.isCompressedArrayTexture){I&&ot&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Mt,At,kt[0].width,kt[0].height,it.depth);for(let rt=0,Q=kt.length;rt<Q;rt++)if(mt=kt[rt],q.format!==vn)if(_t!==null)if(I){if(ut)if(q.layerUpdates.size>0){let Et=J1(mt.width,mt.height,q.format,q.type);for(let Ot of q.layerUpdates){let ae=mt.data.subarray(Ot*Et/mt.data.BYTES_PER_ELEMENT,(Ot+1)*Et/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,Ot,mt.width,mt.height,1,_t,ae)}q.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,it.depth,_t,mt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,rt,At,mt.width,mt.height,it.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ut&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,it.depth,_t,Lt,mt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,rt,At,mt.width,mt.height,it.depth,0,_t,Lt,mt.data)}else{I&&ot&&e.texStorage2D(r.TEXTURE_2D,Mt,At,kt[0].width,kt[0].height);for(let rt=0,Q=kt.length;rt<Q;rt++)mt=kt[rt],q.format!==vn?_t!==null?I?ut&&e.compressedTexSubImage2D(r.TEXTURE_2D,rt,0,0,mt.width,mt.height,_t,mt.data):e.compressedTexImage2D(r.TEXTURE_2D,rt,At,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ut&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,mt.width,mt.height,_t,Lt,mt.data):e.texImage2D(r.TEXTURE_2D,rt,At,mt.width,mt.height,0,_t,Lt,mt.data)}else if(q.isDataArrayTexture)if(I){if(ot&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Mt,At,it.width,it.height,it.depth),ut)if(q.layerUpdates.size>0){let rt=J1(it.width,it.height,q.format,q.type);for(let Q of q.layerUpdates){let Et=it.data.subarray(Q*rt/it.data.BYTES_PER_ELEMENT,(Q+1)*rt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,_t,Lt,Et)}q.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,_t,Lt,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,At,it.width,it.height,it.depth,0,_t,Lt,it.data);else if(q.isData3DTexture)I?(ot&&e.texStorage3D(r.TEXTURE_3D,Mt,At,it.width,it.height,it.depth),ut&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,_t,Lt,it.data)):e.texImage3D(r.TEXTURE_3D,0,At,it.width,it.height,it.depth,0,_t,Lt,it.data);else if(q.isFramebufferTexture){if(ot)if(I)e.texStorage2D(r.TEXTURE_2D,Mt,At,it.width,it.height);else{let rt=it.width,Q=it.height;for(let Et=0;Et<Mt;Et++)e.texImage2D(r.TEXTURE_2D,Et,At,rt,Q,0,_t,Lt,null),rt>>=1,Q>>=1}}else if(kt.length>0){if(I&&ot){let rt=Nt(kt[0]);e.texStorage2D(r.TEXTURE_2D,Mt,At,rt.width,rt.height)}for(let rt=0,Q=kt.length;rt<Q;rt++)mt=kt[rt],I?ut&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,_t,Lt,mt):e.texImage2D(r.TEXTURE_2D,rt,At,_t,Lt,mt);q.generateMipmaps=!1}else if(I){if(ot){let rt=Nt(it);e.texStorage2D(r.TEXTURE_2D,Mt,At,rt.width,rt.height)}ut&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,Lt,it)}else e.texImage2D(r.TEXTURE_2D,0,At,_t,Lt,it);p(q)&&d(W),wt.__version=X.version,q.onUpdate&&q.onUpdate(q)}A.__version=q.version}function et(A,q,F){if(q.image.length!==6)return;let W=Gt(A,q),j=q.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+F);let X=n.get(j);if(j.version!==X.__version||W===!0){e.activeTexture(r.TEXTURE0+F);let wt=Kt.getPrimaries(Kt.workingColorSpace),lt=q.colorSpace===ii?null:Kt.getPrimaries(q.colorSpace),bt=q.colorSpace===ii||wt===lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,q.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,q.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Tt=q.isCompressedTexture||q.image[0].isCompressedTexture,it=q.image[0]&&q.image[0].isDataTexture,_t=[];for(let Q=0;Q<6;Q++)!Tt&&!it?_t[Q]=g(q.image[Q],!0,i.maxCubemapSize):_t[Q]=it?q.image[Q].image:q.image[Q],_t[Q]=Ft(q,_t[Q]);let Lt=_t[0],At=s.convert(q.format,q.colorSpace),mt=s.convert(q.type),kt=v(q.internalFormat,At,mt,q.colorSpace),I=q.isVideoTexture!==!0,ot=X.__version===void 0||W===!0,ut=j.dataReady,Mt=S(q,Lt);It(r.TEXTURE_CUBE_MAP,q);let rt;if(Tt){I&&ot&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Mt,kt,Lt.width,Lt.height);for(let Q=0;Q<6;Q++){rt=_t[Q].mipmaps;for(let Et=0;Et<rt.length;Et++){let Ot=rt[Et];q.format!==vn?At!==null?I?ut&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et,0,0,Ot.width,Ot.height,At,Ot.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et,kt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et,0,0,Ot.width,Ot.height,At,mt,Ot.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et,kt,Ot.width,Ot.height,0,At,mt,Ot.data)}}}else{if(rt=q.mipmaps,I&&ot){rt.length>0&&Mt++;let Q=Nt(_t[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Mt,kt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){I?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_t[Q].width,_t[Q].height,At,mt,_t[Q].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,kt,_t[Q].width,_t[Q].height,0,At,mt,_t[Q].data);for(let Et=0;Et<rt.length;Et++){let ae=rt[Et].image[Q].image;I?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et+1,0,0,ae.width,ae.height,At,mt,ae.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et+1,kt,ae.width,ae.height,0,At,mt,ae.data)}}else{I?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,At,mt,_t[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,kt,At,mt,_t[Q]);for(let Et=0;Et<rt.length;Et++){let Ot=rt[Et];I?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et+1,0,0,At,mt,Ot.image[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et+1,kt,At,mt,Ot.image[Q])}}}p(q)&&d(r.TEXTURE_CUBE_MAP),X.__version=j.version,q.onUpdate&&q.onUpdate(q)}A.__version=q.version}function yt(A,q,F,W,j,X){let wt=s.convert(F.format,F.colorSpace),lt=s.convert(F.type),bt=v(F.internalFormat,wt,lt,F.colorSpace),Tt=n.get(q),it=n.get(F);if(it.__renderTarget=q,!Tt.__hasExternalTextures){let _t=Math.max(1,q.width>>X),Lt=Math.max(1,q.height>>X);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?e.texImage3D(j,X,bt,_t,Lt,q.depth,0,wt,lt,null):e.texImage2D(j,X,bt,_t,Lt,0,wt,lt,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),nt(q)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,W,j,it.__webglTexture,0,ct(q)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,W,j,it.__webglTexture,X),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ct(A,q,F){if(r.bindRenderbuffer(r.RENDERBUFFER,A),q.depthBuffer){let W=q.depthTexture,j=W&&W.isDepthTexture?W.type:null,X=x(q.stencilBuffer,j),wt=q.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=ct(q);nt(q)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,lt,X,q.width,q.height):F?r.renderbufferStorageMultisample(r.RENDERBUFFER,lt,X,q.width,q.height):r.renderbufferStorage(r.RENDERBUFFER,X,q.width,q.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,A)}else{let W=q.textures;for(let j=0;j<W.length;j++){let X=W[j],wt=s.convert(X.format,X.colorSpace),lt=s.convert(X.type),bt=v(X.internalFormat,wt,lt,X.colorSpace),Tt=ct(q);F&&nt(q)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt,bt,q.width,q.height):nt(q)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Tt,bt,q.width,q.height):r.renderbufferStorage(r.RENDERBUFFER,bt,q.width,q.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function St(A,q){if(q&&q.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(q.depthTexture&&q.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(q.depthTexture);W.__renderTarget=q,(!W.__webglTexture||q.depthTexture.image.width!==q.width||q.depthTexture.image.height!==q.height)&&(q.depthTexture.image.width=q.width,q.depthTexture.image.height=q.height,q.depthTexture.needsUpdate=!0),z(q.depthTexture,0);let j=W.__webglTexture,X=ct(q);if(q.depthTexture.format===Rr)nt(q)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0);else if(q.depthTexture.format===kr)nt(q)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Xt(A){let q=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(q.__boundDepthTexture!==A.depthTexture){let W=A.depthTexture;if(q.__depthDisposeCallback&&q.__depthDisposeCallback(),W){let j=()=>{delete q.__boundDepthTexture,delete q.__depthDisposeCallback,W.removeEventListener("dispose",j)};W.addEventListener("dispose",j),q.__depthDisposeCallback=j}q.__boundDepthTexture=W}if(A.depthTexture&&!q.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let W=A.texture.mipmaps;W&&W.length>0?St(q.__webglFramebuffer[0],A):St(q.__webglFramebuffer,A)}else if(F){q.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(r.FRAMEBUFFER,q.__webglFramebuffer[W]),q.__webglDepthbuffer[W]===void 0)q.__webglDepthbuffer[W]=r.createRenderbuffer(),Ct(q.__webglDepthbuffer[W],A,!1);else{let j=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=q.__webglDepthbuffer[W];r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,X)}}else{let W=A.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(r.FRAMEBUFFER,q.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,q.__webglFramebuffer),q.__webglDepthbuffer===void 0)q.__webglDepthbuffer=r.createRenderbuffer(),Ct(q.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=q.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,X)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function se(A,q,F){let W=n.get(A);q!==void 0&&yt(W.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),F!==void 0&&Xt(A)}function P(A){let q=A.texture,F=n.get(A),W=n.get(q);A.addEventListener("dispose",w);let j=A.textures,X=A.isWebGLCubeRenderTarget===!0,wt=j.length>1;if(wt||(W.__webglTexture===void 0&&(W.__webglTexture=r.createTexture()),W.__version=q.version,a.memory.textures++),X){F.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(q.mipmaps&&q.mipmaps.length>0){F.__webglFramebuffer[lt]=[];for(let bt=0;bt<q.mipmaps.length;bt++)F.__webglFramebuffer[lt][bt]=r.createFramebuffer()}else F.__webglFramebuffer[lt]=r.createFramebuffer()}else{if(q.mipmaps&&q.mipmaps.length>0){F.__webglFramebuffer=[];for(let lt=0;lt<q.mipmaps.length;lt++)F.__webglFramebuffer[lt]=r.createFramebuffer()}else F.__webglFramebuffer=r.createFramebuffer();if(wt)for(let lt=0,bt=j.length;lt<bt;lt++){let Tt=n.get(j[lt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&nt(A)===!1){F.__webglMultisampledFramebuffer=r.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let lt=0;lt<j.length;lt++){let bt=j[lt];F.__webglColorRenderbuffer[lt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,F.__webglColorRenderbuffer[lt]);let Tt=s.convert(bt.format,bt.colorSpace),it=s.convert(bt.type),_t=v(bt.internalFormat,Tt,it,bt.colorSpace,A.isXRRenderTarget===!0),Lt=ct(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,_t,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.RENDERBUFFER,F.__webglColorRenderbuffer[lt])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=r.createRenderbuffer(),Ct(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(X){e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture),It(r.TEXTURE_CUBE_MAP,q);for(let lt=0;lt<6;lt++)if(q.mipmaps&&q.mipmaps.length>0)for(let bt=0;bt<q.mipmaps.length;bt++)yt(F.__webglFramebuffer[lt][bt],A,q,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt);else yt(F.__webglFramebuffer[lt],A,q,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);p(q)&&d(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let lt=0,bt=j.length;lt<bt;lt++){let Tt=j[lt],it=n.get(Tt),_t=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_t=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(_t,it.__webglTexture),It(_t,Tt),yt(F.__webglFramebuffer,A,Tt,r.COLOR_ATTACHMENT0+lt,_t,0),p(Tt)&&d(_t)}e.unbindTexture()}else{let lt=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(lt,W.__webglTexture),It(lt,q),q.mipmaps&&q.mipmaps.length>0)for(let bt=0;bt<q.mipmaps.length;bt++)yt(F.__webglFramebuffer[bt],A,q,r.COLOR_ATTACHMENT0,lt,bt);else yt(F.__webglFramebuffer,A,q,r.COLOR_ATTACHMENT0,lt,0);p(q)&&d(lt),e.unbindTexture()}A.depthBuffer&&Xt(A)}function tt(A){let q=A.textures;for(let F=0,W=q.length;F<W;F++){let j=q[F];if(p(j)){let X=M(A),wt=n.get(j).__webglTexture;e.bindTexture(X,wt),d(X),e.unbindTexture()}}}let K=[],$=[];function J(A){if(A.samples>0){if(nt(A)===!1){let q=A.textures,F=A.width,W=A.height,j=r.COLOR_BUFFER_BIT,X=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=n.get(A),lt=q.length>1;if(lt)for(let Tt=0;Tt<q.length;Tt++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let bt=A.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Tt=0;Tt<q.length;Tt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),lt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[Tt]);let it=n.get(q[Tt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,it,0)}r.blitFramebuffer(0,0,F,W,0,0,F,W,j,r.NEAREST),l===!0&&(K.length=0,$.length=0,K.push(r.COLOR_ATTACHMENT0+Tt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(K.push(X),$.push(X),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,$)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),lt)for(let Tt=0;Tt<q.length;Tt++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,wt.__webglColorRenderbuffer[Tt]);let it=n.get(q[Tt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,it,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let q=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[q])}}}function ct(A){return Math.min(i.maxSamples,A.samples)}function nt(A){let q=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&q.__useRenderToTexture!==!1}function ht(A){let q=a.render.frame;h.get(A)!==q&&(h.set(A,q),A.update())}function Ft(A,q){let F=A.colorSpace,W=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==Gi&&F!==ii&&(Kt.getTransfer(F)===te?(W!==vn||j!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),q}function Nt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=k,this.rebindTextures=se,this.setupRenderTarget=P,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=nt}function d4(r,t){function e(n,i=ii){let s,a=Kt.getTransfer(i);if(n===On)return r.UNSIGNED_BYTE;if(n===Do)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===N1)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===F1)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===L1)return r.BYTE;if(n===U1)return r.SHORT;if(n===Or)return r.UNSIGNED_SHORT;if(n===Io)return r.INT;if(n===bi)return r.UNSIGNED_INT;if(n===Bn)return r.FLOAT;if(n===Br)return r.HALF_FLOAT;if(n===O1)return r.ALPHA;if(n===B1)return r.RGB;if(n===vn)return r.RGBA;if(n===Rr)return r.DEPTH_COMPONENT;if(n===kr)return r.DEPTH_STENCIL;if(n===z1)return r.RED;if(n===Uo)return r.RED_INTEGER;if(n===k1)return r.RG;if(n===No)return r.RG_INTEGER;if(n===Fo)return r.RGBA_INTEGER;if(n===Js||n===$s||n===Ks||n===Qs)if(a===te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Js)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Js)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ks)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===ko)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Oo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Ho||n===Go)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vo||n===Ho)return a===te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Go)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wo||n===Xo||n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===rl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Wo)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xo)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yo)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zo)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ko)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jo)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===al||n===ol)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===sl)return a===te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===cl||n===hl||n===ul)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ll)return s.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var p4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ls(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:p4,fragmentShader:m4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new Hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cc=class extends jn{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,_=null,g=typeof XRWebGLBinding<"u",p=new lc,d={},M=e.getContextAttributes(),v=null,x=null,S=[],E=[],w=new ft,C=null,y=new Ue;y.viewport=new _e;let b=new Ue;b.viewport=new _e;let R=[y,b],U=new Mo,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=S[Z];return et===void 0&&(et=new Lr,S[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=S[Z];return et===void 0&&(et=new Lr,S[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=S[Z];return et===void 0&&(et=new Lr,S[Z]=et),et.getHandSpace()};function z(Z){let et=E.indexOf(Z.inputSource);if(et===-1)return;let yt=S[et];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,c||a),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<S.length;Z++){let et=E[Z];et!==null&&(E[Z]=null,S[Z].disconnect(et))}O=null,V=null,p.reset();for(let Z in d)delete d[Z];t.setRenderTarget(v),m=null,f=null,u=null,i=null,x=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",B),i.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ct=null,St=null;M.depth&&(St=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=M.stencil?kr:Rr,Ct=M.stencil?zr:bi);let Xt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Xt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Ln(f.textureWidth,f.textureHeight,{format:vn,type:On,depthTexture:new Ds(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Ln(m.framebufferWidth,m.framebufferHeight,{format:vn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(Z){for(let et=0;et<Z.removed.length;et++){let yt=Z.removed[et],Ct=E.indexOf(yt);Ct>=0&&(E[Ct]=null,S[Ct].disconnect(yt))}for(let et=0;et<Z.added.length;et++){let yt=Z.added[et],Ct=E.indexOf(yt);if(Ct===-1){for(let Xt=0;Xt<S.length;Xt++)if(Xt>=E.length){E.push(yt),Ct=Xt;break}else if(E[Xt]===null){E[Xt]=yt,Ct=Xt;break}if(Ct===-1)break}let St=S[Ct];St&&St.connect(yt)}}let k=new L,at=new L;function dt(Z,et,yt){k.setFromMatrixPosition(et.matrixWorld),at.setFromMatrixPosition(yt.matrixWorld);let Ct=k.distanceTo(at),St=et.projectionMatrix.elements,Xt=yt.projectionMatrix.elements,se=St[14]/(St[10]-1),P=St[14]/(St[10]+1),tt=(St[9]+1)/St[5],K=(St[9]-1)/St[5],$=(St[8]-1)/St[0],J=(Xt[8]+1)/Xt[0],ct=se*$,nt=se*J,ht=Ct/(-$+J),Ft=ht*-$;if(et.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ft),Z.translateZ(ht),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),St[10]===-1)Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Nt=se+ht,A=P+ht,q=ct-Ft,F=nt+(Ct-Ft),W=tt*P/A*Nt,j=K*P/A*Nt;Z.projectionMatrix.makePerspective(q,F,W,j,Nt,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function xt(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let et=Z.near,yt=Z.far;p.texture!==null&&(p.depthNear>0&&(et=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),U.near=b.near=y.near=et,U.far=b.far=y.far=yt,(O!==U.near||V!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,V=U.far),U.layers.mask=Z.layers.mask|6,y.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let Ct=Z.parent,St=U.cameras;xt(U,Ct);for(let Xt=0;Xt<St.length;Xt++)xt(St[Xt],Ct);St.length===2?dt(U,y,b):U.projectionMatrix.copy(y.projectionMatrix),It(Z,U,Ct)};function It(Z,et,yt){yt===null?Z.matrix.copy(et.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(et.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=$a*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(Z){return d[Z]};let Gt=null;function Ht(Z,et){if(h=et.getViewerPose(c||a),_=et,h!==null){let yt=h.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let Ct=!1;yt.length!==U.cameras.length&&(U.cameras.length=0,Ct=!0);for(let P=0;P<yt.length;P++){let tt=yt[P],K=null;if(m!==null)K=m.getViewport(tt);else{let J=u.getViewSubImage(f,tt);K=J.viewport,P===0&&(t.setRenderTargetTextures(x,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(x))}let $=R[P];$===void 0&&($=new Ue,$.layers.enable(P),$.viewport=new _e,R[P]=$),$.matrix.fromArray(tt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(tt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(K.x,K.y,K.width,K.height),P===0&&(U.matrix.copy($.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ct===!0&&U.cameras.push($)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let P=u.getDepthInformation(yt[0]);P&&P.isValid&&P.texture&&p.init(P,i.renderState)}if(St&&St.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<yt.length;P++){let tt=yt[P].camera;if(tt){let K=d[tt];K||(K=new Ls,d[tt]=K);let $=u.getCameraImage(tt);K.sourceTexture=$}}}}for(let yt=0;yt<S.length;yt++){let Ct=E[yt],St=S[yt];Ct!==null&&St!==void 0&&St.update(Ct,et,c||a)}Gt&&Gt(Z,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),_=null}let zt=new a0;zt.setAnimationLoop(Ht),this.setAnimationLoop=function(Z){Gt=Z},this.dispose=function(){}}},Qi=new Un,g4=new Me;function _4(r,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,W1(r)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,M,v,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),u(p,d)):d.isMeshPhongMaterial?(s(p,d),h(p,d)):d.isMeshStandardMaterial?(s(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,x)):d.isMeshMatcapMaterial?(s(p,d),_(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),g(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,M,v):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===ze&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===ze&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let M=t.get(d),v=M.envMap,x=M.envMapRotation;v&&(p.envMap.value=v,Qi.copy(x),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),p.envMapRotation.value.setFromMatrix4(g4.makeRotationFromEuler(Qi)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,M,v){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=v*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,M){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ze&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){let M=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function x4(r,t,e,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let x=v.program;n.uniformBlockBinding(M,x)}function c(M,v){let x=i[M.id];x===void 0&&(_(M),x=h(M),i[M.id]=x,M.addEventListener("dispose",p));let S=v.program;n.updateUBOMapping(M,S);let E=t.render.frame;s[M.id]!==E&&(f(M),s[M.id]=E)}function h(M){let v=u();M.__bindingPointIndex=v;let x=r.createBuffer(),S=M.__size,E=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,S,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let v=i[M.id],x=M.uniforms,S=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let E=0,w=x.length;E<w;E++){let C=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,b=C.length;y<b;y++){let R=C[y];if(m(R,E,y,S)===!0){let U=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],V=0;for(let z=0;z<O.length;z++){let B=O[z],Y=g(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,U+V,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,V),V+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function m(M,v,x,S){let E=M.value,w=v+"_"+x;if(S[w]===void 0)return typeof E=="number"||typeof E=="boolean"?S[w]=E:S[w]=E.clone(),!0;{let C=S[w];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return S[w]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function _(M){let v=M.uniforms,x=0,S=16;for(let w=0,C=v.length;w<C;w++){let y=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,R=y.length;b<R;b++){let U=y[b],O=Array.isArray(U.value)?U.value:[U.value];for(let V=0,z=O.length;V<z;V++){let B=O[V],Y=g(B),k=x%S,at=k%Y.boundary,dt=k+at;x+=at,dt!==0&&S-dt<Y.storage&&(x+=S-dt),U.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=Y.storage}}}let E=x%S;return E>0&&(x+=S-E),M.__size=x,M.__cache={},this}function g(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){let v=M.target;v.removeEventListener("dispose",p);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function d(){for(let M in i)r.deleteBuffer(i[M]);a=[],i={},s={}}return{bind:l,update:c,dispose:d}}var gl=class{constructor(t={}){let{canvas:e=Au(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=new Uint32Array(4),g=new Int32Array(4),p=null,d=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,S=!1;this._outputColorSpace=rn;let E=0,w=0,C=null,y=-1,b=null,R=new _e,U=new _e,O=null,V=new Zt(0),z=0,B=e.width,Y=e.height,k=1,at=null,dt=null,xt=new _e(0,0,B,Y),It=new _e(0,0,B,Y),Gt=!1,Ht=new Ps,zt=!1,Z=!1,et=new Me,yt=new L,Ct=new _e,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function se(){return C===null?k:1}let P=n;function tt(T,D){return e.getContext(T,D)}try{let T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),P===null){let D="webgl2";if(P=tt(D,T),P===null)throw tt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let K,$,J,ct,nt,ht,Ft,Nt,A,q,F,W,j,X,wt,lt,bt,Tt,it,_t,Lt,At,mt,kt;function I(){K=new Nm(P),K.init(),At=new d4(P,K),$=new Cm(P,K,t,At),J=new u4(P,K),$.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),ct=new Bm(P),nt=new Q3,ht=new f4(P,K,J,nt,$,At,ct),Ft=new Pm(x),Nt=new Um(x),A=new Wd(P),mt=new wm(P,A),q=new Fm(P,A,ct,mt),F=new km(P,q,A,ct),it=new zm(P,$,ht),lt=new Rm(nt),W=new K3(x,Ft,Nt,K,$,mt,lt),j=new _4(x,nt),X=new t4,wt=new a4(K),Tt=new Em(x,Ft,Nt,J,F,m,l),bt=new c4(x,F,$),kt=new x4(P,ct,$,J),_t=new Am(P,K,ct),Lt=new Om(P,K,ct),ct.programs=W.programs,x.capabilities=$,x.extensions=K,x.properties=nt,x.renderLists=X,x.shadowMap=bt,x.state=J,x.info=ct}I();let ot=new cc(x,P);this.xr=ot,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=K.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=K.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(B,Y,!1))},this.getSize=function(T){return T.set(B,Y)},this.setSize=function(T,D,H=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,Y=D,e.width=Math.floor(T*k),e.height=Math.floor(D*k),H===!0&&(e.style.width=T+"px",e.style.height=D+"px"),this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(B*k,Y*k).floor()},this.setDrawingBufferSize=function(T,D,H){B=T,Y=D,k=H,e.width=Math.floor(T*H),e.height=Math.floor(D*H),this.setViewport(0,0,T,D)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(xt)},this.setViewport=function(T,D,H,G){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,D,H,G),J.viewport(R.copy(xt).multiplyScalar(k).round())},this.getScissor=function(T){return T.copy(It)},this.setScissor=function(T,D,H,G){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,D,H,G),J.scissor(U.copy(It).multiplyScalar(k).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(T){J.setScissorTest(Gt=T)},this.setOpaqueSort=function(T){at=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(T=!0,D=!0,H=!0){let G=0;if(T){let N=!1;if(C!==null){let st=C.texture.format;N=st===Fo||st===No||st===Uo}if(N){let st=C.texture.type,gt=st===On||st===bi||st===Or||st===zr||st===Do||st===Lo,qt=Tt.getClearColor(),vt=Tt.getClearAlpha(),Dt=qt.r,Ut=qt.g,Rt=qt.b;gt?(_[0]=Dt,_[1]=Ut,_[2]=Rt,_[3]=vt,P.clearBufferuiv(P.COLOR,0,_)):(g[0]=Dt,g[1]=Ut,g[2]=Rt,g[3]=vt,P.clearBufferiv(P.COLOR,0,g))}else G|=P.COLOR_BUFFER_BIT}D&&(G|=P.DEPTH_BUFFER_BIT),H&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Tt.dispose(),X.dispose(),wt.dispose(),nt.dispose(),Ft.dispose(),Nt.dispose(),F.dispose(),mt.dispose(),kt.dispose(),W.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Pn),ot.removeEventListener("sessionend",uh),Di.stop()};function ut(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let T=ct.autoReset,D=bt.enabled,H=bt.autoUpdate,G=bt.needsUpdate,N=bt.type;I(),ct.autoReset=T,bt.enabled=D,bt.autoUpdate=H,bt.needsUpdate=G,bt.type=N}function rt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Q(T){let D=T.target;D.removeEventListener("dispose",Q),Et(D)}function Et(T){Ot(T),nt.remove(T)}function Ot(T){let D=nt.get(T).programs;D!==void 0&&(D.forEach(function(H){W.releaseProgram(H)}),T.isShaderMaterial&&W.releaseShaderCache(T))}this.renderBufferDirect=function(T,D,H,G,N,st){D===null&&(D=St);let gt=N.isMesh&&N.matrixWorld.determinant()<0,qt=Df(T,D,H,G,N);J.setMaterial(G,gt);let vt=H.index,Dt=1;if(G.wireframe===!0){if(vt=q.getWireframeAttribute(H),vt===void 0)return;Dt=2}let Ut=H.drawRange,Rt=H.attributes.position,Yt=Ut.start*Dt,ee=(Ut.start+Ut.count)*Dt;st!==null&&(Yt=Math.max(Yt,st.start*Dt),ee=Math.min(ee,(st.start+st.count)*Dt)),vt!==null?(Yt=Math.max(Yt,0),ee=Math.min(ee,vt.count)):Rt!=null&&(Yt=Math.max(Yt,0),ee=Math.min(ee,Rt.count));let ge=ee-Yt;if(ge<0||ge===1/0)return;mt.setup(N,G,qt,H,vt);let oe,ne=_t;if(vt!==null&&(oe=A.get(vt),ne=Lt,ne.setIndex(oe)),N.isMesh)G.wireframe===!0?(J.setLineWidth(G.wireframeLinewidth*se()),ne.setMode(P.LINES)):ne.setMode(P.TRIANGLES);else if(N.isLine){let Pt=G.linewidth;Pt===void 0&&(Pt=1),J.setLineWidth(Pt*se()),N.isLineSegments?ne.setMode(P.LINES):N.isLineLoop?ne.setMode(P.LINE_LOOP):ne.setMode(P.LINE_STRIP)}else N.isPoints?ne.setMode(P.POINTS):N.isSprite&&ne.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))ne.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Pt=N._multiDrawStarts,he=N._multiDrawCounts,Qt=N._multiDrawCount,je=vt?A.get(vt).bytesPerElement:1,gr=nt.get(G).currentProgram.getUniforms();for(let tn=0;tn<Qt;tn++)gr.setValue(P,"_gl_DrawID",tn),ne.render(Pt[tn]/je,he[tn])}else if(N.isInstancedMesh)ne.renderInstances(Yt,ge,N.count);else if(H.isInstancedBufferGeometry){let Pt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,he=Math.min(H.instanceCount,Pt);ne.renderInstances(Yt,ge,he)}else ne.render(Yt,ge)};function ae(T,D,H){T.transparent===!0&&T.side===Fn&&T.forceSinglePass===!1?(T.side=ze,T.needsUpdate=!0,ya(T,D,H),T.side=Qn,T.needsUpdate=!0,ya(T,D,H),T.side=Fn):ya(T,D,H)}this.compile=function(T,D,H=null){H===null&&(H=T),d=wt.get(H),d.init(D),v.push(d),H.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),T!==H&&T.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let G=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let st=N.material;if(st)if(Array.isArray(st))for(let gt=0;gt<st.length;gt++){let qt=st[gt];ae(qt,H,N),G.add(qt)}else ae(st,H,N),G.add(st)}),d=v.pop(),G},this.compileAsync=function(T,D,H=null){let G=this.compile(T,D,H);return new Promise(N=>{function st(){if(G.forEach(function(gt){nt.get(gt).currentProgram.isReady()&&G.delete(gt)}),G.size===0){N(T);return}setTimeout(st,10)}K.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let jt=null;function Wn(T){jt&&jt(T)}function Pn(){Di.stop()}function uh(){Di.start()}let Di=new a0;Di.setAnimationLoop(Wn),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(T){jt=T,ot.setAnimationLoop(T),T===null?Di.stop():Di.start()},ot.addEventListener("sessionstart",Pn),ot.addEventListener("sessionend",uh),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(D),D=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,D,C),d=wt.get(T,v.length),d.init(D),v.push(d),et.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Ht.setFromProjectionMatrix(et,An,D.reversedDepth),Z=this.localClippingEnabled,zt=lt.init(this.clippingPlanes,Z),p=X.get(T,M.length),p.init(),M.push(p),ot.enabled===!0&&ot.isPresenting===!0){let st=x.xr.getDepthSensingMesh();st!==null&&Vl(st,D,-1/0,x.sortObjects)}Vl(T,D,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(at,dt),Xt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Xt&&Tt.addToRenderList(p,T),this.info.render.frame++,zt===!0&&lt.beginShadows();let H=d.state.shadowsArray;bt.render(H,T,D),zt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=p.opaque,N=p.transmissive;if(d.setupLights(),D.isArrayCamera){let st=D.cameras;if(N.length>0)for(let gt=0,qt=st.length;gt<qt;gt++){let vt=st[gt];dh(G,N,T,vt)}Xt&&Tt.render(T);for(let gt=0,qt=st.length;gt<qt;gt++){let vt=st[gt];fh(p,T,vt,vt.viewport)}}else N.length>0&&dh(G,N,T,D),Xt&&Tt.render(T),fh(p,T,D);C!==null&&w===0&&(ht.updateMultisampleRenderTarget(C),ht.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(x,T,D),mt.resetDefaultState(),y=-1,b=null,v.pop(),v.length>0?(d=v[v.length-1],zt===!0&&lt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Vl(T,D,H,G){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(D);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ht.intersectsSprite(T)){G&&Ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(et);let gt=F.update(T),qt=T.material;qt.visible&&p.push(T,gt,qt,H,Ct.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ht.intersectsObject(T))){let gt=F.update(T),qt=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ct.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ct.copy(gt.boundingSphere.center)),Ct.applyMatrix4(T.matrixWorld).applyMatrix4(et)),Array.isArray(qt)){let vt=gt.groups;for(let Dt=0,Ut=vt.length;Dt<Ut;Dt++){let Rt=vt[Dt],Yt=qt[Rt.materialIndex];Yt&&Yt.visible&&p.push(T,gt,Yt,H,Ct.z,Rt)}}else qt.visible&&p.push(T,gt,qt,H,Ct.z,null)}}let st=T.children;for(let gt=0,qt=st.length;gt<qt;gt++)Vl(st[gt],D,H,G)}function fh(T,D,H,G){let N=T.opaque,st=T.transmissive,gt=T.transparent;d.setupLightsView(H),zt===!0&&lt.setGlobalState(x.clippingPlanes,H),G&&J.viewport(R.copy(G)),N.length>0&&va(N,D,H),st.length>0&&va(st,D,H),gt.length>0&&va(gt,D,H),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function dh(T,D,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new Ln(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Br:On,minFilter:Si,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let st=d.state.transmissionRenderTarget[G.id],gt=G.viewport||R;st.setSize(gt.z*x.transmissionResolutionScale,gt.w*x.transmissionResolutionScale);let qt=x.getRenderTarget(),vt=x.getActiveCubeFace(),Dt=x.getActiveMipmapLevel();x.setRenderTarget(st),x.getClearColor(V),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Xt&&Tt.render(H);let Ut=x.toneMapping;x.toneMapping=ni;let Rt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),zt===!0&&lt.setGlobalState(x.clippingPlanes,G),va(T,H,G),ht.updateMultisampleRenderTarget(st),ht.updateRenderTargetMipmap(st),K.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ee=0,ge=D.length;ee<ge;ee++){let oe=D[ee],ne=oe.object,Pt=oe.geometry,he=oe.material,Qt=oe.group;if(he.side===Fn&&ne.layers.test(G.layers)){let je=he.side;he.side=ze,he.needsUpdate=!0,ph(ne,H,G,Pt,he,Qt),he.side=je,he.needsUpdate=!0,Yt=!0}}Yt===!0&&(ht.updateMultisampleRenderTarget(st),ht.updateRenderTargetMipmap(st))}x.setRenderTarget(qt,vt,Dt),x.setClearColor(V,z),Rt!==void 0&&(G.viewport=Rt),x.toneMapping=Ut}function va(T,D,H){let G=D.isScene===!0?D.overrideMaterial:null;for(let N=0,st=T.length;N<st;N++){let gt=T[N],qt=gt.object,vt=gt.geometry,Dt=gt.group,Ut=gt.material;Ut.allowOverride===!0&&G!==null&&(Ut=G),qt.layers.test(H.layers)&&ph(qt,D,H,vt,Ut,Dt)}}function ph(T,D,H,G,N,st){T.onBeforeRender(x,D,H,G,N,st),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(x,D,H,G,T,st),N.transparent===!0&&N.side===Fn&&N.forceSinglePass===!1?(N.side=ze,N.needsUpdate=!0,x.renderBufferDirect(H,D,G,N,T,st),N.side=Qn,N.needsUpdate=!0,x.renderBufferDirect(H,D,G,N,T,st),N.side=Fn):x.renderBufferDirect(H,D,G,N,T,st),T.onAfterRender(x,D,H,G,N,st)}function ya(T,D,H){D.isScene!==!0&&(D=St);let G=nt.get(T),N=d.state.lights,st=d.state.shadowsArray,gt=N.state.version,qt=W.getParameters(T,N.state,st,D,H),vt=W.getProgramCacheKey(qt),Dt=G.programs;G.environment=T.isMeshStandardMaterial?D.environment:null,G.fog=D.fog,G.envMap=(T.isMeshStandardMaterial?Nt:Ft).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?D.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",Q),Dt=new Map,G.programs=Dt);let Ut=Dt.get(vt);if(Ut!==void 0){if(G.currentProgram===Ut&&G.lightsStateVersion===gt)return gh(T,qt),Ut}else qt.uniforms=W.getUniforms(T),T.onBeforeCompile(qt,x),Ut=W.acquireProgram(qt,vt),Dt.set(vt,Ut),G.uniforms=qt.uniforms;let Rt=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=lt.uniform),gh(T,qt),G.needsLights=Uf(T),G.lightsStateVersion=gt,G.needsLights&&(Rt.ambientLightColor.value=N.state.ambient,Rt.lightProbe.value=N.state.probe,Rt.directionalLights.value=N.state.directional,Rt.directionalLightShadows.value=N.state.directionalShadow,Rt.spotLights.value=N.state.spot,Rt.spotLightShadows.value=N.state.spotShadow,Rt.rectAreaLights.value=N.state.rectArea,Rt.ltc_1.value=N.state.rectAreaLTC1,Rt.ltc_2.value=N.state.rectAreaLTC2,Rt.pointLights.value=N.state.point,Rt.pointLightShadows.value=N.state.pointShadow,Rt.hemisphereLights.value=N.state.hemi,Rt.directionalShadowMap.value=N.state.directionalShadowMap,Rt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Rt.spotShadowMap.value=N.state.spotShadowMap,Rt.spotLightMatrix.value=N.state.spotLightMatrix,Rt.spotLightMap.value=N.state.spotLightMap,Rt.pointShadowMap.value=N.state.pointShadowMap,Rt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Ut,G.uniformsList=null,Ut}function mh(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=Wr.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function gh(T,D){let H=nt.get(T);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function Df(T,D,H,G,N){D.isScene!==!0&&(D=St),ht.resetTextureUnits();let st=D.fog,gt=G.isMeshStandardMaterial?D.environment:null,qt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Gi,vt=(G.isMeshStandardMaterial?Nt:Ft).get(G.envMap||gt),Dt=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ut=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Rt=!!H.morphAttributes.position,Yt=!!H.morphAttributes.normal,ee=!!H.morphAttributes.color,ge=ni;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ge=x.toneMapping);let oe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ne=oe!==void 0?oe.length:0,Pt=nt.get(G),he=d.state.lights;if(zt===!0&&(Z===!0||T!==b)){let Be=T===b&&G.id===y;lt.setState(G,T,Be)}let Qt=!1;G.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==he.state.version||Pt.outputColorSpace!==qt||N.isBatchedMesh&&Pt.batching===!1||!N.isBatchedMesh&&Pt.batching===!0||N.isBatchedMesh&&Pt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Pt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Pt.instancing===!1||!N.isInstancedMesh&&Pt.instancing===!0||N.isSkinnedMesh&&Pt.skinning===!1||!N.isSkinnedMesh&&Pt.skinning===!0||N.isInstancedMesh&&Pt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Pt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Pt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Pt.instancingMorph===!1&&N.morphTexture!==null||Pt.envMap!==vt||G.fog===!0&&Pt.fog!==st||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==lt.numPlanes||Pt.numIntersection!==lt.numIntersection)||Pt.vertexAlphas!==Dt||Pt.vertexTangents!==Ut||Pt.morphTargets!==Rt||Pt.morphNormals!==Yt||Pt.morphColors!==ee||Pt.toneMapping!==ge||Pt.morphTargetsCount!==ne)&&(Qt=!0):(Qt=!0,Pt.__version=G.version);let je=Pt.currentProgram;Qt===!0&&(je=ya(G,D,N));let gr=!1,tn=!1,cs=!1,ue=je.getUniforms(),pn=Pt.uniforms;if(J.useProgram(je.program)&&(gr=!0,tn=!0,cs=!0),G.id!==y&&(y=G.id,tn=!0),gr||b!==T){J.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ue.setValue(P,"projectionMatrix",T.projectionMatrix),ue.setValue(P,"viewMatrix",T.matrixWorldInverse);let He=ue.map.cameraPosition;He!==void 0&&He.setValue(P,yt.setFromMatrixPosition(T.matrixWorld)),$.logarithmicDepthBuffer&&ue.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ue.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,tn=!0,cs=!0)}if(N.isSkinnedMesh){ue.setOptional(P,N,"bindMatrix"),ue.setOptional(P,N,"bindMatrixInverse");let Be=N.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ue.setValue(P,"boneTexture",Be.boneTexture,ht))}N.isBatchedMesh&&(ue.setOptional(P,N,"batchingTexture"),ue.setValue(P,"batchingTexture",N._matricesTexture,ht),ue.setOptional(P,N,"batchingIdTexture"),ue.setValue(P,"batchingIdTexture",N._indirectTexture,ht),ue.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&ue.setValue(P,"batchingColorTexture",N._colorsTexture,ht));let mn=H.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&it.update(N,H,je),(tn||Pt.receiveShadow!==N.receiveShadow)&&(Pt.receiveShadow=N.receiveShadow,ue.setValue(P,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(pn.envMap.value=vt,pn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&D.environment!==null&&(pn.envMapIntensity.value=D.environmentIntensity),tn&&(ue.setValue(P,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&Lf(pn,cs),st&&G.fog===!0&&j.refreshFogUniforms(pn,st),j.refreshMaterialUniforms(pn,G,k,Y,d.state.transmissionRenderTarget[T.id]),Wr.upload(P,mh(Pt),pn,ht)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Wr.upload(P,mh(Pt),pn,ht),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ue.setValue(P,"center",N.center),ue.setValue(P,"modelViewMatrix",N.modelViewMatrix),ue.setValue(P,"normalMatrix",N.normalMatrix),ue.setValue(P,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Be=G.uniformsGroups;for(let He=0,Hl=Be.length;He<Hl;He++){let Li=Be[He];kt.update(Li,je),kt.bind(Li,je)}}return je}function Lf(T,D){T.ambientLightColor.needsUpdate=D,T.lightProbe.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function Uf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,D,H){let G=nt.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),nt.get(T.texture).__webglTexture=D,nt.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,D){let H=nt.get(T);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0};let Nf=P.createFramebuffer();this.setRenderTarget=function(T,D=0,H=0){C=T,E=D,w=H;let G=!0,N=null,st=!1,gt=!1;if(T){let vt=nt.get(T);if(vt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(vt.__webglFramebuffer===void 0)ht.setupRenderTarget(T);else if(vt.__hasExternalTextures)ht.rebindTextures(T,nt.get(T.texture).__webglTexture,nt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Rt=T.depthTexture;if(vt.__boundDepthTexture!==Rt){if(Rt!==null&&nt.has(Rt)&&(T.width!==Rt.image.width||T.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(gt=!0);let Ut=nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[D])?N=Ut[D][H]:N=Ut[D],st=!0):T.samples>0&&ht.useMultisampledRTT(T)===!1?N=nt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[H]:N=Ut,R.copy(T.viewport),U.copy(T.scissor),O=T.scissorTest}else R.copy(xt).multiplyScalar(k).floor(),U.copy(It).multiplyScalar(k).floor(),O=Gt;if(H!==0&&(N=Nf),J.bindFramebuffer(P.FRAMEBUFFER,N)&&G&&J.drawBuffers(T,N),J.viewport(R),J.scissor(U),J.setScissorTest(O),st){let vt=nt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,vt.__webglTexture,H)}else if(gt){let vt=D;for(let Dt=0;Dt<T.textures.length;Dt++){let Ut=nt.get(T.textures[Dt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Dt,Ut.__webglTexture,H,vt)}}else if(T!==null&&H!==0){let vt=nt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,vt.__webglTexture,H)}y=-1},this.readRenderTargetPixels=function(T,D,H,G,N,st,gt,qt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&gt!==void 0&&(vt=vt[gt]),vt){J.bindFramebuffer(P.FRAMEBUFFER,vt);try{let Dt=T.textures[qt],Ut=Dt.format,Rt=Dt.type;if(!$.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=T.width-G&&H>=0&&H<=T.height-N&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+qt),P.readPixels(D,H,G,N,At.convert(Ut),At.convert(Rt),st))}finally{let Dt=C!==null?nt.get(C).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,D,H,G,N,st,gt,qt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&gt!==void 0&&(vt=vt[gt]),vt)if(D>=0&&D<=T.width-G&&H>=0&&H<=T.height-N){J.bindFramebuffer(P.FRAMEBUFFER,vt);let Dt=T.textures[qt],Ut=Dt.format,Rt=Dt.type;if(!$.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Yt),P.bufferData(P.PIXEL_PACK_BUFFER,st.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+qt),P.readPixels(D,H,G,N,At.convert(Ut),At.convert(Rt),0);let ee=C!==null?nt.get(C).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,ee);let ge=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Cu(P,ge,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Yt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,st),P.deleteBuffer(Yt),P.deleteSync(ge),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,D=null,H=0){let G=Math.pow(2,-H),N=Math.floor(T.image.width*G),st=Math.floor(T.image.height*G),gt=D!==null?D.x:0,qt=D!==null?D.y:0;ht.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,gt,qt,N,st),J.unbindTexture()};let Ff=P.createFramebuffer(),Of=P.createFramebuffer();this.copyTextureToTexture=function(T,D,H=null,G=null,N=0,st=null){st===null&&(N!==0?(Pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=N,N=0):st=0);let gt,qt,vt,Dt,Ut,Rt,Yt,ee,ge,oe=T.isCompressedTexture?T.mipmaps[st]:T.image;if(H!==null)gt=H.max.x-H.min.x,qt=H.max.y-H.min.y,vt=H.isBox3?H.max.z-H.min.z:1,Dt=H.min.x,Ut=H.min.y,Rt=H.isBox3?H.min.z:0;else{let mn=Math.pow(2,-N);gt=Math.floor(oe.width*mn),qt=Math.floor(oe.height*mn),T.isDataArrayTexture?vt=oe.depth:T.isData3DTexture?vt=Math.floor(oe.depth*mn):vt=1,Dt=0,Ut=0,Rt=0}G!==null?(Yt=G.x,ee=G.y,ge=G.z):(Yt=0,ee=0,ge=0);let ne=At.convert(D.format),Pt=At.convert(D.type),he;D.isData3DTexture?(ht.setTexture3D(D,0),he=P.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(ht.setTexture2DArray(D,0),he=P.TEXTURE_2D_ARRAY):(ht.setTexture2D(D,0),he=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);let Qt=P.getParameter(P.UNPACK_ROW_LENGTH),je=P.getParameter(P.UNPACK_IMAGE_HEIGHT),gr=P.getParameter(P.UNPACK_SKIP_PIXELS),tn=P.getParameter(P.UNPACK_SKIP_ROWS),cs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,oe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,oe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Dt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ut),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Rt);let ue=T.isDataArrayTexture||T.isData3DTexture,pn=D.isDataArrayTexture||D.isData3DTexture;if(T.isDepthTexture){let mn=nt.get(T),Be=nt.get(D),He=nt.get(mn.__renderTarget),Hl=nt.get(Be.__renderTarget);J.bindFramebuffer(P.READ_FRAMEBUFFER,He.__webglFramebuffer),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hl.__webglFramebuffer);for(let Li=0;Li<vt;Li++)ue&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,nt.get(T).__webglTexture,N,Rt+Li),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,nt.get(D).__webglTexture,st,ge+Li)),P.blitFramebuffer(Dt,Ut,gt,qt,Yt,ee,gt,qt,P.DEPTH_BUFFER_BIT,P.NEAREST);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||T.isRenderTargetTexture||nt.has(T)){let mn=nt.get(T),Be=nt.get(D);J.bindFramebuffer(P.READ_FRAMEBUFFER,Ff),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,Of);for(let He=0;He<vt;He++)ue?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mn.__webglTexture,N,Rt+He):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mn.__webglTexture,N),pn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.__webglTexture,st,ge+He):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Be.__webglTexture,st),N!==0?P.blitFramebuffer(Dt,Ut,gt,qt,Yt,ee,gt,qt,P.COLOR_BUFFER_BIT,P.NEAREST):pn?P.copyTexSubImage3D(he,st,Yt,ee,ge+He,Dt,Ut,gt,qt):P.copyTexSubImage2D(he,st,Yt,ee,Dt,Ut,gt,qt);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else pn?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(he,st,Yt,ee,ge,gt,qt,vt,ne,Pt,oe.data):D.isCompressedArrayTexture?P.compressedTexSubImage3D(he,st,Yt,ee,ge,gt,qt,vt,ne,oe.data):P.texSubImage3D(he,st,Yt,ee,ge,gt,qt,vt,ne,Pt,oe):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,st,Yt,ee,gt,qt,ne,Pt,oe.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,st,Yt,ee,oe.width,oe.height,ne,oe.data):P.texSubImage2D(P.TEXTURE_2D,st,Yt,ee,gt,qt,ne,Pt,oe);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,je),P.pixelStorei(P.UNPACK_SKIP_PIXELS,gr),P.pixelStorei(P.UNPACK_SKIP_ROWS,tn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,cs),st===0&&D.generateMipmaps&&P.generateMipmap(he),J.unbindTexture()},this.initRenderTarget=function(T){nt.get(T).__webglFramebuffer===void 0&&ht.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ht.setTextureCube(T,0):T.isData3DTexture?ht.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ht.setTexture2DArray(T,0):ht.setTexture2D(T,0),J.unbindTexture()},this.resetState=function(){E=0,w=0,C=null,J.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};function ri(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function x0(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var $e={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Zr={duration:.5,overwrite:!1,delay:0},Cc,Re,ce,Mn=1e8,re=1/Mn,xc=Math.PI*2,v4=xc/4,y4=0,v0=Math.sqrt,M4=Math.cos,q4=Math.sin,we=function(t){return typeof t=="string"},xe=function(t){return typeof t=="function"},ai=function(t){return typeof t=="number"},wl=function(t){return typeof t>"u"},Hn=function(t){return typeof t=="object"},Je=function(t){return t!==!1},Rc=function(){return typeof window<"u"},xl=function(t){return xe(t)||we(t)},y0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Fe=Array.isArray,vc=/(?:-?\.?\d|\.)+/gi,Pc=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,rr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,uc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Ic=/[+-]=-?[.\d]+/,M0=/[^,'"\[\]\s]+/gi,S4=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,de,kn,yc,Dc,fn={},ql={},q0,S0=function(t){return(ql=Jr(t,fn))&&Oe},Al=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},sa=function(t,e){return!e&&console.warn(t)},b0=function(t,e){return t&&(fn[t]=e)&&ql&&(ql[t]=e)||fn},aa=function(){return 0},b4={suppressEvents:!0,isStart:!0,kill:!1},vl={suppressEvents:!0,kill:!1},T4={suppressEvents:!0},Lc={},Ei=[],Mc={},T0,Ye={},fc={},u0=30,yl=[],Uc="",Nc=function(t){var e=t[0],n,i;if(Hn(e)||xe(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=yl.length;i--&&!yl[i].targetTest(e););n=yl[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new zc(t[i],n)))||t.splice(i,1);return t},wi=function(t){return t._gsap||Nc(qn(t))[0]._gsap},Fc=function(t,e,n){return(n=t[e])&&xe(n)?t[e]():wl(n)&&t.getAttribute&&t.getAttribute(e)||n},ke=function(t,e){return(t=t.split(",")).forEach(e)||t},ve=function(t){return Math.round(t*1e5)/1e5||0},be=function(t){return Math.round(t*1e7)/1e7||0},sr=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},E4=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Sl=function(){var t=Ei.length,e=Ei.slice(0),n,i;for(Mc={},Ei.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Oc=function(t){return!!(t._initted||t._startAt||t.add)},E0=function(t,e,n,i){Ei.length&&!Re&&Sl(),t.render(e,n,i||!!(Re&&e<0&&Oc(t))),Ei.length&&!Re&&Sl()},w0=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(M0).length<2?e:we(t)?t.trim():t},A0=function(t){return t},dn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},w4=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Jr=function(t,e){for(var n in e)t[n]=e[n];return t},f0=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Hn(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},bl=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},na=function(t){var e=t.parent||de,n=t.keyframes?w4(Fe(t.keyframes)):dn;if(Je(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},A4=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},C0=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=t[i],o;if(s)for(o=e[s];a&&a[s]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=a,e.parent=e._dp=t,e},Cl=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,a=e._next;s?s._next=a:t[n]===e&&(t[n]=a),a?a._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Ai=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},er=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},C4=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},qc=function(t,e,n,i){return t._startAt&&(Re?t._startAt.revert(vl):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},R4=function r(t){return!t||t._ts&&r(t.parent)},d0=function(t){return t._repeat?$r(t._tTime,t=t.duration()+t._rDelay)*t:0},$r=function(t,e){var n=Math.floor(t=be(t/e));return t&&n===t?n-1:n},Tl=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Rl=function(t){return t._end=be(t._start+(t._tDur/Math.abs(t._ts||t._rts||re)||0))},Pl=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=be(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Rl(t),n._dirty||er(n,t)),t},R0=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Tl(t.rawTime(),e),(!e._dur||ca(0,e.totalDuration(),n)-e._tTime>re)&&e.render(n,!0)),er(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-re}},Vn=function(t,e,n,i){return e.parent&&Ai(e),e._start=be((ai(n)?n:n||t!==de?yn(t,n,e):t._time)+e._delay),e._end=be(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),C0(t,e,"_first","_last",t._sort?"_start":0),Sc(e)||(t._recent=e),i||R0(t,e),t._ts<0&&Pl(t,t._tTime),t},P0=function(t,e){return(fn.ScrollTrigger||Al("scrollTrigger",e))&&fn.ScrollTrigger.create(e,t)},I0=function(t,e,n,i,s){if(Hc(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Re&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&T0!==Ze.frame)return Ei.push(t),t._lazy=[s,i],1},P4=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},Sc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},I4=function(t,e,n,i){var s=t.ratio,a=e<0||!e&&(!t._start&&P4(t)&&!(!t._initted&&Sc(t))||(t._ts<0||t._dp._ts<0)&&!Sc(t))?0:1,o=t._rDelay,l=0,c,h,u;if(o&&t._repeat&&(l=ca(0,t._tDur,e),h=$r(l,o),t._yoyo&&h&1&&(a=1-a),h!==$r(t._tTime,o)&&(s=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==s||Re||i||t._zTime===re||!e&&t._zTime){if(!t._initted&&I0(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?re:0),n||(n=e&&!u),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&qc(t,e,n,!0),t._onUpdate&&!n&&un(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&un(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&Ai(t,1),!n&&!Re&&(un(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},D4=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Kr=function(t,e,n,i){var s=t._repeat,a=be(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=s?s<0?1e10:be(a*(s+1)+t._rDelay*s):a,o>0&&!i&&Pl(t,t._tTime=t._tDur*o),t.parent&&Rl(t),n||er(t.parent,t),t},p0=function(t){return t instanceof Ce?er(t):Kr(t,t._dur)},L4={_start:0,endTime:aa,totalDuration:aa},yn=function r(t,e,n){var i=t.labels,s=t._recent||L4,a=t.duration()>=Mn?s.endTime(!1):t._dur,o,l,c;return we(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=a),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(Fe(n)?n[0]:n).totalDuration()),o>1?r(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},ia=function(t,e,n){var i=ai(e[1]),s=(i?2:1)+(t<2?0:1),a=e[s],o,l;if(i&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Je(l.vars.inherit)&&l.parent;a.immediateRender=Je(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[s-1]}return new qe(e[0],a,e[s+1])},Ci=function(t,e){return t||t===0?e(t):e},ca=function(t,e,n){return n<t?t:n>e?e:n},Pe=function(t,e){return!we(t)||!(e=S4.exec(t))?"":e[1]},U4=function(t,e,n){return Ci(n,function(i){return ca(t,e,i)})},bc=[].slice,D0=function(t,e){return t&&Hn(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Hn(t[0]))&&!t.nodeType&&t!==kn},N4=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return we(i)&&!e||D0(i,1)?(s=n).push.apply(s,qn(i)):n.push(i)})||n},qn=function(t,e,n){return ce&&!e&&ce.selector?ce.selector(t):we(t)&&!n&&(yc||!Qr())?bc.call((e||Dc).querySelectorAll(t),0):Fe(t)?N4(t,n):D0(t)?bc.call(t,0):t?[t]:[]},Tc=function(t){return t=qn(t)[0]||sa("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return qn(e,n.querySelectorAll?n:n===t?sa("Invalid scope")||Dc.createElement("div"):t)}},L0=function(t){return t.sort(function(){return .5-Math.random()})},U0=function(t){if(xe(t))return t;var e=Hn(t)?t:{each:t},n=nr(e.ease),i=e.from||0,s=parseFloat(e.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,h=i,u=i;return we(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],u=i[1]),function(f,m,_){var g=(_||e).length,p=a[g],d,M,v,x,S,E,w,C,y;if(!p){if(y=e.grid==="auto"?0:(e.grid||[1,Mn])[1],!y){for(w=-Mn;w<(w=_[y++].getBoundingClientRect().left)&&y<g;);y<g&&y--}for(p=a[g]=[],d=l?Math.min(y,g)*h-.5:i%y,M=y===Mn?0:l?g*u/y-.5:i/y|0,w=0,C=Mn,E=0;E<g;E++)v=E%y-d,x=M-(E/y|0),p[E]=S=c?Math.abs(c==="y"?x:v):v0(v*v+x*x),S>w&&(w=S),S<C&&(C=S);i==="random"&&L0(p),p.max=w-C,p.min=C,p.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(y>g?g-1:c?c==="y"?g/y:y:Math.max(y,g/y))||0)*(i==="edges"?-1:1),p.b=g<0?s-g:s,p.u=Pe(e.amount||e.each)||0,n=n&&g<0?G0(n):n}return g=(p[f]-p.min)/p.max||0,be(p.b+(n?n(g):g)*p.v)+p.u}},Ec=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=be(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(ai(n)?0:Pe(n))}},N0=function(t,e){var n=Fe(t),i,s;return!n&&Hn(t)&&(i=n=t.radius||Mn,t.values?(t=qn(t.values),(s=!ai(t[0]))&&(i*=i)):t=Ec(t.increment)),Ci(e,n?xe(t)?function(a){return s=t(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=Mn,h=0,u=t.length,f,m;u--;)s?(f=t[u].x-o,m=t[u].y-l,f=f*f+m*m):f=Math.abs(t[u]-o),f<c&&(c=f,h=u);return h=!i||c<=i?t[h]:a,s||h===a||ai(a)?h:h+Pe(a)}:Ec(t))},F0=function(t,e,n,i){return Ci(Fe(t)?!e:n===!0?!!(n=0):!i,function(){return Fe(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},F4=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,a){return a(s)},i)}},O4=function(t,e){return function(n){return t(parseFloat(n))+(e||Pe(n))}},B4=function(t,e,n){return B0(t,e,0,1,n)},O0=function(t,e,n){return Ci(n,function(i){return t[~~e(i)]})},z4=function r(t,e,n){var i=e-t;return Fe(t)?O0(t,r(0,t.length),e):Ci(n,function(s){return(i+(s-t)%i)%i+t})},k4=function r(t,e,n){var i=e-t,s=i*2;return Fe(t)?O0(t,r(0,t.length-1),e):Ci(n,function(a){return a=(s+(a-t)%s)%s||0,t+(a>i?s-a:a)})},jr=function(t){for(var e=0,n="",i,s,a,o;~(i=t.indexOf("random(",e));)a=t.indexOf(")",i),o=t.charAt(i+7)==="[",s=t.substr(i+7,a-i-7).match(o?M0:vc),n+=t.substr(e,i-e)+F0(o?s:+s[0],o?0:+s[1],+s[2]||1e-5),e=a+1;return n+t.substr(e,t.length-e)},B0=function(t,e,n,i,s){var a=e-t,o=i-n;return Ci(s,function(l){return n+((l-t)/a*o||0)})},V4=function r(t,e,n,i){var s=isNaN(t+e)?0:function(m){return(1-m)*t+m*e};if(!s){var a=we(t),o={},l,c,h,u,f;if(n===!0&&(i=1)&&(n=null),a)t={p:t},e={p:e};else if(Fe(t)&&!Fe(e)){for(h=[],u=t.length,f=u-2,c=1;c<u;c++)h.push(r(t[c-1],t[c]));u--,s=function(_){_*=u;var g=Math.min(f,~~_);return h[g](_-g)},n=e}else i||(t=Jr(Fe(t)?[]:{},t));if(!h){for(l in e)kc.call(o,t,l,"get",e[l]);s=function(_){return Xc(_,o)||(a?t.p:t)}}}return Ci(n,s)},m0=function(t,e,n){var i=t.labels,s=Mn,a,o,l;for(a in i)o=i[a]-e,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},un=function(t,e,n){var i=t.vars,s=i[e],a=ce,o=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&Ei.length&&Sl(),o&&(ce=o),h=l?s.apply(c,l):s.call(c),ce=a,h},ta=function(t){return Ai(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Re),t.progress()<1&&un(t,"onInterrupt"),t},Yr,z0=[],k0=function(t){if(t)if(t=!t.name&&t.default||t,Rc()||t.headless){var e=t.name,n=xe(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:aa,render:Xc,add:kc,kill:r5,modifier:i5,rawVars:0},a={targetTest:0,get:0,getSetter:Il,aliases:{},register:0};if(Qr(),t!==i){if(Ye[e])return;dn(i,dn(bl(t,s),a)),Jr(i.prototype,Jr(s,bl(t,a))),Ye[i.prop=e]=i,t.targetTest&&(yl.push(i),Lc[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}b0(e,i),t.register&&t.register(Oe,i,Ve)}else z0.push(t)},ie=255,ea={aqua:[0,ie,ie],lime:[0,ie,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ie],navy:[0,0,128],white:[ie,ie,ie],olive:[128,128,0],yellow:[ie,ie,0],orange:[ie,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ie,0,0],pink:[ie,192,203],cyan:[0,ie,ie],transparent:[ie,ie,ie,0]},dc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*ie+.5|0},V0=function(t,e,n){var i=t?ai(t)?[t>>16,t>>8&ie,t&ie]:0:ea.black,s,a,o,l,c,h,u,f,m,_;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ea[t])i=ea[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+s+s+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&ie,i&ie,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&ie,t&ie]}else if(t.substr(0,3)==="hsl"){if(i=_=t.match(vc),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,a=h<=.5?h*(c+1):h+c-h*c,s=h*2-a,i.length>3&&(i[3]*=1),i[0]=dc(l+1/3,s,a),i[1]=dc(l,s,a),i[2]=dc(l-1/3,s,a);else if(~t.indexOf("="))return i=t.match(Pc),n&&i.length<4&&(i[3]=1),i}else i=t.match(vc)||ea.transparent;i=i.map(Number)}return e&&!_&&(s=i[0]/ie,a=i[1]/ie,o=i[2]/ie,u=Math.max(s,a,o),f=Math.min(s,a,o),h=(u+f)/2,u===f?l=c=0:(m=u-f,c=h>.5?m/(2-u-f):m/(u+f),l=u===s?(a-o)/m+(a<o?6:0):u===a?(o-s)/m+2:(s-a)/m+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},H0=function(t){var e=[],n=[],i=-1;return t.split(si).forEach(function(s){var a=s.match(rr)||[];e.push.apply(e,a),n.push(i+=a.length+1)}),e.c=n,e},g0=function(t,e,n){var i="",s=(t+i).match(si),a=e?"hsla(":"rgba(",o=0,l,c,h,u;if(!s)return t;if(s=s.map(function(f){return(f=V0(f,e,1))&&a+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=H0(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(si,"1").split(rr),u=c.length-1;o<u;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(si),u=c.length-1;o<u;o++)i+=c[o]+s[o];return i+c[u]},si=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ea)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),H4=/hsl[a]?\(/,Bc=function(t){var e=t.join(" "),n;if(si.lastIndex=0,si.test(e))return n=H4.test(e),t[1]=g0(t[1],n),t[0]=g0(t[0],n,H0(t[1])),!0},oa,Ze=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,h,u,f,m,_=function g(p){var d=r()-i,M=p===!0,v,x,S,E;if((d>t||d<0)&&(n+=d-e),i+=d,S=i-n,v=S-a,(v>0||M)&&(E=++u.frame,f=S-u.time*1e3,u.time=S=S/1e3,a+=v+(v>=s?4:s-v),x=1),M||(l=c(g)),x)for(m=0;m<o.length;m++)o[m](S,f,E,p)};return u={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){q0&&(!yc&&Rc()&&(kn=yc=window,Dc=kn.document||{},fn.gsap=Oe,(kn.gsapVersions||(kn.gsapVersions=[])).push(Oe.version),S0(ql||kn.GreenSockGlobals||!kn.gsap&&kn||{}),z0.forEach(k0)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(p){return setTimeout(p,a-u.time*1e3+1|0)},oa=1,_(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),oa=0,c=aa},lagSmoothing:function(p,d){t=p||1/0,e=Math.min(d||33,t)},fps:function(p){s=1e3/(p||240),a=u.time*1e3+s},add:function(p,d,M){var v=d?function(x,S,E,w){p(x,S,E,w),u.remove(v)}:p;return u.remove(p),o[M?"unshift":"push"](v),Qr(),v},remove:function(p,d){~(d=o.indexOf(p))&&o.splice(d,1)&&m>=d&&m--},_listeners:o},u})(),Qr=function(){return!oa&&Ze.wake()},Jt={},G4=/^[\d.\-M][\d.\-,\s]/,W4=/["']/g,X4=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(W4,"").trim():+c,i=l.substr(o+1).trim();return e},Y4=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Z4=function(t){var e=(t+"").split("("),n=Jt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[X4(e[1])]:Y4(t).split(",").map(w0)):Jt._CE&&G4.test(t)?Jt._CE("",t):n},G0=function(t){return function(e){return 1-t(1-e)}},W0=function r(t,e){for(var n=t._first,i;n;)n instanceof Ce?r(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?r(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},nr=function(t,e){return t&&(xe(t)?t:Jt[t]||Z4(t))||e},ar=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},a;return ke(t,function(o){Jt[o]=fn[o]=s,Jt[a=o.toLowerCase()]=n;for(var l in s)Jt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Jt[o+"."+l]=s[l]}),s},X0=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},pc=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),a=s/xc*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*q4((h-a)*s)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:X0(o);return s=xc/s,l.config=function(c,h){return r(t,c,h)},l},mc=function r(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:X0(n);return i.config=function(s){return r(t,s)},i};ke("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;ar(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Jt.Linear.easeNone=Jt.none=Jt.Linear.easeIn;ar("Elastic",pc("in"),pc("out"),pc());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(o){return o<e?r*o*o:o<n?r*Math.pow(o-1.5/t,2)+.75:o<i?r*(o-=2.25/t)*o+.9375:r*Math.pow(o-2.625/t,2)+.984375};ar("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);ar("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});ar("Circ",function(r){return-(v0(1-r*r)-1)});ar("Sine",function(r){return r===1?1:-M4(r*v4)+1});ar("Back",mc("in"),mc("out"),mc());Jt.SteppedEase=Jt.steps=fn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,a=1-re;return function(o){return((i*ca(0,a,o)|0)+s)*n}}};Zr.ease=Jt["quad.out"];ke("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Uc+=r+","+r+"Params,"});var zc=function(t,e){this.id=y4++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Fc,this.set=e?e.getSetter:Il},la=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Kr(this,+e.duration,1,1),this.data=e.data,ce&&(this._ctx=ce,ce.data.push(this)),oa||Ze.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Kr(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Qr(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Pl(this,n),!s._dp||s.parent||R0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Vn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===re||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),E0(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+d0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+d0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?$r(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-re?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Tl(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-re?0:this._rts,this.totalTime(ca(-Math.abs(this._delay),this.totalDuration(),s),i!==!1),Rl(this),C4(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Qr(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==re&&(this._tTime-=re)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Vn(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Je(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Tl(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=T4);var i=Re;return Re=n,Oc(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Re=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,p0(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,p0(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(yn(this,n),Je(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Je(i)),this._dur||(this._zTime=-re),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-re:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-re,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-re)},t.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},t.then=function(n){var i=this;return new Promise(function(s){var a=xe(n)?n:A0,o=function(){var c=i.then;i.then=null,xe(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=c),s(a),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?o():i._prom=o})},t.kill=function(){ta(this)},r})();dn(la.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-re,_prom:0,_ps:!1,_rts:1});var Ce=(function(r){x0(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Je(n.sortChildren),de&&Vn(n.parent||de,ri(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&P0(ri(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,a){return ia(0,arguments,this),this},e.from=function(i,s,a){return ia(1,arguments,this),this},e.fromTo=function(i,s,a,o){return ia(2,arguments,this),this},e.set=function(i,s,a){return s.duration=0,s.parent=this,na(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new qe(i,s,yn(this,a),1),this},e.call=function(i,s,a){return Vn(this,qe.delayedCall(0,i,s),a)},e.staggerTo=function(i,s,a,o,l,c,h){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new qe(i,a,yn(this,l)),this},e.staggerFrom=function(i,s,a,o,l,c,h){return a.runBackwards=1,na(a).immediateRender=Je(a.immediateRender),this.staggerTo(i,s,a,o,l,c,h)},e.staggerFromTo=function(i,s,a,o,l,c,h,u){return o.startAt=a,na(o).immediateRender=Je(o.immediateRender),this.staggerTo(i,s,o,l,c,h,u)},e.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:be(i),u=this._zTime<0!=i<0&&(this._initted||!c),f,m,_,g,p,d,M,v,x,S,E,w;if(this!==de&&h>l&&i>=0&&(h=l),h!==this._tTime||a||u){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),f=h,x=this._start,v=this._ts,d=!v,u&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,a);if(f=be(h%p),h===l?(g=this._repeat,f=c):(S=be(h/p),g=~~S,g&&g===S&&(f=c,g--),f>c&&(f=c)),S=$r(this._tTime,p),!o&&this._tTime&&S!==g&&this._tTime-S*p-this._dur<=0&&(S=g),E&&g&1&&(f=c-f,w=1),g!==S&&!this._lock){var C=E&&S&1,y=C===(E&&g&1);if(g<S&&(C=!C),o=C?0:h%c?c:h,this._lock=1,this.render(o||(w?0:be(g*p)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&un(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1),o&&o!==this._time||d!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,y&&(this._lock=2,o=C?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!d)return this;W0(this,w)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=D4(this,be(o),be(f)),M&&(h-=f-(f=M._start))),this._tTime=h,this._time=f,this._act=!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&!s&&!S&&(un(this,"onStart"),this._tTime!==h))return this;if(f>=o&&i>=0)for(m=this._first;m;){if(_=m._next,(m._act||f>=m._start)&&m._ts&&M!==m){if(m.parent!==this)return this.render(i,s,a);if(m.render(m._ts>0?(f-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(f-m._start)*m._ts,s,a),f!==this._time||!this._ts&&!d){M=0,_&&(h+=this._zTime=-re);break}}m=_}else{m=this._last;for(var b=i<0?i:f;m;){if(_=m._prev,(m._act||b<=m._end)&&m._ts&&M!==m){if(m.parent!==this)return this.render(i,s,a);if(m.render(m._ts>0?(b-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(b-m._start)*m._ts,s,a||Re&&Oc(m)),f!==this._time||!this._ts&&!d){M=0,_&&(h+=this._zTime=b?-re:re);break}}m=_}}if(M&&!s&&(this.pause(),M.render(f>=o?0:-re)._zTime=f>=o?1:-1,this._ts))return this._start=x,Rl(this),this.render(i,s,a);this._onUpdate&&!s&&un(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(x===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Ai(this,1),!s&&!(i<0&&!o)&&(h||o||!l)&&(un(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var a=this;if(ai(s)||(s=yn(this,s,i)),!(i instanceof la)){if(Fe(i))return i.forEach(function(o){return a.add(o,s)}),this;if(we(i))return this.addLabel(i,s);if(xe(i))i=qe.delayedCall(0,i);else return this}return this!==i?Vn(this,i,s):this},e.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-Mn);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof qe?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},e.remove=function(i){return we(i)?this.removeLabel(i):xe(i)?this.killTweensOf(i):(i.parent===this&&Cl(this,i),i===this._recent&&(this._recent=this._last),er(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=be(Ze.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=yn(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,a){var o=qe.delayedCall(0,s||aa,a);return o.data="isPause",this._hasPause=1,Vn(this,o,yn(this,i))},e.removePause=function(i){var s=this._first;for(i=yn(this,i);s;)s._start===i&&s.data==="isPause"&&Ai(s),s=s._next},e.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Ti!==o[l]&&o[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var a=[],o=qn(i),l=this._first,c=ai(s),h;l;)l instanceof qe?E4(l._targets,o)&&(c?(!Ti||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(h=l.getTweensOf(o,s)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(i,s){s=s||{};var a=this,o=yn(a,i),l=s,c=l.startAt,h=l.onStart,u=l.onStartParams,f=l.immediateRender,m,_=qe.to(a,dn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||re,onStart:function(){if(a.pause(),!m){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());_._dur!==p&&Kr(_,p,0,1).render(_._time,!0,!0),m=1}h&&h.apply(_,u||[])}},s));return f?_.render(0):_},e.tweenFromTo=function(i,s,a){return this.tweenTo(s,dn({startAt:{time:yn(this,i)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),m0(this,yn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),m0(this,yn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+re)},e.shiftChildren=function(i,s,a){a===void 0&&(a=0);for(var o=this._first,l=this.labels,c;o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return er(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),er(this)},e.totalDuration=function(i){var s=0,a=this,o=a._last,l=Mn,c,h,u;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(u=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Vn(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(s-=h,(!u&&!a._dp||u&&u.smoothChildTiming)&&(a._start+=h/a._ts,a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;Kr(a,a===de&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(i){if(de._ts&&(E0(de,Tl(i,de)),T0=Ze.frame),Ze.frame>=u0){u0+=$e.autoSleep||120;var s=de._first;if((!s||!s._ts)&&$e.autoSleep&&Ze._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Ze.sleep()}}},t})(la);dn(Ce.prototype,{_lock:0,_hasPause:0,_forcing:0});var J4=function(t,e,n,i,s,a,o){var l=new Ve(this._pt,t,e,0,1,Wc,null,s),c=0,h=0,u,f,m,_,g,p,d,M;for(l.b=n,l.e=i,n+="",i+="",(d=~i.indexOf("random("))&&(i=jr(i)),a&&(M=[n,i],a(M,t,e),n=M[0],i=M[1]),f=n.match(uc)||[];u=uc.exec(i);)_=u[0],g=i.substring(c,u.index),m?m=(m+1)%5:g.substr(-5)==="rgba("&&(m=1),_!==f[h++]&&(p=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:p,c:_.charAt(1)==="="?sr(p,_)-p:parseFloat(_)-p,m:m&&m<4?Math.round:0},c=uc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Ic.test(i)||d)&&(l.e=0),this._pt=l,l},kc=function(t,e,n,i,s,a,o,l,c,h){xe(i)&&(i=i(s||0,t,a));var u=t[e],f=n!=="get"?n:xe(u)?c?t[e.indexOf("set")||!xe(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,m=xe(u)?c?t5:J0:Gc,_;if(we(i)&&(~i.indexOf("random(")&&(i=jr(i)),i.charAt(1)==="="&&(_=sr(f,i)+(Pe(f)||0),(_||_===0)&&(i=_))),!h||f!==i||wc)return!isNaN(f*i)&&i!==""?(_=new Ve(this._pt,t,e,+f||0,i-(f||0),typeof u=="boolean"?n5:$0,0,m),c&&(_.fp=c),o&&_.modifier(o,this,t),this._pt=_):(!u&&!(e in t)&&Al(e,i),J4.call(this,t,e,f,i,m,l||$e.stringFilter,c))},$4=function(t,e,n,i,s){if(xe(t)&&(t=ra(t,s,e,n,i)),!Hn(t)||t.style&&t.nodeType||Fe(t)||y0(t))return we(t)?ra(t,s,e,n,i):t;var a={},o;for(o in t)a[o]=ra(t[o],s,e,n,i);return a},Vc=function(t,e,n,i,s,a){var o,l,c,h;if(Ye[t]&&(o=new Ye[t]).init(s,o.rawVars?e[t]:$4(e[t],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new Ve(n._pt,s,t,0,1,o.render,o,0,o.priority),n!==Yr))for(c=n._ptLookup[n._targets.indexOf(s)],h=o._props.length;h--;)c[o._props[h]]=l;return o},Ti,wc,Hc=function r(t,e,n){var i=t.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,f=i.keyframes,m=i.autoRevert,_=t._dur,g=t._startAt,p=t._targets,d=t.parent,M=d&&d.data==="nested"?d.vars.targets:p,v=t._overwrite==="auto"&&!Cc,x=t.timeline,S,E,w,C,y,b,R,U,O,V,z,B,Y;if(x&&(!f||!s)&&(s="none"),t._ease=nr(s,Zr.ease),t._yEase=u?G0(nr(u===!0?s:u,Zr.ease)):0,u&&t._yoyo&&!t._repeat&&(u=t._yEase,t._yEase=t._ease,t._ease=u),t._from=!x&&!!i.runBackwards,!x||f&&!i.stagger){if(U=p[0]?wi(p[0]).harness:0,B=U&&i[U.prop],S=bl(i,Lc),g&&(g._zTime<0&&g.progress(1),e<0&&h&&o&&!m?g.render(-1,!0):g.revert(h&&_?vl:b4),g._lazy=0),a){if(Ai(t._startAt=qe.set(p,dn({data:"isStart",overwrite:!1,parent:d,immediateRender:!0,lazy:!g&&Je(l),startAt:null,delay:0,onUpdate:c&&function(){return un(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Re||!o&&!m)&&t._startAt.revert(vl),o&&_&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&_&&!g){if(e&&(o=!1),w=dn({overwrite:!1,data:"isFromStart",lazy:o&&!g&&Je(l),immediateRender:o,stagger:0,parent:d},S),B&&(w[U.prop]=B),Ai(t._startAt=qe.set(p,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Re?t._startAt.revert(vl):t._startAt.render(-1,!0)),t._zTime=e,!o)r(t._startAt,re,re);else if(!e)return}for(t._pt=t._ptCache=0,l=_&&Je(l)||l&&!_,E=0;E<p.length;E++){if(y=p[E],R=y._gsap||Nc(p)[E]._gsap,t._ptLookup[E]=V={},Mc[R.id]&&Ei.length&&Sl(),z=M===p?E:M.indexOf(y),U&&(O=new U).init(y,B||S,t,z,M)!==!1&&(t._pt=C=new Ve(t._pt,y,O.name,0,1,O.render,O,0,O.priority),O._props.forEach(function(k){V[k]=C}),O.priority&&(b=1)),!U||B)for(w in S)Ye[w]&&(O=Vc(w,S,t,z,y,M))?O.priority&&(b=1):V[w]=C=kc.call(t,y,w,"get",S[w],z,M,0,i.stringFilter);t._op&&t._op[E]&&t.kill(y,t._op[E]),v&&t._pt&&(Ti=t,de.killTweensOf(y,V,t.globalTime(e)),Y=!t.parent,Ti=0),t._pt&&l&&(Mc[R.id]=1)}b&&Yc(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!Y,f&&e<=0&&x.render(Mn,!0,!0)},K4=function(t,e,n,i,s,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,f,m;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,m=t._targets.length;m--;){if(h=f[m][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return wc=1,t.vars[e]="+=0",Hc(t,o),wc=0,l?sa(e+" not eligible for reset"):1;c.push(h)}for(m=c.length;m--;)u=c[m],h=u._pt||u,h.s=(i||i===0)&&!s?i:h.s+(i||0)+a*h.c,h.c=n-h.s,u.e&&(u.e=ve(n)+Pe(u.e)),u.b&&(u.b=h.s+Pe(u.b))},Q4=function(t,e){var n=t[0]?wi(t[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return e;s=Jr({},e);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},j4=function(t,e,n,i){var s=e.ease||i||"power1.inOut",a,o;if(Fe(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:s})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:s})},ra=function(t,e,n,i,s){return xe(t)?t.call(e,n,i,s):we(t)&&~t.indexOf("random(")?jr(t):t},Y0=Uc+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Z0={};ke(Y0+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Z0[r]=1});var qe=(function(r){x0(t,r);function t(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:na(i))||this;var l=o.vars,c=l.duration,h=l.delay,u=l.immediateRender,f=l.stagger,m=l.overwrite,_=l.keyframes,g=l.defaults,p=l.scrollTrigger,d=l.yoyoEase,M=i.parent||de,v=(Fe(n)||y0(n)?ai(n[0]):"length"in i)?[n]:qn(n),x,S,E,w,C,y,b,R;if(o._targets=v.length?Nc(v):sa("GSAP target "+n+" not found. https://gsap.com",!$e.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=m,_||f||xl(c)||xl(h)){if(i=o.vars,x=o.timeline=new Ce({data:"nested",defaults:g||{},targets:M&&M.data==="nested"?M.vars.targets:v}),x.kill(),x.parent=x._dp=ri(o),x._start=0,f||xl(c)||xl(h)){if(w=v.length,b=f&&U0(f),Hn(f))for(C in f)~Y0.indexOf(C)&&(R||(R={}),R[C]=f[C]);for(S=0;S<w;S++)E=bl(i,Z0),E.stagger=0,d&&(E.yoyoEase=d),R&&Jr(E,R),y=v[S],E.duration=+ra(c,ri(o),S,y,v),E.delay=(+ra(h,ri(o),S,y,v)||0)-o._delay,!f&&w===1&&E.delay&&(o._delay=h=E.delay,o._start+=h,E.delay=0),x.to(y,E,b?b(S,y,v):0),x._ease=Jt.none;x.duration()?c=h=0:o.timeline=0}else if(_){na(dn(x.vars.defaults,{ease:"none"})),x._ease=nr(_.ease||i.ease||"none");var U=0,O,V,z;if(Fe(_))_.forEach(function(B){return x.to(v,B,">")}),x.duration();else{E={};for(C in _)C==="ease"||C==="easeEach"||j4(C,_[C],E,_.easeEach);for(C in E)for(O=E[C].sort(function(B,Y){return B.t-Y.t}),U=0,S=0;S<O.length;S++)V=O[S],z={ease:V.e,duration:(V.t-(S?O[S-1].t:0))/100*c},z[C]=V.v,x.to(v,z,U),U+=z.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||o.duration(c=x.duration())}else o.timeline=0;return m===!0&&!Cc&&(Ti=ri(o),de.killTweensOf(v),Ti=0),Vn(M,ri(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(u||!c&&!_&&o._start===be(M._time)&&Je(u)&&R4(ri(o))&&M.data!=="nested")&&(o._tTime=-re,o.render(Math.max(0,-h)||0)),p&&P0(ri(o),p),o}var e=t.prototype;return e.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-re&&!h?l:i<re?0:i,f,m,_,g,p,d,M,v,x;if(!c)I4(this,i,s,a);else if(u!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=u,v=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+i,s,a);if(f=be(u%g),u===l?(_=this._repeat,f=c):(p=be(u/g),_=~~p,_&&_===p?(f=c,_--):f>c&&(f=c)),d=this._yoyo&&_&1,d&&(x=this._yEase,f=c-f),p=$r(this._tTime,g),f===o&&!a&&this._initted&&_===p)return this._tTime=u,this;_!==p&&(v&&this._yEase&&W0(v,d),this.vars.repeatRefresh&&!d&&!this._lock&&f!==g&&this._initted&&(this._lock=a=1,this.render(be(g*_),!0).invalidate()._lock=0))}if(!this._initted){if(I0(this,h?i:f,a,s,u))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&_!==p))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._tTime=u,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=M=(x||this._ease)(f/c),this._from&&(this.ratio=M=1-M),!o&&u&&!s&&!p&&(un(this,"onStart"),this._tTime!==u))return this;for(m=this._pt;m;)m.r(M,m.d),m=m._next;v&&v.render(i<0?i:v._dur*v._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&qc(this,i,s,a),un(this,"onUpdate")),this._repeat&&_!==p&&this.vars.onRepeat&&!s&&this.parent&&un(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&qc(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Ai(this,1),!s&&!(h&&!o)&&(u||o||d)&&(un(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,a,o,l){oa||Ze.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Hc(this,c),h=this._ease(c/this._dur),K4(this,i,s,a,o,h,c,l)?this.resetTo(i,s,a,o,1):(Pl(this,0),this.parent||C0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ta(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Re),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Ti&&Ti.vars.overwrite!==!0)._first||ta(this),this.parent&&a!==this.timeline.totalDuration()&&Kr(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?qn(i):o,c=this._ptLookup,h=this._pt,u,f,m,_,g,p,d;if((!s||s==="all")&&A4(o,l))return s==="all"&&(this._pt=0),ta(this);for(u=this._op=this._op||[],s!=="all"&&(we(s)&&(g={},ke(s,function(M){return g[M]=1}),s=g),s=Q4(o,s)),d=o.length;d--;)if(~l.indexOf(o[d])){f=c[d],s==="all"?(u[d]=s,_=f,m={}):(m=u[d]=u[d]||{},_=s);for(g in _)p=f&&f[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&Cl(this,p,"_pt"),delete f[g]),m!=="all"&&(m[g]=1)}return this._initted&&!this._pt&&h&&ta(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return ia(1,arguments)},t.delayedCall=function(i,s,a,o){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(i,s,a){return ia(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,a){return de.killTweensOf(i,s,a)},t})(la);dn(qe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ke("staggerTo,staggerFrom,staggerFromTo",function(r){qe[r]=function(){var t=new Ce,e=bc.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var Gc=function(t,e,n){return t[e]=n},J0=function(t,e,n){return t[e](n)},t5=function(t,e,n,i){return t[e](i.fp,n)},e5=function(t,e,n){return t.setAttribute(e,n)},Il=function(t,e){return xe(t[e])?J0:wl(t[e])&&t.setAttribute?e5:Gc},$0=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},n5=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Wc=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Xc=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},i5=function(t,e,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(t,e,n),s=a},r5=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Cl(this,e,"_pt"):e.dep||(n=1),e=i;return!n},s5=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Yc=function(t){for(var e=t._pt,n,i,s,a;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:a)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:a=e,e=n}t._pt=s},Ve=(function(){function r(e,n,i,s,a,o,l,c,h){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||$0,this.d=l||this,this.set=c||Gc,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=s5,this.m=n,this.mt=s,this.tween=i},r})();ke(Uc+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return Lc[r]=1});fn.TweenMax=fn.TweenLite=qe;fn.TimelineLite=fn.TimelineMax=Ce;de=new Ce({sortChildren:!1,defaults:Zr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});$e.stringFilter=Bc;var ir=[],Ml={},a5=[],_0=0,o5=0,gc=function(t){return(Ml[t]||a5).map(function(e){return e()})},Ac=function(){var t=Date.now(),e=[];t-_0>2&&(gc("matchMediaInit"),ir.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=kn.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),gc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),_0=t,gc("matchMedia"))},K0=(function(){function r(e,n){this.selector=n&&Tc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=o5++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){xe(n)&&(s=i,i=n,n=xe);var a=this,o=function(){var c=ce,h=a.selector,u;return c&&c!==a&&c.data.push(a),s&&(a.selector=Tc(s)),ce=a,u=i.apply(a,arguments),xe(u)&&a._r.push(u),ce=c,a.selector=h,a.isReverted=!1,u};return a.last=o,n===xe?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var i=ce;ce=null,n(this),ce=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof qe&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Ce?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof qe)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i)for(var a=ir.length;a--;)ir[a].id===this.id&&ir.splice(a,1)},t.revert=function(n){this.kill(n||{})},r})(),l5=(function(){function r(e){this.contexts=[],this.scope=e,ce&&ce.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Hn(n)||(n={matches:n});var a=new K0(0,s||this.scope),o=a.conditions={},l,c,h;ce&&!a.selector&&(a.selector=ce.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?h=1:(l=kn.matchMedia(n[c]),l&&(ir.indexOf(a)<0&&ir.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(Ac):l.addEventListener("change",Ac)));return h&&i(a,function(u){return a.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),El={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return k0(i)})},timeline:function(t){return new Ce(t)},getTweensOf:function(t,e){return de.getTweensOf(t,e)},getProperty:function(t,e,n,i){we(t)&&(t=qn(t)[0]);var s=wi(t||{}).get,a=n?A0:w0;return n==="native"&&(n=""),t&&(e?a((Ye[e]&&Ye[e].get||s)(t,e,n,i)):function(o,l,c){return a((Ye[o]&&Ye[o].get||s)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=qn(t),t.length>1){var i=t.map(function(h){return Oe.quickSetter(h,e,n)}),s=i.length;return function(h){for(var u=s;u--;)i[u](h)}}t=t[0]||{};var a=Ye[e],o=wi(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var u=new a;Yr._pt=0,u.init(t,n?h+n:h,Yr,0,[t]),u.render(1,u),Yr._pt&&Xc(1,Yr)}:o.set(t,l);return a?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var i,s=Oe.to(t,dn((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,h){return s.resetTo(e,l,c,h)};return a.tween=s,a},isTweening:function(t){return de.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=nr(t.ease,Zr.ease)),f0(Zr,t||{})},config:function(t){return f0($e,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,a=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Ye[o]&&!fn[o]&&sa(e+" effect requires "+o+" plugin.")}),fc[e]=function(o,l,c){return n(qn(o),dn(l||{},s),c)},a&&(Ce.prototype[e]=function(o,l,c){return this.add(fc[e](o,Hn(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Jt[t]=nr(e)},parseEase:function(t,e){return arguments.length?nr(t,e):Jt},getById:function(t){return de.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Ce(t),i,s;for(n.smoothChildTiming=Je(t.smoothChildTiming),de.remove(n),n._dp=0,n._time=n._tTime=de._time,i=de._first;i;)s=i._next,(e||!(!i._dur&&i instanceof qe&&i.vars.onComplete===i._targets[0]))&&Vn(n,i,i._start-i._delay),i=s;return Vn(de,n,0),n},context:function(t,e){return t?new K0(t,e):ce},matchMedia:function(t){return new l5(t)},matchMediaRefresh:function(){return ir.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Ac()},addEventListener:function(t,e){var n=Ml[t]||(Ml[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ml[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:z4,wrapYoyo:k4,distribute:U0,random:F0,snap:N0,normalize:B4,getUnit:Pe,clamp:U4,splitColor:V0,toArray:qn,selector:Tc,mapRange:B0,pipe:F4,unitize:O4,interpolate:V4,shuffle:L0},install:S0,effects:fc,ticker:Ze,updateRoot:Ce.updateRoot,plugins:Ye,globalTimeline:de,core:{PropTween:Ve,globals:b0,Tween:qe,Timeline:Ce,Animation:la,getCache:wi,_removeLinkedListItem:Cl,reverting:function(){return Re},context:function(t){return t&&ce&&(ce.data.push(t),t._ctx=ce),ce},suppressOverwrites:function(t){return Cc=t}}};ke("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return El[r]=qe[r]});Ze.add(Ce.updateRoot);Yr=El.to({},{duration:0});var c5=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},h5=function(t,e){var n=t._targets,i,s,a;for(i in e)for(s=n.length;s--;)a=t._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=c5(a,i)),a&&a.modifier&&a.modifier(e[i],t,n[s],i))},_c=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(we(s)&&(l={},ke(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}h5(o,s)}}}},Oe=El.registerPlugin({name:"attr",init:function(t,e,n,i,s){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)Re?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},_c("roundProps",Ec),_c("modifiers"),_c("snap",N0))||El;qe.version=Ce.version=Oe.version="3.13.0";q0=1;Rc()&&Qr();var u5=Jt.Power0,f5=Jt.Power1,d5=Jt.Power2,p5=Jt.Power3,m5=Jt.Power4,g5=Jt.Linear,_5=Jt.Quad,x5=Jt.Cubic,v5=Jt.Quart,y5=Jt.Quint,M5=Jt.Strong,q5=Jt.Elastic,S5=Jt.Back,b5=Jt.SteppedEase,T5=Jt.Bounce,E5=Jt.Sine,w5=Jt.Expo,A5=Jt.Circ;/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Q0,Ri,es,jc,hr,C5,j0,th,R5=function(){return typeof window<"u"},li={},cr=180/Math.PI,ns=Math.PI/180,ts=Math.atan2,tf=1e8,eh=/([A-Z])/g,P5=/(left|right|width|margin|padding|x)/i,I5=/[\s,\(]\S/,Gn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Jc=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},D5=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},L5=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},U5=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},cf=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},hf=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},N5=function(t,e,n){return t.style[e]=n},F5=function(t,e,n){return t.style.setProperty(e,n)},O5=function(t,e,n){return t._gsap[e]=n},B5=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},z5=function(t,e,n,i,s){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},k5=function(t,e,n,i,s){var a=t._gsap;a[e]=n,a.renderTransform(s,a)},pe="transform",Ke=pe+"Origin",V5=function r(t,e){var n=this,i=this.target,s=i.style,a=i._gsap;if(t in li&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Gn[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=oi(i,o)}):this.tfm[t]=a.x?a[t]:oi(i,t),t===Ke&&(this.tfm.zOrigin=a.zOrigin);else return Gn.transform.split(",").forEach(function(o){return r.call(n,o,e)});if(this.props.indexOf(pe)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Ke,e,"")),t=pe}(s||e)&&this.props.push(t,e,s[t])},uf=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},H5=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,a;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(eh,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=th(),(!s||!s.isStart)&&!n[pe]&&(uf(n),i.zOrigin&&n[Ke]&&(n[Ke]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},ff=function(t,e){var n={target:t,props:[],revert:H5,save:V5};return t._gsap||Oe.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},df,$c=function(t,e){var n=Ri.createElementNS?Ri.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Ri.createElement(t);return n&&n.style?n:Ri.createElement(t)},Sn=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(eh,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,is(e)||e,1)||""},ef="O,Moz,ms,Ms,Webkit".split(","),is=function(t,e,n){var i=e||hr,s=i.style,a=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(ef[a]+t in s););return a<0?null:(a===3?"ms":a>=0?ef[a]:"")+t},Kc=function(){R5()&&window.document&&(Q0=window,Ri=Q0.document,es=Ri.documentElement,hr=$c("div")||{style:{}},C5=$c("div"),pe=is(pe),Ke=pe+"Origin",hr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",df=!!is("perspective"),th=Oe.core.reverting,jc=1)},nf=function(t){var e=t.ownerSVGElement,n=$c("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),es.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),es.removeChild(n),s},rf=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},pf=function(t){var e,n;try{e=t.getBBox()}catch{e=nf(t),n=1}return e&&(e.width||e.height)||n||(e=nf(t)),e&&!e.width&&!e.x&&!e.y?{x:+rf(t,["x","cx","x1"])||0,y:+rf(t,["y","cy","y1"])||0,width:0,height:0}:e},mf=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&pf(t))},ur=function(t,e){if(e){var n=t.style,i;e in li&&e!==Ke&&(e=pe),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(eh,"-$1").toLowerCase())):n.removeAttribute(e)}},Pi=function(t,e,n,i,s,a){var o=new Ve(t._pt,e,n,0,1,a?hf:cf);return t._pt=o,o.b=i,o.e=s,t._props.push(n),o},sf={deg:1,rad:1,turn:1},G5={grid:1,flex:1},Ii=function r(t,e,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=hr.style,l=P5.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,f=i==="px",m=i==="%",_,g,p,d;if(i===a||!s||sf[i]||sf[a])return s;if(a!=="px"&&!f&&(s=r(t,e,n,"px")),d=t.getCTM&&mf(t),(m||a==="%")&&(li[e]||~e.indexOf("adius")))return _=d?t.getBBox()[l?"width":"height"]:t[h],ve(m?s/_*u:s/100*_);if(o[l?"width":"height"]=u+(f?a:i),g=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,d&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===Ri||!g.appendChild)&&(g=Ri.body),p=g._gsap,p&&m&&p.width&&l&&p.time===Ze.time&&!p.uncache)return ve(s/p.width*u);if(m&&(e==="height"||e==="width")){var M=t.style[e];t.style[e]=u+i,_=t[h],M?t.style[e]=M:ur(t,e)}else(m||a==="%")&&!G5[Sn(g,"display")]&&(o.position=Sn(t,"position")),g===t&&(o.position="static"),g.appendChild(hr),_=hr[h],g.removeChild(hr),o.position="absolute";return l&&m&&(p=wi(g),p.time=Ze.time,p.width=g[h]),ve(f?_*s/u:_&&s?u/_*s:0)},oi=function(t,e,n,i){var s;return jc||Kc(),e in Gn&&e!=="transform"&&(e=Gn[e],~e.indexOf(",")&&(e=e.split(",")[0])),li[e]&&e!=="transform"?(s=fa(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Ll(Sn(t,Ke))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Dl[e]&&Dl[e](t,e,n)||Sn(t,e)||Fc(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Ii(t,e,s,n)+n:s},W5=function(t,e,n,i){if(!n||n==="none"){var s=is(e,t,1),a=s&&Sn(t,s,1);a&&a!==n?(e=s,n=a):e==="borderColor"&&(n=Sn(t,"borderTopColor"))}var o=new Ve(this._pt,t.style,e,0,1,Wc),l=0,c=0,h,u,f,m,_,g,p,d,M,v,x,S;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Sn(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=t.style[e],t.style[e]=i,i=Sn(t,e)||i,g?t.style[e]=g:ur(t,e)),h=[n,i],Bc(h),n=h[0],i=h[1],f=n.match(rr)||[],S=i.match(rr)||[],S.length){for(;u=rr.exec(i);)p=u[0],M=i.substring(l,u.index),_?_=(_+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(_=1),p!==(g=f[c++]||"")&&(m=parseFloat(g)||0,x=g.substr((m+"").length),p.charAt(1)==="="&&(p=sr(m,p)+x),d=parseFloat(p),v=p.substr((d+"").length),l=rr.lastIndex-v.length,v||(v=v||$e.units[e]||x,l===i.length&&(i+=v,o.e+=v)),x!==v&&(m=Ii(t,e,g,v)||0),o._pt={_next:o._pt,p:M||c===1?M:",",s:m,c:d-m,m:_&&_<4||e==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=e==="display"&&i==="none"?hf:cf;return Ic.test(i)&&(o.e=0),this._pt=o,o},af={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},X5=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=af[n]||n,e[1]=af[i]||i,e.join(" ")},Y5=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],li[o]&&(l=1,o=o==="transformOrigin"?Ke:pe),ur(n,o);l&&(ur(n,pe),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",fa(n,1),a.uncache=1,uf(i)))}},Dl={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var a=t._pt=new Ve(t._pt,e,n,0,0,Y5);return a.u=i,a.pr=-10,a.tween=s,t._props.push(n),1}}},ua=[1,0,0,1,0,0],gf={},_f=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},of=function(t){var e=Sn(t,pe);return _f(e)?ua:e.substr(7).match(Pc).map(ve)},nh=function(t,e){var n=t._gsap||wi(t),i=t.style,s=of(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?ua:s):(s===ua&&!t.offsetParent&&t!==es&&!n.svg&&(l=i.display,i.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,es.appendChild(t)),s=of(t),l?i.display=l:ur(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):es.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Qc=function(t,e,n,i,s,a){var o=t._gsap,l=s||nh(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,u=o.xOffset||0,f=o.yOffset||0,m=l[0],_=l[1],g=l[2],p=l[3],d=l[4],M=l[5],v=e.split(" "),x=parseFloat(v[0])||0,S=parseFloat(v[1])||0,E,w,C,y;n?l!==ua&&(w=m*p-_*g)&&(C=x*(p/w)+S*(-g/w)+(g*M-p*d)/w,y=x*(-_/w)+S*(m/w)-(m*M-_*d)/w,x=C,S=y):(E=pf(t),x=E.x+(~v[0].indexOf("%")?x/100*E.width:x),S=E.y+(~(v[1]||v[0]).indexOf("%")?S/100*E.height:S)),i||i!==!1&&o.smooth?(d=x-c,M=S-h,o.xOffset=u+(d*m+M*g)-d,o.yOffset=f+(d*_+M*p)-M):o.xOffset=o.yOffset=0,o.xOrigin=x,o.yOrigin=S,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[Ke]="0px 0px",a&&(Pi(a,o,"xOrigin",c,x),Pi(a,o,"yOrigin",h,S),Pi(a,o,"xOffset",u,o.xOffset),Pi(a,o,"yOffset",f,o.yOffset)),t.setAttribute("data-svg-origin",x+" "+S)},fa=function(t,e){var n=t._gsap||new zc(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=Sn(t,Ke)||"0",h,u,f,m,_,g,p,d,M,v,x,S,E,w,C,y,b,R,U,O,V,z,B,Y,k,at,dt,xt,It,Gt,Ht,zt;return h=u=f=g=p=d=M=v=x=0,m=_=1,n.svg=!!(t.getCTM&&mf(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[pe]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[pe]!=="none"?l[pe]:"")),i.scale=i.rotate=i.translate="none"),w=nh(t,n.svg),n.svg&&(n.uncache?(k=t.getBBox(),c=n.xOrigin-k.x+"px "+(n.yOrigin-k.y)+"px",Y=""):Y=!e&&t.getAttribute("data-svg-origin"),Qc(t,Y||c,!!Y||n.originIsAbsolute,n.smooth!==!1,w)),S=n.xOrigin||0,E=n.yOrigin||0,w!==ua&&(R=w[0],U=w[1],O=w[2],V=w[3],h=z=w[4],u=B=w[5],w.length===6?(m=Math.sqrt(R*R+U*U),_=Math.sqrt(V*V+O*O),g=R||U?ts(U,R)*cr:0,M=O||V?ts(O,V)*cr+g:0,M&&(_*=Math.abs(Math.cos(M*ns))),n.svg&&(h-=S-(S*R+E*O),u-=E-(S*U+E*V))):(zt=w[6],Gt=w[7],dt=w[8],xt=w[9],It=w[10],Ht=w[11],h=w[12],u=w[13],f=w[14],C=ts(zt,It),p=C*cr,C&&(y=Math.cos(-C),b=Math.sin(-C),Y=z*y+dt*b,k=B*y+xt*b,at=zt*y+It*b,dt=z*-b+dt*y,xt=B*-b+xt*y,It=zt*-b+It*y,Ht=Gt*-b+Ht*y,z=Y,B=k,zt=at),C=ts(-O,It),d=C*cr,C&&(y=Math.cos(-C),b=Math.sin(-C),Y=R*y-dt*b,k=U*y-xt*b,at=O*y-It*b,Ht=V*b+Ht*y,R=Y,U=k,O=at),C=ts(U,R),g=C*cr,C&&(y=Math.cos(C),b=Math.sin(C),Y=R*y+U*b,k=z*y+B*b,U=U*y-R*b,B=B*y-z*b,R=Y,z=k),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,d=180-d),m=ve(Math.sqrt(R*R+U*U+O*O)),_=ve(Math.sqrt(B*B+zt*zt)),C=ts(z,B),M=Math.abs(C)>2e-4?C*cr:0,x=Ht?1/(Ht<0?-Ht:Ht):0),n.svg&&(Y=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!_f(Sn(t,pe)),Y&&t.setAttribute("transform",Y))),Math.abs(M)>90&&Math.abs(M)<270&&(s?(m*=-1,M+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,M+=M<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=ve(m),n.scaleY=ve(_),n.rotation=ve(g)+o,n.rotationX=ve(p)+o,n.rotationY=ve(d)+o,n.skewX=M+o,n.skewY=v+o,n.transformPerspective=x+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Ke]=Ll(c)),n.xOffset=n.yOffset=0,n.force3D=$e.force3D,n.renderTransform=n.svg?J5:df?xf:Z5,n.uncache=0,n},Ll=function(t){return(t=t.split(" "))[0]+" "+t[1]},Zc=function(t,e,n){var i=Pe(e);return ve(parseFloat(e)+parseFloat(Ii(t,"x",n+"px",i)))+i},Z5=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,xf(t,e)},or="0deg",ha="0px",lr=") ",xf=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,f=n.skewX,m=n.skewY,_=n.scaleX,g=n.scaleY,p=n.transformPerspective,d=n.force3D,M=n.target,v=n.zOrigin,x="",S=d==="auto"&&t&&t!==1||d===!0;if(v&&(u!==or||h!==or)){var E=parseFloat(h)*ns,w=Math.sin(E),C=Math.cos(E),y;E=parseFloat(u)*ns,y=Math.cos(E),a=Zc(M,a,w*y*-v),o=Zc(M,o,-Math.sin(E)*-v),l=Zc(M,l,C*y*-v+v)}p!==ha&&(x+="perspective("+p+lr),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(S||a!==ha||o!==ha||l!==ha)&&(x+=l!==ha||S?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+lr),c!==or&&(x+="rotate("+c+lr),h!==or&&(x+="rotateY("+h+lr),u!==or&&(x+="rotateX("+u+lr),(f!==or||m!==or)&&(x+="skew("+f+", "+m+lr),(_!==1||g!==1)&&(x+="scale("+_+", "+g+lr),M.style[pe]=x||"translate(0, 0)"},J5=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,f=n.scaleY,m=n.target,_=n.xOrigin,g=n.yOrigin,p=n.xOffset,d=n.yOffset,M=n.forceCSS,v=parseFloat(a),x=parseFloat(o),S,E,w,C,y;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=ns,c*=ns,S=Math.cos(l)*u,E=Math.sin(l)*u,w=Math.sin(l-c)*-f,C=Math.cos(l-c)*f,c&&(h*=ns,y=Math.tan(c-h),y=Math.sqrt(1+y*y),w*=y,C*=y,h&&(y=Math.tan(h),y=Math.sqrt(1+y*y),S*=y,E*=y)),S=ve(S),E=ve(E),w=ve(w),C=ve(C)):(S=u,C=f,E=w=0),(v&&!~(a+"").indexOf("px")||x&&!~(o+"").indexOf("px"))&&(v=Ii(m,"x",a,"px"),x=Ii(m,"y",o,"px")),(_||g||p||d)&&(v=ve(v+_-(_*S+g*w)+p),x=ve(x+g-(_*E+g*C)+d)),(i||s)&&(y=m.getBBox(),v=ve(v+i/100*y.width),x=ve(x+s/100*y.height)),y="matrix("+S+","+E+","+w+","+C+","+v+","+x+")",m.setAttribute("transform",y),M&&(m.style[pe]=y)},$5=function(t,e,n,i,s){var a=360,o=we(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?cr:1),c=l-i,h=i+c+"deg",u,f;return o&&(u=s.split("_")[1],u==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),u==="cw"&&c<0?c=(c+a*tf)%a-~~(c/a)*a:u==="ccw"&&c>0&&(c=(c-a*tf)%a-~~(c/a)*a)),t._pt=f=new Ve(t._pt,e,n,i,c,D5),f.e=h,f.u="deg",t._props.push(n),f},lf=function(t,e){for(var n in e)t[n]=e[n];return t},K5=function(t,e,n){var i=lf({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,u,f,m,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[pe]=e,o=fa(n,1),ur(n,pe),n.setAttribute("transform",c)):(c=getComputedStyle(n)[pe],a[pe]=e,o=fa(n,1),a[pe]=c);for(l in li)c=i[l],h=o[l],c!==h&&s.indexOf(l)<0&&(m=Pe(c),_=Pe(h),u=m!==_?Ii(n,l,c,_):parseFloat(c),f=parseFloat(h),t._pt=new Ve(t._pt,o,l,u,f-u,Jc),t._pt.u=_||0,t._props.push(l));lf(o,i)};ke("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",a=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(o){return t<2?r+o:"border"+o+r});Dl[t>1?"border"+r:r]=function(o,l,c,h,u){var f,m;if(arguments.length<4)return f=a.map(function(_){return oi(o,_,c)}),m=f.join(" "),m.split(f[0]).length===5?f[0]:m;f=(h+"").split(" "),m={},a.forEach(function(_,g){return m[_]=f[g]=f[g]||f[(g-1)/2|0]}),o.init(l,m,u)}});var ih={name:"css",register:Kc,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var a=this._props,o=t.style,l=n.vars.startAt,c,h,u,f,m,_,g,p,d,M,v,x,S,E,w,C;jc||Kc(),this.styles=this.styles||ff(t),C=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(h=e[g],!(Ye[g]&&Vc(g,e,n,i,t,s)))){if(m=typeof h,_=Dl[g],m==="function"&&(h=h.call(n,i,t,s),m=typeof h),m==="string"&&~h.indexOf("random(")&&(h=jr(h)),_)_(this,t,g,h,n)&&(w=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",si.lastIndex=0,si.test(c)||(p=Pe(c),d=Pe(h)),d?p!==d&&(c=Ii(t,g,c,d)+d):p&&(h+=p),this.add(o,"setProperty",c,h,i,s,0,0,g),a.push(g),C.push(g,0,o[g]);else if(m!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,s):l[g],we(c)&&~c.indexOf("random(")&&(c=jr(c)),Pe(c+"")||c==="auto"||(c+=$e.units[g]||Pe(oi(t,g))||""),(c+"").charAt(1)==="="&&(c=oi(t,g))):c=oi(t,g),f=parseFloat(c),M=m==="string"&&h.charAt(1)==="="&&h.substr(0,2),M&&(h=h.substr(2)),u=parseFloat(h),g in Gn&&(g==="autoAlpha"&&(f===1&&oi(t,"visibility")==="hidden"&&u&&(f=0),C.push("visibility",0,o.visibility),Pi(this,o,"visibility",f?"inherit":"hidden",u?"inherit":"hidden",!u)),g!=="scale"&&g!=="transform"&&(g=Gn[g],~g.indexOf(",")&&(g=g.split(",")[0]))),v=g in li,v){if(this.styles.save(g),m==="string"&&h.substring(0,6)==="var(--"&&(h=Sn(t,h.substring(4,h.indexOf(")"))),u=parseFloat(h)),x||(S=t._gsap,S.renderTransform&&!e.parseTransform||fa(t,e.parseTransform),E=e.smoothOrigin!==!1&&S.smooth,x=this._pt=new Ve(this._pt,o,pe,0,1,S.renderTransform,S,0,-1),x.dep=1),g==="scale")this._pt=new Ve(this._pt,S,"scaleY",S.scaleY,(M?sr(S.scaleY,M+u):u)-S.scaleY||0,Jc),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){C.push(Ke,0,o[Ke]),h=X5(h),S.svg?Qc(t,h,0,E,0,this):(d=parseFloat(h.split(" ")[2])||0,d!==S.zOrigin&&Pi(this,S,"zOrigin",S.zOrigin,d),Pi(this,o,g,Ll(c),Ll(h)));continue}else if(g==="svgOrigin"){Qc(t,h,1,E,0,this);continue}else if(g in gf){$5(this,S,g,f,M?sr(f,M+h):h);continue}else if(g==="smoothOrigin"){Pi(this,S,"smooth",S.smooth,h);continue}else if(g==="force3D"){S[g]=h;continue}else if(g==="transform"){K5(this,h,t);continue}}else g in o||(g=is(g)||g);if(v||(u||u===0)&&(f||f===0)&&!I5.test(h)&&g in o)p=(c+"").substr((f+"").length),u||(u=0),d=Pe(h)||(g in $e.units?$e.units[g]:p),p!==d&&(f=Ii(t,g,c,d)),this._pt=new Ve(this._pt,v?S:o,g,f,(M?sr(f,M+u):u)-f,!v&&(d==="px"||g==="zIndex")&&e.autoRound!==!1?U5:Jc),this._pt.u=d||0,p!==d&&d!=="%"&&(this._pt.b=c,this._pt.r=L5);else if(g in o)W5.call(this,t,g,c,M?M+h:h);else if(g in t)this.add(t,g,c||t[g],M?M+h:h,i,s);else if(g!=="parseTransform"){Al(g,h);continue}v||(g in o?C.push(g,0,o[g]):typeof t[g]=="function"?C.push(g,2,t[g]()):C.push(g,1,c||t[g])),a.push(g)}}w&&Yc(this)},render:function(t,e){if(e.tween._time||!th())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:oi,aliases:Gn,getSetter:function(t,e,n){var i=Gn[e];return i&&i.indexOf(",")<0&&(e=i),e in li&&e!==Ke&&(t._gsap.x||oi(t,"x"))?n&&j0===n?e==="scale"?B5:O5:(j0=n||{})&&(e==="scale"?z5:k5):t.style&&!wl(t.style[e])?N5:~e.indexOf("-")?F5:Il(t,e)},core:{_removeProperty:ur,_getMatrix:nh}};Oe.utils.checkPrefix=is;Oe.core.getStyleSaver=ff;(function(r,t,e,n){var i=ke(r+","+t+","+e,function(s){li[s]=1});ke(t,function(s){$e.units[s]="deg",gf[s]=1}),Gn[i[13]]=r+","+t,ke(n,function(s){var a=s.split(":");Gn[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ke("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){$e.units[r]="px"});Oe.registerPlugin(ih);var rh=Oe.registerPlugin(ih)||Oe,V6=rh.core.Tween;var Ul=class{constructor(t){this.isFont=!0,this.type="Font",this.data=t}generateShapes(t,e=100){let n=[],i=Q5(t,e,this.data);for(let s=0,a=i.length;s<a;s++)n.push(...i[s].toShapes());return n}};function Q5(r,t,e){let n=Array.from(r),i=t/e.resolution,s=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*i,a=[],o=0,l=0;for(let c=0;c<n.length;c++){let h=n[c];if(h===`
`)o=0,l-=s;else{let u=j5(h,i,o,l,e);o+=u.offsetX,a.push(u.path)}}return a}function j5(r,t,e,n,i){let s=i.glyphs[r]||i.glyphs["?"];if(!s){console.error('THREE.Font: character "'+r+'" does not exists in font family '+i.familyName+".");return}let a=new Xs,o,l,c,h,u,f,m,_;if(s.o){let g=s._cachedOutline||(s._cachedOutline=s.o.split(" "));for(let p=0,d=g.length;p<d;)switch(g[p++]){case"m":o=g[p++]*t+e,l=g[p++]*t+n,a.moveTo(o,l);break;case"l":o=g[p++]*t+e,l=g[p++]*t+n,a.lineTo(o,l);break;case"q":c=g[p++]*t+e,h=g[p++]*t+n,u=g[p++]*t+e,f=g[p++]*t+n,a.quadraticCurveTo(u,f,c,h);break;case"b":c=g[p++]*t+e,h=g[p++]*t+n,u=g[p++]*t+e,f=g[p++]*t+n,m=g[p++]*t+e,_=g[p++]*t+n,a.bezierCurveTo(u,f,m,_,c,h);break}}return{offsetX:s.ha*t,path:a}}var Nl=class extends Vs{constructor(t,e={}){let n=e.font;if(n===void 0)super();else{let i=n.generateShapes(t,e.size);e.depth===void 0&&(e.depth=50),e.bevelThickness===void 0&&(e.bevelThickness=10),e.bevelSize===void 0&&(e.bevelSize=8),e.bevelEnabled===void 0&&(e.bevelEnabled=!1),super(i,e)}this.type="TextGeometry"}};var me=new Dn,Fl=new L,vf=new ft,yf=new ft,Mf=new ft,Ol=class{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){let t=this.indexAttribute,e=this.positionAttribute,n=this.weightAttribute,i=t?t.count/3:e.count/3,s=new Float32Array(i);for(let l=0;l<i;l++){let c=1,h=3*l,u=3*l+1,f=3*l+2;t&&(h=t.getX(h),u=t.getX(u),f=t.getX(f)),n&&(c=n.getX(h)+n.getX(u)+n.getX(f)),me.a.fromBufferAttribute(e,h),me.b.fromBufferAttribute(e,u),me.c.fromBufferAttribute(e,f),c*=me.getArea(),s[l]=c}let a=new Float32Array(i),o=0;for(let l=0;l<i;l++)o+=s[l],a[l]=o;return this.distribution=a,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,e,n,i){let s=this._sampleFaceIndex();return this._sampleFace(s,t,e,n,i)}_sampleFaceIndex(){let t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){let e=this.distribution,n=0,i=e.length-1,s=-1;for(;n<=i;){let a=Math.ceil((n+i)/2);if(a===0||e[a-1]<=t&&e[a]>t){s=a;break}else t<e[a]?i=a-1:n=a+1}return s}_sampleFace(t,e,n,i,s){let a=this.randomFunction(),o=this.randomFunction();a+o>1&&(a=1-a,o=1-o);let l=this.indexAttribute,c=t*3,h=t*3+1,u=t*3+2;return l&&(c=l.getX(c),h=l.getX(h),u=l.getX(u)),me.a.fromBufferAttribute(this.positionAttribute,c),me.b.fromBufferAttribute(this.positionAttribute,h),me.c.fromBufferAttribute(this.positionAttribute,u),e.set(0,0,0).addScaledVector(me.a,a).addScaledVector(me.b,o).addScaledVector(me.c,1-(a+o)),n!==void 0&&(this.normalAttribute!==void 0?(me.a.fromBufferAttribute(this.normalAttribute,c),me.b.fromBufferAttribute(this.normalAttribute,h),me.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(me.a,a).addScaledVector(me.b,o).addScaledVector(me.c,1-(a+o)).normalize()):me.getNormal(n)),i!==void 0&&this.colorAttribute!==void 0&&(me.a.fromBufferAttribute(this.colorAttribute,c),me.b.fromBufferAttribute(this.colorAttribute,h),me.c.fromBufferAttribute(this.colorAttribute,u),Fl.set(0,0,0).addScaledVector(me.a,a).addScaledVector(me.b,o).addScaledVector(me.c,1-(a+o)),i.r=Fl.x,i.g=Fl.y,i.b=Fl.z),s!==void 0&&this.uvAttribute!==void 0&&(vf.fromBufferAttribute(this.uvAttribute,c),yf.fromBufferAttribute(this.uvAttribute,h),Mf.fromBufferAttribute(this.uvAttribute,u),s.set(0,0).addScaledVector(vf,a).addScaledVector(yf,o).addScaledVector(Mf,1-(a+o))),this}};var qf={glyphs:{" ":{ha:713,o:""},"!":{ha:934,o:"m 287 1493 l 647 1493 l 647 920 l 596 502 l 338 502 l 287 920 m 287 356 l 647 356 l 647 0 l 287 0"},'"':{ha:1067,o:"m 872 1493 l 872 938 l 635 938 l 635 1493 m 432 1493 l 432 938 l 195 938 l 195 1493"},"#":{ha:1716,o:"m 911 1470 l 815 1085 l 1079 1085 l 1176 1470 l 1397 1470 l 1300 1085 l 1577 1085 l 1577 872 l 1247 872 l 1178 598 l 1462 598 l 1462 383 l 1126 383 l 1030 0 l 809 0 l 905 383 l 641 383 l 545 0 l 322 0 l 418 383 l 139 383 l 139 598 l 467 598 l 537 872 l 254 872 l 254 1085 l 592 1085 l 688 1470 m 1024 872 l 760 872 l 690 598 l 954 598"},$:{ha:1425,o:"m 795 -301 l 633 -301 l 632 0 q 390 28 507 5 q 162 92 273 51 l 162 354 q 394 264 277 295 q 633 228 512 232 l 633 539 l 600 545 q 260 677 361 587 q 160 936 160 767 q 282 1216 160 1115 q 632 1325 405 1316 l 633 1556 l 795 1556 l 795 1329 q 995 1304 895 1321 q 1196 1260 1095 1287 l 1196 1006 q 996 1072 1096 1048 q 795 1100 896 1095 l 795 813 l 827 807 q 1184 674 1081 767 q 1286 397 1286 580 q 1164 114 1286 213 q 795 2 1042 16 m 633 836 l 633 1097 q 520 1058 562 1093 q 477 971 477 1024 q 516 878 477 912 q 633 836 555 845 m 795 510 l 795 232 q 926 266 882 233 q 969 365 969 299 q 929 466 969 433 q 795 510 889 500"},"%":{ha:2052,o:"m 1587 616 q 1477 554 1516 616 q 1438 379 1438 493 q 1476 202 1438 264 q 1587 141 1515 141 q 1697 202 1659 141 q 1735 379 1735 264 q 1696 554 1735 493 q 1587 616 1658 616 m 1587 784 q 1880 676 1773 784 q 1987 379 1987 568 q 1880 80 1987 190 q 1587 -29 1773 -29 q 1294 80 1401 -29 q 1186 379 1186 190 q 1294 676 1186 567 q 1587 784 1401 784 m 670 -29 l 449 -29 l 1382 1520 l 1604 1520 m 465 1520 q 758 1412 651 1520 q 864 1114 864 1303 q 758 816 864 925 q 465 707 651 707 q 172 816 279 707 q 66 1114 66 925 q 172 1412 66 1303 q 465 1520 279 1520 m 465 1352 q 354 1290 393 1352 q 315 1114 315 1228 q 354 936 315 999 q 465 874 393 874 q 576 936 537 874 q 614 1114 614 999 q 575 1290 614 1228 q 465 1352 536 1352"},"&":{ha:1786,o:"m 799 991 l 1208 541 q 1288 698 1261 611 q 1321 895 1316 785 l 1632 895 q 1562 571 1617 713 q 1407 322 1506 429 l 1700 0 l 1276 0 l 1178 109 q 957 5 1073 39 q 711 -29 841 -29 q 286 110 448 -29 q 123 467 123 248 q 194 726 123 613 q 428 944 266 838 q 366 1050 386 997 q 346 1161 346 1103 q 473 1422 346 1324 q 811 1520 600 1520 q 1000 1506 902 1520 q 1206 1462 1099 1491 l 1206 1184 q 1028 1255 1112 1232 q 864 1278 944 1278 q 744 1248 787 1278 q 702 1165 702 1219 q 726 1088 702 1131 q 799 991 751 1044 m 600 743 q 502 636 535 696 q 469 506 469 577 q 554 310 469 391 q 758 229 639 229 q 883 250 825 229 q 991 311 941 270"},"'":{ha:627,o:"m 432 1493 l 432 938 l 195 938 l 195 1493"},"(":{ha:936,o:"m 772 -270 l 475 -270 q 249 200 322 -23 q 176 641 176 422 q 250 1084 176 860 q 475 1554 323 1309 l 772 1554 q 580 1090 644 1317 q 516 643 516 864 q 580 195 516 422 q 772 -270 643 -32"},")":{ha:936,o:"m 164 -270 q 356 195 292 -32 q 420 643 420 422 q 356 1090 420 864 q 164 1554 292 1317 l 461 1554 q 686 1084 613 1309 q 760 641 760 860 q 687 200 760 422 q 461 -270 614 -23"},"*":{ha:1071,o:"m 1030 1217 l 700 1044 l 1030 870 l 954 729 l 621 913 l 621 569 l 451 569 l 451 913 l 117 729 l 41 870 l 375 1044 l 41 1217 l 117 1358 l 451 1176 l 451 1520 l 621 1520 l 621 1176 l 954 1358"},"+":{ha:1716,o:"m 977 1284 l 977 760 l 1499 760 l 1499 524 l 977 524 l 977 0 l 739 0 l 739 524 l 217 524 l 217 760 l 739 760 l 739 1284"},",":{ha:778,o:"m 209 387 l 569 387 l 569 82 l 322 -291 l 109 -291 l 209 82"},"-":{ha:850,o:"m 111 735 l 739 735 l 739 444 l 111 444"},".":{ha:778,o:"m 209 387 l 569 387 l 569 0 l 209 0"},"/":{ha:748,o:"m 526 1493 l 748 1493 l 221 -190 l 0 -190"},"0":{ha:1425,o:"m 942 748 q 890 1142 942 1028 q 713 1257 837 1257 q 536 1142 589 1257 q 483 748 483 1028 q 536 349 483 465 q 713 233 589 233 q 889 349 836 233 q 942 748 942 465 m 1327 745 q 1167 172 1327 374 q 713 -29 1007 -29 q 258 172 418 -29 q 98 745 98 374 q 258 1318 98 1117 q 713 1520 418 1520 q 1167 1318 1007 1520 q 1327 745 1327 1117"},"1":{ha:1425,o:"m 240 266 l 580 266 l 580 1231 l 231 1159 l 231 1421 l 578 1493 l 944 1493 l 944 266 l 1284 266 l 1284 0 l 240 0"},"2":{ha:1425,o:"m 590 283 l 1247 283 l 1247 0 l 162 0 l 162 283 l 707 764 q 815 893 780 830 q 850 1024 850 956 q 780 1193 850 1129 q 592 1257 709 1257 q 395 1218 502 1257 q 166 1104 288 1180 l 166 1432 q 423 1498 296 1475 q 672 1520 550 1520 q 1088 1402 940 1520 q 1237 1073 1237 1284 q 1174 846 1237 951 q 909 563 1111 740"},"3":{ha:1425,o:"m 954 805 q 1184 670 1105 766 q 1262 424 1262 573 q 1092 86 1262 202 q 596 -29 922 -29 q 366 -10 481 -29 q 137 45 250 8 l 137 342 q 352 260 245 288 q 561 233 458 233 q 796 286 714 233 q 877 438 877 339 q 794 592 877 540 q 547 645 710 645 l 393 645 l 393 893 l 555 893 q 771 938 700 893 q 842 1077 842 984 q 773 1210 842 1163 q 578 1257 704 1257 q 390 1236 485 1257 q 201 1174 295 1215 l 201 1456 q 427 1504 315 1488 q 647 1520 539 1520 q 1082 1424 938 1520 q 1227 1137 1227 1329 q 1158 922 1227 1006 q 954 805 1089 839"},"4":{ha:1425,o:"m 754 1176 l 332 551 l 754 551 m 690 1493 l 1118 1493 l 1118 551 l 1331 551 l 1331 272 l 1118 272 l 1118 0 l 754 0 l 754 272 l 92 272 l 92 602"},"5":{ha:1425,o:"m 217 1493 l 1174 1493 l 1174 1210 l 524 1210 l 524 979 q 612 998 568 991 q 705 1004 657 1004 q 1130 868 978 1004 q 1282 487 1282 731 q 1116 108 1282 245 q 657 -29 951 -29 q 406 -4 530 -29 q 158 70 281 20 l 158 373 q 390 268 280 303 q 596 233 499 233 q 816 302 736 233 q 897 487 897 370 q 816 673 897 605 q 596 741 736 741 q 419 720 513 741 q 217 653 325 698"},"6":{ha:1425,o:"m 741 737 q 590 672 640 737 q 539 475 539 606 q 590 278 539 344 q 741 213 640 213 q 894 278 843 213 q 944 475 944 344 q 894 672 944 606 q 741 737 843 737 m 1217 1454 l 1217 1178 q 1038 1244 1122 1223 q 874 1266 954 1266 q 606 1170 702 1266 q 494 887 510 1075 q 637 960 560 936 q 805 985 714 985 q 1174 851 1034 985 q 1315 500 1315 717 q 1158 116 1315 260 q 737 -29 1001 -29 q 286 168 446 -29 q 127 725 127 364 q 314 1306 127 1095 q 825 1518 500 1518 q 1025 1502 928 1518 q 1217 1454 1122 1486"},"7":{ha:1425,o:"m 137 1493 l 1262 1493 l 1262 1276 l 680 0 l 305 0 l 856 1210 l 137 1210"},"8":{ha:1425,o:"m 713 668 q 547 609 605 668 q 489 440 489 550 q 547 272 489 330 q 713 213 605 213 q 877 272 820 213 q 934 440 934 330 q 877 610 934 551 q 713 668 820 668 m 432 795 q 227 921 296 836 q 158 1133 158 1006 q 299 1421 158 1322 q 713 1520 440 1520 q 1125 1422 984 1520 q 1266 1133 1266 1323 q 1196 921 1266 1006 q 991 795 1127 836 q 1220 658 1143 753 q 1298 420 1298 564 q 1150 84 1298 198 q 713 -29 1003 -29 q 274 84 422 -29 q 125 420 125 198 q 202 658 125 564 q 432 795 280 753 m 522 1094 q 572 957 522 1005 q 713 909 621 909 q 852 957 803 909 q 901 1094 901 1005 q 852 1230 901 1183 q 713 1278 803 1278 q 572 1230 621 1278 q 522 1094 522 1182"},"9":{ha:1425,o:"m 205 33 l 205 309 q 381 244 297 266 q 547 223 465 223 q 815 318 719 223 q 928 602 911 414 q 783 527 860 552 q 616 502 706 502 q 246 636 387 502 q 106 987 106 769 q 262 1373 106 1228 q 682 1518 419 1518 q 1134 1321 974 1518 q 1294 764 1294 1124 q 1107 182 1294 394 q 594 -29 920 -29 q 393 -14 489 -29 q 205 33 297 2 m 680 752 q 832 818 781 752 q 883 1014 883 883 q 832 1210 883 1144 q 680 1276 781 1276 q 528 1210 579 1276 q 477 1014 477 1144 q 528 818 477 883 q 680 752 579 752"},":":{ha:819,o:"m 229 1120 l 590 1120 l 590 733 l 229 733 m 229 387 l 590 387 l 590 0 l 229 0"},";":{ha:819,o:"m 229 387 l 590 387 l 590 82 l 342 -291 l 129 -291 l 229 82 m 229 1120 l 590 1120 l 590 733 l 229 733"},"<":{ha:1716,o:"m 1499 973 l 535 641 l 1499 311 l 1499 61 l 217 524 l 217 760 l 1499 1223"},"=":{ha:1716,o:"m 217 987 l 1499 987 l 1499 752 l 217 752 m 217 532 l 1499 532 l 1499 295 l 217 295"},">":{ha:1716,o:"m 217 973 l 217 1223 l 1499 760 l 1499 524 l 217 61 l 217 311 l 1182 641"},"?":{ha:1188,o:"m 709 504 l 348 504 l 348 553 q 381 698 348 635 q 520 860 414 762 l 584 918 q 668 1016 641 970 q 694 1108 694 1062 q 646 1218 694 1178 q 512 1257 598 1257 q 337 1224 431 1257 q 141 1124 243 1190 l 141 1438 q 362 1500 262 1480 q 555 1520 462 1520 q 927 1420 799 1520 q 1055 1130 1055 1321 q 1016 954 1055 1032 q 883 788 977 877 l 819 731 q 730 632 751 669 q 709 549 709 594 m 348 356 l 709 356 l 709 0 l 348 0"},"@":{ha:2048,o:"m 831 539 q 884 345 831 416 q 1026 274 936 274 q 1168 346 1115 274 q 1221 539 1221 417 q 1168 730 1221 660 q 1024 801 1114 801 q 884 730 936 801 q 831 539 831 660 m 1241 238 q 1144 128 1211 167 q 989 88 1078 88 q 710 212 817 88 q 602 537 602 337 q 710 862 602 737 q 989 987 818 987 q 1144 947 1078 987 q 1241 836 1211 907 l 1241 967 l 1450 967 l 1450 274 q 1645 394 1574 293 q 1716 651 1716 494 q 1687 838 1716 751 q 1599 999 1658 926 q 1362 1187 1504 1121 q 1053 1253 1219 1253 q 831 1222 937 1253 q 635 1133 725 1192 q 404 880 487 1035 q 322 543 322 724 q 376 264 322 394 q 530 33 429 133 q 760 -116 630 -65 q 1036 -168 889 -168 q 1288 -121 1162 -168 q 1503 6 1414 -74 l 1610 -156 q 1338 -304 1485 -253 q 1038 -356 1190 -356 q 689 -290 853 -356 q 397 -100 525 -225 q 202 190 269 25 q 135 543 135 354 q 203 890 135 725 q 397 1180 271 1055 q 690 1372 523 1304 q 1038 1440 858 1440 q 1445 1354 1262 1440 q 1751 1108 1628 1269 q 1864 896 1826 1010 q 1903 655 1903 781 q 1740 234 1903 384 q 1280 84 1577 84 l 1241 84"},A:{ha:1585,o:"m 1094 272 l 492 272 l 397 0 l 10 0 l 563 1493 l 1022 1493 l 1575 0 l 1188 0 m 588 549 l 997 549 l 793 1143"},B:{ha:1561,o:"m 786 915 q 924 955 877 915 q 971 1073 971 995 q 924 1190 971 1150 q 786 1231 877 1231 l 573 1231 l 573 915 m 799 262 q 974 311 915 262 q 1032 459 1032 360 q 974 604 1032 556 q 799 653 916 653 l 573 653 l 573 262 m 1157 799 q 1349 666 1281 763 q 1417 428 1417 569 q 1271 106 1417 212 q 827 0 1125 0 l 188 0 l 188 1493 l 766 1493 q 1216 1399 1077 1493 q 1356 1098 1356 1305 q 1305 912 1356 989 q 1157 799 1254 836"},C:{ha:1503,o:"m 1372 82 q 1151 -1 1266 27 q 911 -29 1036 -29 q 320 180 538 -29 q 102 745 102 388 q 320 1312 102 1103 q 911 1520 538 1520 q 1151 1492 1036 1520 q 1372 1409 1266 1464 l 1372 1100 q 1161 1207 1265 1173 q 942 1241 1057 1241 q 618 1109 736 1241 q 500 745 500 977 q 618 382 500 514 q 942 250 736 250 q 1161 284 1057 250 q 1372 391 1265 318"},D:{ha:1700,o:"m 573 1202 l 573 291 l 711 291 q 1072 408 947 291 q 1196 748 1196 525 q 1072 1086 1196 970 q 711 1202 948 1202 m 188 1493 l 594 1493 q 1100 1444 934 1493 q 1386 1280 1267 1396 q 1542 1047 1491 1179 q 1593 748 1593 915 q 1542 446 1593 579 q 1386 213 1491 314 q 1098 48 1266 97 q 594 0 930 0 l 188 0"},E:{ha:1399,o:"m 188 1493 l 1227 1493 l 1227 1202 l 573 1202 l 573 924 l 1188 924 l 1188 633 l 573 633 l 573 291 l 1249 291 l 1249 0 l 188 0"},F:{ha:1399,o:"m 188 1493 l 1227 1493 l 1227 1202 l 573 1202 l 573 924 l 1188 924 l 1188 633 l 573 633 l 573 0 l 188 0"},G:{ha:1681,o:"m 1530 111 q 1231 6 1386 41 q 911 -29 1076 -29 q 320 180 538 -29 q 102 745 102 388 q 324 1313 102 1106 q 932 1520 546 1520 q 1218 1492 1081 1520 q 1475 1409 1354 1464 l 1475 1100 q 1226 1206 1350 1171 q 979 1241 1103 1241 q 624 1112 749 1241 q 500 745 500 984 q 620 379 500 508 q 961 250 740 250 q 1072 258 1021 250 q 1165 281 1124 265 l 1165 571 l 930 571 l 930 829 l 1530 829"},H:{ha:1714,o:"m 188 1493 l 573 1493 l 573 924 l 1141 924 l 1141 1493 l 1526 1493 l 1526 0 l 1141 0 l 1141 633 l 573 633 l 573 0 l 188 0"},I:{ha:762,o:"m 188 1493 l 573 1493 l 573 0 l 188 0"},J:{ha:762,o:"m 188 1493 l 573 1493 l 573 145 q 422 -272 573 -134 q -37 -410 270 -410 l -115 -410 l -115 -119 l -55 -119 q 126 -52 65 -119 q 188 145 188 15"},K:{ha:1587,o:"m 188 1493 l 573 1493 l 573 948 l 1128 1493 l 1575 1493 l 856 786 l 1649 0 l 1167 0 l 573 588 l 573 0 l 188 0"},L:{ha:1305,o:"m 188 1493 l 573 1493 l 573 291 l 1249 291 l 1249 0 l 188 0"},M:{ha:2038,o:"m 188 1493 l 678 1493 l 1018 694 l 1360 1493 l 1849 1493 l 1849 0 l 1485 0 l 1485 1092 l 1141 287 l 897 287 l 553 1092 l 553 0 l 188 0"},N:{ha:1714,o:"m 188 1493 l 618 1493 l 1161 469 l 1161 1493 l 1526 1493 l 1526 0 l 1096 0 l 553 1024 l 553 0 l 188 0"},O:{ha:1741,o:"m 870 1241 q 597 1111 694 1241 q 500 745 500 981 q 597 380 500 510 q 870 250 694 250 q 1144 380 1047 250 q 1241 745 1241 510 q 1144 1111 1241 981 q 870 1241 1047 1241 m 870 1520 q 1434 1314 1230 1520 q 1638 745 1638 1108 q 1434 177 1638 383 q 870 -29 1230 -29 q 306 177 511 -29 q 102 745 102 383 q 306 1314 102 1108 q 870 1520 511 1520"},P:{ha:1501,o:"m 188 1493 l 827 1493 q 1264 1366 1112 1493 q 1417 1006 1417 1240 q 1264 644 1417 771 q 827 518 1112 518 l 573 518 l 573 0 l 188 0 m 573 1214 l 573 797 l 786 797 q 959 852 898 797 q 1020 1006 1020 906 q 959 1160 1020 1106 q 786 1214 898 1214"},Q:{ha:1741,o:"m 911 -27 l 881 -27 q 307 177 512 -27 q 102 745 102 381 q 306 1314 102 1108 q 870 1520 511 1520 q 1436 1316 1233 1520 q 1638 745 1638 1112 q 1530 311 1638 493 q 1221 37 1423 129 l 1522 -299 l 1155 -299 m 870 1241 q 597 1111 694 1241 q 500 745 500 981 q 595 378 500 505 q 870 250 690 250 q 1144 380 1047 250 q 1241 745 1241 510 q 1144 1111 1241 981 q 870 1241 1047 1241"},R:{ha:1577,o:"m 735 831 q 908 876 856 831 q 961 1024 961 921 q 908 1170 961 1126 q 735 1214 856 1214 l 573 1214 l 573 831 m 573 565 l 573 0 l 188 0 l 188 1493 l 776 1493 q 1208 1394 1071 1493 q 1346 1081 1346 1295 q 1274 838 1346 933 q 1059 698 1203 743 q 1200 616 1138 680 q 1327 424 1263 553 l 1536 0 l 1126 0 l 944 371 q 832 524 889 483 q 682 565 776 565"},S:{ha:1475,o:"m 1227 1446 l 1227 1130 q 987 1213 1104 1185 q 766 1241 870 1241 q 562 1203 628 1241 q 496 1085 496 1165 q 540 992 496 1025 q 702 934 585 958 l 866 901 q 1220 749 1115 851 q 1325 459 1325 647 q 1178 92 1325 212 q 731 -29 1032 -29 q 446 -2 589 -29 q 160 78 303 25 l 160 403 q 436 288 303 327 q 694 250 570 250 q 887 292 820 250 q 954 412 954 334 q 908 520 954 482 q 727 588 863 558 l 578 621 q 250 774 354 669 q 147 1057 147 879 q 291 1400 147 1280 q 705 1520 435 1520 q 958 1502 828 1520 q 1227 1446 1088 1483"},T:{ha:1397,o:"m 10 1493 l 1386 1493 l 1386 1202 l 891 1202 l 891 0 l 506 0 l 506 1202 l 10 1202"},U:{ha:1663,o:"m 188 1493 l 573 1493 l 573 598 q 634 334 573 413 q 831 254 694 254 q 1030 334 969 254 q 1090 598 1090 413 l 1090 1493 l 1475 1493 l 1475 598 q 1316 126 1475 281 q 831 -29 1157 -29 q 347 126 506 -29 q 188 598 188 281"},V:{ha:1585,o:"m 10 1493 l 397 1493 l 793 391 l 1188 1493 l 1575 1493 l 1022 0 l 563 0"},W:{ha:2259,o:"m 61 1493 l 430 1493 l 688 408 l 944 1493 l 1315 1493 l 1571 408 l 1829 1493 l 2195 1493 l 1843 0 l 1399 0 l 1128 1135 l 860 0 l 416 0"},X:{ha:1579,o:"m 1020 762 l 1538 0 l 1137 0 l 788 510 l 442 0 l 39 0 l 557 762 l 59 1493 l 461 1493 l 788 1012 l 1114 1493 l 1518 1493"},Y:{ha:1483,o:"m -20 1493 l 401 1493 l 741 961 l 1081 1493 l 1503 1493 l 934 629 l 934 0 l 549 0 l 549 629"},Z:{ha:1485,o:"m 115 1493 l 1370 1493 l 1370 1260 l 569 291 l 1393 291 l 1393 0 l 92 0 l 92 233 l 893 1202 l 115 1202"},"[":{ha:936,o:"m 176 1556 l 797 1556 l 797 1331 l 516 1331 l 516 -45 l 797 -45 l 797 -270 l 176 -270"},"\\":{ha:748,o:"m 526 -190 l 0 1493 l 221 1493 l 748 -190"},"]":{ha:936,o:"m 760 -270 l 139 -270 l 139 -45 l 420 -45 l 420 1331 l 139 1331 l 139 1556 l 760 1556"},"^":{ha:1716,o:"m 981 1493 l 1509 936 l 1268 936 l 858 1237 l 449 936 l 207 936 l 735 1493"},_:{ha:1024,o:"m 1024 -293 l 1024 -483 l 0 -483 l 0 -293"},"`":{ha:1024,o:"m 377 1638 l 659 1262 l 463 1262 l 94 1638"},a:{ha:1382,o:"m 674 504 q 506 466 562 504 q 449 354 449 428 q 494 248 449 286 q 621 209 540 209 q 791 282 722 209 q 860 463 860 354 l 860 504 m 1221 639 l 1221 0 l 860 0 l 860 166 q 698 18 788 64 q 479 -29 608 -29 q 196 72 305 -29 q 88 336 88 174 q 224 625 88 533 q 649 717 359 717 l 860 717 l 860 745 q 793 870 860 830 q 584 909 726 909 q 370 886 469 909 q 186 817 271 863 l 186 1090 q 417 1132 301 1118 q 649 1147 533 1147 q 1086 1028 952 1147 q 1221 639 1221 908"},b:{ha:1466,o:"m 768 231 q 944 315 883 231 q 1004 559 1004 399 q 944 803 1004 719 q 768 887 883 887 q 592 802 653 887 q 530 559 530 718 q 592 316 530 400 q 768 231 653 231 m 530 956 q 694 1100 604 1054 q 901 1147 784 1147 q 1241 982 1108 1147 q 1374 559 1374 818 q 1241 136 1374 300 q 901 -29 1108 -29 q 694 18 784 -29 q 530 162 604 64 l 530 0 l 172 0 l 172 1556 l 530 1556"},c:{ha:1214,o:"m 1077 1085 l 1077 793 q 930 867 1004 843 q 778 891 857 891 q 544 804 628 891 q 461 559 461 716 q 544 314 461 402 q 778 227 628 227 q 938 252 862 227 q 1077 326 1013 277 l 1077 33 q 906 -14 993 2 q 733 -29 820 -29 q 259 126 430 -29 q 88 559 88 282 q 259 992 88 836 q 733 1147 430 1147 q 906 1132 821 1147 q 1077 1085 992 1116"},d:{ha:1466,o:"m 934 956 l 934 1556 l 1294 1556 l 1294 0 l 934 0 l 934 162 q 771 17 860 63 q 565 -29 682 -29 q 225 136 358 -29 q 92 559 92 300 q 225 982 92 818 q 565 1147 358 1147 q 770 1100 681 1147 q 934 956 860 1054 m 698 231 q 874 315 813 231 q 934 559 934 399 q 874 803 934 719 q 698 887 813 887 q 524 803 584 887 q 463 559 463 719 q 524 315 463 399 q 698 231 584 231"},e:{ha:1389,o:"m 1290 563 l 1290 461 l 453 461 q 544 272 466 335 q 762 209 622 209 q 994 242 875 209 q 1237 344 1112 276 l 1237 68 q 983 -4 1110 20 q 729 -29 856 -29 q 256 126 425 -29 q 88 559 88 280 q 254 990 88 833 q 709 1147 419 1147 q 1132 988 973 1147 q 1290 563 1290 829 m 922 682 q 862 846 922 784 q 707 909 803 909 q 538 850 603 909 q 457 682 473 792"},f:{ha:891,o:"m 909 1556 l 909 1321 l 711 1321 q 605 1294 635 1321 q 575 1198 575 1266 l 575 1120 l 881 1120 l 881 864 l 575 864 l 575 0 l 217 0 l 217 864 l 39 864 l 39 1120 l 217 1120 l 217 1198 q 319 1468 217 1381 q 635 1556 421 1556"},g:{ha:1466,o:"m 934 190 q 771 46 860 92 q 565 0 682 0 q 226 162 360 0 q 92 573 92 323 q 226 984 92 824 q 565 1145 360 1145 q 771 1099 682 1145 q 934 954 860 1053 l 934 1120 l 1294 1120 l 1294 113 q 1124 -300 1294 -157 q 629 -442 953 -442 q 426 -426 524 -442 q 229 -377 328 -410 l 229 -98 q 413 -178 323 -152 q 594 -205 503 -205 q 852 -128 770 -205 q 934 113 934 -51 m 698 887 q 525 805 587 887 q 463 573 463 723 q 523 340 463 419 q 698 260 583 260 q 872 342 810 260 q 934 573 934 424 q 872 805 934 723 q 698 887 810 887"},h:{ha:1458,o:"m 1298 682 l 1298 0 l 938 0 l 938 111 l 938 520 q 932 722 938 667 q 909 803 925 777 q 852 858 888 838 q 770 877 816 877 q 594 790 658 877 q 530 551 530 704 l 530 0 l 172 0 l 172 1556 l 530 1556 l 530 956 q 702 1100 611 1054 q 903 1147 793 1147 q 1198 1028 1097 1147 q 1298 682 1298 909"},i:{ha:702,o:"m 172 1120 l 530 1120 l 530 0 l 172 0 m 172 1556 l 530 1556 l 530 1264 l 172 1264"},j:{ha:702,o:"m 172 1120 l 530 1120 l 530 20 q 422 -324 530 -205 q 109 -442 314 -442 l -68 -442 l -68 -207 l -6 -207 q 134 -161 96 -207 q 172 20 172 -115 m 172 1556 l 530 1556 l 530 1264 l 172 1264"},k:{ha:1362,o:"m 172 1556 l 530 1556 l 530 709 l 942 1120 l 1358 1120 l 811 606 l 1401 0 l 967 0 l 530 467 l 530 0 l 172 0"},l:{ha:702,o:"m 172 1556 l 530 1556 l 530 0 l 172 0"},m:{ha:2134,o:"m 1210 934 q 1372 1092 1278 1038 q 1577 1147 1465 1147 q 1871 1028 1770 1147 q 1972 682 1972 909 l 1972 0 l 1612 0 l 1612 584 q 1614 611 1613 597 q 1614 651 1614 625 q 1579 824 1614 770 q 1466 877 1544 877 q 1308 793 1364 877 q 1251 550 1253 709 l 1251 0 l 891 0 l 891 584 q 859 824 891 770 q 745 877 827 877 q 586 792 642 877 q 530 551 530 708 l 530 0 l 170 0 l 170 1120 l 530 1120 l 530 956 q 682 1099 596 1051 q 870 1147 767 1147 q 1075 1091 986 1147 q 1210 934 1164 1035"},n:{ha:1458,o:"m 1298 682 l 1298 0 l 938 0 l 938 111 l 938 522 q 932 722 938 667 q 909 803 925 777 q 852 858 888 838 q 770 877 816 877 q 594 790 658 877 q 530 551 530 704 l 530 0 l 172 0 l 172 1120 l 530 1120 l 530 956 q 702 1100 611 1054 q 903 1147 793 1147 q 1198 1028 1097 1147 q 1298 682 1298 909"},o:{ha:1407,o:"m 705 891 q 524 806 586 891 q 461 559 461 720 q 524 312 461 398 q 705 227 586 227 q 884 312 822 227 q 946 559 946 398 q 884 806 946 720 q 705 891 822 891 m 705 1147 q 1156 991 994 1147 q 1319 559 1319 835 q 1156 127 1319 283 q 705 -29 994 -29 q 252 127 415 -29 q 88 559 88 283 q 252 991 88 835 q 705 1147 415 1147"},p:{ha:1466,o:"m 530 162 l 530 -426 l 172 -426 l 172 1120 l 530 1120 l 530 956 q 694 1100 604 1054 q 901 1147 784 1147 q 1241 982 1108 1147 q 1374 559 1374 818 q 1241 136 1374 300 q 901 -29 1108 -29 q 694 18 784 -29 q 530 162 604 64 m 768 887 q 592 802 653 887 q 530 559 530 718 q 592 316 530 400 q 768 231 653 231 q 944 315 883 231 q 1004 559 1004 399 q 944 803 1004 719 q 768 887 883 887"},q:{ha:1466,o:"m 698 887 q 524 803 584 887 q 463 559 463 719 q 524 315 463 399 q 698 231 584 231 q 874 315 813 231 q 934 559 934 399 q 874 803 934 719 q 698 887 813 887 m 934 162 q 771 17 860 63 q 565 -29 682 -29 q 225 136 358 -29 q 92 559 92 300 q 225 982 92 818 q 565 1145 358 1145 q 771 1099 682 1145 q 934 954 860 1053 l 934 1120 l 1294 1120 l 1294 -426 l 934 -426"},r:{ha:1010,o:"m 1004 815 q 910 848 957 837 q 817 858 864 858 q 604 770 679 858 q 530 516 530 681 l 530 0 l 172 0 l 172 1120 l 530 1120 l 530 936 q 688 1096 599 1046 q 903 1147 778 1147 q 942 1146 921 1147 q 1003 1139 963 1144"},s:{ha:1219,o:"m 1047 1085 l 1047 813 q 825 885 932 861 q 623 909 718 909 q 472 884 521 909 q 422 805 422 858 q 460 739 422 762 q 594 705 497 716 l 657 696 q 1027 581 932 661 q 1122 330 1122 501 q 990 61 1122 151 q 596 -29 858 -29 q 366 -12 485 -29 q 123 41 248 6 l 123 313 q 342 235 230 261 q 571 209 455 209 q 729 238 676 209 q 782 324 782 267 q 746 396 782 372 q 600 432 709 419 l 537 440 q 202 551 298 470 q 106 797 106 632 q 228 1061 106 975 q 602 1147 350 1147 q 810 1132 701 1147 q 1047 1085 919 1117"},t:{ha:979,o:"m 563 1438 l 563 1120 l 932 1120 l 932 864 l 563 864 l 563 389 q 594 284 563 311 q 717 256 625 256 l 901 256 l 901 0 l 594 0 q 294 88 382 0 q 205 389 205 177 l 205 864 l 27 864 l 27 1120 l 205 1120 l 205 1438"},u:{ha:1458,o:"m 160 436 l 160 1120 l 520 1120 l 520 1008 q 519 780 520 917 q 518 596 518 642 q 525 402 518 461 q 549 315 532 342 q 606 261 571 280 q 688 242 642 242 q 864 328 800 242 q 928 567 928 414 l 928 1120 l 1286 1120 l 1286 0 l 928 0 l 928 162 q 756 18 847 64 q 557 -29 666 -29 q 262 90 363 -29 q 160 436 160 209"},v:{ha:1335,o:"m 31 1120 l 389 1120 l 668 346 l 946 1120 l 1305 1120 l 864 0 l 471 0"},w:{ha:1892,o:"m 72 1120 l 420 1120 l 608 348 l 797 1120 l 1096 1120 l 1284 356 l 1473 1120 l 1821 1120 l 1526 0 l 1135 0 l 946 770 l 758 0 l 367 0"},x:{ha:1321,o:"m 455 573 l 51 1120 l 430 1120 l 659 788 l 891 1120 l 1270 1120 l 866 575 l 1290 0 l 911 0 l 659 354 l 410 0 l 31 0"},y:{ha:1335,o:"m 25 1120 l 383 1120 l 684 360 l 940 1120 l 1298 1120 l 827 -106 q 662 -368 756 -293 q 412 -442 567 -442 l 205 -442 l 205 -207 l 317 -207 q 450 -178 408 -207 q 514 -74 491 -149 l 524 -43"},z:{ha:1192,o:"m 117 1120 l 1094 1120 l 1094 870 l 504 256 l 1094 256 l 1094 0 l 92 0 l 92 250 l 682 864 l 117 864"},"{":{ha:1458,o:"m 1202 -109 l 1202 -334 l 985 -334 q 667 -246 767 -334 q 567 35 567 -158 l 567 227 q 513 436 567 377 q 317 494 459 494 l 256 494 l 256 717 l 317 717 q 513 775 459 717 q 567 983 567 833 l 567 1188 q 667 1468 567 1381 q 985 1556 767 1556 l 1202 1556 l 1202 1331 l 1133 1331 q 950 1288 992 1331 q 907 1102 907 1244 l 907 936 q 862 708 907 779 q 707 612 817 637 q 862 514 818 585 q 907 287 907 443 l 907 121 q 950 -66 907 -22 q 1133 -109 992 -109"},"|":{ha:748,o:"m 487 1565 l 487 -483 l 260 -483 l 260 1565"},"}":{ha:1458,o:"m 256 -109 l 326 -109 q 508 -66 466 -109 q 551 121 551 -22 l 551 287 q 596 514 551 443 q 752 612 641 585 q 596 708 641 637 q 551 936 551 779 l 551 1102 q 508 1288 551 1244 q 326 1331 466 1331 l 256 1331 l 256 1556 l 473 1556 q 791 1468 691 1556 q 891 1188 891 1381 l 891 983 q 945 775 891 833 q 1141 717 999 717 l 1202 717 l 1202 494 l 1141 494 q 945 436 999 494 q 891 227 891 377 l 891 35 q 791 -246 891 -158 q 473 -334 691 -334 l 256 -334"},"~":{ha:1716,o:"m 1499 850 l 1499 606 q 1304 492 1393 526 q 1118 457 1214 457 q 868 515 1011 457 q 846 524 854 521 q 824 533 839 527 q 575 594 669 594 q 401 556 487 594 q 217 434 315 517 l 217 678 q 413 792 324 758 q 598 827 502 827 q 848 769 705 827 q 870 760 863 763 q 892 751 877 757 q 1141 690 1047 690 q 1312 728 1227 690 q 1499 850 1396 765"},"\xA0":{ha:713,o:""},"\xA1":{ha:934,o:"m 287 -373 l 287 200 l 338 618 l 596 618 l 647 200 l 647 -373 m 287 764 l 287 1120 l 647 1120 l 647 764"},"\xA2":{ha:1425,o:"m 702 858 q 586 740 624 814 q 547 559 547 667 q 586 376 547 450 q 702 260 624 302 m 1161 1085 l 1161 793 q 1016 866 1087 841 q 879 891 944 891 l 864 891 l 864 228 q 1028 254 953 229 q 1161 326 1104 279 l 1161 33 q 1005 -13 1078 3 q 874 -29 932 -29 l 864 -29 l 864 -313 l 702 -313 l 702 -25 q 307 166 440 15 q 174 575 174 317 q 309 964 174 819 q 702 1145 444 1110 l 702 1432 l 864 1432 l 865 1145 q 1010 1128 936 1142 q 1161 1085 1083 1113"},"\xA3":{ha:1425,o:"m 1243 1466 l 1243 1180 q 1099 1238 1173 1219 q 948 1257 1025 1257 q 774 1194 830 1257 q 717 1001 717 1132 l 717 831 l 1090 831 l 1090 592 l 717 592 l 717 266 l 1255 266 l 1255 0 l 125 0 l 125 266 l 352 266 l 352 592 l 158 592 l 158 831 l 352 831 l 352 1001 q 479 1396 352 1272 q 881 1520 606 1520 q 1064 1506 973 1520 q 1243 1466 1154 1493"},"\xA4":{ha:1303,o:"m 434 268 l 227 61 l 74 215 l 281 422 q 239 524 253 471 q 225 641 225 578 q 240 758 225 704 q 285 858 255 812 l 76 1063 l 229 1217 l 436 1010 q 538 1054 484 1040 q 653 1069 592 1069 q 761 1056 707 1069 q 872 1014 815 1042 l 1079 1221 l 1231 1067 l 1024 860 q 1067 750 1053 805 q 1081 641 1081 695 q 1066 526 1081 578 q 1022 426 1052 473 l 1229 219 l 1075 66 l 868 272 q 769 228 822 242 q 653 213 716 213 q 541 226 595 213 q 434 268 487 240 m 653 422 q 808 486 744 422 q 872 641 872 549 q 808 796 872 733 q 653 860 745 860 q 498 796 562 860 q 434 641 434 733 q 497 485 434 548 q 653 422 560 422"},"\xA5":{ha:1425,o:"m 1358 416 l 903 416 l 903 0 l 522 0 l 522 416 l 68 416 l 68 610 l 522 610 l 522 676 l 473 762 l 68 762 l 68 954 l 360 954 l 25 1493 l 424 1493 l 713 1032 l 1001 1493 l 1401 1493 l 1065 954 l 1358 954 l 1358 762 l 952 762 l 903 676 l 903 610 l 1358 610"},"\xA6":{ha:748,o:"m 487 1432 l 487 674 l 260 674 l 260 1432 m 487 408 l 487 -350 l 260 -350 l 260 408"},"\xA7":{ha:1024,o:"m 885 1462 l 885 1235 q 707 1294 786 1274 q 571 1313 628 1313 q 458 1288 496 1313 q 420 1217 420 1264 q 608 1071 420 1150 q 647 1055 634 1060 q 936 880 857 966 q 1016 668 1016 793 q 960 472 1016 551 q 786 344 903 392 q 900 246 863 303 q 938 117 938 190 q 817 -112 938 -28 q 483 -195 696 -195 q 308 -180 398 -195 q 115 -137 217 -166 l 115 100 q 321 38 230 59 q 469 16 412 16 q 573 41 534 16 q 612 106 612 66 q 432 250 612 176 q 377 272 396 264 q 94 448 174 359 q 14 668 14 538 q 70 849 14 772 q 238 977 125 926 q 130 1084 163 1028 q 98 1214 98 1139 q 212 1439 98 1358 q 528 1520 327 1520 q 702 1506 612 1520 q 885 1462 792 1491 m 434 856 q 332 790 366 828 q 299 702 299 752 q 360 586 299 635 q 604 471 422 537 q 704 534 669 494 q 739 625 739 573 q 670 745 739 692 q 434 856 601 798"},"\xA8":{ha:1024,o:"m 197 1585 l 432 1585 l 432 1339 l 197 1339 m 592 1585 l 827 1585 l 827 1339 l 592 1339"},"\xA9":{ha:2048,o:"m 1323 1126 l 1323 911 q 1210 966 1266 948 q 1098 983 1155 983 q 922 919 985 983 q 858 741 858 855 q 921 563 858 626 q 1098 500 984 500 q 1220 518 1162 500 q 1323 571 1277 536 l 1323 358 q 1192 324 1258 336 q 1065 313 1127 313 q 727 430 854 313 q 600 741 600 547 q 727 1052 600 936 q 1065 1169 854 1169 q 1198 1158 1134 1169 q 1323 1126 1262 1148 m 1024 1331 q 799 1288 903 1331 q 608 1157 695 1244 q 478 966 521 1070 q 434 741 434 863 q 478 516 434 620 q 608 326 521 413 q 798 197 694 240 q 1024 154 903 154 q 1250 196 1147 154 q 1440 326 1353 239 q 1570 516 1527 413 q 1614 741 1614 620 q 1570 966 1614 863 q 1440 1157 1527 1070 q 1248 1288 1352 1245 q 1024 1331 1145 1331 m 1024 1485 q 1308 1430 1176 1485 q 1548 1266 1439 1375 q 1711 1026 1657 1157 q 1765 741 1765 895 q 1711 458 1765 589 q 1548 219 1657 328 q 1308 55 1439 110 q 1024 0 1176 0 q 740 55 872 0 q 500 219 609 110 q 337 458 391 328 q 283 741 283 589 q 337 1026 283 895 q 500 1266 391 1157 q 740 1430 609 1375 q 1024 1485 872 1485"},\u00AA:{ha:1155,o:"m 176 573 l 989 573 l 989 373 l 176 373 m 643 1081 q 458 1055 510 1081 q 406 967 406 1029 q 439 887 406 916 q 530 858 472 858 q 676 915 619 858 q 733 1059 733 972 l 733 1081 m 1001 1165 l 1001 717 l 756 717 l 756 844 q 631 732 701 768 q 467 696 561 696 q 240 763 322 696 q 158 946 158 830 q 263 1153 158 1087 q 594 1219 368 1219 l 731 1219 l 731 1239 q 686 1324 731 1295 q 557 1354 642 1354 q 387 1336 470 1354 q 225 1284 304 1319 l 225 1464 q 402 1506 317 1492 q 561 1520 486 1520 q 893 1432 785 1520 q 1001 1165 1001 1345"},"\xAB":{ha:1323,o:"m 651 1063 l 651 821 l 358 600 l 651 379 l 651 137 l 158 506 l 158 692 m 1130 1063 l 1130 821 l 838 600 l 1130 379 l 1130 137 l 637 506 l 637 692"},"\xAC":{ha:1716,o:"m 217 909 l 1499 909 l 1499 287 l 1264 287 l 1264 672 l 217 672"},"\xAD":{ha:850,o:"m 111 735 l 739 735 l 739 444 l 111 444"},"\xAE":{ha:2048,o:"m 1024 1331 q 799 1288 903 1331 q 608 1157 695 1244 q 478 966 521 1070 q 434 741 434 863 q 478 516 434 620 q 608 326 521 413 q 798 197 694 240 q 1024 154 903 154 q 1250 196 1147 154 q 1440 326 1353 239 q 1570 516 1527 413 q 1614 741 1614 620 q 1570 966 1614 863 q 1440 1157 1527 1070 q 1248 1288 1352 1245 q 1024 1331 1145 1331 m 967 1036 l 932 1036 l 932 829 l 967 829 q 1084 856 1045 829 q 1124 934 1124 882 q 1086 1011 1124 986 q 967 1036 1047 1036 m 1004 1174 q 1267 1114 1180 1174 q 1354 934 1354 1055 q 1302 792 1354 848 q 1153 719 1249 736 q 1230 657 1194 697 q 1294 559 1265 617 l 1405 338 l 1176 338 l 1069 551 q 1002 662 1031 629 q 944 694 973 694 l 932 694 l 932 338 l 719 338 l 719 1174 m 1024 1485 q 1308 1430 1176 1485 q 1548 1266 1439 1375 q 1711 1026 1657 1157 q 1765 741 1765 895 q 1711 458 1765 589 q 1548 219 1657 328 q 1308 55 1439 110 q 1024 0 1176 0 q 740 55 872 0 q 500 219 609 110 q 337 458 391 328 q 283 741 283 589 q 337 1026 283 895 q 500 1266 391 1157 q 740 1430 609 1375 q 1024 1485 872 1485"},"\xAF":{ha:1024,o:"m 197 1556 l 827 1556 l 827 1368 l 197 1368"},"\xB0":{ha:1024,o:"m 512 1372 q 390 1322 440 1372 q 340 1200 340 1272 q 390 1079 340 1128 q 512 1030 439 1030 q 634 1080 584 1030 q 684 1200 684 1129 q 634 1322 684 1272 q 512 1372 583 1372 m 512 1534 q 639 1508 578 1534 q 748 1436 700 1483 q 820 1328 795 1388 q 844 1200 844 1268 q 820 1072 844 1133 q 750 967 795 1012 q 640 894 702 919 q 510 868 578 868 q 274 964 369 868 q 178 1200 178 1059 q 274 1438 178 1341 q 512 1534 371 1534"},"\xB1":{ha:1716,o:"m 977 1284 l 977 930 l 1499 930 l 1499 694 l 977 694 l 977 340 l 739 340 l 739 694 l 217 694 l 217 930 l 739 930 l 739 1284 m 217 238 l 1499 238 l 1499 0 l 217 0"},"\xB2":{ha:897,o:"m 412 836 l 782 836 l 782 668 l 109 668 l 109 821 l 422 1087 q 509 1180 483 1140 q 535 1260 535 1220 q 498 1341 535 1310 q 403 1372 462 1372 q 270 1350 341 1372 q 115 1280 199 1327 l 115 1466 q 284 1506 202 1493 q 440 1520 365 1520 q 688 1456 598 1520 q 778 1280 778 1391 q 742 1148 778 1208 q 606 1001 707 1087"},"\xB3":{ha:897,o:"m 592 1120 q 735 1047 684 1102 q 786 911 786 992 q 687 718 786 782 q 387 653 588 653 q 232 664 306 653 q 90 698 158 676 l 90 872 q 220 818 156 836 q 344 799 284 799 q 491 831 439 799 q 543 922 543 863 q 490 1016 543 986 q 322 1047 436 1047 l 248 1047 l 248 1184 l 332 1184 q 475 1208 430 1184 q 520 1282 520 1231 q 481 1350 520 1327 q 362 1372 442 1372 q 248 1359 310 1372 q 117 1319 187 1346 l 117 1485 q 258 1511 182 1502 q 420 1520 333 1520 q 676 1464 587 1520 q 764 1303 764 1408 q 719 1186 764 1234 q 592 1120 674 1138"},"\xB4":{ha:1024,o:"m 647 1638 l 930 1638 l 561 1262 l 365 1262"},\u00B5:{ha:1507,o:"m 174 -428 l 174 1120 l 535 1120 l 535 469 q 585 296 535 353 q 737 240 635 240 q 890 296 840 240 q 940 469 940 353 l 940 1120 l 1300 1120 l 1300 371 q 1316 272 1300 300 q 1372 244 1333 244 q 1406 249 1390 244 q 1442 266 1423 254 l 1442 16 q 1342 -18 1389 -7 q 1251 -29 1296 -29 q 1106 8 1162 -29 q 1014 129 1049 46 q 900 10 967 50 q 743 -29 832 -29 q 617 -6 669 -29 q 535 66 565 18 l 535 -428"},"\xB6":{ha:1303,o:"m 604 1493 l 1124 1493 l 1124 -197 l 934 -197 l 934 1346 l 745 1346 l 745 -197 l 555 -197 l 555 649 q 240 784 351 674 q 129 1071 129 893 q 259 1377 129 1261 q 604 1493 389 1493"},"\xB7":{ha:778,o:"m 209 905 l 569 905 l 569 518 l 209 518"},"\xB8":{ha:1024,o:"m 602 0 q 688 -115 660 -62 q 715 -215 715 -168 q 654 -356 715 -310 q 465 -401 592 -401 q 366 -394 417 -401 q 263 -375 315 -388 l 262 -223 q 354 -246 312 -239 q 428 -254 395 -254 q 518 -231 486 -254 q 551 -168 551 -208 q 530 -101 551 -142 q 463 0 508 -60"},"\xB9":{ha:897,o:"m 141 825 l 348 825 l 348 1346 l 123 1294 l 123 1454 l 352 1503 l 578 1503 l 578 825 l 782 825 l 782 668 l 141 668"},\u00BA:{ha:1155,o:"m 578 1520 q 914 1409 791 1520 q 1038 1108 1038 1298 q 915 808 1038 918 q 578 698 792 698 q 240 808 364 698 q 117 1108 117 918 q 240 1409 117 1298 q 578 1520 364 1520 m 166 573 l 989 573 l 989 373 l 166 373 m 578 1350 q 448 1287 494 1350 q 403 1108 403 1224 q 448 930 403 992 q 578 868 494 868 q 706 930 661 868 q 752 1108 752 992 q 706 1287 752 1224 q 578 1350 661 1350"},"\xBB":{ha:1323,o:"m 672 1063 l 1165 692 l 1165 506 l 672 137 l 672 379 l 965 600 l 672 821 m 193 1063 l 684 692 l 684 506 l 193 137 l 193 379 l 485 600 l 193 821"},"\xBC":{ha:2120,o:"m 1593 640 q 1354 317 1593 640 l 1593 317 m 1575 835 q 1823 835 1575 835 l 1823 317 l 1960 317 l 1960 162 l 1823 162 l 1823 0 l 1593 0 l 1593 162 l 1202 162 l 1202 330 m 734 -29 l 510 -29 l 1444 1520 l 1668 1520 m 118 825 l 325 825 l 325 1346 l 100 1294 l 100 1454 l 329 1503 l 555 1503 l 555 825 l 759 825 l 759 668 l 118 668"},"\xBD":{ha:2120,o:"m 734 -29 l 510 -29 l 1444 1520 l 1668 1520 m 1651 168 l 2021 168 l 2021 0 l 1348 0 l 1348 153 l 1661 419 q 1748 512 1722 472 q 1774 592 1774 552 q 1738 673 1774 642 q 1642 704 1701 704 q 1509 682 1580 704 q 1354 612 1438 659 l 1354 798 q 1522 838 1441 825 q 1679 852 1604 852 q 1927 788 1837 852 q 2017 612 2017 723 q 1982 480 2017 540 q 1845 333 1946 419 m 118 825 l 325 825 l 325 1346 l 100 1294 l 100 1454 l 329 1503 l 555 1503 l 555 825 l 759 825 l 759 668 l 118 668"},"\xBE":{ha:2120,o:"m 1593 640 q 1354 317 1593 640 l 1593 317 m 1575 835 q 1823 835 1575 835 l 1823 317 l 1960 317 l 1960 162 l 1823 162 l 1823 0 l 1593 0 l 1593 162 l 1202 162 l 1202 330 m 734 -29 l 510 -29 l 1444 1520 l 1668 1520 m 606 1120 q 749 1047 698 1102 q 800 911 800 992 q 701 718 800 782 q 401 653 602 653 q 246 664 320 653 q 104 698 172 676 l 104 872 q 234 818 170 836 q 358 799 298 799 q 505 831 453 799 q 557 922 557 863 q 504 1016 557 986 q 336 1047 450 1047 l 262 1047 l 262 1184 l 346 1184 q 489 1208 444 1184 q 534 1282 534 1231 q 495 1350 534 1327 q 376 1372 456 1372 q 262 1359 324 1372 q 131 1319 201 1346 l 131 1485 q 272 1511 196 1502 q 434 1520 347 1520 q 690 1464 601 1520 q 778 1303 778 1408 q 733 1186 778 1234 q 606 1120 688 1138"},"\xBF":{ha:1188,o:"m 487 614 l 848 614 l 848 565 q 816 421 848 484 q 674 258 783 358 l 610 200 q 528 103 554 149 q 502 10 502 57 q 550 -100 502 -60 q 684 -140 598 -140 q 860 -106 765 -140 q 1055 -6 954 -72 l 1055 -320 q 834 -382 936 -362 q 641 -402 733 -402 q 269 -302 397 -402 q 141 -13 141 -203 q 180 164 141 86 q 313 329 219 241 l 377 387 q 466 486 445 448 q 487 569 487 524 m 848 764 l 487 764 l 487 1120 l 848 1120"},\u00C0:{ha:1585,o:"m 1094 272 l 492 272 l 397 0 l 10 0 l 563 1493 l 1022 1493 l 1575 0 l 1188 0 m 588 549 l 997 549 l 793 1143 m 717 1899 l 915 1635 l 719 1635 l 434 1899"},\u00C1:{ha:1585,o:"m 1094 272 l 492 272 l 397 0 l 10 0 l 563 1493 l 1022 1493 l 1575 0 l 1188 0 m 588 549 l 997 549 l 793 1143 m 819 1899 l 1102 1899 l 817 1635 l 621 1635"},\u00C2:{ha:1585,o:"m 1094 272 l 492 272 l 397 0 l 10 0 l 563 1493 l 1022 1493 l 1575 0 l 1188 0 m 588 549 l 997 549 l 793 1143 m 638 1899 l 946 1899 l 1169 1635 l 991 1635 l 792 1796 l 593 1635 l 415 1635"},\u00C3:{ha:1585,o:"m 1094 272 l 492 272 l 397 0 l 10 0 l 563 1493 l 1022 1493 l 1575 0 l 1188 0 m 588 549 l 997 549 l 793 1143 m 794 1690 l 738 1725 q 728 1731 735 1727 q 655 1757 683 1757 q 603 1727 623 1757 q 583 1647 583 1697 l 583 1641 l 444 1641 q 445 1656 444 1646 q 446 1671 446 1666 q 500 1842 446 1777 q 640 1907 553 1907 q 714 1894 677 1907 q 790 1858 751 1882 l 849 1819 q 890 1798 870 1805 q 925 1790 909 1790 q 982 1820 962 1790 q 1001 1907 1001 1850 l 1140 1907 q 1139 1891 1140 1901 q 1138 1876 1138 1881 q 1084 1706 1138 1770 q 944 1641 1031 1641 q 871 1652 906 1641 q 794 1690 836 1663"},\u00C4:{ha:1585,o:"m 1094 272 l 492 272 l 397 0 l 10 0 l 563 1493 l 1022 1493 l 1575 0 l 1188 0 m 588 549 l 997 549 l 793 1143 m 471 1899 l 706 1899 l 706 1653 l 471 1653 m 866 1899 l 1101 1899 l 1101 1653 l 866 1653"},\u00C5:{ha:1585,o:"m 1032 1464 l 1575 0 l 1188 0 l 1094 272 l 492 272 l 397 0 l 10 0 l 553 1464 q 519 1536 530 1498 q 508 1616 508 1573 q 592 1817 508 1733 q 793 1901 675 1901 q 993 1817 909 1901 q 1077 1616 1077 1733 q 1066 1531 1077 1569 q 1032 1464 1055 1493 m 662 1616 q 700 1524 662 1562 q 793 1485 739 1485 q 886 1524 847 1485 q 924 1616 924 1562 q 885 1708 924 1670 q 793 1747 846 1747 q 700 1708 739 1747 q 662 1616 662 1670 m 588 549 l 997 549 l 793 1143"},\u00C6:{ha:2222,o:"m 891 1237 l 635 627 l 1012 627 l 1012 1237 m 625 1493 l 2050 1493 l 2050 1202 l 1397 1202 l 1397 924 l 2011 924 l 2011 633 l 1397 633 l 1397 291 l 2073 291 l 2073 0 l 1012 0 l 1012 350 l 518 350 l 371 0 l 0 0"},\u00C7:{ha:1503,o:"m 1372 82 q 1151 -1 1266 27 q 911 -29 1036 -29 q 320 180 538 -29 q 102 745 102 388 q 320 1312 102 1103 q 911 1520 538 1520 q 1151 1492 1036 1520 q 1372 1409 1266 1464 l 1372 1100 q 1161 1207 1265 1173 q 942 1241 1057 1241 q 618 1109 736 1241 q 500 745 500 977 q 618 382 500 514 q 942 250 736 250 q 1161 284 1057 250 q 1372 391 1265 318 m 973 0 q 1058 -115 1031 -62 q 1086 -215 1086 -168 q 1024 -356 1086 -310 q 836 -401 963 -401 q 737 -394 788 -401 q 634 -375 686 -388 l 633 -223 q 724 -246 683 -239 q 799 -254 766 -254 q 890 -231 857 -254 q 922 -168 922 -208 q 900 -101 922 -142 q 834 0 879 -60"},\u00C8:{ha:1399,o:"m 188 1493 l 1227 1493 l 1227 1202 l 573 1202 l 573 924 l 1188 924 l 1188 633 l 573 633 l 573 291 l 1249 291 l 1249 0 l 188 0 m 641 1899 l 839 1635 l 643 1635 l 358 1899"},\u00C9:{ha:1399,o:"m 188 1493 l 1227 1493 l 1227 1202 l 573 1202 l 573 924 l 1188 924 l 1188 633 l 573 633 l 573 291 l 1249 291 l 1249 0 l 188 0 m 743 1899 l 1026 1899 l 741 1635 l 545 1635"},\u00CA:{ha:1399,o:"m 188 1493 l 1227 1493 l 1227 1202 l 573 1202 l 573 924 l 1188 924 l 1188 633 l 573 633 l 573 291 l 1249 291 l 1249 0 l 188 0 m 538 1899 l 846 1899 l 1069 1635 l 891 1635 l 692 1796 l 493 1635 l 315 1635"},\u00CB:{ha:1399,o:"m 188 1493 l 1227 1493 l 1227 1202 l 573 1202 l 573 924 l 1188 924 l 1188 633 l 573 633 l 573 291 l 1249 291 l 1249 0 l 188 0 m 377 1899 l 612 1899 l 612 1653 l 377 1653 m 772 1899 l 1007 1899 l 1007 1653 l 772 1653"},\u00CC:{ha:762,o:"m 188 1493 l 573 1493 l 573 0 l 188 0 m 305 1899 l 503 1635 l 307 1635 l 22 1899"},\u00CD:{ha:762,o:"m 188 1493 l 573 1493 l 573 0 l 188 0 m 407 1899 l 690 1899 l 405 1635 l 209 1635"},\u00CE:{ha:762,o:"m 188 1493 l 573 1493 l 573 0 l 188 0 m 226 1899 l 534 1899 l 757 1635 l 579 1635 l 380 1796 l 181 1635 l 3 1635"},\u00CF:{ha:762,o:"m 188 1493 l 573 1493 l 573 0 l 188 0 m 65 1899 l 300 1899 l 300 1653 l 65 1653 m 460 1899 l 695 1899 l 695 1653 l 460 1653"},\u00D0:{ha:1716,o:"m 592 1202 l 592 881 l 827 881 l 827 621 l 592 621 l 592 291 l 729 291 q 1090 408 965 291 q 1214 748 1214 525 q 1090 1086 1214 970 q 729 1202 966 1202 m 207 1493 l 612 1493 q 1119 1444 953 1493 q 1405 1280 1285 1396 q 1560 1047 1509 1179 q 1612 748 1612 915 q 1560 446 1612 579 q 1405 213 1509 314 q 1116 48 1284 97 q 612 0 948 0 l 207 0 l 207 621 l 33 621 l 33 881 l 207 881"},\u00D1:{ha:1714,o:"m 188 1493 l 618 1493 l 1161 469 l 1161 1493 l 1526 1493 l 1526 0 l 1096 0 l 553 1024 l 553 0 l 188 0 m 823 1684 l 767 1719 q 757 1725 764 1721 q 684 1751 712 1751 q 632 1721 652 1751 q 612 1641 612 1691 l 612 1635 l 473 1635 q 474 1650 473 1640 q 475 1665 475 1660 q 528 1836 475 1771 q 669 1901 582 1901 q 743 1888 706 1901 q 819 1852 780 1876 l 878 1813 q 918 1792 899 1799 q 954 1784 938 1784 q 1010 1814 991 1784 q 1030 1901 1030 1844 l 1169 1901 q 1168 1885 1169 1895 q 1167 1870 1167 1875 q 1114 1700 1167 1764 q 973 1635 1060 1635 q 900 1646 935 1635 q 823 1684 865 1657"},\u00D2:{ha:1741,o:"m 870 1241 q 597 1111 694 1241 q 500 745 500 981 q 597 380 500 510 q 870 250 694 250 q 1144 380 1047 250 q 1241 745 1241 510 q 1144 1111 1241 981 q 870 1241 1047 1241 m 870 1520 q 1434 1314 1230 1520 q 1638 745 1638 1108 q 1434 177 1638 383 q 870 -29 1230 -29 q 306 177 511 -29 q 102 745 102 383 q 306 1314 102 1108 q 870 1520 511 1520 m 795 1899 l 993 1635 l 797 1635 l 512 1899"},\u00D3:{ha:1741,o:"m 870 1241 q 597 1111 694 1241 q 500 745 500 981 q 597 380 500 510 q 870 250 694 250 q 1144 380 1047 250 q 1241 745 1241 510 q 1144 1111 1241 981 q 870 1241 1047 1241 m 870 1520 q 1434 1314 1230 1520 q 1638 745 1638 1108 q 1434 177 1638 383 q 870 -29 1230 -29 q 306 177 511 -29 q 102 745 102 383 q 306 1314 102 1108 q 870 1520 511 1520 m 897 1899 l 1180 1899 l 895 1635 l 699 1635"},\u00D4:{ha:1741,o:"m 870 1241 q 597 1111 694 1241 q 500 745 500 981 q 597 380 500 510 q 870 250 694 250 q 1144 380 1047 250 q 1241 745 1241 510 q 1144 1111 1241 981 q 870 1241 1047 1241 m 870 1520 q 1434 1314 1230 1520 q 1638 745 1638 1108 q 1434 177 1638 383 q 870 -29 1230 -29 q 306 177 511 -29 q 102 745 102 383 q 306 1314 102 1108 q 870 1520 511 1520 m 692 1899 l 1000 1899 l 1223 1635 l 1045 1635 l 846 1796 l 647 1635 l 469 1635"},\u00D5:{ha:1741,o:"m 870 1241 q 597 1111 694 1241 q 500 745 500 981 q 597 380 500 510 q 870 250 694 250 q 1144 380 1047 250 q 1241 745 1241 510 q 1144 1111 1241 981 q 870 1241 1047 1241 m 870 1520 q 1434 1314 1230 1520 q 1638 745 1638 1108 q 1434 177 1638 383 q 870 -29 1230 -29 q 306 177 511 -29 q 102 745 102 383 q 306 1314 102 1108 q 870 1520 511 1520 m 873 1684 l 817 1719 q 807 1725 814 1721 q 734 1751 762 1751 q 682 1721 702 1751 q 662 1641 662 1691 l 662 1635 l 523 1635 q 524 1650 523 1640 q 525 1665 525 1660 q 578 1836 525 1771 q 719 1901 632 1901 q 793 1888 756 1901 q 869 1852 830 1876 l 928 1813 q 968 1792 949 1799 q 1004 1784 988 1784 q 1060 1814 1041 1784 q 1080 1901 1080 1844 l 1219 1901 q 1218 1885 1219 1895 q 1217 1870 1217 1875 q 1164 1700 1217 1764 q 1023 1635 1110 1635 q 950 1646 985 1635 q 873 1684 915 1657"},\u00D6:{ha:1741,o:"m 870 1241 q 597 1111 694 1241 q 500 745 500 981 q 597 380 500 510 q 870 250 694 250 q 1144 380 1047 250 q 1241 745 1241 510 q 1144 1111 1241 981 q 870 1241 1047 1241 m 870 1520 q 1434 1314 1230 1520 q 1638 745 1638 1108 q 1434 177 1638 383 q 870 -29 1230 -29 q 306 177 511 -29 q 102 745 102 383 q 306 1314 102 1108 q 870 1520 511 1520 m 555 1899 l 790 1899 l 790 1653 l 555 1653 m 950 1899 l 1185 1899 l 1185 1653 l 950 1653"},"\xD7":{ha:1716,o:"m 1460 1075 l 1026 641 l 1460 209 l 1292 41 l 858 473 l 424 41 l 256 209 l 690 641 l 256 1075 l 424 1243 l 858 809 l 1292 1243"},\u00D8:{ha:1741,o:"m 604 371 q 722 280 656 309 q 870 250 787 250 q 1144 380 1047 250 q 1241 745 1241 510 q 1234 872 1241 813 q 1210 979 1226 930 m 1133 1126 q 1017 1212 1082 1184 q 870 1241 952 1241 q 597 1111 694 1241 q 500 745 500 981 q 507 624 500 681 q 528 522 514 568 m 250 244 q 139 469 176 344 q 102 745 102 594 q 306 1314 102 1108 q 870 1520 511 1520 q 1148 1482 1024 1520 q 1374 1368 1272 1445 l 1573 1567 l 1686 1452 l 1485 1253 q 1600 1026 1562 1154 q 1638 745 1638 899 q 1434 177 1638 383 q 870 -29 1230 -29 q 590 10 717 -29 q 360 129 462 50 l 158 -74 l 45 39"},\u00D9:{ha:1663,o:"m 188 1493 l 573 1493 l 573 598 q 634 334 573 413 q 831 254 694 254 q 1030 334 969 254 q 1090 598 1090 413 l 1090 1493 l 1475 1493 l 1475 598 q 1316 126 1475 281 q 831 -29 1157 -29 q 347 126 506 -29 q 188 598 188 281 m 756 1899 l 954 1635 l 758 1635 l 473 1899"},\u00DA:{ha:1663,o:"m 188 1493 l 573 1493 l 573 598 q 634 334 573 413 q 831 254 694 254 q 1030 334 969 254 q 1090 598 1090 413 l 1090 1493 l 1475 1493 l 1475 598 q 1316 126 1475 281 q 831 -29 1157 -29 q 347 126 506 -29 q 188 598 188 281 m 858 1899 l 1141 1899 l 856 1635 l 660 1635"},\u00DB:{ha:1663,o:"m 188 1493 l 573 1493 l 573 598 q 634 334 573 413 q 831 254 694 254 q 1030 334 969 254 q 1090 598 1090 413 l 1090 1493 l 1475 1493 l 1475 598 q 1316 126 1475 281 q 831 -29 1157 -29 q 347 126 506 -29 q 188 598 188 281 m 678 1899 l 986 1899 l 1209 1635 l 1031 1635 l 832 1796 l 633 1635 l 455 1635"},\u00DC:{ha:1663,o:"m 188 1493 l 573 1493 l 573 598 q 634 334 573 413 q 831 254 694 254 q 1030 334 969 254 q 1090 598 1090 413 l 1090 1493 l 1475 1493 l 1475 598 q 1316 126 1475 281 q 831 -29 1157 -29 q 347 126 506 -29 q 188 598 188 281 m 517 1899 l 752 1899 l 752 1653 l 517 1653 m 912 1899 l 1147 1899 l 1147 1653 l 912 1653"},\u00DD:{ha:1483,o:"m -20 1493 l 401 1493 l 741 961 l 1081 1493 l 1503 1493 l 934 629 l 934 0 l 549 0 l 549 629 m 768 1899 l 1051 1899 l 766 1635 l 570 1635"},\u00DE:{ha:1511,o:"m 573 258 l 573 0 l 188 0 l 188 1493 l 573 1493 l 573 1233 l 827 1233 q 1264 1106 1112 1233 q 1417 745 1417 980 q 1264 384 1417 511 q 827 258 1112 258 m 573 956 l 573 537 l 786 537 q 959 592 898 537 q 1020 745 1020 646 q 959 901 1020 846 q 786 956 898 956"},\u00DF:{ha:1473,o:"m 172 1114 q 307 1446 172 1336 q 715 1556 442 1556 q 1111 1444 977 1556 q 1245 1114 1245 1332 l 1245 1043 q 1022 994 1094 1033 q 950 881 950 955 q 974 816 950 844 q 1092 735 999 787 l 1161 698 q 1330 550 1277 634 q 1384 348 1384 465 q 1270 65 1384 159 q 924 -29 1155 -29 q 790 -16 859 -29 q 647 20 721 -4 l 647 264 q 760 223 703 237 q 872 209 818 209 q 988 245 944 209 q 1032 338 1032 281 q 1004 419 1032 385 q 879 508 977 453 l 809 547 q 679 664 721 596 q 637 821 637 731 q 706 1016 637 937 q 921 1145 776 1095 q 872 1274 920 1230 q 733 1319 824 1319 q 581 1264 632 1319 q 530 1100 530 1209 l 530 0 l 172 0"},\u00E0:{ha:1382,o:"m 674 504 q 506 466 562 504 q 449 354 449 428 q 494 248 449 286 q 621 209 540 209 q 791 282 722 209 q 860 463 860 354 l 860 504 m 1221 639 l 1221 0 l 860 0 l 860 166 q 698 18 788 64 q 479 -29 608 -29 q 196 72 305 -29 q 88 336 88 174 q 224 625 88 533 q 649 717 359 717 l 860 717 l 860 745 q 793 870 860 830 q 584 909 726 909 q 370 886 469 909 q 186 817 271 863 l 186 1090 q 417 1132 301 1118 q 649 1147 533 1147 q 1086 1028 952 1147 q 1221 639 1221 908 m 563 1638 l 845 1262 l 649 1262 l 280 1638"},\u00E1:{ha:1382,o:"m 674 504 q 506 466 562 504 q 449 354 449 428 q 494 248 449 286 q 621 209 540 209 q 791 282 722 209 q 860 463 860 354 l 860 504 m 1221 639 l 1221 0 l 860 0 l 860 166 q 698 18 788 64 q 479 -29 608 -29 q 196 72 305 -29 q 88 336 88 174 q 224 625 88 533 q 649 717 359 717 l 860 717 l 860 745 q 793 870 860 830 q 584 909 726 909 q 370 886 469 909 q 186 817 271 863 l 186 1090 q 417 1132 301 1118 q 649 1147 533 1147 q 1086 1028 952 1147 q 1221 639 1221 908 m 833 1638 l 1116 1638 l 747 1262 l 551 1262"},\u00E2:{ha:1382,o:"m 674 504 q 506 466 562 504 q 449 354 449 428 q 494 248 449 286 q 621 209 540 209 q 791 282 722 209 q 860 463 860 354 l 860 504 m 1221 639 l 1221 0 l 860 0 l 860 166 q 698 18 788 64 q 479 -29 608 -29 q 196 72 305 -29 q 88 336 88 174 q 224 625 88 533 q 649 717 359 717 l 860 717 l 860 745 q 793 870 860 830 q 584 909 726 909 q 370 886 469 909 q 186 817 271 863 l 186 1090 q 417 1132 301 1118 q 649 1147 533 1147 q 1086 1028 952 1147 q 1221 639 1221 908 m 577 1638 l 819 1638 l 1075 1262 l 897 1262 l 698 1487 l 499 1262 l 321 1262"},\u00E3:{ha:1382,o:"m 674 504 q 506 466 562 504 q 449 354 449 428 q 494 248 449 286 q 621 209 540 209 q 791 282 722 209 q 860 463 860 354 l 860 504 m 1221 639 l 1221 0 l 860 0 l 860 166 q 698 18 788 64 q 479 -29 608 -29 q 196 72 305 -29 q 88 336 88 174 q 224 625 88 533 q 649 717 359 717 l 860 717 l 860 745 q 793 870 860 830 q 584 909 726 909 q 370 886 469 909 q 186 817 271 863 l 186 1090 q 417 1132 301 1118 q 649 1147 533 1147 q 1086 1028 952 1147 q 1221 639 1221 908 m 700 1364 l 645 1401 q 635 1407 641 1403 q 563 1438 588 1438 q 508 1407 527 1438 q 489 1317 489 1376 l 489 1309 l 350 1309 q 402 1519 350 1445 q 546 1593 453 1593 q 618 1580 582 1593 q 696 1536 655 1566 l 757 1493 q 798 1470 779 1478 q 831 1462 816 1462 q 887 1494 867 1462 q 907 1583 907 1526 l 907 1591 l 1046 1591 q 994 1381 1046 1455 q 850 1307 943 1307 q 780 1319 814 1307 q 700 1364 747 1331"},\u00E4:{ha:1382,o:"m 674 504 q 506 466 562 504 q 449 354 449 428 q 494 248 449 286 q 621 209 540 209 q 791 282 722 209 q 860 463 860 354 l 860 504 m 1221 639 l 1221 0 l 860 0 l 860 166 q 698 18 788 64 q 479 -29 608 -29 q 196 72 305 -29 q 88 336 88 174 q 224 625 88 533 q 649 717 359 717 l 860 717 l 860 745 q 793 870 860 830 q 584 909 726 909 q 370 886 469 909 q 186 817 271 863 l 186 1090 q 417 1132 301 1118 q 649 1147 533 1147 q 1086 1028 952 1147 q 1221 639 1221 908 m 383 1585 l 618 1585 l 618 1339 l 383 1339 m 778 1585 l 1013 1585 l 1013 1339 l 778 1339"},\u00E5:{ha:1382,o:"m 674 504 q 506 466 562 504 q 449 354 449 428 q 494 248 449 286 q 621 209 540 209 q 791 282 722 209 q 860 463 860 354 l 860 504 m 1221 639 l 1221 0 l 860 0 l 860 166 q 698 18 788 64 q 479 -29 608 -29 q 196 72 305 -29 q 88 336 88 174 q 224 625 88 533 q 649 717 359 717 l 860 717 l 860 745 q 793 870 860 830 q 584 909 726 909 q 370 886 469 909 q 186 817 271 863 l 186 1090 q 417 1132 301 1118 q 649 1147 533 1147 q 1086 1028 952 1147 q 1221 639 1221 908 m 567 1534 q 606 1441 567 1479 q 698 1403 644 1403 q 791 1442 753 1403 q 829 1534 829 1480 q 790 1626 829 1588 q 698 1665 752 1665 q 605 1626 643 1665 q 567 1534 567 1588 m 413 1534 q 496 1736 413 1652 q 698 1819 580 1819 q 900 1736 816 1819 q 983 1534 983 1652 q 900 1332 983 1416 q 698 1249 816 1249 q 496 1332 580 1249 q 413 1534 413 1416"},\u00E6:{ha:2146,o:"m 1679 682 q 1620 846 1679 784 q 1464 909 1560 909 q 1297 850 1361 909 q 1217 682 1233 792 m 674 504 q 506 466 562 504 q 449 354 449 428 q 494 248 449 286 q 621 209 540 209 q 791 282 722 209 q 860 463 860 354 l 860 504 m 186 1090 q 416 1132 305 1118 q 625 1147 528 1147 q 884 1108 775 1147 q 1063 991 992 1070 q 1242 1108 1140 1068 q 1466 1147 1344 1147 q 1890 988 1731 1147 q 2048 563 2048 829 l 2048 461 l 1210 461 q 1302 272 1224 335 q 1520 209 1379 209 q 1752 242 1633 209 q 1995 344 1870 276 l 1995 68 q 1740 -4 1868 20 q 1487 -29 1613 -29 q 1176 24 1308 -29 q 971 178 1043 78 q 758 21 870 71 q 508 -29 647 -29 q 201 70 314 -29 q 88 336 88 168 q 224 625 88 533 q 649 717 359 717 l 860 717 l 860 745 q 793 870 860 830 q 584 909 726 909 q 370 886 469 909 q 186 817 271 863"},\u00E7:{ha:1214,o:"m 1077 1085 l 1077 793 q 930 867 1004 843 q 778 891 857 891 q 544 804 628 891 q 461 559 461 716 q 544 314 461 402 q 778 227 628 227 q 938 252 862 227 q 1077 326 1013 277 l 1077 33 q 906 -14 993 2 q 733 -29 820 -29 q 259 126 430 -29 q 88 559 88 282 q 259 992 88 836 q 733 1147 430 1147 q 906 1132 821 1147 q 1077 1085 992 1116 m 786 0 q 872 -115 844 -62 q 899 -215 899 -168 q 838 -356 899 -310 q 649 -401 776 -401 q 550 -394 601 -401 q 447 -375 499 -388 l 446 -223 q 538 -246 496 -239 q 612 -254 579 -254 q 702 -231 670 -254 q 735 -168 735 -208 q 714 -101 735 -142 q 647 0 692 -60"},\u00E8:{ha:1389,o:"m 1290 563 l 1290 461 l 453 461 q 544 272 466 335 q 762 209 622 209 q 994 242 875 209 q 1237 344 1112 276 l 1237 68 q 983 -4 1110 20 q 729 -29 856 -29 q 256 126 425 -29 q 88 559 88 280 q 254 990 88 833 q 709 1147 419 1147 q 1132 988 973 1147 q 1290 563 1290 829 m 922 682 q 862 846 922 784 q 707 909 803 909 q 538 850 603 909 q 457 682 473 792 m 594 1638 l 876 1262 l 680 1262 l 311 1638"},\u00E9:{ha:1389,o:"m 1290 563 l 1290 461 l 453 461 q 544 272 466 335 q 762 209 622 209 q 994 242 875 209 q 1237 344 1112 276 l 1237 68 q 983 -4 1110 20 q 729 -29 856 -29 q 256 126 425 -29 q 88 559 88 280 q 254 990 88 833 q 709 1147 419 1147 q 1132 988 973 1147 q 1290 563 1290 829 m 922 682 q 862 846 922 784 q 707 909 803 909 q 538 850 603 909 q 457 682 473 792 m 864 1638 l 1147 1638 l 778 1262 l 582 1262"},\u00EA:{ha:1389,o:"m 1290 563 l 1290 461 l 453 461 q 544 272 466 335 q 762 209 622 209 q 994 242 875 209 q 1237 344 1112 276 l 1237 68 q 983 -4 1110 20 q 729 -29 856 -29 q 256 126 425 -29 q 88 559 88 280 q 254 990 88 833 q 709 1147 419 1147 q 1132 988 973 1147 q 1290 563 1290 829 m 922 682 q 862 846 922 784 q 707 909 803 909 q 538 850 603 909 q 457 682 473 792 m 608 1638 l 850 1638 l 1106 1262 l 928 1262 l 729 1487 l 530 1262 l 352 1262"},\u00EB:{ha:1389,o:"m 1290 563 l 1290 461 l 453 461 q 544 272 466 335 q 762 209 622 209 q 994 242 875 209 q 1237 344 1112 276 l 1237 68 q 983 -4 1110 20 q 729 -29 856 -29 q 256 126 425 -29 q 88 559 88 280 q 254 990 88 833 q 709 1147 419 1147 q 1132 988 973 1147 q 1290 563 1290 829 m 922 682 q 862 846 922 784 q 707 909 803 909 q 538 850 603 909 q 457 682 473 792 m 414 1585 l 649 1585 l 649 1339 l 414 1339 m 809 1585 l 1044 1585 l 1044 1339 l 809 1339"},\u00EC:{ha:702,o:"m 172 1120 l 530 1120 l 530 0 l 172 0 m 240 1638 l 522 1262 l 326 1262 l -43 1638"},\u00ED:{ha:702,o:"m 172 1120 l 530 1120 l 530 0 l 172 0 m 510 1638 l 793 1638 l 424 1262 l 228 1262"},\u00EE:{ha:702,o:"m 172 1120 l 530 1120 l 530 0 l 172 0 m 229 1638 l 471 1638 l 727 1262 l 549 1262 l 350 1487 l 151 1262 l -27 1262"},\u00EF:{ha:702,o:"m 172 1120 l 530 1120 l 530 0 l 172 0 m 35 1585 l 270 1585 l 270 1339 l 35 1339 m 430 1585 l 665 1585 l 665 1339 l 430 1339"},\u00F0:{ha:1407,o:"m 920 743 q 811 784 865 770 q 705 797 757 797 q 524 730 588 797 q 461 543 461 664 q 526 311 461 395 q 705 227 591 227 q 884 312 822 227 q 946 559 946 398 q 940 650 946 604 q 920 743 933 696 m 1096 1100 q 1266 836 1213 964 q 1319 559 1319 707 q 1156 127 1319 283 q 705 -29 994 -29 q 252 127 415 -29 q 88 559 88 283 q 238 922 88 790 q 653 1055 389 1055 q 738 1048 699 1055 q 813 1028 777 1042 l 623 1247 l 250 1128 l 213 1257 l 520 1354 l 332 1556 l 684 1556 l 795 1440 l 1171 1554 l 1206 1425 l 891 1329"},\u00F1:{ha:1458,o:"m 1298 682 l 1298 0 l 938 0 l 938 111 l 938 522 q 932 722 938 667 q 909 803 925 777 q 852 858 888 838 q 770 877 816 877 q 594 790 658 877 q 530 551 530 704 l 530 0 l 172 0 l 172 1120 l 530 1120 l 530 956 q 702 1100 611 1054 q 903 1147 793 1147 q 1198 1028 1097 1147 q 1298 682 1298 909 m 756 1364 l 701 1401 q 691 1407 697 1403 q 619 1438 644 1438 q 564 1407 583 1438 q 545 1317 545 1376 l 545 1309 l 406 1309 q 458 1519 406 1445 q 602 1593 509 1593 q 674 1580 638 1593 q 752 1536 711 1566 l 813 1493 q 854 1470 835 1478 q 887 1462 872 1462 q 943 1494 923 1462 q 963 1583 963 1526 l 963 1591 l 1102 1591 q 1050 1381 1102 1455 q 906 1307 999 1307 q 836 1319 870 1307 q 756 1364 803 1331"},\u00F2:{ha:1407,o:"m 705 891 q 524 806 586 891 q 461 559 461 720 q 524 312 461 398 q 705 227 586 227 q 884 312 822 227 q 946 559 946 398 q 884 806 946 720 q 705 891 822 891 m 705 1147 q 1156 991 994 1147 q 1319 559 1319 835 q 1156 127 1319 283 q 705 -29 994 -29 q 252 127 415 -29 q 88 559 88 283 q 252 991 88 835 q 705 1147 415 1147 m 592 1638 l 874 1262 l 678 1262 l 309 1638"},\u00F3:{ha:1407,o:"m 705 891 q 524 806 586 891 q 461 559 461 720 q 524 312 461 398 q 705 227 586 227 q 884 312 822 227 q 946 559 946 398 q 884 806 946 720 q 705 891 822 891 m 705 1147 q 1156 991 994 1147 q 1319 559 1319 835 q 1156 127 1319 283 q 705 -29 994 -29 q 252 127 415 -29 q 88 559 88 283 q 252 991 88 835 q 705 1147 415 1147 m 862 1638 l 1145 1638 l 776 1262 l 580 1262"},\u00F4:{ha:1407,o:"m 705 891 q 524 806 586 891 q 461 559 461 720 q 524 312 461 398 q 705 227 586 227 q 884 312 822 227 q 946 559 946 398 q 884 806 946 720 q 705 891 822 891 m 705 1147 q 1156 991 994 1147 q 1319 559 1319 835 q 1156 127 1319 283 q 705 -29 994 -29 q 252 127 415 -29 q 88 559 88 283 q 252 991 88 835 q 705 1147 415 1147 m 582 1638 l 824 1638 l 1080 1262 l 902 1262 l 703 1487 l 504 1262 l 326 1262"},\u00F5:{ha:1407,o:"m 705 891 q 524 806 586 891 q 461 559 461 720 q 524 312 461 398 q 705 227 586 227 q 884 312 822 227 q 946 559 946 398 q 884 806 946 720 q 705 891 822 891 m 705 1147 q 1156 991 994 1147 q 1319 559 1319 835 q 1156 127 1319 283 q 705 -29 994 -29 q 252 127 415 -29 q 88 559 88 283 q 252 991 88 835 q 705 1147 415 1147 m 704 1364 l 649 1401 q 639 1407 645 1403 q 567 1438 592 1438 q 512 1407 531 1438 q 493 1317 493 1376 l 493 1309 l 354 1309 q 406 1519 354 1445 q 550 1593 457 1593 q 622 1580 586 1593 q 700 1536 659 1566 l 761 1493 q 802 1470 783 1478 q 835 1462 820 1462 q 891 1494 871 1462 q 911 1583 911 1526 l 911 1591 l 1050 1591 q 998 1381 1050 1455 q 854 1307 947 1307 q 784 1319 818 1307 q 704 1364 751 1331"},\u00F6:{ha:1407,o:"m 705 891 q 524 806 586 891 q 461 559 461 720 q 524 312 461 398 q 705 227 586 227 q 884 312 822 227 q 946 559 946 398 q 884 806 946 720 q 705 891 822 891 m 705 1147 q 1156 991 994 1147 q 1319 559 1319 835 q 1156 127 1319 283 q 705 -29 994 -29 q 252 127 415 -29 q 88 559 88 283 q 252 991 88 835 q 705 1147 415 1147 m 387 1585 l 622 1585 l 622 1339 l 387 1339 m 782 1585 l 1017 1585 l 1017 1339 l 782 1339"},"\xF7":{ha:1716,o:"m 705 395 l 1012 395 l 1012 86 l 705 86 m 705 1198 l 1012 1198 l 1012 889 l 705 889 m 217 760 l 1499 760 l 1499 524 l 217 524"},\u00F8:{ha:1407,o:"m 856 836 q 790 878 827 864 q 705 891 752 891 q 524 806 586 891 q 461 559 461 720 q 464 486 461 518 q 475 426 468 453 m 547 287 q 618 242 578 257 q 705 227 657 227 q 884 312 822 227 q 946 559 946 398 q 942 636 946 602 q 932 698 939 669 m 223 158 q 122 336 156 236 q 88 559 88 436 q 252 991 88 835 q 705 1147 415 1147 q 900 1125 811 1147 q 1065 1059 990 1103 l 1212 1217 l 1321 1116 l 1180 967 q 1284 786 1250 887 q 1319 559 1319 685 q 1156 127 1319 283 q 705 -29 994 -29 q 506 -6 597 -29 q 338 61 415 16 l 190 -94 l 78 0"},\u00F9:{ha:1458,o:"m 160 436 l 160 1120 l 520 1120 l 520 1008 q 519 780 520 917 q 518 596 518 642 q 525 402 518 461 q 549 315 532 342 q 606 261 571 280 q 688 242 642 242 q 864 328 800 242 q 928 567 928 414 l 928 1120 l 1286 1120 l 1286 0 l 928 0 l 928 162 q 756 18 847 64 q 557 -29 666 -29 q 262 90 363 -29 q 160 436 160 209 m 619 1638 l 901 1262 l 705 1262 l 336 1638"},\u00FA:{ha:1458,o:"m 160 436 l 160 1120 l 520 1120 l 520 1008 q 519 780 520 917 q 518 596 518 642 q 525 402 518 461 q 549 315 532 342 q 606 261 571 280 q 688 242 642 242 q 864 328 800 242 q 928 567 928 414 l 928 1120 l 1286 1120 l 1286 0 l 928 0 l 928 162 q 756 18 847 64 q 557 -29 666 -29 q 262 90 363 -29 q 160 436 160 209 m 889 1638 l 1172 1638 l 803 1262 l 607 1262"},\u00FB:{ha:1458,o:"m 160 436 l 160 1120 l 520 1120 l 520 1008 q 519 780 520 917 q 518 596 518 642 q 525 402 518 461 q 549 315 532 342 q 606 261 571 280 q 688 242 642 242 q 864 328 800 242 q 928 567 928 414 l 928 1120 l 1286 1120 l 1286 0 l 928 0 l 928 162 q 756 18 847 64 q 557 -29 666 -29 q 262 90 363 -29 q 160 436 160 209 m 603 1638 l 845 1638 l 1101 1262 l 923 1262 l 724 1487 l 525 1262 l 347 1262"},\u00FC:{ha:1458,o:"m 160 436 l 160 1120 l 520 1120 l 520 1008 q 519 780 520 917 q 518 596 518 642 q 525 402 518 461 q 549 315 532 342 q 606 261 571 280 q 688 242 642 242 q 864 328 800 242 q 928 567 928 414 l 928 1120 l 1286 1120 l 1286 0 l 928 0 l 928 162 q 756 18 847 64 q 557 -29 666 -29 q 262 90 363 -29 q 160 436 160 209 m 409 1585 l 644 1585 l 644 1339 l 409 1339 m 804 1585 l 1039 1585 l 1039 1339 l 804 1339"},\u00FD:{ha:1335,o:"m 25 1120 l 383 1120 l 684 360 l 940 1120 l 1298 1120 l 827 -106 q 662 -368 756 -293 q 412 -442 567 -442 l 205 -442 l 205 -207 l 317 -207 q 450 -178 408 -207 q 514 -74 491 -149 l 524 -43 m 803 1638 l 1086 1638 l 717 1262 l 521 1262"},\u00FE:{ha:1466,o:"m 530 162 l 530 -426 l 172 -426 l 172 1556 l 530 1556 l 530 956 q 694 1100 604 1054 q 901 1147 784 1147 q 1241 982 1108 1147 q 1374 559 1374 818 q 1241 136 1374 300 q 901 -29 1108 -29 q 694 18 784 -29 q 530 162 604 64 m 768 887 q 592 802 653 887 q 530 559 530 718 q 592 316 530 400 q 768 231 653 231 q 944 315 883 231 q 1004 559 1004 399 q 944 803 1004 719 q 768 887 883 887"},\u00FF:{ha:1335,o:"m 25 1120 l 383 1120 l 684 360 l 940 1120 l 1298 1120 l 827 -106 q 662 -368 756 -293 q 412 -442 567 -442 l 205 -442 l 205 -207 l 317 -207 q 450 -178 408 -207 q 514 -74 491 -149 l 524 -43 m 353 1585 l 588 1585 l 588 1339 l 353 1339 m 748 1585 l 983 1585 l 983 1339 l 748 1339"},\u0400:{ha:1399,o:"m 772 1899 l 970 1635 l 774 1635 l 489 1899 m 188 1493 l 1227 1493 l 1227 1202 l 573 1202 l 573 924 l 1188 924 l 1188 633 l 573 633 l 573 291 l 1249 291 l 1249 0 l 188 0"},\u0401:{ha:1399,o:"m 371 1899 l 606 1899 l 606 1653 l 371 1653 m 766 1899 l 1001 1899 l 1001 1653 l 766 1653 m 188 1493 l 1227 1493 l 1227 1202 l 573 1202 l 573 924 l 1188 924 l 1188 633 l 573 633 l 573 291 l 1249 291 l 1249 0 l 188 0"},\u0402:{ha:1799,o:"m 1634 145 q 1482 -272 1634 -134 q 1024 -410 1331 -410 l 946 -410 l 946 -119 l 1006 -119 q 1188 -52 1126 -119 q 1249 145 1249 15 l 1249 276 q 1242 478 1249 423 q 1220 559 1236 533 q 1163 614 1199 594 q 1081 633 1127 633 l 717 633 l 717 0 l 332 0 l 332 1202 l 10 1202 l 10 1493 l 1212 1493 l 1212 1202 l 717 1202 l 717 924 l 1239 924 q 1533 805 1431 924 q 1634 459 1634 688"},\u0403:{ha:1305,o:"m 748 1900 l 1031 1900 l 746 1636 l 550 1636 m 188 0 l 188 1493 l 1249 1493 l 1249 1202 l 573 1202 l 573 0"},\u0404:{ha:1503,o:"m 515 600 q 633 365 532 480 q 950 250 734 250 q 1372 391 1165 250 l 1372 82 q 911 -29 1158 -29 q 320 180 538 -29 q 102 746 102 388 q 320 1312 102 1103 q 911 1520 538 1520 q 1372 1409 1158 1520 l 1372 1100 q 950 1241 1165 1241 q 633 1126 734 1241 q 515 891 532 1011 l 1188 891 l 1188 600"},\u0405:{ha:1475,o:"m 1227 1446 l 1227 1130 q 987 1213 1104 1185 q 766 1241 870 1241 q 562 1203 628 1241 q 496 1085 496 1165 q 540 992 496 1025 q 702 934 585 958 l 866 901 q 1220 749 1115 851 q 1325 459 1325 647 q 1178 92 1325 212 q 731 -29 1032 -29 q 446 -2 589 -29 q 160 78 303 25 l 160 403 q 436 288 303 327 q 694 250 570 250 q 887 292 820 250 q 954 412 954 334 q 908 520 954 482 q 727 588 863 558 l 578 621 q 250 774 354 669 q 147 1057 147 879 q 291 1400 147 1280 q 705 1520 435 1520 q 958 1502 828 1520 q 1227 1446 1088 1483"},\u0406:{ha:762,o:"m 188 1493 l 573 1493 l 573 0 l 188 0"},\u0407:{ha:762,o:"m 188 1493 l 573 1493 l 573 0 l 188 0 m 65 1899 l 300 1899 l 300 1653 l 65 1653 m 460 1899 l 695 1899 l 695 1653 l 460 1653"},\u0408:{ha:762,o:"m 188 1493 l 573 1493 l 573 145 q 422 -272 573 -134 q -37 -410 270 -410 l -115 -410 l -115 -119 l -55 -119 q 126 -52 65 -119 q 188 145 188 15"},\u0409:{ha:2364,o:"m 1639 262 q 1816 309 1760 262 q 1872 449 1872 356 q 1816 586 1872 540 q 1639 633 1761 633 l 1513 633 l 1513 262 m 1667 0 l 1128 0 l 1128 1203 l 835 1203 l 835 1111 q 738 309 835 562 q 94 0 641 56 l 94 291 q 400 486 350 338 q 450 1211 450 634 l 450 1493 l 1513 1493 l 1513 924 l 1667 924 q 2104 812 1950 924 q 2257 461 2257 701 q 2104 112 2257 223 q 1667 0 1950 0"},\u040A:{ha:2314,o:"m 1785 449 q 1730 586 1785 540 q 1552 633 1674 633 l 1426 633 l 1426 262 l 1552 262 q 1729 309 1673 262 q 1785 449 1785 356 m 188 1493 l 573 1493 l 573 924 l 1041 924 l 1041 1493 l 1426 1493 l 1426 924 l 1580 924 q 2016 812 1863 924 q 2170 461 2170 701 q 2016 112 2170 223 q 1580 0 1863 0 l 1041 0 l 1041 633 l 573 633 l 573 0 l 188 0"},\u040B:{ha:1799,o:"m 1239 924 q 1533 805 1431 924 q 1634 459 1634 688 l 1634 0 l 1249 0 l 1249 111 l 1249 276 q 1242 478 1249 423 q 1220 559 1236 533 q 1163 614 1199 594 q 1081 633 1127 633 l 717 633 l 717 0 l 332 0 l 332 1202 l 10 1202 l 10 1493 l 1212 1493 l 1212 1202 l 717 1202 l 717 924"},\u040C:{ha:1674,o:"m 188 1493 l 573 1493 l 573 877 l 1175 1493 l 1611 1493 l 1018 888 l 1644 0 l 1220 0 l 771 636 l 573 434 l 573 0 l 188 0 m 876 1900 l 1159 1900 l 874 1636 l 678 1636"},\u040D:{ha:1714,o:"m 1526 1493 l 1526 0 l 1161 0 l 1161 1024 l 618 0 l 188 0 l 188 1493 l 553 1493 l 553 469 l 1096 1493 m 829 1899 l 1027 1635 l 831 1635 l 546 1899"},\u040E:{ha:1579,o:"m 931 248 q 832 109 891 163 q 372 0 712 0 l 302 0 l 302 291 l 408 291 q 581 360 548 291 q 596 390 589 375 l 59 1493 l 461 1493 l 792 813 l 1114 1493 l 1518 1493 m 460 1899 l 603 1899 q 672 1808 624 1838 q 796 1778 720 1778 q 920 1808 872 1778 q 989 1899 968 1838 l 1132 1899 q 1030 1702 1116 1770 q 796 1635 944 1635 q 562 1702 648 1635 q 460 1899 476 1770"},\u040F:{ha:1714,o:"m 1003 0 l 1003 -321 l 711 -321 l 711 0 l 188 0 l 188 1493 l 573 1493 l 573 291 l 1141 291 l 1141 1493 l 1526 1493 l 1526 0"},\u0410:{ha:1585,o:"m 1094 272 l 492 272 l 397 0 l 10 0 l 563 1493 l 1022 1493 l 1575 0 l 1188 0 m 588 549 l 997 549 l 793 1143"},\u0411:{ha:1561,o:"m 799 262 q 974 307 920 262 q 1032 449 1032 356 q 974 588 1032 540 q 799 633 921 633 l 573 633 l 573 262 m 827 0 l 188 0 l 188 1493 l 1317 1493 l 1317 1202 l 573 1202 l 573 924 l 827 924 q 1271 807 1110 924 q 1417 461 1417 701 q 1271 117 1417 223 q 827 0 1110 0"},\u0412:{ha:1561,o:"m 786 915 q 924 955 877 915 q 971 1073 971 995 q 924 1190 971 1150 q 786 1231 877 1231 l 573 1231 l 573 915 m 799 262 q 974 311 915 262 q 1032 459 1032 360 q 974 604 1032 556 q 799 653 916 653 l 573 653 l 573 262 m 1157 799 q 1349 666 1281 763 q 1417 428 1417 569 q 1271 106 1417 212 q 827 0 1125 0 l 188 0 l 188 1493 l 766 1493 q 1216 1399 1077 1493 q 1356 1098 1356 1305 q 1305 912 1356 989 q 1157 799 1254 836"},\u0413:{ha:1305,o:"m 188 0 l 188 1493 l 1249 1493 l 1249 1202 l 573 1202 l 573 0"},\u0414:{ha:1824,o:"m 689 291 l 1105 291 l 1105 1202 l 782 1202 l 782 1111 q 689 291 782 471 m 235 291 q 368 462 339 360 q 397 1211 397 563 l 397 1493 l 1490 1493 l 1490 291 l 1701 291 l 1701 -321 l 1410 -321 l 1410 0 l 414 0 l 414 -321 l 123 -321 l 123 291"},\u0415:{ha:1399,o:"m 188 1493 l 1227 1493 l 1227 1202 l 573 1202 l 573 924 l 1188 924 l 1188 633 l 573 633 l 573 291 l 1249 291 l 1249 0 l 188 0"},\u0416:{ha:2507,o:"m 30 0 l 641 895 l 95 1493 l 499 1493 l 1061 877 l 1061 1493 l 1446 1493 l 1446 877 l 2008 1493 l 2412 1493 l 1866 895 l 2477 0 l 2053 0 l 1624 629 l 1446 434 l 1446 0 l 1061 0 l 1061 434 l 883 629 l 454 0"},\u0417:{ha:1455,o:"m 1012 805 q 1242 670 1163 766 q 1320 424 1320 573 q 1150 86 1320 202 q 624 -29 980 -29 q 360 -10 477 -29 q 135 45 243 9 l 135 342 q 350 260 243 288 q 609 233 456 233 q 854 286 772 233 q 935 438 935 339 q 852 592 935 540 q 575 645 768 645 l 391 645 l 391 893 l 583 893 q 829 938 758 893 q 900 1077 900 984 q 831 1210 900 1163 q 626 1257 762 1257 q 361 1232 484 1257 q 169 1174 238 1208 l 169 1456 q 384 1500 236 1479 q 625 1520 531 1520 q 1118 1424 952 1520 q 1285 1137 1285 1329 q 1216 922 1285 1006 q 1012 805 1147 839"},\u0418:{ha:1714,o:"m 1526 1493 l 1526 0 l 1161 0 l 1161 1024 l 618 0 l 188 0 l 188 1493 l 553 1493 l 553 469 l 1096 1493"},\u0419:{ha:1714,o:"m 1526 1493 l 1526 0 l 1161 0 l 1161 1024 l 618 0 l 188 0 l 188 1493 l 553 1493 l 553 469 l 1096 1493 m 488 1899 l 631 1899 q 700 1808 652 1838 q 824 1778 748 1778 q 948 1808 900 1778 q 1017 1899 996 1838 l 1160 1899 q 1058 1702 1144 1770 q 824 1635 972 1635 q 590 1702 676 1635 q 488 1899 504 1770"},\u041A:{ha:1674,o:"m 188 1493 l 573 1493 l 573 877 l 1175 1493 l 1611 1493 l 1018 888 l 1644 0 l 1220 0 l 771 636 l 573 434 l 573 0 l 188 0"},\u041B:{ha:1701,o:"m 94 0 l 94 291 q 399 484 348 319 q 450 1211 450 650 l 450 1493 l 1513 1493 l 1513 0 l 1128 0 l 1128 1202 l 835 1202 l 835 1111 q 738 310 835 563 q 94 0 641 56"},\u041C:{ha:2038,o:"m 188 1493 l 678 1493 l 1018 694 l 1360 1493 l 1849 1493 l 1849 0 l 1485 0 l 1485 1092 l 1141 287 l 897 287 l 553 1092 l 553 0 l 188 0"},\u041D:{ha:1714,o:"m 188 1493 l 573 1493 l 573 924 l 1141 924 l 1141 1493 l 1526 1493 l 1526 0 l 1141 0 l 1141 633 l 573 633 l 573 0 l 188 0"},\u041E:{ha:1741,o:"m 870 1241 q 597 1111 694 1241 q 500 745 500 981 q 597 380 500 510 q 870 250 694 250 q 1144 380 1047 250 q 1241 745 1241 510 q 1144 1111 1241 981 q 870 1241 1047 1241 m 870 1520 q 1434 1314 1230 1520 q 1638 745 1638 1108 q 1434 177 1638 383 q 870 -29 1230 -29 q 306 177 511 -29 q 102 745 102 383 q 306 1314 102 1108 q 870 1520 511 1520"},\u041F:{ha:1714,o:"m 1526 1493 l 1526 0 l 1141 0 l 1141 1202 l 573 1202 l 573 0 l 188 0 l 188 1493"},\u0420:{ha:1501,o:"m 188 1493 l 827 1493 q 1264 1366 1112 1493 q 1417 1006 1417 1240 q 1264 644 1417 771 q 827 518 1112 518 l 573 518 l 573 0 l 188 0 m 573 1214 l 573 797 l 786 797 q 959 852 898 797 q 1020 1006 1020 906 q 959 1160 1020 1106 q 786 1214 898 1214"},\u0421:{ha:1503,o:"m 1372 82 q 1151 -1 1266 27 q 911 -29 1036 -29 q 320 180 538 -29 q 102 745 102 388 q 320 1312 102 1103 q 911 1520 538 1520 q 1151 1492 1036 1520 q 1372 1409 1266 1464 l 1372 1100 q 1161 1207 1265 1173 q 942 1241 1057 1241 q 618 1109 736 1241 q 500 745 500 977 q 618 382 500 514 q 942 250 736 250 q 1161 284 1057 250 q 1372 391 1265 318"},\u0422:{ha:1397,o:"m 10 1493 l 1386 1493 l 1386 1202 l 891 1202 l 891 0 l 506 0 l 506 1202 l 10 1202"},\u0423:{ha:1579,o:"m 931 248 q 832 109 891 163 q 372 0 712 0 l 302 0 l 302 291 l 408 291 q 581 360 548 291 q 596 390 589 375 l 59 1493 l 461 1493 l 792 813 l 1114 1493 l 1518 1493"},\u0424:{ha:2031,o:"m 500 761 q 578 544 500 611 q 823 463 655 477 l 823 1060 q 578 978 655 1046 q 500 761 500 911 m 1531 761 q 1454 978 1531 911 q 1208 1060 1376 1046 l 1208 463 q 1454 544 1376 477 q 1531 761 1531 611 m 823 1493 l 1208 1493 l 1208 1345 q 1752 1178 1575 1315 q 1928 761 1928 1041 q 1752 344 1928 481 q 1208 178 1575 208 l 1208 0 l 823 0 l 823 178 q 279 344 456 208 q 102 761 102 481 q 279 1178 102 1041 q 823 1345 456 1315"},\u0425:{ha:1579,o:"m 1020 762 l 1538 0 l 1137 0 l 788 510 l 442 0 l 39 0 l 557 762 l 59 1493 l 461 1493 l 788 1012 l 1114 1493 l 1518 1493"},\u0426:{ha:1900,o:"m 1486 0 l 188 0 l 188 1493 l 573 1493 l 573 291 l 1141 291 l 1141 1493 l 1526 1493 l 1526 291 l 1777 291 l 1777 -321 l 1486 -321"},\u0427:{ha:1655,o:"m 1082 0 l 1082 570 l 560 570 q 268 687 370 570 q 165 1035 165 804 l 165 1493 l 550 1493 l 550 1218 q 587 922 550 982 q 718 861 624 861 l 1082 861 l 1082 1493 l 1467 1493 l 1467 0"},\u0428:{ha:2530,o:"m 1457 291 l 1956 291 l 1956 1493 l 2341 1493 l 2341 0 l 188 0 l 188 1493 l 573 1493 l 573 291 l 1072 291 l 1072 1493 l 1457 1493"},\u0429:{ha:2715,o:"m 2341 291 l 2592 291 l 2592 -321 l 2301 -321 l 2301 0 l 188 0 l 188 1493 l 573 1493 l 573 291 l 1072 291 l 1072 1493 l 1457 1493 l 1457 291 l 1956 291 l 1956 1493 l 2341 1493"},\u042A:{ha:1924,o:"m 1204 262 q 1381 309 1325 262 q 1437 449 1437 356 q 1382 586 1437 540 q 1204 633 1326 633 l 978 633 l 978 262 m 593 1202 l 100 1202 l 100 1493 l 978 1493 l 978 924 l 1232 924 q 1668 812 1515 924 q 1822 461 1822 701 q 1668 112 1822 223 q 1232 0 1515 0 l 593 0"},\u042B:{ha:2122,o:"m 799 262 q 974 307 920 262 q 1032 449 1032 356 q 974 588 1032 540 q 799 633 921 633 l 573 633 l 573 262 m 1417 461 q 1271 117 1417 223 q 827 0 1110 0 l 188 0 l 188 1493 l 573 1493 l 573 924 l 827 924 q 1271 807 1110 924 q 1417 461 1417 701 m 1549 1493 l 1934 1493 l 1934 0 l 1549 0"},\u042C:{ha:1561,o:"m 799 262 q 974 307 920 262 q 1032 449 1032 356 q 974 588 1032 540 q 799 633 921 633 l 573 633 l 573 262 m 1417 461 q 1271 117 1417 223 q 827 0 1110 0 l 188 0 l 188 1493 l 573 1493 l 573 924 l 827 924 q 1271 807 1110 924 q 1417 461 1417 701"},\u042D:{ha:1503,o:"m 131 391 q 553 250 338 250 q 870 365 769 250 q 988 600 971 480 l 315 600 l 315 891 l 988 891 q 870 1126 971 1011 q 553 1241 769 1241 q 131 1100 338 1241 l 131 1409 q 592 1520 345 1520 q 1183 1312 965 1520 q 1401 746 1401 1103 q 1183 180 1401 388 q 592 -29 965 -29 q 131 82 345 -29"},\u042E:{ha:2404,o:"m 764 891 q 978 1331 792 1142 q 1523 1520 1164 1520 q 2087 1314 1883 1520 q 2291 745 2291 1108 q 2087 177 2291 383 q 1523 -29 1883 -29 q 978 160 1164 -29 q 764 600 792 349 l 573 600 l 573 0 l 188 0 l 188 1493 l 573 1493 l 573 891 m 1523 1241 q 1250 1111 1347 1241 q 1153 745 1153 981 q 1250 380 1153 510 q 1523 250 1347 250 q 1797 380 1700 250 q 1894 745 1894 510 q 1797 1111 1894 981 q 1523 1241 1700 1241"},\u042F:{ha:1577,o:"m 586 1024 q 638 876 586 921 q 812 831 691 831 l 1004 831 l 1004 1214 l 812 1214 q 638 1170 691 1214 q 586 1024 586 1126 m 131 0 l 503 634 q 314 784 427 677 q 201 1041 201 892 q 338 1379 201 1265 q 771 1493 476 1493 l 1389 1493 l 1389 0 l 1004 0 l 1004 565 l 873 565 l 541 0"},\u0430:{ha:1382,o:"m 674 504 q 506 466 562 504 q 449 354 449 428 q 494 248 449 286 q 621 209 540 209 q 791 282 722 209 q 860 463 860 354 l 860 504 m 1221 639 l 1221 0 l 860 0 l 860 166 q 698 18 788 64 q 479 -29 608 -29 q 196 72 305 -29 q 88 336 88 174 q 224 625 88 533 q 649 717 359 717 l 860 717 l 860 745 q 793 870 860 830 q 584 909 726 909 q 370 886 469 909 q 186 817 271 863 l 186 1090 q 417 1132 301 1118 q 649 1147 533 1147 q 1086 1028 952 1147 q 1221 639 1221 908"},\u0431:{ha:1430,o:"m 110 621 l 103 788 q 88 922 88 855 q 146 1246 88 1118 q 396 1530 253 1482 q 1005 1610 514 1571 q 1112 1623 1055 1614 l 1192 1401 q 726 1347 1116 1381 q 485 1284 555 1332 q 360 1056 369 1205 q 728 1147 507 1147 q 1180 991 1017 1147 q 1342 559 1342 835 q 1180 127 1342 283 q 728 -29 1018 -29 q 274 127 438 -29 q 111 559 111 283 q 110 621 111 597 m 727 891 q 546 806 609 891 q 484 559 484 720 q 546 312 484 398 q 727 227 609 227 q 907 312 845 227 q 969 559 969 398 q 907 806 969 720 q 727 891 845 891"},\u0432:{ha:1296,o:"m 699 698 q 793 724 761 698 q 825 799 825 749 q 793 874 825 849 q 699 899 761 899 l 530 899 l 530 698 m 711 224 q 830 256 790 224 q 870 350 870 287 q 830 443 870 412 q 711 474 790 474 l 530 474 l 530 224 m 172 1120 l 685 1120 q 1046 1050 934 1120 q 1157 824 1157 979 q 1116 684 1157 742 q 998 599 1075 627 q 1152 500 1097 572 q 1206 321 1206 427 q 1089 80 1206 159 q 734 0 972 0 l 172 0"},\u0433:{ha:1070,o:"m 172 0 l 172 1120 l 1021 1120 l 1021 899 l 530 899 l 530 0"},\u0434:{ha:1654,o:"m 175 256 q 337 420 289 294 q 385 908 385 547 l 385 1120 l 1353 1120 l 1353 256 l 1539 256 l 1539 -283 l 1283 -283 l 1283 0 l 371 0 l 371 -283 l 115 -283 l 115 256 m 995 864 l 743 864 l 743 833 q 660 256 743 466 l 995 256"},\u0435:{ha:1389,o:"m 1290 563 l 1290 461 l 453 461 q 544 272 466 335 q 762 209 622 209 q 994 242 875 209 q 1237 344 1112 276 l 1237 68 q 983 -4 1110 20 q 729 -29 856 -29 q 256 126 425 -29 q 88 559 88 280 q 254 990 88 833 q 709 1147 419 1147 q 1132 988 973 1147 q 1290 563 1290 829 m 922 682 q 862 846 922 784 q 707 909 803 909 q 538 850 603 909 q 457 682 473 792"},\u0436:{ha:2038,o:"m 30 0 l 537 665 l 69 1120 l 461 1120 l 840 751 l 840 1120 l 1198 1120 l 1198 751 l 1577 1120 l 1969 1120 l 1501 665 l 2008 0 l 1638 0 l 1288 458 l 1198 371 l 1198 0 l 840 0 l 840 371 l 750 458 l 400 0"},\u0437:{ha:1190,o:"m 288 698 l 452 698 q 652 730 599 698 q 706 806 706 762 q 470 909 706 909 q 151 840 273 909 l 151 1099 q 548 1147 333 1147 q 916 1076 800 1147 q 1032 853 1032 1004 q 813 604 1032 655 q 1060 318 1060 543 q 924 58 1060 145 q 497 -29 788 -29 q 100 27 280 -29 l 100 303 q 457 209 324 209 q 668 248 603 209 q 734 338 734 288 q 446 477 734 477 l 288 477"},\u0438:{ha:1435,o:"m 1263 1120 l 1263 0 l 905 0 l 905 596 l 544 0 l 172 0 l 172 1120 l 530 1120 l 530 524 l 891 1120"},\u0439:{ha:1435,o:"m 1263 1120 l 1263 0 l 905 0 l 905 596 l 544 0 l 172 0 l 172 1120 l 530 1120 l 530 524 l 891 1120 m 382 1566 l 525 1566 q 586 1459 536 1496 q 718 1422 635 1422 q 850 1459 801 1422 q 911 1566 900 1496 l 1054 1566 q 961 1346 1048 1422 q 718 1269 874 1269 q 475 1346 562 1269 q 382 1566 388 1422"},\u043A:{ha:1390,o:"m 172 1120 l 530 1120 l 530 741 l 929 1120 l 1321 1120 l 843 665 l 1360 0 l 990 0 l 631 463 l 530 367 l 530 0 l 172 0"},\u043B:{ha:1500,o:"m 113 0 l 113 256 q 330 409 290 292 q 360 937 360 498 l 360 1120 l 1328 1120 l 1328 0 l 970 0 l 970 864 l 718 864 l 718 827 q 649 260 718 388 q 113 0 509 0"},\u043C:{ha:1674,o:"m 172 1120 l 584 1120 l 836 560 l 1088 1120 l 1501 1120 l 1501 0 l 1144 0 l 1144 635 l 955 215 l 720 215 l 530 635 l 530 0 l 172 0"},\u043D:{ha:1415,o:"m 172 1120 l 530 1120 l 530 694 l 885 694 l 885 1120 l 1243 1120 l 1243 0 l 885 0 l 885 473 l 530 473 l 530 0 l 172 0"},\u043E:{ha:1407,o:"m 705 891 q 524 806 586 891 q 461 559 461 720 q 524 312 461 398 q 705 227 586 227 q 884 312 822 227 q 946 559 946 398 q 884 806 946 720 q 705 891 822 891 m 705 1147 q 1156 991 994 1147 q 1319 559 1319 835 q 1156 127 1319 283 q 705 -29 994 -29 q 252 127 415 -29 q 88 559 88 283 q 252 991 88 835 q 705 1147 415 1147"},\u043F:{ha:1415,o:"m 1243 1120 l 1243 0 l 885 0 l 885 864 l 530 864 l 530 0 l 172 0 l 172 1120"},\u0440:{ha:1466,o:"m 530 162 l 530 -426 l 172 -426 l 172 1120 l 530 1120 l 530 956 q 694 1100 604 1054 q 901 1147 784 1147 q 1241 982 1108 1147 q 1374 559 1374 818 q 1241 136 1374 300 q 901 -29 1108 -29 q 694 18 784 -29 q 530 162 604 64 m 768 887 q 592 802 653 887 q 530 559 530 718 q 592 316 530 400 q 768 231 653 231 q 944 315 883 231 q 1004 559 1004 399 q 944 803 1004 719 q 768 887 883 887"},\u0441:{ha:1214,o:"m 1077 1085 l 1077 793 q 930 867 1004 843 q 778 891 857 891 q 544 804 628 891 q 461 559 461 716 q 544 314 461 402 q 778 227 628 227 q 938 252 862 227 q 1077 326 1013 277 l 1077 33 q 906 -14 993 2 q 733 -29 820 -29 q 259 126 430 -29 q 88 559 88 282 q 259 992 88 836 q 733 1147 430 1147 q 906 1132 821 1147 q 1077 1085 992 1116"},\u0442:{ha:1187,o:"m 8 1120 l 1178 1120 l 1178 899 l 772 899 l 772 0 l 415 0 l 415 899 l 8 899"},\u0443:{ha:1335,o:"m 25 1120 l 383 1120 l 684 360 l 940 1120 l 1298 1120 l 827 -106 q 662 -368 756 -293 q 412 -442 567 -442 l 205 -442 l 205 -207 l 317 -207 q 450 -178 408 -207 q 514 -74 491 -149 l 524 -43"},\u0444:{ha:2032,o:"m 669 887 q 544 803 604 887 q 483 559 483 719 q 544 315 483 399 q 669 231 604 231 q 837 305 776 231 l 837 813 q 669 887 776 887 m 837 1556 l 1195 1556 l 1195 1074 q 1446 1147 1301 1147 q 1786 982 1653 1147 q 1919 559 1919 818 q 1786 136 1919 300 q 1446 -29 1653 -29 q 1195 44 1301 -29 l 1195 -426 l 837 -426 l 837 44 q 586 -29 731 -29 q 246 136 379 -29 q 113 559 113 300 q 246 982 113 818 q 586 1147 379 1147 q 837 1074 731 1147 m 1363 887 q 1195 813 1256 887 l 1195 305 q 1363 231 1256 231 q 1488 315 1428 231 q 1549 559 1549 399 q 1488 803 1549 719 q 1363 887 1428 887"},\u0445:{ha:1321,o:"m 455 573 l 51 1120 l 430 1120 l 659 788 l 891 1120 l 1270 1120 l 866 575 l 1290 0 l 911 0 l 659 354 l 410 0 l 31 0"},\u0446:{ha:1518,o:"m 1173 -283 l 1173 0 l 172 0 l 172 1120 l 530 1120 l 530 256 l 885 256 l 885 1120 l 1243 1120 l 1243 256 l 1429 256 l 1429 -283"},\u0447:{ha:1406,o:"m 816 0 l 816 433 l 448 433 q 215 522 298 433 q 132 784 132 610 l 132 1120 l 490 1120 l 490 921 q 519 698 490 743 q 624 654 548 654 l 816 654 l 816 1120 l 1174 1120 l 1174 0"},\u0448:{ha:2175,o:"m 1260 256 l 1632 256 l 1632 1120 l 1990 1120 l 1990 0 l 172 0 l 172 1120 l 530 1120 l 530 256 l 902 256 l 902 1120 l 1260 1120"},\u0449:{ha:2264,o:"m 1920 0 l 172 0 l 172 1120 l 530 1120 l 530 256 l 902 256 l 902 1120 l 1260 1120 l 1260 256 l 1632 256 l 1632 1120 l 1990 1120 l 1990 256 l 2176 256 l 2176 -283 l 1920 -283"},\u044A:{ha:1539,o:"m 963 224 q 1082 256 1042 224 q 1122 350 1122 287 q 1082 443 1122 412 q 963 474 1043 474 l 782 474 l 782 224 m 424 0 l 424 899 l 40 899 l 40 1120 l 782 1120 l 782 695 l 985 695 q 1334 612 1212 695 q 1457 346 1457 528 q 1334 82 1457 164 q 985 0 1210 0"},\u044B:{ha:1852,o:"m 1328 1120 l 1686 1120 l 1686 0 l 1328 0 m 870 350 q 830 444 870 413 q 711 474 791 474 l 530 474 l 530 224 l 711 224 q 830 256 790 224 q 870 350 870 287 m 172 1120 l 530 1120 l 530 695 l 733 695 q 1082 612 960 695 q 1205 346 1205 528 q 1082 82 1205 164 q 733 0 960 0 l 172 0"},\u044C:{ha:1295,o:"m 870 350 q 830 444 870 413 q 711 474 791 474 l 530 474 l 530 224 l 711 224 q 830 256 790 224 q 870 350 870 287 m 172 1120 l 530 1120 l 530 695 l 733 695 q 1082 612 960 695 q 1205 346 1205 528 q 1082 82 1205 164 q 733 0 960 0 l 172 0"},\u044D:{ha:1214,o:"m 268 663 l 742 663 q 658 814 729 738 q 433 891 586 891 q 137 793 280 891 l 137 1085 q 481 1147 307 1147 q 955 992 784 1147 q 1126 559 1126 836 q 955 126 1126 282 q 481 -29 784 -29 q 137 33 305 -29 l 137 326 q 426 227 266 227 q 656 302 581 227 q 744 462 731 377 l 268 462"},\u044E:{ha:1991,o:"m 172 1120 l 530 1120 l 530 671 l 676 671 q 846 1005 696 863 q 1286 1147 996 1147 q 1738 991 1575 1147 q 1900 559 1900 835 q 1738 127 1900 283 q 1286 -29 1575 -29 q 846 114 996 -29 q 677 450 697 258 l 530 450 l 530 0 l 172 0 m 1286 891 q 1104 806 1167 891 q 1042 559 1042 720 q 1104 312 1042 398 q 1286 227 1167 227 q 1465 312 1403 227 q 1527 559 1527 398 q 1465 806 1527 720 q 1286 891 1403 891"},\u044F:{ha:1315,o:"m 489 766 q 528 662 489 694 q 659 630 568 630 l 788 630 l 788 901 l 659 901 q 528 870 568 901 q 489 766 489 839 m 63 0 l 356 479 q 208 614 271 528 q 145 805 145 699 q 252 1042 145 964 q 601 1120 360 1120 l 1146 1120 l 1146 0 l 788 0 l 788 409 l 662 409 l 412 0"},\u0450:{ha:1389,o:"m 1290 563 l 1290 461 l 453 461 q 544 272 466 335 q 762 209 622 209 q 994 242 875 209 q 1237 344 1112 276 l 1237 68 q 983 -4 1110 20 q 729 -29 856 -29 q 256 126 425 -29 q 88 559 88 280 q 254 990 88 833 q 709 1147 419 1147 q 1132 988 973 1147 q 1290 563 1290 829 m 922 682 q 862 846 922 784 q 707 909 803 909 q 538 850 603 909 q 457 682 473 792 m 525 1645 l 807 1269 l 611 1269 l 242 1645"},\u0451:{ha:1389,o:"m 1290 563 l 1290 461 l 453 461 q 544 272 466 335 q 762 209 622 209 q 994 242 875 209 q 1237 344 1112 276 l 1237 68 q 983 -4 1110 20 q 729 -29 856 -29 q 256 126 425 -29 q 88 559 88 280 q 254 990 88 833 q 709 1147 419 1147 q 1132 988 973 1147 q 1290 563 1290 829 m 922 682 q 862 846 922 784 q 707 909 803 909 q 538 850 603 909 q 457 682 473 792 m 394 1585 l 629 1585 l 629 1339 l 394 1339 m 789 1585 l 1024 1585 l 1024 1339 l 789 1339"},\u0452:{ha:1462,o:"m 40 899 l 40 1120 l 218 1120 l 218 1556 l 576 1556 l 576 1120 l 1072 1120 l 1072 899 l 576 899 l 576 604 q 926 795 734 795 q 1248 658 1127 795 q 1370 240 1370 520 q 1182 -241 1370 -75 q 756 -442 995 -407 l 756 -228 q 940 -104 880 -209 q 1000 214 1000 0 q 954 462 1000 399 q 787 525 907 525 q 640 438 704 525 q 576 199 576 352 l 576 0 l 218 0 l 218 899"},\u0453:{ha:1070,o:"m 172 0 l 172 1120 l 1021 1120 l 1021 899 l 530 899 l 530 0 m 781 1645 l 1064 1645 l 695 1269 l 499 1269"},\u0454:{ha:1214,o:"m 946 462 l 470 462 q 558 302 483 377 q 788 227 633 227 q 1077 326 948 227 l 1077 33 q 733 -29 909 -29 q 259 126 430 -29 q 88 559 88 282 q 259 992 88 836 q 733 1147 430 1147 q 1077 1085 907 1147 l 1077 793 q 781 891 934 891 q 556 814 628 891 q 472 663 485 738 l 946 663"},\u0455:{ha:1219,o:"m 1047 1085 l 1047 813 q 825 885 932 861 q 623 909 718 909 q 472 884 521 909 q 422 805 422 858 q 460 739 422 762 q 594 705 497 716 l 657 696 q 1027 581 932 661 q 1122 330 1122 501 q 990 61 1122 151 q 596 -29 858 -29 q 366 -12 485 -29 q 123 41 248 6 l 123 313 q 342 235 230 261 q 571 209 455 209 q 729 238 676 209 q 782 324 782 267 q 746 396 782 372 q 600 432 709 419 l 537 440 q 202 551 298 470 q 106 797 106 632 q 228 1061 106 975 q 602 1147 350 1147 q 810 1132 701 1147 q 1047 1085 919 1117"},\u0456:{ha:702,o:"m 172 1120 l 530 1120 l 530 0 l 172 0 m 172 1556 l 530 1556 l 530 1264 l 172 1264"},\u0457:{ha:702,o:"m 172 1120 l 530 1120 l 530 0 l 172 0 m 35 1585 l 270 1585 l 270 1339 l 35 1339 m 430 1585 l 665 1585 l 665 1339 l 430 1339"},\u0458:{ha:702,o:"m 172 1120 l 530 1120 l 530 20 q 422 -324 530 -205 q 109 -442 314 -442 l -68 -442 l -68 -207 l -6 -207 q 134 -161 96 -207 q 172 20 172 -115 m 172 1556 l 530 1556 l 530 1264 l 172 1264"},\u0459:{ha:2030,o:"m 337 1120 l 1305 1120 l 1305 695 l 1458 695 q 1808 612 1685 695 q 1930 346 1930 528 q 1808 82 1930 164 q 1458 0 1685 0 l 947 0 l 947 864 l 695 864 l 695 827 q 626 260 695 388 q 90 0 486 0 l 90 256 q 307 409 267 292 q 337 937 337 498 m 1436 224 q 1555 256 1515 224 q 1595 350 1595 287 q 1555 443 1595 412 q 1436 474 1515 474 l 1305 474 l 1305 224"},\u045A:{ha:1958,o:"m 1374 224 q 1493 256 1453 224 q 1533 350 1533 287 q 1492 443 1533 412 q 1374 474 1450 474 l 1243 474 l 1243 224 m 1396 0 l 885 0 l 885 473 l 530 473 l 530 0 l 172 0 l 172 1120 l 530 1120 l 530 694 l 885 694 l 885 1120 l 1243 1120 l 1243 695 l 1396 695 q 1746 612 1623 695 q 1868 346 1868 528 q 1746 82 1868 164 q 1396 0 1623 0"},\u045B:{ha:1504,o:"m 40 899 l 40 1120 l 218 1120 l 218 1556 l 576 1556 l 576 1120 l 1072 1120 l 1072 899 l 576 899 l 576 604 q 748 748 657 702 q 949 795 839 795 q 1244 676 1143 795 q 1344 330 1344 557 l 1344 0 l 984 0 l 984 188 q 942 469 984 413 q 816 525 900 525 q 639 438 702 525 q 576 199 576 352 l 576 0 l 218 0 l 218 899"},\u045C:{ha:1390,o:"m 172 1120 l 530 1120 l 530 741 l 929 1120 l 1321 1120 l 843 665 l 1360 0 l 990 0 l 631 463 l 530 367 l 530 0 l 172 0 m 842 1645 l 1125 1645 l 756 1269 l 560 1269"},\u045D:{ha:1435,o:"m 1263 1120 l 1263 0 l 905 0 l 905 596 l 544 0 l 172 0 l 172 1120 l 530 1120 l 530 524 l 891 1120 m 643 1645 l 925 1269 l 729 1269 l 360 1645"},\u045E:{ha:1335,o:"m 25 1120 l 383 1120 l 684 360 l 940 1120 l 1298 1120 l 827 -106 q 662 -368 756 -293 q 412 -442 567 -442 l 205 -442 l 205 -207 l 317 -207 q 450 -178 408 -207 q 514 -74 491 -149 l 524 -43 m 326 1566 l 469 1566 q 530 1459 480 1496 q 662 1422 579 1422 q 794 1459 745 1422 q 855 1566 844 1496 l 998 1566 q 905 1346 992 1422 q 662 1269 818 1269 q 419 1346 506 1269 q 326 1566 332 1422"},\u045F:{ha:1415,o:"m 836 -283 l 580 -283 l 580 0 l 172 0 l 172 1120 l 530 1120 l 530 256 l 885 256 l 885 1120 l 1243 1120 l 1243 0 l 836 0"},\u0460:{ha:2238,o:"m 560 372 q 720 263 617 263 q 876 368 824 263 q 930 644 930 481 l 930 885 l 1309 885 l 1309 644 q 1363 368 1309 473 q 1518 263 1417 263 q 1678 372 1626 263 q 1733 760 1733 491 q 1682 1102 1733 943 q 1513 1493 1578 1423 l 1832 1493 q 2016 1207 1950 1359 q 2136 736 2136 926 q 1987 148 2136 326 q 1586 -29 1839 -29 q 1287 65 1409 -29 q 1119 332 1165 159 q 951 65 1072 159 q 652 -29 829 -29 q 250 148 392 -29 q 102 736 102 332 q 222 1207 102 940 q 405 1493 293 1366 l 725 1493 q 557 1102 660 1423 q 505 760 505 943 q 560 372 505 479"},\u0461:{ha:1780,o:"m 890 261 q 530 -27 856 -26 q 88 568 88 -28 q 284 1120 88 824 l 591 1120 q 461 572 461 884 q 601 257 461 259 q 711 712 716 255 l 1069 712 q 1179 257 1064 255 q 1319 572 1319 259 q 1189 1120 1319 884 l 1496 1120 q 1692 568 1692 824 q 1250 -27 1692 -28 q 890 261 924 -26"},\u0462:{ha:1721,o:"m 775 1041 l 775 924 l 1029 924 q 1466 812 1312 924 q 1619 461 1619 701 q 1466 112 1619 223 q 1029 0 1312 0 l 390 0 l 390 1041 l 100 1041 l 100 1333 l 390 1333 l 390 1493 l 775 1493 l 775 1333 l 1065 1333 l 1065 1041 m 1001 262 q 1178 309 1122 262 q 1234 449 1234 356 q 1178 586 1234 540 q 1001 633 1123 633 l 775 633 l 775 262"},\u0463:{ha:1507,o:"m 742 695 l 945 695 q 1294 611 1172 695 q 1417 346 1417 527 q 1294 84 1417 167 q 945 0 1172 0 l 384 0 l 384 919 l 40 919 l 40 1175 l 384 1175 l 384 1497 l 742 1497 l 742 1175 l 1192 1175 l 1192 919 l 742 919 m 923 224 q 1042 256 1002 224 q 1082 350 1082 287 q 1042 443 1082 412 q 923 474 1002 474 l 742 474 l 742 224"},\u0464:{ha:2073,o:"m 1078 633 q 1188 382 1100 480 q 1512 250 1308 250 q 1731 284 1627 250 q 1942 391 1835 318 l 1942 82 q 1721 -1 1836 27 q 1481 -29 1606 -29 q 890 180 1109 -29 q 678 633 707 355 l 573 633 l 573 0 l 188 0 l 188 1493 l 573 1493 l 573 924 l 687 924 q 890 1312 730 1158 q 1481 1520 1108 1520 q 1721 1492 1606 1520 q 1942 1409 1836 1464 l 1942 1100 q 1731 1207 1835 1173 q 1512 1241 1627 1241 q 1188 1109 1306 1241 q 1091 924 1120 1033 l 1758 924 l 1758 633"},\u0465:{ha:1719,o:"m 958 685 l 1356 685 l 1356 442 l 955 442 q 1024 314 975 366 q 1258 227 1108 227 q 1418 252 1342 227 q 1557 326 1493 277 l 1557 33 q 1386 -14 1473 2 q 1213 -29 1300 -29 q 739 126 910 -29 q 576 442 606 247 l 530 442 l 530 0 l 172 0 l 172 1120 l 530 1120 l 530 685 l 578 685 q 739 992 609 873 q 1213 1147 910 1147 q 1386 1132 1301 1147 q 1557 1085 1472 1116 l 1557 793 q 1410 867 1484 843 q 1258 891 1336 891 q 1024 804 1108 891 q 958 685 979 755"},\u0466:{ha:2032,o:"m 2016 0 l 1641 0 l 1373 521 l 1196 521 l 1196 0 l 836 0 l 836 521 l 659 521 l 391 0 l 16 0 l 786 1493 l 1246 1493 m 1229 801 l 1016 1214 l 803 801"},\u0467:{ha:1704,o:"m 1653 0 l 1338 0 l 1130 356 l 985 356 l 985 0 l 721 0 l 721 356 l 575 356 l 368 0 l 51 0 l 705 1120 l 1000 1120 m 1006 569 l 852 833 l 699 569"},\u0468:{ha:2782,o:"m 2766 0 l 2391 0 l 2123 521 l 1946 521 l 1946 0 l 1586 0 l 1586 521 l 1409 521 l 1141 0 l 766 0 l 1092 633 l 573 633 l 573 0 l 188 0 l 188 1493 l 573 1493 l 573 924 l 1243 924 l 1536 1493 l 1996 1493 m 1979 801 l 1766 1214 l 1553 801"},\u0469:{ha:2296,o:"m 2247 0 l 1932 0 l 1724 356 l 1579 356 l 1579 0 l 1315 0 l 1315 356 l 1169 356 l 962 0 l 645 0 l 908 450 l 530 450 l 530 0 l 172 0 l 172 1120 l 530 1120 l 530 669 l 1036 669 l 1299 1120 l 1594 1120 m 1600 569 l 1446 833 l 1293 569"},\u046A:{ha:1741,o:"m 1638 0 q 1278 0 1638 0 q 1171 366 1278 233 q 1015 474 1109 443 q 1015 0 1015 474 l 713 0 l 713 470 q 570 366 628 438 q 463 0 463 233 q 102 0 463 0 q 306 569 102 363 q 580 734 419 683 q 141 1493 580 734 l 1599 1493 l 1161 734 q 1434 569 1321 683 q 1638 0 1638 363 m 870 771 l 1118 1202 l 621 1202"},\u046B:{ha:1407,o:"m 885 899 l 526 899 l 705 589 m 410 0 l 88 0 q 252 432 88 276 q 444 548 333 509 l 115 1120 l 1295 1120 l 965 548 q 1156 432 1076 509 q 1319 0 1319 276 l 997 0 q 922 246 997 161 q 814 316 879 295 l 814 0 l 590 0 l 590 314 q 486 246 528 293 q 410 0 410 161"},\u046C:{ha:2531,o:"m 1560 771 l 1808 1202 l 1311 1202 m 1071 633 q 573 633 1071 633 l 573 0 l 188 0 l 188 1493 l 573 1493 l 573 924 l 1160 924 q 831 1493 1160 924 l 2289 1493 l 1851 734 q 2124 569 2011 683 q 2328 0 2328 363 q 1968 0 2328 0 q 1861 366 1968 233 q 1705 474 1799 443 q 1705 0 1705 474 l 1403 0 l 1403 470 q 1260 366 1318 438 q 1153 0 1153 233 q 792 0 1153 0 q 996 568 792 364 q 1071 633 1031 603"},\u046D:{ha:2063,o:"m 1541 899 l 1182 899 l 1361 589 m 928 450 q 530 450 928 450 l 530 0 l 172 0 l 172 1120 l 530 1120 l 530 669 l 1030 669 q 771 1120 1030 669 l 1951 1120 l 1621 548 q 1812 432 1732 509 q 1975 0 1975 276 l 1653 0 q 1578 246 1653 161 q 1470 316 1535 295 l 1470 0 l 1246 0 l 1246 314 q 1142 246 1184 293 q 1066 0 1066 161 l 744 0 q 908 432 744 284 q 928 450 908 432"},\u046E:{ha:1425,o:"m 1262 438 q 1092 110 1262 233 q 725 0 939 0 q 600 7 673 0 q 489 14 527 14 q 408 -73 408 14 q 507 -168 408 -144 q 628 -181 561 -181 q 768 -172 674 -181 q 907 -164 861 -164 q 1162 -216 1031 -164 l 1162 -426 q 968 -377 1062 -387 q 852 -372 922 -372 q 746 -374 819 -372 q 633 -375 672 -375 q 275 -322 392 -375 q 111 -47 111 -246 q 181 183 111 97 q 398 276 257 276 l 651 276 q 807 322 744 276 q 877 462 877 373 q 681 632 877 595 q 393 645 609 645 l 393 893 q 454 892 409 893 q 526 891 499 891 q 842 1077 842 891 q 578 1257 842 1257 q 201 1174 391 1257 l 201 1456 q 484 1511 344 1496 l 329 1907 l 508 1907 l 647 1520 l 731 1753 q 801 1883 767 1853 q 941 1921 843 1921 q 1017 1913 989 1921 l 1017 1792 q 968 1797 977 1797 q 906 1754 922 1797 l 810 1511 q 1227 1137 1227 1462 q 954 805 1227 874 q 1262 438 1262 725"},\u046F:{ha:1140,o:"m 1010 318 q 888 73 1010 158 q 615 0 783 0 q 512 5 576 0 q 417 10 449 10 q 338 -82 338 10 q 442 -182 338 -162 q 532 -190 483 -190 q 638 -184 567 -190 q 743 -179 708 -179 q 958 -218 846 -179 l 958 -396 q 793 -359 873 -367 q 680 -355 749 -355 q 607 -355 656 -355 q 533 -356 558 -356 q 222 -309 320 -356 q 81 -52 81 -240 q 147 122 81 43 q 309 206 216 206 q 416 207 345 206 q 524 207 487 207 q 630 243 581 207 q 684 338 684 283 q 530 465 684 438 q 308 474 478 474 l 308 698 q 344 697 314 698 q 396 696 375 696 q 656 806 656 696 q 577 895 656 864 q 450 919 518 919 q 161 860 292 919 l 161 1099 q 356 1137 259 1125 l 200 1534 l 379 1534 l 518 1147 l 602 1380 q 672 1510 638 1480 q 812 1548 714 1548 q 888 1540 861 1548 l 888 1419 l 859 1423 q 839 1424 846 1424 q 777 1381 793 1424 l 680 1137 q 982 853 982 1092 q 763 604 982 655 q 1010 318 1010 543"},\u0470:{ha:2201,o:"m 2171 1200 l 2113 1207 q 2073 1210 2088 1210 q 1949 1124 1983 1210 l 1629 310 l 1236 310 l 1236 0 l 852 0 l 852 310 l 459 310 l 18 1430 l 377 1430 l 655 656 l 852 656 l 852 1493 l 1236 1493 l 1236 656 l 1432 656 l 1600 1122 q 1741 1383 1672 1322 q 2019 1457 1824 1457 q 2171 1441 2117 1457"},\u0471:{ha:2173,o:"m 2143 890 l 2085 897 q 2045 900 2060 900 q 1921 814 1955 900 l 1601 0 l 1208 0 l 1208 -426 l 852 -426 l 852 0 l 459 0 l 18 1120 l 377 1120 l 655 346 l 852 346 l 852 1555 l 1208 1555 l 1208 346 l 1404 346 l 1572 812 q 1713 1073 1644 1012 q 1991 1147 1796 1147 q 2143 1131 2089 1147"},\u0472:{ha:1741,o:"m 870 1520 q 1434 1314 1230 1520 q 1638 745 1638 1108 q 1434 177 1638 383 q 870 -29 1230 -29 q 306 177 511 -29 q 102 745 102 383 q 306 1314 102 1108 q 870 1520 511 1520 m 871 1241 q 597 1111 694 1241 q 516 920 540 1034 l 1225 920 q 1144 1111 1201 1034 q 871 1241 1047 1241 m 503 662 q 597 380 518 486 q 871 250 694 250 q 1144 380 1047 250 q 1238 662 1223 486"},\u0473:{ha:1407,o:"m 705 1147 q 1156 991 994 1147 q 1319 559 1319 835 q 1156 127 1319 283 q 705 -29 994 -29 q 252 127 415 -29 q 88 559 88 283 q 252 991 88 835 q 705 1147 415 1147 m 702 891 q 523 806 585 891 q 472 680 487 756 l 935 680 q 883 806 920 756 q 702 891 821 891 m 942 486 l 465 486 q 523 312 476 377 q 702 227 585 227 q 883 312 821 227 q 942 486 931 377"},\u0474:{ha:1741,o:"m 10 1493 l 397 1493 l 793 391 l 1038 1076 q 1234 1452 1148 1384 q 1513 1520 1320 1520 q 1691 1499 1632 1520 l 1691 1179 q 1629 1187 1661 1182 q 1576 1192 1597 1192 q 1420 1078 1462 1192 l 1022 0 l 563 0"},\u0475:{ha:1424,o:"m 18 1120 l 377 1120 l 655 346 l 823 812 q 983 1090 903 1034 q 1242 1147 1063 1147 q 1394 1131 1340 1147 l 1394 890 l 1336 897 q 1296 900 1310 900 q 1172 814 1206 900 l 852 0 l 459 0"},\u0476:{ha:1741,o:"m 596 1900 l 794 1636 l 598 1636 l 313 1900 m 971 1900 l 1169 1636 l 973 1636 l 688 1900 m 10 1493 l 397 1493 l 793 391 l 1038 1076 q 1234 1452 1148 1384 q 1513 1520 1320 1520 q 1691 1499 1632 1520 l 1691 1179 q 1629 1187 1661 1182 q 1576 1192 1597 1192 q 1420 1078 1462 1192 l 1022 0 l 563 0"},\u0477:{ha:1424,o:"m 958 1638 l 1152 1262 l 989 1262 l 741 1638 m 595 1638 l 810 1262 l 636 1262 l 364 1638 m 18 1120 l 377 1120 l 655 346 l 823 812 q 983 1090 903 1034 q 1242 1147 1063 1147 q 1394 1131 1340 1147 l 1394 890 l 1336 897 q 1296 900 1310 900 q 1172 814 1206 900 l 852 0 l 459 0"},\u0478:{ha:2352,o:"m 1235 746 q 1100 232 1235 453 q 666 -29 940 -29 q 232 231 391 -29 q 96 745 96 453 q 232 1259 96 1038 q 666 1520 391 1520 q 1099 1260 940 1520 q 1235 746 1235 1038 m 841 898 q 818 1116 841 1044 q 666 1241 779 1241 q 513 1117 552 1241 q 490 899 490 1046 q 491 822 490 873 q 492 745 492 771 q 490 674 492 728 q 489 585 489 619 q 666 250 489 250 q 818 374 779 250 q 841 592 841 446 m 2315 1120 l 1844 -106 q 1697 -352 1778 -277 q 1429 -442 1597 -442 l 1222 -442 l 1222 -207 q 1276 -208 1242 -207 q 1322 -208 1309 -208 q 1453 -182 1413 -208 q 1541 -43 1502 -149 q 1612 144 1579 57 l 1237 1120 l 1595 1120 l 1775 584 q 1957 1120 1834 754"},\u0479:{ha:2137,o:"m 982 150 q 608 -29 831 -29 q 233 150 384 -29 q 88 559 88 322 q 233 968 88 796 q 608 1147 384 1147 q 982 968 831 1147 q 1127 559 1127 796 q 982 150 1127 322 m 754 559 q 734 778 754 708 q 608 891 701 891 q 481 778 514 891 q 461 559 461 708 q 481 340 461 409 q 608 227 514 227 q 734 340 701 227 q 754 559 754 409 m 2100 1120 l 1629 -106 q 1481 -352 1563 -277 q 1214 -442 1382 -442 l 1007 -442 l 1007 -207 q 1061 -208 1027 -207 q 1107 -208 1094 -208 q 1237 -182 1198 -208 q 1326 -43 1287 -149 q 1397 144 1364 57 l 1022 1120 l 1380 1120 l 1560 584 q 1742 1120 1619 754"},\u047A:{ha:2200,o:"m 1172 1506 q 1240 1458 1206 1491 q 1330 1458 1240 1458 q 1894 1269 1691 1458 q 2098 745 2098 1079 q 1894 222 2098 410 q 1330 33 1689 33 q 1240 33 1330 33 q 1172 -15 1204 -1 q 1100 -29 1139 -29 q 1028 -15 1061 -29 q 960 33 996 -1 q 870 33 960 33 q 306 222 511 33 q 102 745 102 410 q 306 1269 102 1079 q 870 1458 509 1458 q 960 1458 870 1458 q 1028 1506 994 1491 q 1100 1520 1059 1520 q 1172 1506 1141 1520 m 960 1201 q 870 1201 960 1201 q 597 1082 694 1201 q 500 745 500 962 q 597 409 500 529 q 870 291 693 291 q 961 291 870 291 q 1028 338 996 324 q 1100 352 1058 352 q 1172 338 1142 352 q 1239 291 1204 324 q 1330 291 1239 291 q 1603 409 1507 291 q 1700 745 1700 529 q 1603 1082 1700 962 q 1330 1201 1506 1201 q 1240 1201 1330 1201 q 1172 1153 1204 1167 q 1100 1139 1140 1139 q 1028 1153 1060 1139 q 960 1201 996 1167"},\u047B:{ha:1767,o:"m 758 887 q 705 887 758 887 q 524 803 585 887 q 461 559 461 717 q 524 312 461 398 q 705 227 586 227 q 755 227 705 227 q 770 245 762 236 q 822 280 786 263 q 883 292 850 292 q 944 280 916 292 q 996 245 980 263 q 1011 227 1004 236 q 1065 227 1011 227 q 1244 312 1182 227 q 1306 559 1306 398 q 1244 803 1306 717 q 1065 887 1183 887 q 1008 887 1065 887 q 996 873 1008 887 q 944 838 981 855 q 883 826 916 826 q 822 838 850 826 q 770 873 785 855 q 758 887 770 873 m 1008 1086 q 1065 1086 1008 1086 q 1516 948 1373 1086 q 1679 559 1679 792 q 1516 167 1679 323 q 1065 30 1374 30 q 1006 30 1065 30 q 996 18 1006 30 q 944 -17 981 0 q 883 -29 916 -29 q 822 -17 850 -29 q 770 18 790 -2 q 759 30 764 23 q 705 30 759 30 q 252 167 395 30 q 88 559 88 323 q 252 948 88 792 q 705 1086 396 1086 q 758 1086 705 1086 q 770 1100 758 1086 q 822 1135 785 1118 q 883 1147 850 1147 q 944 1135 916 1147 q 996 1100 981 1118 q 1008 1086 996 1100"},\u047C:{ha:2878,o:"m 2226 -29 q 1991 35 2129 -29 q 1739 153 1991 35 q 1438 217 1582 217 q 1138 153 1295 217 q 888 35 1138 153 q 652 -29 749 -29 q 237 140 375 -29 q 116 539 116 288 q 200 979 116 752 q 405 1340 281 1199 l 725 1340 q 568 1005 647 1255 q 484 538 484 739 q 652 263 484 263 q 888 311 773 263 q 1099 400 994 355 q 1438 448 1244 448 q 1778 400 1633 448 q 1990 311 1884 355 q 2226 263 2105 263 q 2393 542 2393 263 q 2312 1004 2393 744 q 2153 1340 2234 1251 l 2472 1340 q 2677 978 2596 1199 q 2761 538 2761 751 q 2641 140 2761 287 q 2226 -29 2503 -29 m 1576 1506 q 1302 1218 1576 1219 l 1302 1340 q 1449 1475 1448 1340 l 1302 1475 l 1302 1607 l 1576 1607 m 1862 1604 l 1719 1604 q 1526 1748 1696 1748 q 1305 1712 1379 1748 q 1016 1602 1119 1621 l 1016 1764 q 1193 1825 1111 1777 q 1506 1901 1323 1901 q 1862 1604 1850 1901"},\u047D:{ha:2402,o:"m 2118 1120 q 2256 807 2204 991 q 2306 470 2306 630 q 2205 115 2306 243 q 1872 -27 2093 -27 q 1674 48 1792 -27 q 1457 186 1566 117 q 1201 261 1322 261 q 945 186 1080 261 q 729 48 945 186 q 530 -27 610 -27 q 197 115 309 -27 q 96 470 96 243 q 146 807 96 630 q 284 1120 198 991 l 591 1120 q 495 823 537 1020 q 457 513 457 639 q 601 257 457 257 q 798 331 658 257 q 1022 426 953 413 q 1201 443 1115 443 q 1380 426 1288 443 q 1606 331 1450 412 q 1801 257 1748 257 q 1945 513 1945 257 q 1907 823 1945 639 q 1811 1120 1865 1020 m 1338 1300 q 1064 1012 1338 1013 l 1064 1134 q 1211 1269 1210 1134 l 1064 1269 l 1064 1401 l 1338 1401 m 1624 1398 l 1481 1398 q 1288 1542 1458 1542 q 1067 1506 1141 1542 q 778 1396 881 1415 l 778 1558 q 955 1619 873 1571 q 1268 1695 1085 1695 q 1624 1398 1612 1695"},\u047E:{ha:2238,o:"m 1666 1863 l 1546 1623 q 1486 1623 1546 1623 q 1426 1743 1486 1623 q 1216 1743 1426 1743 q 1156 1623 1216 1743 q 1096 1623 1156 1623 q 1036 1743 1096 1623 q 826 1743 1036 1743 q 766 1623 826 1743 q 706 1623 766 1623 q 586 1863 706 1623 m 560 372 q 720 263 617 263 q 876 368 824 263 q 930 644 930 481 l 930 885 l 1309 885 l 1309 644 q 1363 368 1309 473 q 1518 263 1417 263 q 1678 372 1626 263 q 1733 760 1733 491 q 1682 1102 1733 943 q 1513 1493 1578 1423 l 1832 1493 q 2016 1207 1950 1359 q 2136 736 2136 926 q 1987 148 2136 326 q 1586 -29 1839 -29 q 1287 65 1409 -29 q 1119 332 1165 159 q 951 65 1072 159 q 652 -29 829 -29 q 250 148 392 -29 q 102 736 102 332 q 222 1207 102 940 q 405 1493 293 1366 l 725 1493 q 557 1102 660 1423 q 505 760 505 943 q 560 372 505 479"},\u047F:{ha:1780,o:"m 1430 1527 l 1310 1287 q 1250 1287 1310 1287 q 1190 1407 1250 1287 q 980 1407 1190 1407 q 920 1287 980 1407 q 860 1287 920 1287 q 800 1407 860 1287 q 590 1407 800 1407 q 530 1287 590 1407 q 470 1287 530 1287 q 350 1527 470 1287 m 890 261 q 530 -27 856 -26 q 88 568 88 -28 q 284 1120 88 824 l 591 1120 q 461 572 461 884 q 601 257 461 259 q 711 712 716 255 l 1069 712 q 1179 257 1064 255 q 1319 572 1319 259 q 1189 1120 1319 884 l 1496 1120 q 1692 568 1692 824 q 1250 -27 1692 -28 q 890 261 924 -26"},\u0480:{ha:1503,o:"m 942 291 l 1342 291 l 1342 -426 l 958 -426 l 958 0 l 911 0 q 320 190 518 0 q 102 745 102 398 q 320 1312 102 1103 q 911 1520 538 1520 q 1151 1492 1036 1520 q 1372 1409 1266 1464 l 1372 1100 q 1161 1207 1265 1173 q 942 1241 1057 1241 q 618 1109 736 1241 q 500 755 500 977 q 618 423 500 555 q 942 291 736 291"},\u0481:{ha:1214,o:"m 760 250 l 1057 250 l 1057 -426 l 698 -426 l 698 0 q 246 146 402 0 q 88 559 88 297 q 259 992 88 836 q 733 1147 430 1147 q 906 1132 821 1147 q 1077 1085 992 1116 l 1077 793 q 930 867 1004 843 q 778 891 857 891 q 544 804 628 891 q 461 559 461 716 q 534 334 461 416 q 760 250 610 250"},"\u0482":{ha:1336,o:"m 945 859 l 850 696 l 1066 570 l 946 362 l 730 487 l 635 323 l 851 198 l 731 -10 l 515 114 l 409 -67 l 167 73 l 272 255 l 55 380 l 175 588 l 391 463 l 486 626 l 270 752 l 390 960 l 606 835 l 701 999"},"\u0483":{ha:0,o:"m -931 1382 q -942 1334 -933 1357 q -975 1285 -954 1305 q -1024 1252 -997 1264 q -1081 1241 -1050 1241 q -1138 1252 -1112 1241 q -1187 1285 -1165 1264 q -1220 1334 -1208 1305 q -1231 1391 -1231 1361 q -1220 1449 -1231 1422 q -1187 1498 -1208 1478 q -1138 1531 -1165 1519 q -1081 1542 -1112 1542 l -475 1542 q -464 1590 -473 1568 q -431 1639 -452 1619 q -382 1672 -409 1660 q -325 1683 -356 1683 q -268 1672 -294 1683 q -219 1639 -241 1660 q -186 1590 -198 1619 q -175 1532 -175 1563 q -186 1475 -175 1502 q -219 1426 -198 1446 q -268 1393 -241 1405 q -325 1382 -294 1382"},"\u0484":{ha:0,o:"m 0 1309 l -143 1309 q -336 1453 -166 1453 q -557 1417 -483 1453 q -846 1307 -743 1326 l -846 1469 q -669 1530 -751 1482 q -356 1606 -539 1606 q 0 1309 -12 1606"},"\u0485":{ha:0,o:"m -748 1506 q -748 1607 -748 1506 l -474 1607 l -474 1475 l -621 1475 q -474 1340 -620 1340 q -474 1218 -474 1340 q -748 1506 -748 1219"},"\u0486":{ha:0,o:"m -474 1506 q -748 1218 -474 1219 l -748 1340 q -601 1475 -602 1340 l -748 1475 l -748 1607 l -474 1607"},"\u0487":{ha:0,o:"m -1630 1253 q -1064 1613 -1484 1613 q -605 1490 -930 1613 q 9 1375 -299 1374 l 9 1213 q -667 1328 -431 1236 q -1084 1448 -954 1441 q -1447 1253 -1295 1460"},"\u0488":{ha:856,o:"m -367 -366 l -510 -366 q -570 -259 -521 -296 q -703 -222 -620 -222 q -836 -259 -786 -222 q -896 -366 -885 -296 l -1039 -366 q -946 -146 -1033 -222 q -703 -69 -859 -69 q -460 -146 -547 -69 q -367 -366 -373 -222 m -1518 619 l -1661 619 q -1722 726 -1672 689 q -1854 763 -1771 763 q -1986 726 -1937 763 q -2047 619 -2036 689 l -2190 619 q -2097 840 -2184 763 q -1854 916 -2010 916 q -1611 840 -1698 916 q -1518 619 -1524 763 m 784 619 l 641 619 q 580 726 630 689 q 448 763 531 763 q 316 726 365 763 q 255 619 266 689 l 112 619 q 205 840 118 763 q 448 916 292 916 q 691 840 604 916 q 784 619 778 763 m -1181 -77 l -1324 -77 q -1384 30 -1335 -7 q -1517 67 -1434 67 q -1650 30 -1600 67 q -1710 -77 -1699 -7 l -1853 -77 q -1760 144 -1847 67 q -1517 220 -1673 220 q -1274 144 -1361 220 q -1181 -77 -1187 67 m 447 -77 l 304 -77 q 244 30 293 -7 q 111 67 194 67 q -22 30 28 67 q -82 -77 -71 -7 l -225 -77 q -132 144 -219 67 q 111 220 -45 220 q 354 144 267 220 q 447 -77 441 67 m -1181 1315 l -1324 1315 q -1384 1422 -1335 1385 q -1517 1459 -1434 1459 q -1650 1422 -1600 1459 q -1710 1315 -1699 1385 l -1853 1315 q -1760 1536 -1847 1459 q -1517 1612 -1673 1612 q -1274 1536 -1361 1612 q -1181 1315 -1187 1459 m 447 1315 l 304 1315 q 244 1422 293 1385 q 111 1459 194 1459 q -22 1422 28 1459 q -82 1315 -71 1385 l -225 1315 q -132 1536 -219 1459 q 111 1612 -45 1612 q 354 1536 267 1612 q 447 1315 441 1459 m -367 1603 l -510 1603 q -570 1710 -521 1673 q -703 1747 -620 1747 q -836 1710 -786 1747 q -896 1603 -885 1673 l -1039 1603 q -946 1824 -1033 1747 q -703 1900 -859 1900 q -460 1824 -547 1900 q -367 1603 -373 1747"},"\u0489":{ha:856,o:"m -572 1601 l -843 1601 l -843 1773 l -679 2093 l -490 2093 l -572 1773 m -842 -81 l -571 -81 l -571 -253 l -735 -573 l -924 -573 l -842 -253 m -16 1259 l -208 1451 l -86 1572 l 256 1683 l 389 1549 l 105 1381 m -1398 261 l -1206 69 l -1328 -52 l -1670 -163 l -1803 -29 l -1519 139 m -1206 1451 l -1398 1259 l -1519 1381 l -1630 1723 l -1496 1856 l -1328 1572 m -208 69 l -16 261 l 105 139 l 216 -203 l 82 -336 l -86 -52 m -1548 895 l -1548 624 l -1720 624 l -2040 788 l -2040 977 l -1720 895 m 134 625 l 134 896 l 306 896 l 626 732 l 626 543 l 306 625"},"\u048A":{ha:1960,o:"m 1526 0 l 1161 0 l 1161 1024 l 618 0 l 188 0 l 188 1493 l 553 1493 l 553 469 l 1096 1493 l 1526 1493 l 1526 291 q 1910 291 1526 291 l 1910 0 q 1424 -426 1910 0 l 1167 -426 m 488 1899 l 631 1899 q 700 1808 652 1838 q 824 1778 748 1778 q 948 1808 900 1778 q 1017 1899 996 1838 l 1160 1899 q 1058 1702 1144 1770 q 824 1635 972 1635 q 590 1702 676 1635 q 488 1899 504 1770"},"\u048B":{ha:1652,o:"m 1243 0 l 883 0 l 883 593 l 544 0 l 172 0 l 172 1120 l 530 1120 l 530 524 l 871 1120 l 1243 1120 l 1243 221 q 1602 221 1243 221 l 1602 0 q 1154 -426 1602 0 l 914 -426 m 372 1566 l 515 1566 q 576 1459 526 1496 q 708 1422 625 1422 q 840 1459 791 1422 q 901 1566 890 1496 l 1044 1566 q 951 1346 1038 1422 q 708 1269 864 1269 q 465 1346 552 1269 q 372 1566 378 1422"},\u048C:{ha:1561,o:"m 573 1112 q 573 924 573 1112 l 827 924 q 1271 807 1110 924 q 1417 461 1417 701 q 1271 117 1417 223 q 827 0 1110 0 l 188 0 l 188 1112 l 48 1112 l 48 1306 l 188 1306 l 188 1493 l 573 1493 l 573 1306 q 713 1306 573 1306 l 713 1112 m 799 262 q 974 307 920 262 q 1032 449 1032 356 q 974 588 1032 540 q 799 633 921 633 l 573 633 l 573 262"},\u048D:{ha:1252,o:"m 537 1120 l 715 1120 l 715 864 l 537 864 q 537 695 537 864 l 690 695 q 1045 607 915 695 q 1162 346 1162 528 q 1045 88 1162 167 q 690 0 917 0 l 179 0 l 179 864 l 1 864 l 1 1120 l 179 1120 l 179 1438 l 537 1438 m 668 224 q 787 256 747 224 q 827 350 827 287 q 787 442 827 409 q 668 474 748 474 l 537 474 l 537 224"},\u048E:{ha:1501,o:"m 1016 956 q 1020 1006 1020 974 q 959 1160 1020 1106 q 786 1214 898 1214 l 573 1214 l 573 797 l 786 797 q 917 823 862 797 q 800 922 917 823 l 906 1048 m 1190 594 q 827 518 1050 518 l 573 518 l 573 0 l 188 0 l 188 1493 l 827 1493 q 1264 1366 1112 1493 q 1417 1006 1417 1240 q 1320 700 1416 818 q 1438 601 1320 700 l 1332 475"},\u048F:{ha:1466,o:"m 980 388 q 1004 559 1005 460 q 944 803 1004 719 q 768 887 883 887 q 592 802 653 887 q 530 559 530 718 q 592 316 530 400 q 768 231 653 231 q 847 243 810 229 q 713 403 847 243 l 862 528 m 1053 -3 q 901 -29 985 -28 q 694 18 784 -29 q 530 162 604 64 l 530 -426 l 172 -426 l 172 1120 l 530 1120 l 530 956 q 694 1100 604 1054 q 901 1147 784 1147 q 1241 982 1108 1147 q 1374 559 1374 818 q 1241 136 1374 300 q 1216 107 1223 115 q 1328 -28 1216 107 l 1179 -153"},\u0490:{ha:1305,o:"m 188 0 l 188 1493 l 958 1493 l 958 1799 l 1249 1799 l 1249 1202 l 573 1202 l 573 0"},\u0491:{ha:1070,o:"m 172 0 l 172 1120 l 800 1120 l 800 1434 l 1021 1434 l 1021 899 l 530 899 l 530 0"},\u0492:{ha:1363,o:"m 1307 1202 l 631 1202 l 631 913 l 1077 913 l 1077 622 l 631 622 l 631 0 l 246 0 l 246 622 l 58 622 l 58 913 l 246 913 l 246 1493 l 1307 1493"},\u0493:{ha:1112,o:"m 1063 899 l 572 899 l 572 670 l 912 670 l 912 449 l 572 449 l 572 0 l 214 0 l 214 449 l 42 449 l 42 670 l 214 670 l 214 1120 l 1063 1120"},\u0494:{ha:1655,o:"m 573 924 q 1095 924 573 924 q 1389 805 1287 924 q 1490 459 1490 688 l 1490 145 q 1338 -272 1490 -134 q 880 -410 1187 -410 l 802 -410 l 802 -119 l 862 -119 q 1044 -52 982 -119 q 1105 145 1105 15 l 1105 276 q 1098 478 1105 423 q 1076 559 1092 533 q 1019 614 1055 594 q 937 633 983 633 l 573 633 l 573 0 l 188 0 l 188 1493 l 1249 1493 l 1249 1202 l 573 1202"},\u0495:{ha:1370,o:"m 530 664 q 789 664 530 664 q 1102 546 994 664 q 1210 200 1210 427 q 1210 20 1210 200 q 1102 -324 1210 -205 q 789 -442 994 -442 l 610 -442 l 610 -207 l 672 -207 q 812 -161 774 -207 q 850 20 850 -115 l 850 202 q 812 383 850 337 q 672 429 774 429 q 530 429 672 429 l 530 0 l 172 0 l 172 1120 l 1021 1120 l 1021 899 l 530 899"},\u0496:{ha:2507,o:"m 30 0 l 641 895 l 95 1493 l 499 1493 l 1061 877 l 1061 1493 l 1446 1493 l 1446 877 l 2008 1493 l 2412 1493 l 1866 895 l 2278 291 l 2477 291 l 2477 0 l 2477 -321 l 2093 -321 l 2093 0 l 2053 0 l 1624 629 l 1446 434 l 1446 0 l 1061 0 l 1061 434 l 883 629 l 454 0"},\u0497:{ha:2038,o:"m 30 0 l 537 665 l 69 1120 l 461 1120 l 840 751 l 840 1120 l 1198 1120 l 1198 751 l 1577 1120 l 1969 1120 l 1501 665 l 1840 221 l 2008 221 l 2008 0 l 2008 -283 l 1650 -283 l 1650 0 l 1638 0 l 1288 458 l 1198 371 l 1198 0 l 840 0 l 840 371 l 750 458 l 400 0"},\u0498:{ha:1455,o:"m 745 0 q 830 -115 803 -62 q 858 -215 858 -168 q 796 -356 858 -310 q 608 -401 735 -401 q 509 -394 560 -401 q 406 -375 458 -388 l 405 -223 q 496 -246 455 -239 q 571 -254 538 -254 q 662 -231 629 -254 q 694 -168 694 -208 q 672 -101 694 -142 q 606 0 651 -60 m 1012 805 q 1242 670 1163 766 q 1320 424 1320 573 q 1150 86 1320 202 q 624 -29 980 -29 q 360 -10 477 -29 q 135 45 243 9 l 135 342 q 350 260 243 288 q 609 233 456 233 q 854 286 772 233 q 935 438 935 339 q 852 592 935 540 q 575 645 768 645 l 391 645 l 391 893 l 583 893 q 829 938 758 893 q 900 1077 900 984 q 831 1210 900 1163 q 626 1257 762 1257 q 361 1232 484 1257 q 169 1174 238 1208 l 169 1456 q 384 1500 236 1479 q 625 1520 531 1520 q 1118 1424 952 1520 q 1285 1137 1285 1329 q 1216 922 1285 1006 q 1012 805 1147 839"},\u0499:{ha:1190,o:"m 641 0 q 726 -115 699 -62 q 754 -215 754 -168 q 692 -356 754 -310 q 504 -401 631 -401 q 405 -394 456 -401 q 302 -375 354 -388 l 301 -223 q 392 -246 351 -239 q 467 -254 434 -254 q 558 -231 525 -254 q 590 -168 590 -208 q 568 -101 590 -142 q 502 0 547 -60 m 288 698 l 452 698 q 652 730 599 698 q 706 806 706 762 q 470 909 706 909 q 151 840 273 909 l 151 1099 q 548 1147 333 1147 q 916 1076 800 1147 q 1032 853 1032 1004 q 813 604 1032 655 q 1060 318 1060 543 q 924 58 1060 145 q 497 -29 788 -29 q 100 27 280 -29 l 100 303 q 457 209 324 209 q 668 248 603 209 q 734 338 734 288 q 446 477 734 477 l 288 477"},\u049A:{ha:1587,o:"m 188 1493 l 573 1493 l 573 877 l 1175 1493 l 1611 1493 l 1018 888 l 1439 291 l 1644 291 l 1644 0 l 1644 -321 l 1260 -321 l 1260 0 l 1220 0 l 771 636 l 573 434 l 573 0 l 188 0"},\u049B:{ha:1390,o:"m 172 1120 l 530 1120 l 530 741 l 929 1120 l 1321 1120 l 843 665 l 1188 221 l 1360 221 l 1360 0 l 1360 -283 l 1002 -283 l 1002 0 l 990 0 l 631 463 l 530 367 l 530 0 l 172 0"},\u049C:{ha:1674,o:"m 188 1493 l 573 1493 l 573 877 l 696 1003 l 696 1326 l 846 1326 l 846 1156 l 1175 1493 l 1611 1493 l 1018 888 l 1644 0 l 1220 0 l 846 530 l 846 204 l 696 204 l 696 559 l 573 434 l 573 0 l 188 0"},\u049D:{ha:1390,o:"m 172 1120 l 530 1120 l 530 741 l 632 838 l 632 1070 l 742 1070 l 742 942 l 929 1120 l 1321 1120 l 843 665 l 1360 0 l 990 0 l 742 320 l 742 80 l 632 80 l 632 462 l 631 463 l 530 367 l 530 0 l 172 0"},\u049E:{ha:1674,o:"m 188 1493 l 573 1493 l 573 1410 l 713 1410 l 713 1216 l 573 1216 l 573 877 l 1175 1493 l 1611 1493 l 1018 888 l 1644 0 l 1220 0 l 771 636 l 573 434 l 573 0 l 188 0 l 188 1216 l 48 1216 l 48 1410 l 188 1410"},\u049F:{ha:1390,o:"m 172 1556 l 530 1556 l 530 1442 l 856 1442 l 856 1237 l 530 1237 l 530 741 l 929 1120 l 1321 1120 l 843 665 l 1360 0 l 990 0 l 631 463 l 530 367 l 530 0 l 172 0 l 172 1237 l 14 1237 l 14 1442 l 172 1442"},\u04A0:{ha:2079,o:"m 593 1493 l 978 1493 l 978 877 l 1580 1493 l 2016 1493 l 1423 888 l 2049 0 l 1625 0 l 1176 636 l 978 434 l 978 0 l 593 0 l 593 1202 l 50 1202 l 50 1493"},\u04A1:{ha:1692,o:"m 474 899 l 40 899 l 40 1120 l 474 1120 l 832 1120 l 832 741 l 1231 1120 l 1623 1120 l 1145 665 l 1662 0 l 1292 0 l 933 463 l 832 367 l 832 0 l 474 0"},\u04A2:{ha:1958,o:"m 1524 291 l 1908 291 l 1908 -321 l 1524 -321 l 1524 0 l 1141 0 l 1141 633 l 573 633 l 573 0 l 188 0 l 188 1493 l 573 1493 l 573 924 l 1141 924 l 1141 1493 l 1526 1493"},\u04A3:{ha:1654,o:"m 1245 221 q 1604 221 1245 221 l 1604 -283 l 1245 -283 l 1245 0 l 885 0 l 885 473 l 530 473 l 530 0 l 172 0 l 172 1120 l 530 1120 l 530 694 l 885 694 l 885 1120 l 1243 1120"},\u04A4:{ha:2258,o:"m 1526 1202 l 1526 0 l 1141 0 l 1141 633 l 573 633 l 573 0 l 188 0 l 188 1493 l 573 1493 l 573 924 l 1141 924 l 1141 1493 l 2202 1493 l 2202 1202"},\u04A5:{ha:1790,o:"m 1243 899 l 1243 0 l 885 0 l 885 473 l 530 473 l 530 0 l 172 0 l 172 1120 l 530 1120 l 530 694 l 885 694 l 885 1120 l 1734 1120 l 1734 899"},\u04A6:{ha:2608,o:"m 1526 924 q 2048 924 1526 924 q 2342 805 2240 924 q 2443 459 2443 688 l 2443 145 q 2291 -272 2443 -134 q 1833 -410 2140 -410 l 1755 -410 l 1755 -119 l 1815 -119 q 1997 -52 1935 -119 q 2058 145 2058 15 l 2058 276 q 2051 478 2058 423 q 2029 559 2045 533 q 1972 614 2008 594 q 1890 633 1936 633 l 1526 633 l 1526 0 l 1141 0 l 1141 1202 l 573 1202 l 573 0 l 188 0 l 188 1493 l 1526 1493"},\u04A7:{ha:2083,o:"m 1243 664 q 1502 664 1243 664 q 1815 546 1707 664 q 1923 200 1923 427 q 1923 20 1923 200 q 1815 -324 1923 -205 q 1502 -442 1707 -442 l 1323 -442 l 1323 -207 l 1385 -207 q 1525 -161 1487 -207 q 1563 20 1563 -115 l 1563 202 q 1525 383 1563 337 q 1385 429 1487 429 q 1243 429 1385 429 l 1243 0 l 885 0 l 885 899 l 530 899 l 530 0 l 172 0 l 172 1120 l 1243 1120"},\u04A8:{ha:1949,o:"m 1078 299 q 974 404 1022 347 q 889 526 925 460 q 832 668 853 592 q 812 833 812 745 q 826 968 812 899 q 870 1102 841 1037 q 940 1226 898 1168 q 1040 1328 983 1284 q 1166 1396 1096 1371 q 1318 1421 1235 1421 q 1458 1396 1396 1421 q 1570 1329 1521 1371 q 1653 1231 1618 1287 q 1710 1114 1688 1175 q 1744 988 1733 1052 q 1754 867 1754 925 q 1742 724 1754 798 q 1703 576 1730 650 q 1633 431 1676 502 q 1527 298 1590 360 q 1594 268 1557 272 q 1679 265 1632 265 q 1792 276 1741 265 q 1893 313 1842 287 l 1893 15 q 1787 -18 1847 -8 q 1666 -29 1727 -29 q 1494 -8 1586 -29 q 1312 74 1403 14 q 1120 -6 1228 17 q 882 -29 1011 -29 q 571 29 712 -29 q 329 190 430 87 q 172 436 228 294 q 115 747 115 579 q 160 1046 115 907 q 293 1290 206 1186 q 506 1454 380 1393 q 794 1521 632 1516 l 794 1230 q 684 1184 737 1218 q 589 1090 630 1149 q 523 945 548 1030 q 498 747 498 860 q 524 560 498 648 q 600 406 551 472 q 717 303 648 341 q 872 265 786 265 q 1001 275 950 265 q 1078 299 1052 285 m 1307 424 q 1358 512 1338 464 q 1390 610 1378 559 q 1406 714 1402 661 q 1411 817 1411 766 q 1404 928 1411 872 q 1384 1029 1398 984 q 1348 1102 1370 1074 q 1293 1131 1325 1131 q 1244 1102 1264 1131 q 1210 1030 1223 1074 q 1190 932 1196 986 q 1183 827 1183 878 q 1194 697 1183 759 q 1222 582 1204 635 q 1262 490 1239 530 q 1307 424 1284 449"},\u04A9:{ha:1757,o:"m 113 552 q 153 791 113 683 q 270 977 193 899 q 459 1099 347 1055 q 714 1146 571 1143 l 714 890 q 614 858 657 885 q 543 788 571 832 q 501 686 515 745 q 487 561 487 628 q 508 424 487 486 q 567 318 529 362 q 660 251 605 275 q 782 227 714 227 q 850 234 813 227 q 912 255 887 242 q 839 320 873 283 q 780 402 805 357 q 741 498 755 446 q 727 609 727 550 q 754 782 727 702 q 833 918 780 861 q 965 1008 886 976 q 1149 1041 1044 1041 q 1324 1012 1246 1041 q 1459 932 1403 984 q 1546 807 1515 880 q 1576 645 1576 734 q 1524 426 1576 522 q 1353 255 1472 330 q 1442 232 1393 239 q 1533 226 1491 226 q 1630 232 1587 226 q 1712 259 1674 239 l 1712 17 q 1676 -2 1695 7 q 1636 -16 1658 -10 q 1585 -26 1613 -22 q 1520 -29 1557 -29 q 1413 -24 1463 -29 q 1316 -8 1363 -19 q 1222 22 1268 3 q 1129 69 1177 41 q 1038 24 1084 42 q 939 -7 991 5 q 828 -24 887 -19 q 700 -29 769 -29 q 476 13 583 -29 q 290 132 370 55 q 161 315 209 208 q 113 552 113 422 m 1144 348 q 1194 408 1174 375 q 1228 476 1215 441 q 1246 546 1240 511 q 1251 612 1251 582 q 1241 694 1251 660 q 1216 749 1231 728 q 1182 780 1201 770 q 1147 790 1164 790 q 1082 742 1109 790 q 1054 607 1054 694 q 1144 348 1054 432"},\u04AA:{ha:1503,o:"m 973 0 q 1058 -115 1031 -62 q 1086 -215 1086 -168 q 1024 -356 1086 -310 q 836 -401 963 -401 q 737 -394 788 -401 q 634 -375 686 -388 l 633 -223 q 724 -246 683 -239 q 799 -254 766 -254 q 890 -231 857 -254 q 922 -168 922 -208 q 900 -101 922 -142 q 834 0 879 -60 m 1372 82 q 1151 -1 1266 27 q 911 -29 1036 -29 q 320 180 538 -29 q 102 745 102 388 q 320 1312 102 1103 q 911 1520 538 1520 q 1151 1492 1036 1520 q 1372 1409 1266 1464 l 1372 1100 q 1161 1207 1265 1173 q 942 1241 1057 1241 q 618 1109 736 1241 q 500 745 500 977 q 618 382 500 514 q 942 250 736 250 q 1161 284 1057 250 q 1372 391 1265 318"},\u04AB:{ha:1214,o:"m 786 0 q 872 -115 844 -62 q 899 -215 899 -168 q 838 -356 899 -310 q 649 -401 776 -401 q 550 -394 601 -401 q 447 -375 499 -388 l 446 -223 q 538 -246 496 -239 q 612 -254 579 -254 q 702 -231 670 -254 q 735 -168 735 -208 q 714 -101 735 -142 q 647 0 692 -60 m 1077 1085 l 1077 793 q 930 867 1004 843 q 778 891 857 891 q 544 804 628 891 q 461 559 461 716 q 544 314 461 402 q 778 227 628 227 q 938 252 862 227 q 1077 326 1013 277 l 1077 33 q 906 -14 993 2 q 733 -29 820 -29 q 259 126 430 -29 q 88 559 88 282 q 259 992 88 836 q 733 1147 430 1147 q 906 1132 821 1147 q 1077 1085 992 1116"},\u04AC:{ha:1397,o:"m 888 291 l 1272 291 l 1272 -321 l 888 -321 l 888 0 l 506 0 l 506 1202 l 10 1202 l 10 1493 l 1386 1493 l 1386 1202 l 891 1202"},\u04AD:{ha:1187,o:"m 772 221 q 1131 221 772 221 l 1131 -283 l 772 -283 l 772 0 l 415 0 l 415 899 l 8 899 l 8 1120 l 1178 1120 l 1178 899 l 772 899"},\u04AE:{ha:1483,o:"m -20 1493 l 401 1493 l 741 961 l 1081 1493 l 1503 1493 l 934 629 l 934 0 l 549 0 l 549 629"},\u04AF:{ha:1335,o:"m 25 1120 l 383 1120 l 684 360 l 940 1120 l 1298 1120 l 799 -43 q 799 -442 799 -43 l 525 -442 l 525 -43"},\u04B0:{ha:1483,o:"m 1503 1493 l 934 629 l 934 437 l 1156 437 l 1156 245 l 934 245 l 934 0 l 549 0 l 549 245 l 328 245 l 328 437 l 549 437 l 549 629 l -20 1493 l 401 1493 l 741 961 l 1081 1493"},\u04B1:{ha:1335,o:"m 1298 1120 l 799 -43 l 799 -106 l 1081 -106 l 1081 -298 l 799 -298 l 799 -442 l 525 -442 l 525 -298 l 254 -298 l 254 -106 l 525 -106 l 525 -43 l 25 1120 l 383 1120 l 684 360 l 940 1120"},\u04B2:{ha:1579,o:"m 1340 291 l 1538 291 l 1538 -321 l 1247 -321 l 1247 0 l 1137 0 l 788 510 l 442 0 l 39 0 l 557 762 l 59 1493 l 461 1493 l 788 1012 l 1114 1493 l 1518 1493 l 1020 762"},\u04B3:{ha:1321,o:"m 1127 221 l 1290 221 l 1290 -283 l 932 -283 l 932 0 l 911 0 l 659 354 l 410 0 l 31 0 l 455 573 l 51 1120 l 430 1120 l 659 788 l 891 1120 l 1270 1120 l 866 575"},\u04B4:{ha:2278,o:"m 891 291 l 1459 291 l 1459 1493 l 1844 1493 l 1844 291 l 2228 291 l 2228 -321 l 1844 -321 l 1844 0 l 506 0 l 506 1202 l 10 1202 l 10 1493 l 1386 1493 l 1386 1202 l 891 1202"},\u04B5:{ha:2049,o:"m 772 221 l 1282 221 l 1282 1120 l 1640 1120 l 1640 221 l 1998 221 l 1998 -283 l 1640 -283 l 1640 0 l 415 0 l 415 899 l 8 899 l 8 1120 l 1178 1120 l 1178 899 l 772 899"},\u04B6:{ha:1655,o:"m 1467 291 q 1851 291 1467 291 l 1851 -321 l 1467 -321 l 1467 0 l 1082 0 l 1082 633 l 560 633 q 266 752 370 633 q 165 1098 165 867 l 165 1493 l 550 1493 l 550 1382 l 550 1281 q 557 1079 550 1143 q 579 998 563 1024 q 636 943 600 963 q 718 924 672 924 l 1082 924 l 1082 1493 l 1467 1493"},\u04B7:{ha:1406,o:"m 1174 221 q 1533 221 1174 221 l 1533 -283 l 1174 -283 l 1174 0 l 816 0 l 816 473 l 448 473 q 213 564 298 473 q 132 824 132 650 l 132 1120 l 490 1120 l 490 1036 l 490 961 q 496 809 490 857 q 513 748 501 766 q 559 708 529 723 q 624 694 588 694 l 816 694 l 816 1120 l 1174 1120"},\u04B8:{ha:1655,o:"m 744 633 q 560 633 744 633 q 266 752 370 633 q 165 1098 165 867 l 165 1493 l 550 1493 l 550 1382 l 550 1281 q 557 1079 550 1143 q 579 998 563 1024 q 636 943 600 963 q 718 924 672 924 l 744 924 q 744 1249 744 924 l 894 1249 l 894 924 q 1082 924 894 924 l 1082 1493 l 1467 1493 l 1467 0 l 1082 0 l 1082 633 l 894 633 q 894 456 894 633 q 744 456 894 456 q 744 633 744 456"},\u04B9:{ha:1406,o:"m 615 473 q 448 473 615 473 q 213 564 298 473 q 132 824 132 650 l 132 1120 l 490 1120 l 490 1036 l 490 961 q 496 809 490 857 q 513 748 501 766 q 559 708 529 723 q 615 694 582 696 q 615 920 615 694 l 725 920 l 725 694 q 816 694 725 694 l 816 1120 l 1174 1120 l 1174 0 l 816 0 l 816 473 l 725 473 q 725 285 725 473 q 615 285 725 285 q 615 473 615 285"},\u04BA:{ha:1655,o:"m 550 1493 l 550 924 l 1072 924 q 1366 805 1262 924 q 1467 459 1467 690 l 1467 0 l 1082 0 l 1082 111 l 1082 276 q 1075 478 1082 414 q 1053 559 1069 533 q 996 614 1032 594 q 914 633 960 633 l 550 633 l 550 0 l 165 0 l 165 1493"},\u04BB:{ha:1458,o:"m 1298 682 l 1298 0 l 938 0 l 938 111 l 938 520 q 932 722 938 667 q 909 803 925 777 q 852 858 888 838 q 770 877 816 877 q 594 790 658 877 q 530 551 530 704 l 530 0 l 172 0 l 172 1556 l 530 1556 l 530 956 q 702 1100 611 1054 q 903 1147 793 1147 q 1198 1028 1097 1147 q 1298 682 1298 909"},\u04BC:{ha:2102,o:"m 477 920 q 670 1314 521 1163 q 1234 1520 874 1520 q 1797 1314 1593 1520 q 1999 662 2002 1110 l 866 662 q 988 378 866 505 q 1343 250 1113 250 q 1590 285 1467 250 q 1839 391 1714 320 l 1839 82 q 1581 -1 1718 27 q 1296 -29 1445 -29 q 688 178 910 -29 q 469 662 491 360 q 153 814 291 662 q 15 1172 15 965 l 15 1250 l 306 1250 l 306 1163 q 373 981 306 1064 q 477 920 424 918 m 879 920 l 1588 920 q 1507 1111 1564 1034 q 1234 1241 1410 1241 q 960 1111 1057 1241 q 879 920 902 1034"},\u04BD:{ha:1658,o:"m 363 682 q 542 1008 395 870 q 978 1147 688 1147 q 1400 988 1242 1147 q 1559 563 1559 829 l 1559 461 l 722 461 q 813 272 735 335 q 1031 209 891 209 q 1262 242 1144 209 q 1506 344 1381 276 l 1506 68 q 1252 -4 1379 20 q 998 -29 1125 -29 q 540 112 694 -29 q 363 461 387 252 q 128 569 247 461 q 10 882 10 677 l 10 930 l 245 930 l 245 860 q 286 724 245 767 q 363 682 328 682 m 1191 682 q 1132 846 1191 784 q 976 909 1072 909 q 807 850 872 909 q 726 682 742 792"},\u04BE:{ha:2102,o:"m 879 920 l 1588 920 q 1507 1111 1564 1034 q 1234 1241 1410 1241 q 960 1111 1057 1241 q 879 920 902 1034 m 477 920 q 670 1314 521 1163 q 1234 1520 874 1520 q 1797 1314 1592 1520 q 1999 662 2002 1109 l 866 662 q 988 378 866 505 q 1343 250 1113 250 q 1590 285 1467 250 q 1839 391 1714 320 l 1839 82 q 1581 -1 1718 27 q 1429 -23 1507 -16 l 1429 -377 l 1138 -377 l 1138 -19 q 688 178 863 16 q 469 662 491 361 q 153 814 291 662 q 15 1172 15 965 l 15 1250 l 306 1250 l 306 1163 q 373 981 306 1064 q 477 920 424 918"},\u04BF:{ha:1658,o:"m 1191 682 q 1132 846 1191 784 q 976 909 1072 909 q 807 850 872 909 q 726 682 742 792 m 363 682 q 542 1008 395 870 q 978 1147 688 1147 q 1400 988 1242 1147 q 1559 563 1559 829 l 1559 461 l 722 461 q 813 272 735 335 q 1031 209 891 209 q 1262 242 1144 209 q 1506 344 1381 276 l 1506 68 q 1252 -4 1379 20 q 1105 -25 1178 -18 l 1105 -329 l 849 -329 l 849 -19 q 540 112 654 8 q 363 461 386 252 q 128 569 247 461 q 10 882 10 677 l 10 930 l 245 930 l 245 860 q 286 724 245 767 q 363 682 328 682"},\u04C0:{ha:762,o:"m 188 1493 l 573 1493 l 573 0 l 188 0"},\u04C1:{ha:2507,o:"m 925 1899 l 1068 1899 q 1137 1808 1089 1838 q 1261 1778 1185 1778 q 1385 1808 1337 1778 q 1454 1899 1433 1838 l 1597 1899 q 1495 1702 1581 1770 q 1261 1635 1409 1635 q 1027 1702 1113 1635 q 925 1899 941 1770 m 30 0 l 641 895 l 95 1493 l 499 1493 l 1061 877 l 1061 1493 l 1446 1493 l 1446 877 l 2008 1493 l 2412 1493 l 1866 895 l 2477 0 l 2053 0 l 1624 629 l 1446 434 l 1446 0 l 1061 0 l 1061 434 l 883 629 l 454 0"},\u04C2:{ha:2038,o:"m 704 1606 l 847 1606 q 908 1499 858 1536 q 1040 1462 957 1462 q 1172 1499 1123 1462 q 1233 1606 1222 1536 l 1376 1606 q 1283 1386 1370 1462 q 1040 1309 1196 1309 q 797 1386 884 1309 q 704 1606 710 1462 m 30 0 l 537 665 l 69 1120 l 461 1120 l 840 751 l 840 1120 l 1198 1120 l 1198 751 l 1577 1120 l 1969 1120 l 1501 665 l 2008 0 l 1638 0 l 1288 458 l 1198 371 l 1198 0 l 840 0 l 840 371 l 750 458 l 400 0"},\u04C3:{ha:1587,o:"m 996 924 q 1095 924 996 924 q 1389 805 1287 924 q 1490 459 1490 688 l 1490 145 q 1338 -272 1490 -134 q 880 -410 1187 -410 l 802 -410 l 802 -119 l 862 -119 q 1044 -52 982 -119 q 1105 145 1105 15 l 1105 276 q 1098 478 1105 423 q 1076 559 1092 533 q 1019 614 1055 594 q 937 633 983 633 l 573 633 l 573 0 l 188 0 l 188 1493 l 573 1493 l 573 948 l 1128 1493 l 1575 1493"},\u04C4:{ha:1290,o:"m 787 664 q 789 664 787 664 q 1102 546 994 664 q 1210 200 1210 427 q 1210 20 1210 200 q 1102 -324 1210 -205 q 789 -442 994 -442 l 610 -442 l 610 -207 l 672 -207 q 812 -161 774 -207 q 850 20 850 -115 l 850 202 q 812 383 850 337 q 672 429 774 429 q 530 429 672 429 l 530 0 l 172 0 l 172 1120 l 530 1120 l 530 799 l 884 1120 l 1282 1120"},"\u04C5":{ha:1947,o:"m 1513 291 q 1897 291 1513 291 l 1897 0 q 1411 -426 1897 0 l 1154 -426 l 1513 0 l 1128 0 l 1128 1202 l 835 1202 l 835 1111 q 711 315 835 654 q 54 -28 592 -9 l 54 250 q 363 468 297 295 q 450 1211 450 695 l 450 1493 l 1513 1493"},"\u04C6":{ha:1649,o:"m 1240 221 q 1599 221 1240 221 l 1599 0 q 1151 -426 1599 0 l 911 -426 l 1240 0 l 882 0 l 882 899 l 718 899 l 718 833 q 609 231 718 507 q 43 -29 513 -12 l 43 227 q 290 380 241 261 q 360 908 360 550 l 360 1120 l 1240 1120"},\u04C7:{ha:1714,o:"m 1526 145 q 1374 -272 1526 -134 q 916 -410 1223 -410 l 838 -410 l 838 -119 l 898 -119 q 1080 -52 1018 -119 q 1141 145 1141 15 l 1141 633 l 573 633 l 573 0 l 188 0 l 188 1493 l 573 1493 l 573 924 l 1141 924 l 1141 1493 l 1526 1493"},\u04C8:{ha:1415,o:"m 1245 20 q 1137 -324 1245 -205 q 824 -442 1029 -442 l 645 -442 l 645 -207 l 707 -207 q 847 -161 809 -207 q 885 20 885 -115 l 885 473 l 530 473 l 530 0 l 172 0 l 172 1120 l 530 1120 l 530 694 l 885 694 l 885 1120 l 1243 1120"},"\u04C9":{ha:1960,o:"m 1526 0 l 1141 0 l 1141 633 l 573 633 l 573 0 l 188 0 l 188 1493 l 573 1493 l 573 924 l 1141 924 l 1141 1493 l 1526 1493 l 1526 291 q 1910 291 1526 291 l 1910 0 q 1424 -426 1910 0 l 1167 -426"},"\u04CA":{ha:1652,o:"m 1243 0 l 885 0 l 885 473 l 530 473 l 530 0 l 172 0 l 172 1120 l 530 1120 l 530 694 l 885 694 l 885 1120 l 1243 1120 l 1243 221 q 1602 221 1243 221 l 1602 0 q 1154 -426 1602 0 l 914 -426"},\u04CB:{ha:1655,o:"m 1082 291 q 1082 633 1082 291 l 560 633 q 266 752 370 633 q 165 1098 165 867 l 165 1493 l 550 1493 l 550 1382 l 550 1281 q 557 1079 550 1143 q 579 998 563 1024 q 636 943 600 963 q 718 924 672 924 l 1082 924 l 1082 1493 l 1467 1493 l 1467 0 l 1082 0 l 1082 -321 l 698 -321 l 698 291"},\u04CC:{ha:1406,o:"m 816 221 q 816 473 816 221 l 448 473 q 213 564 298 473 q 132 824 132 650 l 132 1120 l 490 1120 l 490 1036 l 490 961 q 496 809 490 857 q 513 748 501 766 q 559 708 529 723 q 624 694 588 694 l 816 694 l 816 1120 l 1174 1120 l 1174 0 l 816 0 l 816 -283 l 457 -283 l 457 221"},"\u04CD":{ha:2283,o:"m 1849 0 l 1485 0 l 1485 1092 l 1141 287 l 897 287 l 553 1092 l 553 0 l 188 0 l 188 1493 l 678 1493 l 1018 694 l 1360 1493 l 1849 1493 l 1849 291 q 2233 291 1849 291 l 2233 0 q 1747 -426 2233 0 l 1490 -426"},"\u04CE":{ha:1910,o:"m 1501 0 l 1144 0 l 1144 635 l 955 215 l 720 215 l 530 635 l 530 0 l 172 0 l 172 1120 l 584 1120 l 836 560 l 1088 1120 l 1501 1120 l 1501 221 q 1860 221 1501 221 l 1860 0 q 1412 -426 1860 0 l 1172 -426"},"\u04CF":{ha:702,o:"m 172 1556 l 530 1556 l 530 0 l 172 0"},\u04D0:{ha:1585,o:"m 453 1914 l 596 1914 q 656 1807 607 1844 q 789 1770 706 1770 q 922 1807 872 1770 q 982 1914 971 1844 l 1125 1914 q 1032 1694 1119 1770 q 789 1617 945 1617 q 546 1694 633 1617 q 453 1914 459 1770 m 1094 272 l 492 272 l 397 0 l 10 0 l 563 1493 l 1022 1493 l 1575 0 l 1188 0 m 588 549 l 997 549 l 793 1143"},\u04D1:{ha:1382,o:"m 394 1597 l 537 1597 q 598 1490 548 1527 q 730 1453 647 1453 q 862 1490 813 1453 q 923 1597 912 1527 l 1066 1597 q 973 1376 1060 1453 q 730 1300 886 1300 q 487 1376 574 1300 q 394 1597 400 1453 m 674 504 q 506 466 562 504 q 449 354 449 428 q 494 248 449 286 q 621 209 540 209 q 791 282 722 209 q 860 463 860 354 l 860 504 m 1221 639 l 1221 0 l 860 0 l 860 166 q 698 18 788 64 q 479 -29 608 -29 q 196 72 305 -29 q 88 336 88 174 q 224 625 88 533 q 649 717 359 717 l 860 717 l 860 745 q 793 870 860 830 q 584 909 726 909 q 370 886 469 909 q 186 817 271 863 l 186 1090 q 417 1132 301 1118 q 649 1147 533 1147 q 1086 1028 952 1147 q 1221 639 1221 908"},\u04D2:{ha:1585,o:"m 1094 272 l 492 272 l 397 0 l 10 0 l 563 1493 l 1022 1493 l 1575 0 l 1188 0 m 588 549 l 997 549 l 793 1143 m 471 1899 l 706 1899 l 706 1653 l 471 1653 m 866 1899 l 1101 1899 l 1101 1653 l 866 1653"},\u04D3:{ha:1382,o:"m 674 504 q 506 466 562 504 q 449 354 449 428 q 494 248 449 286 q 621 209 540 209 q 791 282 722 209 q 860 463 860 354 l 860 504 m 1221 639 l 1221 0 l 860 0 l 860 166 q 698 18 788 64 q 479 -29 608 -29 q 196 72 305 -29 q 88 336 88 174 q 224 625 88 533 q 649 717 359 717 l 860 717 l 860 745 q 793 870 860 830 q 584 909 726 909 q 370 886 469 909 q 186 817 271 863 l 186 1090 q 417 1132 301 1118 q 649 1147 533 1147 q 1086 1028 952 1147 q 1221 639 1221 908 m 383 1585 l 618 1585 l 618 1339 l 383 1339 m 778 1585 l 1013 1585 l 1013 1339 l 778 1339"},\u04D4:{ha:2222,o:"m 891 1237 l 635 627 l 1012 627 l 1012 1237 m 625 1493 l 2050 1493 l 2050 1202 l 1397 1202 l 1397 924 l 2011 924 l 2011 633 l 1397 633 l 1397 291 l 2073 291 l 2073 0 l 1012 0 l 1012 350 l 518 350 l 371 0 l 0 0"},\u04D5:{ha:2146,o:"m 1679 682 q 1620 846 1679 784 q 1464 909 1560 909 q 1297 850 1361 909 q 1217 682 1233 792 m 674 504 q 506 466 562 504 q 449 354 449 428 q 494 248 449 286 q 621 209 540 209 q 791 282 722 209 q 860 463 860 354 l 860 504 m 186 1090 q 416 1132 305 1118 q 625 1147 528 1147 q 884 1108 775 1147 q 1063 991 992 1070 q 1242 1108 1140 1068 q 1466 1147 1344 1147 q 1890 988 1731 1147 q 2048 563 2048 829 l 2048 461 l 1210 461 q 1302 272 1224 335 q 1520 209 1379 209 q 1752 242 1633 209 q 1995 344 1870 276 l 1995 68 q 1740 -4 1868 20 q 1487 -29 1613 -29 q 1176 24 1308 -29 q 971 178 1043 78 q 758 21 870 71 q 508 -29 647 -29 q 201 70 314 -29 q 88 336 88 168 q 224 625 88 533 q 649 717 359 717 l 860 717 l 860 745 q 793 870 860 830 q 584 909 726 909 q 370 886 469 909 q 186 817 271 863"},\u04D6:{ha:1399,o:"m 356 1899 l 499 1899 q 568 1808 520 1838 q 692 1778 616 1778 q 816 1808 768 1778 q 885 1899 864 1838 l 1028 1899 q 926 1702 1012 1770 q 692 1635 840 1635 q 458 1702 544 1635 q 356 1899 372 1770 m 188 1493 l 1227 1493 l 1227 1202 l 573 1202 l 573 924 l 1188 924 l 1188 633 l 573 633 l 573 291 l 1249 291 l 1249 0 l 188 0"},\u04D7:{ha:1389,o:"m 393 1606 l 536 1606 q 596 1499 547 1536 q 729 1462 646 1462 q 862 1499 812 1462 q 922 1606 911 1536 l 1065 1606 q 972 1386 1059 1462 q 729 1309 885 1309 q 486 1386 573 1309 q 393 1606 399 1462 m 1290 563 l 1290 461 l 453 461 q 544 272 466 335 q 762 209 622 209 q 994 242 875 209 q 1237 344 1112 276 l 1237 68 q 983 -4 1110 20 q 729 -29 856 -29 q 256 126 425 -29 q 88 559 88 280 q 254 990 88 833 q 709 1147 419 1147 q 1132 988 973 1147 q 1290 563 1290 829 m 922 682 q 862 846 922 784 q 707 909 803 909 q 538 850 603 909 q 457 682 473 792"},\u04D8:{ha:1739,o:"m 1237 829 q 1115 1112 1237 986 q 760 1241 990 1241 q 512 1206 636 1241 q 264 1100 389 1171 l 264 1409 q 522 1492 385 1464 q 807 1520 658 1520 q 1415 1313 1193 1520 q 1637 745 1637 1106 q 1433 177 1637 383 q 869 -29 1229 -29 q 306 177 522 -29 q 104 829 104 369 m 1224 571 l 515 571 q 596 380 539 457 q 869 250 693 250 q 1143 380 1046 250 q 1224 571 1201 457"},\u04D9:{ha:1389,o:"m 88 555 l 88 657 l 925 657 q 834 846 912 783 q 616 909 756 909 q 384 876 503 909 q 141 774 266 842 l 141 1050 q 395 1122 268 1098 q 649 1147 522 1147 q 1122 992 953 1147 q 1290 559 1290 838 q 1124 128 1290 285 q 669 -29 959 -29 q 246 130 405 -29 q 88 555 88 289 m 456 436 q 516 272 456 334 q 671 209 575 209 q 840 268 775 209 q 921 436 905 326"},\u04DA:{ha:1739,o:"m 495 1899 l 730 1899 l 730 1653 l 495 1653 m 890 1899 l 1125 1899 l 1125 1653 l 890 1653 m 1237 829 q 1115 1112 1237 986 q 760 1241 990 1241 q 512 1206 636 1241 q 264 1100 389 1171 l 264 1409 q 522 1492 385 1464 q 807 1520 658 1520 q 1415 1313 1193 1520 q 1637 745 1637 1106 q 1433 177 1637 383 q 869 -29 1229 -29 q 306 177 522 -29 q 104 829 104 369 m 1224 571 l 515 571 q 596 380 539 457 q 869 250 693 250 q 1143 380 1046 250 q 1224 571 1201 457"},\u04DB:{ha:1389,o:"m 343 1585 l 578 1585 l 578 1339 l 343 1339 m 738 1585 l 973 1585 l 973 1339 l 738 1339 m 88 555 l 88 657 l 925 657 q 834 846 912 783 q 616 909 756 909 q 384 876 503 909 q 141 774 266 842 l 141 1050 q 395 1122 268 1098 q 649 1147 522 1147 q 1122 992 953 1147 q 1290 559 1290 838 q 1124 128 1290 285 q 669 -29 959 -29 q 246 130 405 -29 q 88 555 88 289 m 456 436 q 516 272 456 334 q 671 209 575 209 q 840 268 775 209 q 921 436 905 326"},\u04DC:{ha:2507,o:"m 937 1899 l 1172 1899 l 1172 1653 l 937 1653 m 1332 1899 l 1567 1899 l 1567 1653 l 1332 1653 m 30 0 l 641 895 l 95 1493 l 499 1493 l 1061 877 l 1061 1493 l 1446 1493 l 1446 877 l 2008 1493 l 2412 1493 l 1866 895 l 2477 0 l 2053 0 l 1624 629 l 1446 434 l 1446 0 l 1061 0 l 1061 434 l 883 629 l 454 0"},\u04DD:{ha:2038,o:"m 707 1585 l 942 1585 l 942 1339 l 707 1339 m 1102 1585 l 1337 1585 l 1337 1339 l 1102 1339 m 30 0 l 537 665 l 69 1120 l 461 1120 l 840 751 l 840 1120 l 1198 1120 l 1198 751 l 1577 1120 l 1969 1120 l 1501 665 l 2008 0 l 1638 0 l 1288 458 l 1198 371 l 1198 0 l 840 0 l 840 371 l 750 458 l 400 0"},\u04DE:{ha:1455,o:"m 370 1899 l 605 1899 l 605 1653 l 370 1653 m 765 1899 l 1000 1899 l 1000 1653 l 765 1653 m 1012 805 q 1242 670 1163 766 q 1320 424 1320 573 q 1150 86 1320 202 q 624 -29 980 -29 q 360 -10 477 -29 q 135 45 243 9 l 135 342 q 350 260 243 288 q 609 233 456 233 q 854 286 772 233 q 935 438 935 339 q 852 592 935 540 q 575 645 768 645 l 391 645 l 391 893 l 583 893 q 829 938 758 893 q 900 1077 900 984 q 831 1210 900 1163 q 626 1257 762 1257 q 361 1232 484 1257 q 169 1174 238 1208 l 169 1456 q 384 1500 236 1479 q 625 1520 531 1520 q 1118 1424 952 1520 q 1285 1137 1285 1329 q 1216 922 1285 1006 q 1012 805 1147 839"},\u04DF:{ha:1190,o:"m 241 1584 l 476 1584 l 476 1338 l 241 1338 m 636 1584 l 871 1584 l 871 1338 l 636 1338 m 288 698 l 452 698 q 652 730 599 698 q 706 806 706 762 q 470 909 706 909 q 151 840 273 909 l 151 1099 q 548 1147 333 1147 q 916 1076 800 1147 q 1032 853 1032 1004 q 813 604 1032 655 q 1060 318 1060 543 q 924 58 1060 145 q 497 -29 788 -29 q 100 27 280 -29 l 100 303 q 457 209 324 209 q 668 248 603 209 q 734 338 734 288 q 446 477 734 477 l 288 477"},\u04E0:{ha:1582,o:"m 784 195 q 1024 248 942 195 q 1105 400 1105 301 q 1022 554 1105 502 q 775 607 938 607 l 588 607 l 588 852 l 893 1202 l 148 1202 l 148 1493 l 1370 1493 l 1370 1243 l 985 809 q 1200 777 1118 798 q 1412 632 1326 744 q 1490 386 1490 529 q 1320 48 1490 164 q 787 -67 1150 -67 q 477 -37 632 -67 q 170 55 322 -6 l 170 345 q 481 233 326 271 q 784 195 635 195"},\u04E1:{ha:1312,o:"m 312 479 l 682 864 l 117 864 l 117 1120 l 1094 1120 l 1094 870 l 676 436 q 924 404 838 427 q 1136 258 1050 371 q 1214 13 1214 156 q 1044 -324 1214 -209 q 548 -440 874 -440 q 318 -422 433 -440 q 89 -366 202 -403 l 89 -69 q 304 -150 197 -123 q 513 -178 410 -178 q 748 -125 666 -178 q 829 27 829 -72 q 746 182 829 129 q 499 234 662 234 l 312 234"},\u04E2:{ha:1714,o:"m 509 1871 l 1139 1871 l 1139 1683 l 509 1683 m 1526 1493 l 1526 0 l 1161 0 l 1161 1024 l 618 0 l 188 0 l 188 1493 l 553 1493 l 553 469 l 1096 1493"},\u04E3:{ha:1435,o:"m 410 1562 l 1040 1562 l 1040 1374 l 410 1374 m 1263 1120 l 1263 0 l 905 0 l 905 596 l 544 0 l 172 0 l 172 1120 l 530 1120 l 530 524 l 891 1120"},\u04E4:{ha:1714,o:"m 509 1899 l 744 1899 l 744 1653 l 509 1653 m 904 1899 l 1139 1899 l 1139 1653 l 904 1653 m 1526 1493 l 1526 0 l 1161 0 l 1161 1024 l 618 0 l 188 0 l 188 1493 l 553 1493 l 553 469 l 1096 1493"},\u04E5:{ha:1435,o:"m 410 1585 l 645 1585 l 645 1339 l 410 1339 m 805 1585 l 1040 1585 l 1040 1339 l 805 1339 m 1263 1120 l 1263 0 l 905 0 l 905 596 l 544 0 l 172 0 l 172 1120 l 530 1120 l 530 524 l 891 1120"},\u04E6:{ha:1741,o:"m 870 1241 q 597 1111 694 1241 q 500 745 500 981 q 597 380 500 510 q 870 250 694 250 q 1144 380 1047 250 q 1241 745 1241 510 q 1144 1111 1241 981 q 870 1241 1047 1241 m 870 1520 q 1434 1314 1230 1520 q 1638 745 1638 1108 q 1434 177 1638 383 q 870 -29 1230 -29 q 306 177 511 -29 q 102 745 102 383 q 306 1314 102 1108 q 870 1520 511 1520 m 555 1899 l 790 1899 l 790 1653 l 555 1653 m 950 1899 l 1185 1899 l 1185 1653 l 950 1653"},\u04E7:{ha:1407,o:"m 705 891 q 524 806 586 891 q 461 559 461 720 q 524 312 461 398 q 705 227 586 227 q 884 312 822 227 q 946 559 946 398 q 884 806 946 720 q 705 891 822 891 m 705 1147 q 1156 991 994 1147 q 1319 559 1319 835 q 1156 127 1319 283 q 705 -29 994 -29 q 252 127 415 -29 q 88 559 88 283 q 252 991 88 835 q 705 1147 415 1147 m 387 1585 l 622 1585 l 622 1339 l 387 1339 m 782 1585 l 1017 1585 l 1017 1339 l 782 1339"},\u04E8:{ha:1741,o:"m 870 1520 q 1434 1314 1230 1520 q 1638 745 1638 1108 q 1434 177 1638 383 q 870 -29 1230 -29 q 306 177 511 -29 q 102 745 102 383 q 306 1314 102 1108 q 870 1520 511 1520 m 871 1241 q 597 1111 694 1241 q 516 920 540 1034 l 1225 920 q 1144 1111 1201 1034 q 871 1241 1047 1241 m 503 662 q 597 380 518 486 q 871 250 694 250 q 1144 380 1047 250 q 1238 662 1223 486"},\u04E9:{ha:1407,o:"m 705 1147 q 1156 991 994 1147 q 1319 559 1319 835 q 1156 127 1319 283 q 705 -29 994 -29 q 252 127 415 -29 q 88 559 88 283 q 252 991 88 835 q 705 1147 415 1147 m 702 891 q 523 806 585 891 q 472 680 487 756 l 935 680 q 883 806 920 756 q 702 891 821 891 m 942 486 l 465 486 q 523 312 476 377 q 702 227 585 227 q 883 312 821 227 q 942 486 931 377"},\u04EA:{ha:1741,o:"m 555 1899 l 790 1899 l 790 1653 l 555 1653 m 950 1899 l 1185 1899 l 1185 1653 l 950 1653 m 870 1520 q 1434 1314 1230 1520 q 1638 745 1638 1108 q 1434 177 1638 383 q 870 -29 1230 -29 q 306 177 511 -29 q 102 745 102 383 q 306 1314 102 1108 q 870 1520 511 1520 m 871 1241 q 597 1111 694 1241 q 516 920 540 1034 l 1225 920 q 1144 1111 1201 1034 q 871 1241 1047 1241 m 503 662 q 597 380 518 486 q 871 250 694 250 q 1144 380 1047 250 q 1238 662 1223 486"},\u04EB:{ha:1407,o:"m 390 1585 l 625 1585 l 625 1339 l 390 1339 m 785 1585 l 1020 1585 l 1020 1339 l 785 1339 m 705 1147 q 1156 991 994 1147 q 1319 559 1319 835 q 1156 127 1319 283 q 705 -29 994 -29 q 252 127 415 -29 q 88 559 88 283 q 252 991 88 835 q 705 1147 415 1147 m 702 891 q 523 806 585 891 q 472 680 487 756 l 935 680 q 883 806 920 756 q 702 891 821 891 m 942 486 l 465 486 q 523 312 476 377 q 702 227 585 227 q 883 312 821 227 q 942 486 931 377"},\u04EC:{ha:1503,o:"m 349 1899 l 584 1899 l 584 1653 l 349 1653 m 744 1899 l 979 1899 l 979 1653 l 744 1653 m 131 391 q 553 250 338 250 q 870 365 769 250 q 988 600 971 480 l 315 600 l 315 891 l 988 891 q 870 1126 971 1011 q 553 1241 769 1241 q 131 1100 338 1241 l 131 1409 q 592 1520 345 1520 q 1183 1312 965 1520 q 1401 746 1401 1103 q 1183 180 1401 388 q 592 -29 965 -29 q 131 82 345 -29"},\u04ED:{ha:1214,o:"m 273 1585 l 508 1585 l 508 1339 l 273 1339 m 668 1585 l 903 1585 l 903 1339 l 668 1339 m 268 663 l 742 663 q 658 814 729 738 q 433 891 586 891 q 137 793 280 891 l 137 1085 q 481 1147 307 1147 q 955 992 784 1147 q 1126 559 1126 836 q 955 126 1126 282 q 481 -29 784 -29 q 137 33 305 -29 l 137 326 q 426 227 266 227 q 656 302 581 227 q 744 462 731 377 l 268 462"},\u04EE:{ha:1579,o:"m 481 1871 l 1111 1871 l 1111 1683 l 481 1683 m 931 248 q 832 109 891 163 q 372 0 712 0 l 302 0 l 302 291 l 408 291 q 581 360 548 291 q 596 390 589 375 l 59 1493 l 461 1493 l 792 813 l 1114 1493 l 1518 1493"},\u04EF:{ha:1335,o:"m 346 1562 l 976 1562 l 976 1374 l 346 1374 m 25 1120 l 383 1120 l 684 360 l 940 1120 l 1298 1120 l 827 -106 q 662 -368 756 -293 q 412 -442 567 -442 l 205 -442 l 205 -207 l 317 -207 q 450 -178 408 -207 q 514 -74 491 -149 l 524 -43"},\u04F0:{ha:1579,o:"m 481 1899 l 716 1899 l 716 1653 l 481 1653 m 876 1899 l 1111 1899 l 1111 1653 l 876 1653 m 931 248 q 832 109 891 163 q 372 0 712 0 l 302 0 l 302 291 l 408 291 q 581 360 548 291 q 596 390 589 375 l 59 1493 l 461 1493 l 792 813 l 1114 1493 l 1518 1493"},\u04F1:{ha:1335,o:"m 346 1585 l 581 1585 l 581 1339 l 346 1339 m 741 1585 l 976 1585 l 976 1339 l 741 1339 m 25 1120 l 383 1120 l 684 360 l 940 1120 l 1298 1120 l 827 -106 q 662 -368 756 -293 q 412 -442 567 -442 l 205 -442 l 205 -207 l 317 -207 q 450 -178 408 -207 q 514 -74 491 -149 l 524 -43"},\u04F2:{ha:1579,o:"m 1017 1899 l 1300 1899 l 1015 1635 l 819 1635 m 642 1899 l 925 1899 l 640 1635 l 444 1635 m 931 248 q 832 109 891 163 q 372 0 712 0 l 302 0 l 302 291 l 408 291 q 581 360 548 291 q 596 390 589 375 l 59 1493 l 461 1493 l 792 813 l 1114 1493 l 1518 1493"},\u04F3:{ha:1335,o:"m 536 1638 l 753 1638 l 505 1262 l 342 1262 m 899 1638 l 1130 1638 l 858 1262 l 684 1262 m 25 1120 l 383 1120 l 684 360 l 940 1120 l 1298 1120 l 827 -106 q 662 -368 756 -293 q 412 -442 567 -442 l 205 -442 l 205 -207 l 317 -207 q 450 -178 408 -207 q 514 -74 491 -149 l 524 -43"},\u04F4:{ha:1655,o:"m 529 1899 l 764 1899 l 764 1653 l 529 1653 m 924 1899 l 1159 1899 l 1159 1653 l 924 1653 m 1082 0 l 1082 570 l 560 570 q 268 687 370 570 q 165 1035 165 804 l 165 1493 l 550 1493 l 550 1218 q 587 922 550 982 q 718 861 624 861 l 1082 861 l 1082 1493 l 1467 1493 l 1467 0"},\u04F5:{ha:1406,o:"m 357 1585 l 592 1585 l 592 1339 l 357 1339 m 752 1585 l 987 1585 l 987 1339 l 752 1339 m 816 0 l 816 433 l 448 433 q 215 522 298 433 q 132 784 132 610 l 132 1120 l 490 1120 l 490 921 q 519 698 490 743 q 624 654 548 654 l 816 654 l 816 1120 l 1174 1120 l 1174 0"},"\u04F6":{ha:1305,o:"m 573 291 q 957 291 573 291 l 957 -321 l 573 -321 l 573 0 l 188 0 l 188 1493 l 1249 1493 l 1249 1202 l 573 1202"},"\u04F7":{ha:1070,o:"m 530 221 l 889 221 l 889 -283 l 530 -283 l 530 0 l 172 0 l 172 1120 l 1021 1120 l 1021 899 l 530 899"},\u04F8:{ha:2122,o:"m 799 262 q 974 307 920 262 q 1032 449 1032 356 q 974 588 1032 540 q 799 633 921 633 l 573 633 l 573 262 m 1417 461 q 1271 117 1417 223 q 827 0 1110 0 l 188 0 l 188 1493 l 573 1493 l 573 924 l 827 924 q 1271 807 1110 924 q 1417 461 1417 701 m 1549 1493 l 1934 1493 l 1934 0 l 1549 0 m 725 1899 l 960 1899 l 960 1653 l 725 1653 m 1120 1899 l 1355 1899 l 1355 1653 l 1120 1653"},\u04F9:{ha:1852,o:"m 1328 1120 l 1686 1120 l 1686 0 l 1328 0 m 870 350 q 830 444 870 413 q 711 474 791 474 l 530 474 l 530 224 l 711 224 q 830 256 790 224 q 870 350 870 287 m 172 1120 l 530 1120 l 530 695 l 733 695 q 1082 612 960 695 q 1205 346 1205 528 q 1082 82 1205 164 q 733 0 960 0 l 172 0 m 615 1585 l 850 1585 l 850 1339 l 615 1339 m 1010 1585 l 1245 1585 l 1245 1339 l 1010 1339"},"\u04FA":{ha:1363,o:"m 1307 1202 l 631 1202 l 631 913 l 1077 913 l 1077 622 l 631 622 l 631 255 l 989 255 l 989 -1 q 883 -323 989 -208 q 568 -443 773 -443 l 391 -443 l 391 -208 l 453 -208 q 598 -155 558 -208 q 631 0 631 -111 l 246 0 l 246 622 l 58 622 l 58 913 l 246 913 l 246 1493 l 1307 1493"},"\u04FB":{ha:1112,o:"m 1063 899 l 572 899 l 572 670 l 912 670 l 912 449 l 572 449 l 572 253 l 931 253 l 931 -3 q 825 -325 931 -210 q 510 -445 715 -445 l 333 -445 l 333 -210 l 395 -210 q 540 -157 500 -210 q 573 -2 573 -113 l 572 0 l 214 0 l 214 449 l 42 449 l 42 670 l 214 670 l 214 1120 l 1063 1120"},"\u04FC":{ha:1579,o:"m 1537 0 q 939 -410 1464 -410 l 861 -410 l 861 -119 q 1139 0 1090 -119 l 1137 0 l 788 510 l 442 0 l 39 0 l 557 762 l 59 1493 l 461 1493 l 788 1012 l 1114 1493 l 1518 1493 l 1020 762"},"\u04FD":{ha:1321,o:"m 1270 0 q 1167 -320 1270 -205 q 849 -442 1058 -442 l 670 -442 l 670 -207 q 860 -173 817 -207 q 910 1 908 -134 l 659 354 l 410 0 l 31 0 l 455 573 l 51 1120 l 430 1120 l 659 788 l 891 1120 l 1270 1120 l 866 575 q 1254 54 925 495 q 1270 0 1270 32"},"\u04FE":{ha:1579,o:"m 476 881 l 59 1493 l 461 1493 l 788 1012 l 1114 1493 l 1518 1493 l 1101 881 l 1444 881 l 1444 621 l 1116 621 l 1538 0 l 1137 0 l 788 510 l 442 0 l 39 0 l 461 621 l 135 621 l 135 881"},"\u04FF":{ha:1321,o:"m 374 682 l 51 1120 l 430 1120 l 659 788 l 891 1120 l 1270 1120 l 945 682 l 1196 682 l 1196 461 l 950 461 l 1290 0 l 911 0 l 659 354 l 410 0 l 31 0 l 372 461 l 125 461 l 125 682"},"\u2013":{ha:1024,o:"m 110 690 l 914 690 l 914 432 l 110 432"},"\u2014":{ha:2048,o:"m 110 690 l 1938 690 l 1938 432 l 110 432"},"\u2212":{ha:1716,o:"m 217 760 l 1499 760 l 1499 524 l 217 524"},"\u2019":{ha:778,o:"m 229 1493 l 569 1493 l 569 1208 l 342 856 l 129 856 l 229 1208"},"\u2197":{ha:1716,o:"m 1375 1331 l 1474 1232 l 1474 676 l 1269 676 l 1269 956 l 449 136 l 279 306 l 1099 1126 l 819 1126 l 819 1331"}},familyName:"DejaVu Sans Bold",resolution:2048,boundingBox:{yMin:-483,yMax:1556},underlineThickness:90};var $t={desktop:9500,mobile:4200,min:1800,dpr:1.35,morph:1.35,turquoise:"#20E3CF",indigo:"#687DFF",spacing:3.8,pointSize:1.65,textPointSize:1.95,textBrightness:1.6,depth:.29,idle:.009,rotationSeconds:30,pointerRadius:128,pointerMax:6.4,pointerMultiplier:2,pointerResponse:7,returnResponse:4,projectionDistance:900},e8=new Ul(qf);function Sf(r,t,e,{spacing:n=$t.spacing,full:i=!1,align:s="left"}={}){let a=r.split(`
`).filter(Boolean),o=a.map(M=>new Nl(M,{font:e8,size:100,depth:100*$t.depth,curveSegments:5,bevelEnabled:!1})),l=o.map(M=>(M.computeBoundingBox(),M.boundingBox)),c=Math.max(...l.map(M=>M.max.x-M.min.x)),h=a.length*100-20,u=Math.min(t*.96/Math.max(c,1),e*.88/Math.max(h,1)),f=[],m=da(91),_=new L,g=new Map,p=0,d=0;if(o.forEach((M,v)=>{M.translate(-l[v].min.x,-(l[v].min.y+l[v].max.y)/2,-$t.depth*50),M.scale(u,u,u);let x=s==="left"?-t/2:-c*u/2;M.translate(x,(a.length-1-2*v)*50*u,0);let S=M.attributes.position,E=0;for(let R=0;R<S.count;R+=3){let U=S.getX(R+1)-S.getX(R),O=S.getY(R+1)-S.getY(R),V=S.getZ(R+1)-S.getZ(R),z=S.getX(R+2)-S.getX(R),B=S.getY(R+2)-S.getY(R),Y=S.getZ(R+2)-S.getZ(R);E+=.5*Math.hypot(O*Y-V*B,V*z-U*Y,U*B-O*z)}p+=E,d=$t.depth*100*u;let w=new Ol(new Xe(M)).setRandomGenerator(m).build(),C=Math.max(70,Math.min(6500,Math.round(E/(n*n)*.68))),y=0,b=n*.68;for(let R=0;R<C*7&&y<C;R++){w.sample(_);let U=Math.floor(_.x/b),O=Math.floor(_.y/b),V=Math.floor(_.z/b),z=!0;for(let B=-1;B<=1&&z;B++)for(let Y=-1;Y<=1&&z;Y++)for(let k=-1;k<=1&&z;k++){let at=g.get([U+B,O+Y,V+k].join(","));at&&Math.hypot(_.x-at[0],_.y-at[1],_.z-at[2])<b&&(z=!1)}if(z){let B=[_.x,_.y,_.z];g.set([U,O,V].join(","),B),f.push(...B),y++}}M.dispose()}),i){let M=1/0,v=-1/0;for(let S=0;S<f.length;S+=3)M=Math.min(M,f[S]),v=Math.max(v,f[S]);let x=(M+v)/2;for(let S=0;S<f.length;S+=3)f[S]-=x}return{positions:new Float32Array(f),depth:d,area:p}}var rs=Math.PI*2;function da(r=12){return()=>(r=Math.imul(r,1664525)+1013904223|0,(r>>>0)/4294967296)}function n8(r,t,e,n){let i=da(728),s=[],a=Math.min(e/2.5,n/1.85)*.9,o=(g,p)=>s.push({weight:g,fn:p}),l=(g,p,d=1)=>o(d*Math.hypot(...g.map((M,v)=>M-p[v])),()=>{let M=i();return g.map((v,x)=>v+(p[x]-v)*M)}),c=(g,p=1)=>o(p,()=>g(i()*rs)),h=(g,p,d,M,v,x,S)=>o(S,()=>{let E=i()*rs,w=i()*2-1,C=Math.sqrt(1-w*w);return[g+M*C*Math.cos(E),p+v*C*Math.sin(E),d+x*w]}),u=(g,p,d,M,v,x=1)=>c(S=>[g+M*Math.cos(S),p+v*Math.sin(S),d],x),f=(g,p,d,M,v,x)=>{for(let S of[-1,1])for(let E of[-1,1])l([g-M,p+S*v,d+E*x],[g+M,p+S*v,d+E*x]),l([g+S*M,p-v,d+E*x],[g+S*M,p+v,d+E*x]),l([g+S*M,p+E*v,d-x],[g+S*M,p+E*v,d+x])};if(r==="expert-cv"){for(let g of[-.11,.02,.15])for(let p of[-1,1])o(4,()=>{let d=i()*Math.PI;return[1.08*Math.cos(d),p*.53*Math.sin(d),g+.12*Math.sin(d)]});for(let g of[.12,.22,.31])u(0,0,g,.39,.39,3),u(0,0,g,.15,.15,1.3);o(12,()=>{let g=i()*rs,p=.16+.22*i();return[p*Math.cos(g),p*Math.sin(g),.31+.075*(1-p/.4)]}),h(0,0,-.04,.59,.53,.42,3);for(let g of[-1,1])for(let p of[-1,1])l([g*.91,p*.75,.04],[g*1.17,p*.75,.04]),l([g*1.17,p*.75,.04],[g*1.17,p*.51,.04])}else if(r==="expert-llm"){for(let g of[-1,1]){o(13,()=>{let p=i()*rs,d=i()*2-1,M=Math.sqrt(1-d*d),v=1+.09*Math.sin(12*p+9*d);return[g*(.43+.4*M*Math.cos(p)*v),.72*d,.52*M*Math.sin(p)*v]});for(let p=0;p<7;p++)c(d=>[g*(.43+.35*Math.cos(d)),.63*Math.sin(d)*Math.cos(p*.46),.48*Math.sin(d)*Math.sin(p*.46)+.06*Math.sin(5*d+p)],2)}for(let g=0;g<5;g++)l([-.18,g*.21-.42,.35],[.18,g*.21-.42,.35],1.2);l([-.13,-.65,0],[-.08,-.85,0],2),l([.13,-.65,0],[.08,-.85,0],2)}else if(r==="expert-rag"){for(let g of[-1,1]){let p=(d,M,v)=>[g*d,M+.18*Math.sin(Math.PI*d),v+.17*Math.sin(Math.PI*d)];for(let d=0;d<4;d++){let M=-.18+d*.09;for(let v of[-.58,.58])o(2,()=>p(i()*.98,v,M));for(let v of[0,.98])o(2,()=>p(v,i()*1.16-.58,M))}for(let d=0;d<7;d++)o(1.5,()=>p(.12+i()*.7,.39-d*.125,.16))}for(let g of[.36,.42,.48])u(.52,.14,g,.31,.31,2.1);l([.75,-.08,.43],[1.02,-.4,.43],4),l([.8,-.08,.5],[1.07,-.4,.5],3)}else if(r==="expert-agents"){h(0,0,0,.26,.26,.26,7);let g=[[-.86,.37,.11],[.87,.37,-.1],[-.61,-.56,-.3],[.61,-.56,.3],[0,.77,-.32]];for(let p of g)h(...p,.19,.19,.19,4),l([0,0,0],p,2.8),u(...p,.24,.24,.8);c(p=>[1.05*Math.cos(p),.71*Math.sin(p),.3*Math.sin(p)],3),c(p=>[.9*Math.cos(p),.74*Math.sin(p),-.46*Math.sin(p)],2)}else if(r==="expert-backend"){for(let g of[-.55,0,.55]){f(0,g,0,.9,.2,.37);for(let p=0;p<6;p++){let d=-.77+p*.18;l([d,g-.1,.39],[d,g+.1,.39],.8)}for(let p=0;p<3;p++)u(.45+p*.16,g,.39,.035,.035,.6);for(let p of[-.36,.36])l([-.82,g+.2,p],[.82,g+.2,p],.6)}for(let g of[-.75,.75])l([g,-.75,-.38],[g,.75,-.38],1.4)}let m=s.reduce((g,p)=>g+p.weight,0),_=new Float32Array(t*3);for(let g=0;g<t;g++){let p=i()*m,d=s[0];for(let v of s)if(d=v,(p-=v.weight)<=0)break;let M=d.fn();_.set(M.map(v=>(v+(i()-.5)*.021)*a),g*3)}return _}function sh(r,t,e,n,i=""){if(r.startsWith("expert-"))return n8(r,t,e,n);let s=da(),a=new Float32Array(t*3),o=Math.min(e,n)*.43,l=Array.from({length:48},(c,h)=>{let u=h*2.399963,f=1-2*(h+.5)/48,m=Math.sqrt(1-f*f);return[Math.cos(u)*m,Math.sin(u)*m,f]});for(let c=0;c<t;c++){let h,u,f,m=s()*rs,_=s()*rs,g=s(),p=s()*2-1;if(r==="network"||r==="agents"){let d=Math.floor(s()*l.length),M=l[d],v=l[(d+1+Math.floor(s()*4))%l.length],x=s(),S=g<.35;[h,u,f]=M.map((E,w)=>S?E+(s()-.5)*.11:E*(1-x)+v[w]*x)}else if(r==="layers"){let d=Math.floor(s()*6);h=(s()*2-1)*.92,u=(d-2.5)*.29+(s()-.5)*.035,f=(s()*2-1)*.65}else if(r==="cube"){let d=[p,s()*2-1,s()*2-1];d[Math.floor(s()*3)]=g>.5?1:-1,[h,u,f]=d.map(M=>M*.72)}else if(r==="scan")h=Math.cos(m)*(.65+.13*Math.cos(_)),f=Math.sin(m)*(.65+.13*Math.cos(_)),u=Math.sin(_)*.75;else{let d=Math.sqrt(1-p*p)*(.65+.35*g);h=Math.cos(m)*d,u=Math.sin(m)*d,f=p*(.65+.35*g),r==="core"&&(h*=1.08,f*=1.08)}a.set([h*o,u*o,f*o],c*3)}return a}var ye=document.documentElement,Af=matchMedia("(prefers-reduced-motion: reduce)"),Bl=document.querySelector(".motion-toggle"),ss=r=>document.querySelector(r),mr=r=>Array.from(document.querySelectorAll(r)),i8=mr(".tp-body h4, .tl-panel h4"),bf=["layers","core","cube","network"],r8=ss(".project-list");i8.forEach((r,t)=>{let e=document.createElement("button");e.innerHTML=r.innerHTML,e.dataset.project=t,e.setAttribute("aria-pressed",String(t===0));let n=document.createElement("div");n.className="project-entry",n.append(e),r8.append(n),e.addEventListener("click",()=>{mr(".project-list button").forEach(a=>a.setAttribute("aria-pressed",String(a===e))),ss("#project-stage").dataset.shape=bf[t%bf.length],kl()});let i=document.createElement("a");i.href="#"+r.closest(".tl-panel").id,i.innerHTML='<span lang="ru">\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435 \u2197</span><span lang="en">Details \u2197</span>',i.addEventListener("click",()=>{let a=document.querySelector('[aria-controls="'+r.closest(".tl-panel").id+'"]');a&&!a.matches("[aria-expanded=true]")&&a.click()}),n.append(i);let s=r.nextElementSibling;if(s){let a=document.createElement("p");a.className="project-summary",a.innerHTML=s.matches("ul")?s.firstElementChild.innerHTML:s.innerHTML,n.append(a)}});mr("[data-shape-select]").forEach(r=>r.onclick=()=>{mr("[data-shape-select]").forEach(t=>t.setAttribute("aria-pressed",String(t===r))),ss("#expertise-stage").dataset.shape=r.dataset.shapeSelect,ss(".expert-label").textContent=r.querySelector("strong").textContent,ss(".expert-detail").replaceChildren(...Array.from(r.querySelectorAll("span[lang]"),t=>t.cloneNode(!0))),kl()});var s8=ss(".stack-stage");for(let r of mr("#skills .tags li")){r.tabIndex=0;let t=()=>{s8.dataset.shape=["core","layers","agents","cube","scan"][r.textContent.length%5],kl()};r.addEventListener("pointerenter",t),r.addEventListener("focus",t)}var Cf="h1,.sh h2,.fact b,.st b,.aw-big b,.foot h2,.expert-label",Rf=[],Pf=new ft(-1e4,-1e4),ga=new ft(-1e4,-1e4),zl=new ft(-1e4,-1e4),Qe,Ie,ci,hh,as,ch=0,bn=0,pa=0,Tf=0,Rn=Af.matches,_a=!1,fr=innerWidth<720?.72:1,ah=0,Ef=0,dr=!0,oh="network",os=!1,ma=0,a8=rh.parseEase("sine.inOut"),xa=$t.projectionDistance,pr=(r,t,e)=>Math.max(t,Math.min(e,r)),o8=r=>r*r*r*(r*(r*6-15)+10),l8=`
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
}`,c8="uniform vec3 uColor,uIndigo;uniform float uBrightness;varying float vSeed,vDepth,vAlpha;void main(){float d=length(gl_PointCoord-.5);float a=1.-smoothstep(.20,.50,d);float depth=clamp(.65+vDepth*.004,.40,1.);vec3 c=mix(uColor,uIndigo,smoothstep(.70,.99,vSeed)*.75);gl_FragColor=vec4(c,a*vAlpha*min(1.,depth*(.72+vSeed*.28)*uBrightness));}";function kl(){dr=!0,ls()}function h8(r){return r.matches("h1")?[...r.querySelectorAll('span[lang="'+ye.lang+'"] .ln')].map(t=>t.innerText).join(`
`):r.innerText.trim().replace(/\s+/g," ")}function u8(r){let t=r.e,e=t.getBoundingClientRect();if(!r.isText||t.matches("h1,.aw-big b,.expert-label"))return e;if(dr||!r.measure||Math.abs(r.measure.boxWidth-e.width)>1){let n=document.createRange();n.selectNodeContents(t);let i=[...n.getClientRects()].filter(o=>o.width>0&&o.height>0),s=i.length?Math.min(...i.map(o=>o.left)):e.left,a=i.length?Math.max(...i.map(o=>o.right)):e.right;r.measure={offset:s-e.left,width:Math.min(e.width,a-s),boxWidth:e.width}}return{left:e.left+r.measure.offset,top:e.top,width:r.measure.width,height:e.height,bottom:e.bottom}}function f8(r){let t=r.matches(Cf),e=r.id==="expertise-stage",n=r.matches(".aw-big b"),i={e:r,isText:t,expert:e,full:n,kind:"",label:"",w:0,h:0,start:0,depth:0,visible:!1,anchor:new ft,t:1,rotation:0,capacity:0};return Qe&&(i.g=new xn,i.material=new ln({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uMorph:{value:1},uTime:{value:0},uDpr:{value:1},uAngle:{value:0},uTilt:{value:0},uIdle:{value:1},uPoint:{value:i.isText?$t.textPointSize:i.expert?2.4:$t.pointSize},uBrightness:{value:i.isText||i.expert?$t.textBrightness:1},uD:{value:xa},uRadius:{value:$t.pointerRadius},uForce:{value:$t.pointerMax},uAnchor:{value:i.anchor},uPointer:{value:ga},uTrail:{value:zl},uColor:{value:new Zt($t.turquoise)},uIndigo:{value:new Zt($t.indigo)}},vertexShader:l8,fragmentShader:c8}),i.obj=new Is(i.g,i.material),i.obj.frustumCulled=!1,i.obj.visible=!1,hh.add(i.obj)),i}function d8(r,t){let e=Math.max(t,r.capacity);if(e===r.capacity)return;let n=r.capacity;for(let s of["from","to","alpha","nextAlpha","seed"]){let a=s==="from"||s==="to"?3:1,o=new Float32Array(e*a);r[s]&&o.set(r[s]),r[s]=o}let i=da(127);for(let s=0;s<e;s++){let a=i();s>=n&&(r.seed[s]=a)}if(r.capacity=e,Qe){for(let[s,a,o]of[["position","from",3],["aTarget","to",3],["aAlpha","alpha",1],["aNextAlpha","nextAlpha",1],["aSeed","seed",1]])r.g.setAttribute(s,new We(r[a],o));r.g.setDrawRange(0,e)}}function wf(r){let t=Array.from({length:r.length/3},(n,i)=>i);t.sort((n,i)=>{let s=n*3,a=i*3;return Math.floor(r[s]/12)-Math.floor(r[a]/12)||Math.floor(r[s+1]/12)-Math.floor(r[a+1]/12)||r[s+2]-r[a+2]});let e=new Float32Array(r.length);return t.forEach((n,i)=>e.set(r.subarray(n*3,n*3+3),i*3)),e}function p8(r,t,e,n){let i=Math.min(t.height,120),s,a=0,o=(r.full?3.5:Math.max(2.4,Math.min(4.5,i*.036)))/Math.sqrt(fr);if(r.isText){let u=Sf(n,t.width,t.height,{spacing:o,full:r.full,align:r.full||r.e.matches(".expert-label")?"center":"left"});s=u.positions,a=u.depth}else{let u=Math.round(pr(t.width*t.height/(r.expert?85:145),r.expert?1400:420,innerWidth<720?r.expert?2200:1450:r.expert?4400:2700)*fr);s=sh(e,u,t.width,t.height);let f=1/0,m=-1/0;for(let _=2;_<s.length;_+=3)f=Math.min(f,s[_]),m=Math.max(m,s[_]);a=m-f}s=wf(s);let l=s.length/3,c=r.capacity;if(c)for(let u=0;u<c;u++){let f=r.seed[u],m=pr((r.t-f*.12)/.88,0,1),_=m*m*(3-2*m),g=u*3;for(let p=0;p<3;p++)r.from[g+p]+=(r.to[g+p]-r.from[g+p])*_;r.alpha[u]+=(r.nextAlpha[u]-r.alpha[u])*_}d8(r,l);let h=!c&&!r.isText&&oh!==e?wf(sh(oh,l,t.width,t.height)):null;for(let u=0;u<r.capacity;u++){let f=u*3,m=Math.min(l-1,u)*3;if(u>=c){let _=h||s;r.from.set(_.subarray(m,m+3),f),r.alpha[u]=0}r.to.set(s.subarray(m,m+3),f),r.nextAlpha[u]=u<l?1:0}if(r.isText||(oh=e),r.w=t.width,r.h=t.height,r.kind=e,r.label=n,r.depth=a,r.n=l,r.start=bn,r.t=0,Qe)for(let u of["position","aTarget","aAlpha","aNextAlpha"]){let f=r.g.getAttribute(u);f.array.set(r[{position:"from",aTarget:"to",aAlpha:"alpha",aNextAlpha:"nextAlpha"}[u]]),f.needsUpdate=!0}r.e.dataset.particleDepth=a.toFixed(1),r.e.dataset.particleCount=String(l)}function m8(){if(!Ie){try{Qe=new gl({alpha:!0,antialias:!1,powerPreference:"high-performance"}),Ie=Qe.domElement,hh=new Rs,as=new Ue(45,1,.1,3e3),as.position.z=xa,ye.dataset.engine="webgl",ye.dataset.pointerRadius=String($t.pointerRadius),Ie.addEventListener("webglcontextlost",r=>{r.preventDefault(),_a=!0,ye.dataset.motion="fallback",Ie.style.display="none"}),Ie.addEventListener("webglcontextrestored",()=>{_a=!1,Ie.style.display="",ye.dataset.motion=Rn?"paused":"loading",ls()})}catch{Qe=null,Ie=document.createElement("canvas"),ci=Ie.getContext("2d"),fr*=.72,ye.dataset.engine="canvas",ye.dataset.pointerRadius=String($t.pointerRadius)}if(!Qe&&!ci){ye.dataset.motion="fallback";return}Ie.className="particle-overlay",Ie.setAttribute("aria-hidden","true"),document.body.append(Ie);for(let r of mr(Cf+",.morph-stage,.neural-stage"))Rf.push(f8(r));If(),Bl.hidden=!1,Bl.onclick=()=>{Rn=!Rn,lh()},Af.addEventListener("change",r=>{Rn=r.matches,lh()}),lh()}}function If(){if(!Ie)return;let r=Math.min(devicePixelRatio,$t.dpr);Qe?(Qe.setPixelRatio(r),Qe.setSize(innerWidth,innerHeight),as.fov=2*Math.atan(innerHeight/(2*xa))*180/Math.PI,as.aspect=innerWidth/innerHeight,as.updateProjectionMatrix()):(Ie.width=innerWidth*r,Ie.height=innerHeight*r,ci.setTransform(r,0,0,r,0,0)),dr=!0,ls()}function lh(){ye.dataset.motion=Rn?"paused":"loading",Bl.setAttribute("aria-pressed",String(Rn)),Bl.innerHTML=Rn?"<span lang=ru>\u0417\u0430\u043F\u0443\u0441\u043A</span><span lang=en>Play</span>":"<span lang=ru>\u041F\u0430\u0443\u0437\u0430</span><span lang=en>Pause</span>",Ie.style.display=Rn?"none":"",Rn&&mr(".particle-ready").forEach(r=>r.classList.remove("particle-ready")),pa=0,ls()}function g8(r,t,e,n){let i=Math.cos(t),s=Math.sin(t),a=Math.cos(e),o=Math.sin(e),l=r.anchor.x,c=r.anchor.y;for(let h=0;h<r.capacity;h++){let u=r.seed[h],f=pr((r.t-u*.12)/.88,0,1),m=f*f*(3-2*f),_=r.alpha[h]+(r.nextAlpha[h]-r.alpha[h])*m;if(_<.015)continue;let g=h*3,p=u*71.3,d=.55+u*.75,M=r.from[g]+(r.to[g]-r.from[g])*m+n*Math.sin(bn*d+p),v=r.from[g+1]+(r.to[g+1]-r.from[g+1])*m+n*Math.sin(bn*d*.83+p*1.3),x=r.from[g+2]+(r.to[g+2]-r.from[g+2])*m+n*Math.cos(bn*d*.69+p*2.7),S=M*i-x*s,E=M*s+x*i,w=v*a-E*o;x=v*o+E*a;let C=xa/(xa-x);M=S*C+l,v=w*C+c;let y=0,b=0;for(let U of[ga,zl]){let O=M-U.x,V=v-U.y,z=Math.hypot(O,V),B=1-o8(pr(z/$t.pointerRadius,0,1));z>.01&&(y+=O/z*B*$t.pointerMax*.5*ma,b+=V/z*B*$t.pointerMax*.5*ma)}ci.globalAlpha=_*Math.min(1,pr(.65+x*.004,.4,1)*(.72+u*.28)*(r.isText||r.expert?$t.textBrightness:1)),ci.fillStyle=ye.dataset.theme==="light"?"#007e76":u>.85?$t.indigo:$t.turquoise;let R=(r.isText?$t.textPointSize:r.expert?2.4:$t.pointSize)*(.76+u*.55)*C;ci.fillRect(innerWidth/2+M+y-R/2,innerHeight/2-v-b-R/2,R,R)}ci.globalAlpha=1}function _8(r){if(ch=0,Rn||_a||document.hidden)return;let t=pa?Math.min((r-pa)/1e3,.1):1/60;pa=r,bn+=t,t>.034&&ah++,++Ef>=180&&(ah>125&&fr>.49&&(fr*=.83,dr=!0),Ef=ah=0);let e=1-Math.exp(-t*$t.pointerResponse);ga.lerp(Pf,e),zl.lerp(ga,1-Math.exp(-t*$t.returnResponse)),ma+=(Number(os)-ma)*(1-Math.exp(-t*$t.returnResponse)),ci&&ci.clearRect(0,0,innerWidth,innerHeight);let n=0,i=null,s=1/0;for(let a of Rf){let o=u8(a),l=o.width>1&&o.height>1&&o.bottom>45&&o.top<innerHeight+40;if(a.visible=l,a.obj&&(a.obj.visible=l),!l)continue;let c=a.isText?"text":a.e.dataset.shape||"network",h=a.isText?dr||!a.label?h8(a.e):a.label:"";(!a.capacity||a.kind!==c||a.label!==h||Math.abs(a.w-o.width)>8||Math.abs(a.h-o.height)>8||dr&&a.quality!==fr)&&(p8(a,o,c,h),a.quality=fr),a.anchor.set(o.left+o.width/2-innerWidth/2,innerHeight/2-o.top-o.height/2),a.t=a8(pr((bn-a.start)/$t.morph,0,1));let u=a.full?bn*2*Math.PI/$t.rotationSeconds:a.isText?.19*Math.sin(bn*.34):a.expert?.3*Math.sin(bn*.38):bn*2*Math.PI/$t.rotationSeconds,f=(a.full?.12:a.isText?.045:.13)*Math.sin(bn*.23),m=pr(Math.min(o.width,o.height)*$t.idle,.45,2.4);if((Tf%8===0||!a.e.dataset.particleAngle)&&(a.e.dataset.particleAngle=u.toFixed(3)),Qe){let g=a.material.uniforms;g.uMorph.value=a.t,g.uTime.value=bn,g.uDpr.value=Qe.getPixelRatio(),g.uAngle.value=u,g.uTilt.value=f,g.uIdle.value=m,g.uForce.value=ma*Math.min($t.pointerMax,$t.pointerMultiplier*Math.max(1,Math.min(o.width,o.height)*.025)),g.uColor.value.set(ye.dataset.theme==="light"?"#007e76":$t.turquoise).convertLinearToSRGB(),g.uIndigo.value.set($t.indigo).convertLinearToSRGB()}else g8(a,u,f,m);a.e.classList.add("particle-ready"),n+=a.n;let _=Math.abs(o.top+o.height/2-innerHeight*.43)-(a.isText?0:150);_<s&&(s=_,i=a)}dr=!1,Qe&&Qe.render(hh,as),ye.dataset.motion==="loading"?(ye.dataset.motion="ready",clearTimeout(window.particleBootTimeout)):ye.dataset.motion==="ready"&&(ye.dataset.motion="running"),ye.dataset.particleCount=String(n),ye.dataset.shape=scrollY<100?"text":i?.kind||"none",ye.dataset.scene=scrollY<100?"top":i?.e.closest("section,footer")?.id||"top",ye.dataset.frames=String(++Tf),ls()}function ls(){Ie&&!ch&&!Rn&&!_a&&!document.hidden&&(ch=requestAnimationFrame(r=>{try{_8(r)}catch(t){console.error("Particle renderer failed",t),ye.dataset.motion="fallback",Ie.style.display="none",_a=!0}}))}addEventListener("pointermove",r=>{let t=r.clientX-innerWidth/2,e=innerHeight/2-r.clientY;os||(ga.set(t,e),zl.set(t,e)),os=!0,Pf.set(t,e)},{passive:!0});document.documentElement.addEventListener("pointerleave",()=>{os=!1});addEventListener("pointercancel",()=>{os=!1});addEventListener("blur",()=>{os=!1});addEventListener("resize",If,{passive:!0});document.addEventListener("visibilitychange",()=>{pa=0,ls()});new MutationObserver(kl).observe(ye,{attributes:!0,attributeFilter:["lang","data-theme"]});document.fonts.ready.then(()=>{try{m8()}catch(r){console.error(r),ye.dataset.motion="fallback"}});})();
