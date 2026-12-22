(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _l="160",yf=0,Jl=1,Mf=2,Qh=1,tu=2,Yn=3,ni=0,hn=1,nn=2,ti=0,Es=1,Lo=2,Zl=3,Kl=4,bf=5,Oi=100,Sf=101,wf=102,Ql=103,tc=104,Ef=200,Tf=201,Af=202,Cf=203,ja=204,Ja=205,Rf=206,Pf=207,Lf=208,Df=209,Uf=210,If=211,Nf=212,zf=213,Of=214,Ff=0,kf=1,Bf=2,Do=3,Hf=4,Gf=5,Vf=6,Wf=7,eu=0,Xf=1,qf=2,pi=0,nu=1,iu=2,su=3,yl=4,$f=5,ru=6,ou=300,Cs=301,Rs=302,Za=303,Ka=304,Yo=306,Uo=1e3,Pn=1001,Qa=1002,ln=1003,ec=1004,aa=1005,bn=1006,Yf=1007,_r=1008,mi=1009,jf=1010,Jf=1011,Ml=1012,au=1013,fi=1014,di=1015,Nn=1016,lu=1017,cu=1018,Bi=1020,Zf=1021,Ln=1023,Kf=1024,Qf=1025,Hi=1026,Ps=1027,td=1028,hu=1029,ed=1030,uu=1031,fu=1033,la=33776,ca=33777,ha=33778,ua=33779,nc=35840,ic=35841,sc=35842,rc=35843,du=36196,oc=37492,ac=37496,lc=37808,cc=37809,hc=37810,uc=37811,fc=37812,dc=37813,pc=37814,mc=37815,gc=37816,vc=37817,xc=37818,_c=37819,yc=37820,Mc=37821,fa=36492,bc=36494,Sc=36495,nd=36283,wc=36284,Ec=36285,Tc=36286,pu=3e3,Gi=3001,id=3200,sd=3201,mu=0,rd=1,Sn="",ze="srgb",ii="srgb-linear",bl="display-p3",jo="display-p3-linear",Io="linear",Se="srgb",No="rec709",zo="p3",Ki=7680,Ac=519,od=512,ad=513,ld=514,gu=515,cd=516,hd=517,ud=518,fd=519,tl=35044,Cc="300 es",el=1035,Kn=2e3,Oo=2001;class Hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],To=Math.PI/180,nl=180/Math.PI;function ei(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[s&255]+tn[s>>8&255]+tn[s>>16&255]+tn[s>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function Je(s,t,e){return Math.max(t,Math.min(e,s))}function dd(s,t){return(s%t+t)%t}function da(s,t,e){return(1-e)*s+e*t}function Rc(s){return(s&s-1)===0&&s!==0}function il(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Jn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ce{constructor(t,e,n,i,r,o,a,l,c){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=i[0],m=i[3],f=i[6],_=i[1],x=i[4],b=i[7],L=i[2],T=i[5],C=i[8];return r[0]=o*v+a*_+l*L,r[3]=o*m+a*x+l*T,r[6]=o*f+a*b+l*C,r[1]=c*v+h*_+u*L,r[4]=c*m+h*x+u*T,r[7]=c*f+h*b+u*C,r[2]=d*v+p*_+g*L,r[5]=d*m+p*x+g*T,r[8]=d*f+p*b+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pa.makeScale(t,e)),this}rotate(t){return this.premultiply(pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const pa=new ce;function vu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Fo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pd(){const s=Fo("canvas");return s.style.display="block",s}const Pc={};function fr(s){s in Pc||(Pc[s]=!0,console.warn(s))}const Lc=new ce().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Dc=new ce().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Fr={[ii]:{transfer:Io,primaries:No,toReference:s=>s,fromReference:s=>s},[ze]:{transfer:Se,primaries:No,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[jo]:{transfer:Io,primaries:zo,toReference:s=>s.applyMatrix3(Dc),fromReference:s=>s.applyMatrix3(Lc)},[bl]:{transfer:Se,primaries:zo,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Dc),fromReference:s=>s.applyMatrix3(Lc).convertLinearToSRGB()}},md=new Set([ii,jo]),ve={enabled:!0,_workingColorSpace:ii,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!md.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=Fr[t].toReference,i=Fr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Fr[s].primaries},getTransfer:function(s){return s===Sn?Io:Fr[s].transfer}};function Ts(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ma(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Qi;class xu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Qi===void 0&&(Qi=Fo("canvas")),Qi.width=t.width,Qi.height=t.height;const n=Qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ts(e[n]/255)*255):e[n]=Ts(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gd=0;class _u{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=ei(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ga(i[o].image)):r.push(ga(i[o]))}else r=ga(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ga(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vd=0;class un extends Hs{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,n=Pn,i=Pn,r=bn,o=_r,a=Ln,l=mi,c=un.DEFAULT_ANISOTROPY,h=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=ei(),this.name="",this.source=new _u(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(fr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Gi?ze:Sn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Uo:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Uo:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return fr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ze?Gi:pu}set encoding(t){fr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Gi?ze:Sn}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=ou;un.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,n=0,i=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,b=(p+1)/2,L=(f+1)/2,T=(h+d)/4,C=(u+v)/4,I=(g+m)/4;return x>b&&x>L?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=T/n,r=C/n):b>L?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=T/i,r=I/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=C/r,i=I/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xd extends Hs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const i={width:t,height:e,depth:1};n.encoding!==void 0&&(fr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Gi?ze:Sn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new un(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new _u(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends xd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yu extends un{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _d extends un{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-a;const f=l*d+c*p+h*g+u*v,_=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const L=Math.sqrt(x),T=Math.atan2(L,f*_);m=Math.sin(m*T)/L,a=Math.sin(a*T)/L}const b=a*_;if(l=l*m+d*b,c=c*m+p*b,h=h*m+g*b,u=u*m+v*b,m===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-a*p,t[e+2]=c*g+h*p+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,n=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return va.copy(this).projectOnVector(t),this.sub(va)}reflect(t){return this.sub(va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const va=new z,Uc=new Gs;class Yi{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(t.matrixWorld),this.union(kr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),Br.subVectors(this.max,$s),ts.subVectors(t.a,$s),es.subVectors(t.b,$s),ns.subVectors(t.c,$s),ri.subVectors(es,ts),oi.subVectors(ns,es),Ti.subVectors(ts,ns);let e=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Ti.z,Ti.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Ti.z,0,-Ti.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Ti.y,Ti.x,0];return!xa(e,ts,es,ns,Br)||(e=[1,0,0,0,1,0,0,0,1],!xa(e,ts,es,ns,Br))?!1:(Hr.crossVectors(ri,oi),e=[Hr.x,Hr.y,Hr.z],xa(e,ts,es,ns,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new z,new z,new z,new z,new z,new z,new z,new z],Tn=new z,kr=new Yi,ts=new z,es=new z,ns=new z,ri=new z,oi=new z,Ti=new z,$s=new z,Br=new z,Hr=new z,Ai=new z;function xa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ai.fromArray(s,r);const a=i.x*Math.abs(Ai.x)+i.y*Math.abs(Ai.y)+i.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const yd=new Yi,Ys=new z,_a=new z;class ji{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);const e=Ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(_a)),this.expandByPoint(Ys.copy(t.center).sub(_a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new z,ya=new z,Gr=new z,ai=new z,Ma=new z,Vr=new z,ba=new z;class Jo{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ya.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(ya);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Gr),a=ai.dot(this.direction),l=-ai.dot(Gr),c=ai.lengthSq(),h=Math.abs(1-o*o);let u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ya).addScaledVector(Gr,d),p}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,r){Ma.subVectors(e,t),Vr.subVectors(n,t),ba.crossVectors(Ma,Vr);let o=this.direction.dot(ba),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ai.subVectors(this.origin,t);const l=a*this.direction.dot(Vr.crossVectors(ai,Vr));if(l<0)return null;const c=a*this.direction.dot(Ma.cross(ai));if(c<0||l+c>o)return null;const h=-a*ai.dot(ba);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,i,r,o,a,l,c,h,u,d,p,g,v,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,p,g,v,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),o=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Md,t,bd)}lookAt(t,e,n){const i=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),li.crossVectors(n,fn),li.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),li.crossVectors(n,fn)),li.normalize(),Wr.crossVectors(fn,li),i[0]=li.x,i[4]=Wr.x,i[8]=fn.x,i[1]=li.y,i[5]=Wr.y,i[9]=fn.y,i[2]=li.z,i[6]=Wr.z,i[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],_=n[3],x=n[7],b=n[11],L=n[15],T=i[0],C=i[4],I=i[8],y=i[12],w=i[1],X=i[5],F=i[9],K=i[13],U=i[2],O=i[6],q=i[10],mt=i[14],ft=i[3],_t=i[7],ht=i[11],vt=i[15];return r[0]=o*T+a*w+l*U+c*ft,r[4]=o*C+a*X+l*O+c*_t,r[8]=o*I+a*F+l*q+c*ht,r[12]=o*y+a*K+l*mt+c*vt,r[1]=h*T+u*w+d*U+p*ft,r[5]=h*C+u*X+d*O+p*_t,r[9]=h*I+u*F+d*q+p*ht,r[13]=h*y+u*K+d*mt+p*vt,r[2]=g*T+v*w+m*U+f*ft,r[6]=g*C+v*X+m*O+f*_t,r[10]=g*I+v*F+m*q+f*ht,r[14]=g*y+v*K+m*mt+f*vt,r[3]=_*T+x*w+b*U+L*ft,r[7]=_*C+x*X+b*O+L*_t,r[11]=_*I+x*F+b*q+L*ht,r[15]=_*y+x*K+b*mt+L*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*p-n*l*p)+v*(+e*l*p-e*c*d+r*o*d-i*o*p+i*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],_=u*m*c-v*d*c+v*l*p-a*m*p-u*l*f+a*d*f,x=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,b=h*v*c-g*u*c+g*a*p-o*v*p-h*a*f+o*u*f,L=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,T=e*_+n*x+i*b+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=_*C,t[1]=(v*d*r-u*m*r-v*i*p+n*m*p+u*i*f-n*d*f)*C,t[2]=(a*m*r-v*l*r+v*i*c-n*m*c-a*i*f+n*l*f)*C,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*p-n*l*p)*C,t[4]=x*C,t[5]=(h*m*r-g*d*r+g*i*p-e*m*p-h*i*f+e*d*f)*C,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*f-e*l*f)*C,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*p+e*l*p)*C,t[8]=b*C,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*f-e*u*f)*C,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*f+e*a*f)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*C,t[12]=L*C,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*m+e*u*m)*C,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*m-e*a*m)*C,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,v=o*h,m=o*u,f=a*u,_=l*c,x=l*h,b=l*u,L=n.x,T=n.y,C=n.z;return i[0]=(1-(v+f))*L,i[1]=(p+b)*L,i[2]=(g-x)*L,i[3]=0,i[4]=(p-b)*T,i[5]=(1-(d+f))*T,i[6]=(m+_)*T,i[7]=0,i[8]=(g+x)*C,i[9]=(m-_)*C,i[10]=(1-(d+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=is.set(i[0],i[1],i[2]).length();const o=is.set(i[4],i[5],i[6]).length(),a=is.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],An.copy(this);const c=1/r,h=1/o,u=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Kn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let p,g;if(a===Kn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Oo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Kn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*c,p=(n+i)*h;let g,v;if(a===Kn)g=(o+r)*u,v=-2*u;else if(a===Oo)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const is=new z,An=new fe,Md=new z(0,0,0),bd=new z(1,1,1),li=new z,Wr=new z,fn=new z,Ic=new fe,Nc=new Gs;class Pr{constructor(t=0,e=0,n=0,i=Pr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ic.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ic,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pr.DEFAULT_ORDER="XYZ";class Sl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Sd=0;const zc=new z,ss=new Gs,Hn=new fe,Xr=new z,js=new z,wd=new z,Ed=new Gs,Oc=new z(1,0,0),Fc=new z(0,1,0),kc=new z(0,0,1),Td={type:"added"},Ad={type:"removed"};class He extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new z,e=new Pr,n=new Gs,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new ce}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(Oc,t)}rotateY(t){return this.rotateOnAxis(Fc,t)}rotateZ(t){return this.rotateOnAxis(kc,t)}translateOnAxis(t,e){return zc.copy(t).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oc,t)}translateY(t){return this.translateOnAxis(Fc,t)}translateZ(t){return this.translateOnAxis(kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xr.copy(t):Xr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(js,Xr,this.up):Hn.lookAt(Xr,js,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),ss.setFromRotationMatrix(Hn),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Td)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ad)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}He.DEFAULT_UP=new z(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new z,Gn=new z,Sa=new z,Vn=new z,rs=new z,os=new z,Bc=new z,wa=new z,Ea=new z,Ta=new z;let qr=!1;class mn{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Cn.subVectors(t,e),i.cross(Cn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Cn.subVectors(i,e),Gn.subVectors(n,e),Sa.subVectors(t,e);const o=Cn.dot(Cn),a=Cn.dot(Gn),l=Cn.dot(Sa),c=Gn.dot(Gn),h=Gn.dot(Sa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getUV(t,e,n,i,r,o,a,l){return qr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qr=!0),this.getInterpolation(t,e,n,i,r,o,a,l)}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static isFrontFacing(t,e,n,i){return Cn.subVectors(n,e),Gn.subVectors(t,e),Cn.cross(Gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),Cn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return qr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qr=!0),mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;rs.subVectors(i,n),os.subVectors(r,n),wa.subVectors(t,n);const l=rs.dot(wa),c=os.dot(wa);if(l<=0&&c<=0)return e.copy(n);Ea.subVectors(t,i);const h=rs.dot(Ea),u=os.dot(Ea);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(rs,o);Ta.subVectors(t,r);const p=rs.dot(Ta),g=os.dot(Ta);if(g>=0&&p<=g)return e.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(os,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Bc.subVectors(r,i),a=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(Bc,a);const f=1/(m+v+d);return o=v*f,a=d*f,e.copy(n).addScaledVector(rs,o).addScaledVector(os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},$r={h:0,s:0,l:0};function Aa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ve.workingColorSpace){if(t=dd(t,1),e=Je(e,0,1),n=Je(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Aa(o,r,t+1/3),this.g=Aa(o,r,t),this.b=Aa(o,r,t-1/3)}return ve.toWorkingColorSpace(this,i),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=ma(t.r),this.g=ma(t.g),this.b=ma(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ve.fromWorkingColorSpace(en.copy(this),t),Math.round(Je(en.r*255,0,255))*65536+Math.round(Je(en.g*255,0,255))*256+Math.round(Je(en.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(en.copy(this),e);const n=en.r,i=en.g,r=en.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=ze){ve.fromWorkingColorSpace(en.copy(this),t);const e=en.r,n=en.g,i=en.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL($r);const n=da(ci.h,$r.h,e),i=da(ci.s,$r.s,e),r=da(ci.l,$r.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new $t;$t.NAMES=Mu;let Cd=0;class bi extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Es,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Ja,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Do&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class zn extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new z,Yr=new Ct;class Ce{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tl&&(t.usage=this.usage),t}}class bu extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Su extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Rd=0;const _n=new fe,Ca=new He,as=new z,dn=new Yi,Js=new Yi,$e=new z;class Te extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vu(t)?Su:bu)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Ca.lookAt(t),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ae(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(dn.min,Js.min),dn.expandByPoint($e),$e.addVectors(dn.max,Js.max),dn.expandByPoint($e)):(dn.expandByPoint(Js.min),dn.expandByPoint(Js.max))}dn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(as.fromBufferAttribute(t,c),$e.add(as)),i=Math.max(i,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,i=e.position.array,r=e.normal.array,o=e.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<a;w++)c[w]=new z,h[w]=new z;const u=new z,d=new z,p=new z,g=new Ct,v=new Ct,m=new Ct,f=new z,_=new z;function x(w,X,F){u.fromArray(i,w*3),d.fromArray(i,X*3),p.fromArray(i,F*3),g.fromArray(o,w*2),v.fromArray(o,X*2),m.fromArray(o,F*2),d.sub(u),p.sub(u),v.sub(g),m.sub(g);const K=1/(v.x*m.y-m.x*v.y);isFinite(K)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-v.y).multiplyScalar(K),_.copy(p).multiplyScalar(v.x).addScaledVector(d,-m.x).multiplyScalar(K),c[w].add(f),c[X].add(f),c[F].add(f),h[w].add(_),h[X].add(_),h[F].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let w=0,X=b.length;w<X;++w){const F=b[w],K=F.start,U=F.count;for(let O=K,q=K+U;O<q;O+=3)x(n[O+0],n[O+1],n[O+2])}const L=new z,T=new z,C=new z,I=new z;function y(w){C.fromArray(r,w*3),I.copy(C);const X=c[w];L.copy(X),L.sub(C.multiplyScalar(C.dot(X))).normalize(),T.crossVectors(I,X);const K=T.dot(h[w])<0?-1:1;l[w*4]=L.x,l[w*4+1]=L.y,l[w*4+2]=L.z,l[w*4+3]=K}for(let w=0,X=b.length;w<X;++w){const F=b[w],K=F.start,U=F.count;for(let O=K,q=K+U;O<q;O+=3)y(n[O+0]),y(n[O+1]),y(n[O+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Ce(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hc=new fe,Ci=new Jo,jr=new ji,Gc=new z,ls=new z,cs=new z,hs=new z,Ra=new z,Jr=new z,Zr=new Ct,Kr=new Ct,Qr=new Ct,Vc=new z,Wc=new z,Xc=new z,to=new z,eo=new z;class re extends He{constructor(t=new Te,e=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ra.fromBufferAttribute(u,t),o?Jr.addScaledVector(Ra,h):Jr.addScaledVector(Ra.sub(e),h))}e.add(Jr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(jr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(jr,Gc)===null||Ci.origin.distanceToSquared(Gc)>(t.far-t.near)**2))&&(Hc.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(Hc),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=o[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,L=x;b<L;b+=3){const T=a.getX(b),C=a.getX(b+1),I=a.getX(b+2);i=no(this,f,t,n,c,h,u,T,C,I),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const _=a.getX(m),x=a.getX(m+1),b=a.getX(m+2);i=no(this,o,t,n,c,h,u,_,x,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=o[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,L=x;b<L;b+=3){const T=b,C=b+1,I=b+2;i=no(this,f,t,n,c,h,u,T,C,I),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const _=m,x=m+1,b=m+2;i=no(this,o,t,n,c,h,u,_,x,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Pd(s,t,e,n,i,r,o,a){let l;if(t.side===hn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===ni,a),l===null)return null;eo.copy(a),eo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(eo);return c<e.near||c>e.far?null:{distance:c,point:eo.clone(),object:s}}function no(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,ls),s.getVertexPosition(l,cs),s.getVertexPosition(c,hs);const h=Pd(s,t,e,n,ls,cs,hs,to);if(h){i&&(Zr.fromBufferAttribute(i,a),Kr.fromBufferAttribute(i,l),Qr.fromBufferAttribute(i,c),h.uv=mn.getInterpolation(to,ls,cs,hs,Zr,Kr,Qr,new Ct)),r&&(Zr.fromBufferAttribute(r,a),Kr.fromBufferAttribute(r,l),Qr.fromBufferAttribute(r,c),h.uv1=mn.getInterpolation(to,ls,cs,hs,Zr,Kr,Qr,new Ct),h.uv2=h.uv1),o&&(Vc.fromBufferAttribute(o,a),Wc.fromBufferAttribute(o,l),Xc.fromBufferAttribute(o,c),h.normal=mn.getInterpolation(to,ls,cs,hs,Vc,Wc,Xc,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new z,materialIndex:0};mn.getNormal(ls,cs,hs,u.normal),h.face=u}return h}class On extends Te{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function g(v,m,f,_,x,b,L,T,C,I,y){const w=b/C,X=L/I,F=b/2,K=L/2,U=T/2,O=C+1,q=I+1;let mt=0,ft=0;const _t=new z;for(let ht=0;ht<q;ht++){const vt=ht*X-K;for(let Tt=0;Tt<O;Tt++){const at=Tt*w-F;_t[v]=at*_,_t[m]=vt*x,_t[f]=U,c.push(_t.x,_t.y,_t.z),_t[v]=0,_t[m]=0,_t[f]=T>0?1:-1,h.push(_t.x,_t.y,_t.z),u.push(Tt/C),u.push(1-ht/I),mt+=1}}for(let ht=0;ht<I;ht++)for(let vt=0;vt<C;vt++){const Tt=d+vt+O*ht,at=d+vt+O*(ht+1),St=d+(vt+1)+O*(ht+1),Rt=d+(vt+1)+O*ht;l.push(Tt,at,Rt),l.push(at,St,Rt),ft+=6}a.addGroup(p,ft,y),p+=ft,d+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function on(s){const t={};for(let e=0;e<s.length;e++){const n=Ls(s[e]);for(const i in n)t[i]=n[i]}return t}function Ld(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function wu(s){return s.getRenderTarget()===null?s.outputColorSpace:ve.workingColorSpace}const Ds={clone:Ls,merge:on};var Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ve extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Ld(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Eu extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class cn extends Eu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nl*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(To*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const us=-90,fs=1;class Id extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new cn(us,fs,t,e);i.layers=this.layers,this.add(i);const r=new cn(us,fs,t,e);r.layers=this.layers,this.add(r);const o=new cn(us,fs,t,e);o.layers=this.layers,this.add(o);const a=new cn(us,fs,t,e);a.layers=this.layers,this.add(a);const l=new cn(us,fs,t,e);l.layers=this.layers,this.add(l);const c=new cn(us,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Tu extends un{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Cs,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nd extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(fr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Gi?ze:Sn),this.texture=new Tu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new On(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:ti});r.uniforms.tEquirect.value=e;const o=new re(i,r),a=e.minFilter;return e.minFilter===_r&&(e.minFilter=bn),new Id(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const Pa=new z,zd=new z,Od=new ce;class Ii{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Pa.subVectors(n,e).cross(zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Pa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Od.getNormalMatrix(t),i=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new ji,io=new z;class wl{constructor(t=new Ii,e=new Ii,n=new Ii,i=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],v=i[10],m=i[11],f=i[12],_=i[13],x=i[14],b=i[15];if(n[0].setComponents(l-r,d-c,m-p,b-f).normalize(),n[1].setComponents(l+r,d+c,m+p,b+f).normalize(),n[2].setComponents(l+o,d+h,m+g,b+_).normalize(),n[3].setComponents(l-o,d-h,m-g,b-_).normalize(),n[4].setComponents(l-a,d-u,m-v,b-x).normalize(),e===Kn)n[5].setComponents(l+a,d+u,m+v,b+x).normalize();else if(e===Oo)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(io.x=i.normal.x>0?t.max.x:t.min.x,io.y=i.normal.y>0?t.max.y:t.min.y,io.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Au(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Fd(s,t){const e=t.isWebGL2,n=new WeakMap;function i(c,h){const u=c.array,d=c.usage,p=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,d),c.onUploadCallback();let v;if(u instanceof Float32Array)v=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=s.SHORT;else if(u instanceof Uint32Array)v=s.UNSIGNED_INT;else if(u instanceof Int32Array)v=s.INT;else if(u instanceof Int8Array)v=s.BYTE;else if(u instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){const d=h.array,p=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,c),p.count===-1&&g.length===0&&s.bufferSubData(u,0,d),g.length!==0){for(let v=0,m=g.length;v<m;v++){const f=g[v];e?s.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):s.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}p.count!==-1&&(e?s.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):s.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}class Le extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const _=f*d-o;for(let x=0;x<c;x++){const b=x*u-r;g.push(b,-_,0),v.push(0,0,1),m.push(x/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<a;_++){const x=_+c*f,b=_+c*(f+1),L=_+1+c*(f+1),T=_+1+c*f;p.push(x,b,T),p.push(b,L,T)}this.setIndex(p),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.width,t.height,t.widthSegments,t.heightSegments)}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bd=`#ifdef USE_ALPHAHASH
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
#endif`,Hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xd=`#ifdef USE_AOMAP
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
#endif`,qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Qd=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,lp=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,vp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tp=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Dp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,Fp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,kp=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Xp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,t0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,e0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,n0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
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
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,C0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,U0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,X0=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,q0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Z0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K0=`#include <common>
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
}`,Q0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,tm=`#define LAMBERT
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
}`,em=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,nm=`#define MATCAP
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
}`,im=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,om=`#define PHONG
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
}`,am=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,lm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,hm=`#define TOON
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
}`,um=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,fm=`uniform float size;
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
}`,dm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,pm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,mm=`uniform vec3 color;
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
}`,gm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,vm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,se={alphahash_fragment:kd,alphahash_pars_fragment:Bd,alphamap_fragment:Hd,alphamap_pars_fragment:Gd,alphatest_fragment:Vd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:qd,batching_pars_vertex:$d,batching_vertex:Yd,begin_vertex:jd,beginnormal_vertex:Jd,bsdfs:Zd,iridescence_fragment:Kd,bumpmap_pars_fragment:Qd,clipping_planes_fragment:tp,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:np,clipping_planes_vertex:ip,color_fragment:sp,color_pars_fragment:rp,color_pars_vertex:op,color_vertex:ap,common:lp,cube_uv_reflection_fragment:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:fp,emissivemap_fragment:dp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:vp,envmap_common_pars_fragment:xp,envmap_pars_fragment:_p,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Dp,envmap_vertex:Mp,fog_vertex:bp,fog_pars_vertex:Sp,fog_fragment:wp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Tp,lightmap_fragment:Ap,lightmap_pars_fragment:Cp,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Pp,lights_pars_begin:Lp,lights_toon_fragment:Up,lights_toon_pars_fragment:Ip,lights_phong_fragment:Np,lights_phong_pars_fragment:zp,lights_physical_fragment:Op,lights_physical_pars_fragment:Fp,lights_fragment_begin:kp,lights_fragment_maps:Bp,lights_fragment_end:Hp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:$p,map_particle_fragment:Yp,map_particle_pars_fragment:jp,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Zp,morphcolor_vertex:Kp,morphnormal_vertex:Qp,morphtarget_pars_vertex:t0,morphtarget_vertex:e0,normal_fragment_begin:n0,normal_fragment_maps:i0,normal_pars_fragment:s0,normal_pars_vertex:r0,normal_vertex:o0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:u0,opaque_fragment:f0,packing:d0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:g0,dithering_pars_fragment:v0,roughnessmap_fragment:x0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:M0,shadowmap_vertex:b0,shadowmask_pars_fragment:S0,skinbase_vertex:w0,skinning_pars_vertex:E0,skinning_vertex:T0,skinnormal_vertex:A0,specularmap_fragment:C0,specularmap_pars_fragment:R0,tonemapping_fragment:P0,tonemapping_pars_fragment:L0,transmission_fragment:D0,transmission_pars_fragment:U0,uv_pars_fragment:I0,uv_pars_vertex:N0,uv_vertex:z0,worldpos_vertex:O0,background_vert:F0,background_frag:k0,backgroundCube_vert:B0,backgroundCube_frag:H0,cube_vert:G0,cube_frag:V0,depth_vert:W0,depth_frag:X0,distanceRGBA_vert:q0,distanceRGBA_frag:$0,equirect_vert:Y0,equirect_frag:j0,linedashed_vert:J0,linedashed_frag:Z0,meshbasic_vert:K0,meshbasic_frag:Q0,meshlambert_vert:tm,meshlambert_frag:em,meshmatcap_vert:nm,meshmatcap_frag:im,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:om,meshphong_frag:am,meshphysical_vert:lm,meshphysical_frag:cm,meshtoon_vert:hm,meshtoon_frag:um,points_vert:fm,points_frag:dm,shadow_vert:pm,shadow_frag:mm,sprite_vert:gm,sprite_frag:vm},Bt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},In={basic:{uniforms:on([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:on([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new $t(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:on([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:on([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:on([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new $t(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:on([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:on([Bt.points,Bt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:on([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:on([Bt.common,Bt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:on([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:on([Bt.sprite,Bt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:on([Bt.common,Bt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:on([Bt.lights,Bt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};In.physical={uniforms:on([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const so={r:0,b:0,g:0};function xm(s,t,e,n,i,r,o){const a=new $t(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(m,f){let _=!1,x=f.isScene===!0?f.background:null;x&&x.isTexture&&(x=(f.backgroundBlurriness>0?e:t).get(x)),x===null?v(a,l):x&&x.isColor&&(v(x,1),_=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Yo)?(h===void 0&&(h=new re(new On(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:Ls(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=ve.getTransfer(x.colorSpace)!==Se,(u!==x||d!==x.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new re(new Le(2,2),new Ve({name:"BackgroundMaterial",uniforms:Ls(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=ve.getTransfer(x.colorSpace)!==Se,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,p=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function v(m,f){m.getRGB(so,wu(s)),n.buffers.color.setClear(so.r,so.g,so.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(m,f=1){a.set(m),l=f,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,v(a,l)},render:g}}function _m(s,t,e,n){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null);let c=l,h=!1;function u(U,O,q,mt,ft){let _t=!1;if(o){const ht=v(mt,q,O);c!==ht&&(c=ht,p(c.object)),_t=f(U,mt,q,ft),_t&&_(U,mt,q,ft)}else{const ht=O.wireframe===!0;(c.geometry!==mt.id||c.program!==q.id||c.wireframe!==ht)&&(c.geometry=mt.id,c.program=q.id,c.wireframe=ht,_t=!0)}ft!==null&&e.update(ft,s.ELEMENT_ARRAY_BUFFER),(_t||h)&&(h=!1,I(U,O,q,mt),ft!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ft).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function p(U){return n.isWebGL2?s.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?s.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function v(U,O,q){const mt=q.wireframe===!0;let ft=a[U.id];ft===void 0&&(ft={},a[U.id]=ft);let _t=ft[O.id];_t===void 0&&(_t={},ft[O.id]=_t);let ht=_t[mt];return ht===void 0&&(ht=m(d()),_t[mt]=ht),ht}function m(U){const O=[],q=[],mt=[];for(let ft=0;ft<i;ft++)O[ft]=0,q[ft]=0,mt[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:mt,object:U,attributes:{},index:null}}function f(U,O,q,mt){const ft=c.attributes,_t=O.attributes;let ht=0;const vt=q.getAttributes();for(const Tt in vt)if(vt[Tt].location>=0){const St=ft[Tt];let Rt=_t[Tt];if(Rt===void 0&&(Tt==="instanceMatrix"&&U.instanceMatrix&&(Rt=U.instanceMatrix),Tt==="instanceColor"&&U.instanceColor&&(Rt=U.instanceColor)),St===void 0||St.attribute!==Rt||Rt&&St.data!==Rt.data)return!0;ht++}return c.attributesNum!==ht||c.index!==mt}function _(U,O,q,mt){const ft={},_t=O.attributes;let ht=0;const vt=q.getAttributes();for(const Tt in vt)if(vt[Tt].location>=0){let St=_t[Tt];St===void 0&&(Tt==="instanceMatrix"&&U.instanceMatrix&&(St=U.instanceMatrix),Tt==="instanceColor"&&U.instanceColor&&(St=U.instanceColor));const Rt={};Rt.attribute=St,St&&St.data&&(Rt.data=St.data),ft[Tt]=Rt,ht++}c.attributes=ft,c.attributesNum=ht,c.index=mt}function x(){const U=c.newAttributes;for(let O=0,q=U.length;O<q;O++)U[O]=0}function b(U){L(U,0)}function L(U,O){const q=c.newAttributes,mt=c.enabledAttributes,ft=c.attributeDivisors;q[U]=1,mt[U]===0&&(s.enableVertexAttribArray(U),mt[U]=1),ft[U]!==O&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,O),ft[U]=O)}function T(){const U=c.newAttributes,O=c.enabledAttributes;for(let q=0,mt=O.length;q<mt;q++)O[q]!==U[q]&&(s.disableVertexAttribArray(q),O[q]=0)}function C(U,O,q,mt,ft,_t,ht){ht===!0?s.vertexAttribIPointer(U,O,q,ft,_t):s.vertexAttribPointer(U,O,q,mt,ft,_t)}function I(U,O,q,mt){if(n.isWebGL2===!1&&(U.isInstancedMesh||mt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();const ft=mt.attributes,_t=q.getAttributes(),ht=O.defaultAttributeValues;for(const vt in _t){const Tt=_t[vt];if(Tt.location>=0){let at=ft[vt];if(at===void 0&&(vt==="instanceMatrix"&&U.instanceMatrix&&(at=U.instanceMatrix),vt==="instanceColor"&&U.instanceColor&&(at=U.instanceColor)),at!==void 0){const St=at.normalized,Rt=at.itemSize,zt=e.get(at);if(zt===void 0)continue;const Ot=zt.buffer,Wt=zt.type,Yt=zt.bytesPerElement,Xt=n.isWebGL2===!0&&(Wt===s.INT||Wt===s.UNSIGNED_INT||at.gpuType===au);if(at.isInterleavedBufferAttribute){const Nt=at.data,N=Nt.stride,Et=at.offset;if(Nt.isInstancedInterleavedBuffer){for(let lt=0;lt<Tt.locationSize;lt++)L(Tt.location+lt,Nt.meshPerAttribute);U.isInstancedMesh!==!0&&mt._maxInstanceCount===void 0&&(mt._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let lt=0;lt<Tt.locationSize;lt++)b(Tt.location+lt);s.bindBuffer(s.ARRAY_BUFFER,Ot);for(let lt=0;lt<Tt.locationSize;lt++)C(Tt.location+lt,Rt/Tt.locationSize,Wt,St,N*Yt,(Et+Rt/Tt.locationSize*lt)*Yt,Xt)}else{if(at.isInstancedBufferAttribute){for(let Nt=0;Nt<Tt.locationSize;Nt++)L(Tt.location+Nt,at.meshPerAttribute);U.isInstancedMesh!==!0&&mt._maxInstanceCount===void 0&&(mt._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Nt=0;Nt<Tt.locationSize;Nt++)b(Tt.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,Ot);for(let Nt=0;Nt<Tt.locationSize;Nt++)C(Tt.location+Nt,Rt/Tt.locationSize,Wt,St,Rt*Yt,Rt/Tt.locationSize*Nt*Yt,Xt)}}else if(ht!==void 0){const St=ht[vt];if(St!==void 0)switch(St.length){case 2:s.vertexAttrib2fv(Tt.location,St);break;case 3:s.vertexAttrib3fv(Tt.location,St);break;case 4:s.vertexAttrib4fv(Tt.location,St);break;default:s.vertexAttrib1fv(Tt.location,St)}}}}T()}function y(){F();for(const U in a){const O=a[U];for(const q in O){const mt=O[q];for(const ft in mt)g(mt[ft].object),delete mt[ft];delete O[q]}delete a[U]}}function w(U){if(a[U.id]===void 0)return;const O=a[U.id];for(const q in O){const mt=O[q];for(const ft in mt)g(mt[ft].object),delete mt[ft];delete O[q]}delete a[U.id]}function X(U){for(const O in a){const q=a[O];if(q[U.id]===void 0)continue;const mt=q[U.id];for(const ft in mt)g(mt[ft].object),delete mt[ft];delete q[U.id]}}function F(){K(),h=!0,c!==l&&(c=l,p(c.object))}function K(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:F,resetDefaultState:K,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfProgram:X,initAttributes:x,enableAttribute:b,disableUnusedAttributes:T}}function ym(s,t,e,n){const i=n.isWebGL2;let r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,g;if(i)p=s,g="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Mm(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),f=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,b=o||t.has("OES_texture_float"),L=x&&b,T=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:b,floatVertexTextures:L,maxSamples:T}}function bm(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Ii,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const _=r?0:n,x=_*4;let b=f.clippingState||null;l.value=b,b=h(g,d,x,p);for(let L=0;L!==x;++L)b[L]=e[L];f.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,b=p;x!==v;++x,b+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Sm(s){let t=new WeakMap;function e(o,a){return a===Za?o.mapping=Cs:a===Ka&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Za||a===Ka)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Nd(l.height/2);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class El extends Eu{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ys=4,qc=[.125,.215,.35,.446,.526,.582],Fi=20,La=new El,$c=new $t;let Da=null,Ua=0,Ia=0;const Ni=(1+Math.sqrt(5))/2,ds=1/Ni,Yc=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,Ni,ds),new z(0,Ni,-ds),new z(ds,0,Ni),new z(-ds,0,Ni),new z(Ni,ds,0),new z(-Ni,ds,0)];class sl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Da,Ua,Ia),t.scissorTest=!1,ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Nn,format:Ln,colorSpace:ii,depthBuffer:!1},i=jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wm(r)),this._blurMaterial=Em(r,t,e)}return i}_compileMaterial(t){const e=new re(this._lodPlanes[0],t);this._renderer.compile(e,La)}_sceneToCubeUV(t,e,n,i){const a=new cn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor($c),h.toneMapping=pi,h.autoClear=!1;const p=new zn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new re(new On,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy($c),v=!0);for(let f=0;f<6;f++){const _=f%3;_===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):_===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const x=this._cubeSize;ro(i,_*x,f>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Cs||t.mapping===Rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ro(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,La)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Yc[(i-1)%Yc.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new re(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Fi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Fi;m>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);const f=[];let _=0;for(let C=0;C<Fi;++C){const I=C/v,y=Math.exp(-I*I/2);f.push(y),C===0?_+=y:C<m&&(_+=2*y)}for(let C=0;C<f.length;C++)f[C]=f[C]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const b=this._sizeLods[i],L=3*b*(i>x-ys?i-x+ys:0),T=4*(this._cubeSize-b);ro(e,L,T,3*b,2*b),l.setRenderTarget(e),l.render(u,La)}}function wm(s){const t=[],e=[],n=[];let i=s;const r=s-ys+1+qc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-ys?l=qc[o-s+ys-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,_=new Float32Array(v*g*p),x=new Float32Array(m*g*p),b=new Float32Array(f*g*p);for(let T=0;T<p;T++){const C=T%3*2/3-1,I=T>2?0:-1,y=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];_.set(y,v*g*T),x.set(d,m*g*T);const w=[T,T,T,T,T,T];b.set(w,f*g*T)}const L=new Te;L.setAttribute("position",new Ce(_,v)),L.setAttribute("uv",new Ce(x,m)),L.setAttribute("faceIndex",new Ce(b,f)),t.push(L),i>ys&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jc(s,t,e){const n=new wn(s,t,e);return n.texture.mapping=Yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ro(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Em(s,t,e){const n=new Float32Array(Fi),i=new z(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Jc(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Zc(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Tl(){return`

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
	`}function Tm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Za||l===Ka,h=l===Cs||l===Rs;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new sl(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{const u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new sl(s));const d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Am(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Cm(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete i[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],s.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],s.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const _=p.array;v=p.version;for(let x=0,b=_.length;x<b;x+=3){const L=_[x+0],T=_[x+1],C=_[x+2];d.push(L,T,T,C,C,L)}}else if(g!==void 0){const _=g.array;v=g.version;for(let x=0,b=_.length/3-1;x<b;x+=3){const L=x+0,T=x+1,C=x+2;d.push(L,T,T,C,C,L)}}else return;const m=new(vu(d)?Su:bu)(d,1);m.version=v;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Rm(s,t,e,n){const i=n.isWebGL2;let r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,g){s.drawElements(r,g,a,p*l),e.update(g,r,1)}function u(p,g,v){if(v===0)return;let m,f;if(i)m=s,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,g,a,p*l,v),e.update(g,r,v)}function d(p,g,v){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<v;f++)this.render(p[f]/l,g[f]);else{m.multiDrawElementsWEBGL(r,g,0,a,p,0,v);let f=0;for(let _=0;_<v;_++)f+=g[_];e.update(f,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Pm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Lm(s,t){return s[0]-t[0]}function Dm(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Um(s,t,e){const n={},i=new Float32Array(8),r=new WeakMap,o=new Ae,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){const d=c.morphTargetInfluences;if(t.isWebGL2===!0){const g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let m=r.get(h);if(m===void 0||m.count!==v){let O=function(){K.dispose(),r.delete(h),h.removeEventListener("dispose",O)};var p=O;m!==void 0&&m.texture.dispose();const x=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,L=h.morphAttributes.color!==void 0,T=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],I=h.morphAttributes.color||[];let y=0;x===!0&&(y=1),b===!0&&(y=2),L===!0&&(y=3);let w=h.attributes.position.count*y,X=1;w>t.maxTextureSize&&(X=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const F=new Float32Array(w*X*4*v),K=new yu(F,w,X,v);K.type=di,K.needsUpdate=!0;const U=y*4;for(let q=0;q<v;q++){const mt=T[q],ft=C[q],_t=I[q],ht=w*X*4*q;for(let vt=0;vt<mt.count;vt++){const Tt=vt*U;x===!0&&(o.fromBufferAttribute(mt,vt),F[ht+Tt+0]=o.x,F[ht+Tt+1]=o.y,F[ht+Tt+2]=o.z,F[ht+Tt+3]=0),b===!0&&(o.fromBufferAttribute(ft,vt),F[ht+Tt+4]=o.x,F[ht+Tt+5]=o.y,F[ht+Tt+6]=o.z,F[ht+Tt+7]=0),L===!0&&(o.fromBufferAttribute(_t,vt),F[ht+Tt+8]=o.x,F[ht+Tt+9]=o.y,F[ht+Tt+10]=o.z,F[ht+Tt+11]=_t.itemSize===4?o.w:1)}}m={count:v,texture:K,size:new Ct(w,X)},r.set(h,m),h.addEventListener("dispose",O)}let f=0;for(let x=0;x<d.length;x++)f+=d[x];const _=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(s,"morphTargetBaseInfluence",_),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}else{const g=d===void 0?0:d.length;let v=n[h.id];if(v===void 0||v.length!==g){v=[];for(let b=0;b<g;b++)v[b]=[b,0];n[h.id]=v}for(let b=0;b<g;b++){const L=v[b];L[0]=b,L[1]=d[b]}v.sort(Dm);for(let b=0;b<8;b++)b<g&&v[b][1]?(a[b][0]=v[b][0],a[b][1]=v[b][1]):(a[b][0]=Number.MAX_SAFE_INTEGER,a[b][1]=0);a.sort(Lm);const m=h.morphAttributes.position,f=h.morphAttributes.normal;let _=0;for(let b=0;b<8;b++){const L=a[b],T=L[0],C=L[1];T!==Number.MAX_SAFE_INTEGER&&C?(m&&h.getAttribute("morphTarget"+b)!==m[T]&&h.setAttribute("morphTarget"+b,m[T]),f&&h.getAttribute("morphNormal"+b)!==f[T]&&h.setAttribute("morphNormal"+b,f[T]),i[b]=C,_+=C):(m&&h.hasAttribute("morphTarget"+b)===!0&&h.deleteAttribute("morphTarget"+b),f&&h.hasAttribute("morphNormal"+b)===!0&&h.deleteAttribute("morphNormal"+b),i[b]=0)}const x=h.morphTargetsRelative?1:1-_;u.getUniforms().setValue(s,"morphTargetBaseInfluence",x),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Im(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Cu extends un{constructor(t,e,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:Hi,h!==Hi&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hi&&(n=fi),n===void 0&&h===Ps&&(n=Bi),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ru=new un,Pu=new Cu(1,1);Pu.compareFunction=gu;const Lu=new yu,Du=new _d,Uu=new Tu,Kc=[],Qc=[],th=new Float32Array(16),eh=new Float32Array(9),nh=new Float32Array(4);function Vs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Kc[i];if(r===void 0&&(r=new Float32Array(i),Kc[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function We(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Zo(s,t){let e=Qc[t];e===void 0&&(e=new Int32Array(t),Qc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Nm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2fv(this.addr,t),Xe(e,t)}}function Om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;s.uniform3fv(this.addr,t),Xe(e,t)}}function Fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4fv(this.addr,t),Xe(e,t)}}function km(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;nh.set(n),s.uniformMatrix2fv(this.addr,!1,nh),Xe(e,n)}}function Bm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;eh.set(n),s.uniformMatrix3fv(this.addr,!1,eh),Xe(e,n)}}function Hm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;th.set(n),s.uniformMatrix4fv(this.addr,!1,th),Xe(e,n)}}function Gm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2iv(this.addr,t),Xe(e,t)}}function Wm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3iv(this.addr,t),Xe(e,t)}}function Xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4iv(this.addr,t),Xe(e,t)}}function qm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function $m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2uiv(this.addr,t),Xe(e,t)}}function Ym(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3uiv(this.addr,t),Xe(e,t)}}function jm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4uiv(this.addr,t),Xe(e,t)}}function Jm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);const r=this.type===s.SAMPLER_2D_SHADOW?Pu:Ru;e.setTexture2D(t||r,i)}function Zm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Du,i)}function Km(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Uu,i)}function Qm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Lu,i)}function tg(s){switch(s){case 5126:return Nm;case 35664:return zm;case 35665:return Om;case 35666:return Fm;case 35674:return km;case 35675:return Bm;case 35676:return Hm;case 5124:case 35670:return Gm;case 35667:case 35671:return Vm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return $m;case 36295:return Ym;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Qm}}function eg(s,t){s.uniform1fv(this.addr,t)}function ng(s,t){const e=Vs(t,this.size,2);s.uniform2fv(this.addr,e)}function ig(s,t){const e=Vs(t,this.size,3);s.uniform3fv(this.addr,e)}function sg(s,t){const e=Vs(t,this.size,4);s.uniform4fv(this.addr,e)}function rg(s,t){const e=Vs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function og(s,t){const e=Vs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ag(s,t){const e=Vs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function lg(s,t){s.uniform1iv(this.addr,t)}function cg(s,t){s.uniform2iv(this.addr,t)}function hg(s,t){s.uniform3iv(this.addr,t)}function ug(s,t){s.uniform4iv(this.addr,t)}function fg(s,t){s.uniform1uiv(this.addr,t)}function dg(s,t){s.uniform2uiv(this.addr,t)}function pg(s,t){s.uniform3uiv(this.addr,t)}function mg(s,t){s.uniform4uiv(this.addr,t)}function gg(s,t,e){const n=this.cache,i=t.length,r=Zo(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Ru,r[o])}function vg(s,t,e){const n=this.cache,i=t.length,r=Zo(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Du,r[o])}function xg(s,t,e){const n=this.cache,i=t.length,r=Zo(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Uu,r[o])}function _g(s,t,e){const n=this.cache,i=t.length,r=Zo(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Lu,r[o])}function yg(s){switch(s){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return og;case 35676:return ag;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return fg;case 36294:return dg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return _g}}class Mg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tg(e.type)}}class bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yg(e.type)}}class Sg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Na=/(\w+)(\])?(\[|\.)?/g;function ih(s,t){s.seq.push(t),s.map[t.id]=t}function wg(s,t,e){const n=s.name,i=n.length;for(Na.lastIndex=0;;){const r=Na.exec(n),o=Na.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ih(e,c===void 0?new Mg(a,s,t):new bg(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Sg(a),ih(e,u)),e=u}}}class Ao{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);wg(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function sh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Eg=37297;let Tg=0;function Ag(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Cg(s){const t=ve.getPrimaries(ve.workingColorSpace),e=ve.getPrimaries(s);let n;switch(t===e?n="":t===zo&&e===No?n="LinearDisplayP3ToLinearSRGB":t===No&&e===zo&&(n="LinearSRGBToLinearDisplayP3"),s){case ii:case jo:return[n,"LinearTransferOETF"];case ze:case bl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function rh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Ag(s.getShaderSource(t),o)}else return i}function Rg(s,t){const e=Cg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Pg(s,t){let e;switch(t){case nu:e="Linear";break;case iu:e="Reinhard";break;case su:e="OptimizedCineon";break;case yl:e="ACESFilmic";break;case ru:e="AgX";break;case $f:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Lg(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ms).join(`
`)}function Dg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ms).join(`
`)}function Ug(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ig(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ms(s){return s!==""}function oh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ah(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(s){return s.replace(Ng,Og)}const zg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Og(s,t){let e=se[t];if(e===void 0){const n=zg.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rl(e)}const Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(s){return s.replace(Fg,kg)}function kg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ch(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Bg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===tu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Cs:case Rs:t="ENVMAP_TYPE_CUBE";break;case Yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Rs:t="ENVMAP_MODE_REFRACTION";break}return t}function Vg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case eu:t="ENVMAP_BLENDING_MULTIPLY";break;case Xf:t="ENVMAP_BLENDING_MIX";break;case qf:t="ENVMAP_BLENDING_ADD";break}return t}function Wg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Xg(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Bg(e),c=Hg(e),h=Gg(e),u=Vg(e),d=Wg(e),p=e.isWebGL2?"":Lg(e),g=Dg(e),v=Ug(r),m=i.createProgram();let f,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ms).join(`
`),f.length>0&&(f+=`
`),_=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ms).join(`
`),_.length>0&&(_+=`
`)):(f=[ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),_=[p,ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?se.tonemapping_pars_fragment:"",e.toneMapping!==pi?Pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Rg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ms).join(`
`)),o=rl(o),o=oh(o,e),o=ah(o,e),a=rl(a),a=oh(a,e),a=ah(a,e),o=lh(o),a=lh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const b=x+f+o,L=x+_+a,T=sh(i,i.VERTEX_SHADER,b),C=sh(i,i.FRAGMENT_SHADER,L);i.attachShader(m,T),i.attachShader(m,C),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function I(F){if(s.debug.checkShaderErrors){const K=i.getProgramInfoLog(m).trim(),U=i.getShaderInfoLog(T).trim(),O=i.getShaderInfoLog(C).trim();let q=!0,mt=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,T,C);else{const ft=rh(i,T,"vertex"),_t=rh(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+K+`
`+ft+`
`+_t)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(U===""||O==="")&&(mt=!1);mt&&(F.diagnostics={runnable:q,programLog:K,vertexShader:{log:U,prefix:f},fragmentShader:{log:O,prefix:_}})}i.deleteShader(T),i.deleteShader(C),y=new Ao(i,m),w=Ig(i,m)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let X=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=i.getProgramParameter(m,Eg)),X},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=C,this}let qg=0;class $g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Yg(t),e.set(t,n)),n}}class Yg{constructor(t){this.id=qg++,this.code=t,this.usedTimes=0}}function jg(s,t,e,n,i,r,o){const a=new Sl,l=new $g,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return y===0?"uv":`uv${y}`}function m(y,w,X,F,K){const U=F.fog,O=K.geometry,q=y.isMeshStandardMaterial?F.environment:null,mt=(y.isMeshStandardMaterial?e:t).get(y.envMap||q),ft=mt&&mt.mapping===Yo?mt.image.height:null,_t=g[y.type];y.precision!==null&&(p=i.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const ht=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,vt=ht!==void 0?ht.length:0;let Tt=0;O.morphAttributes.position!==void 0&&(Tt=1),O.morphAttributes.normal!==void 0&&(Tt=2),O.morphAttributes.color!==void 0&&(Tt=3);let at,St,Rt,zt;if(_t){const Me=In[_t];at=Me.vertexShader,St=Me.fragmentShader}else at=y.vertexShader,St=y.fragmentShader,l.update(y),Rt=l.getVertexShaderID(y),zt=l.getFragmentShaderID(y);const Ot=s.getRenderTarget(),Wt=K.isInstancedMesh===!0,Yt=K.isBatchedMesh===!0,Xt=!!y.map,Nt=!!y.matcap,N=!!mt,Et=!!y.aoMap,lt=!!y.lightMap,pt=!!y.bumpMap,dt=!!y.normalMap,Ht=!!y.displacementMap,Ft=!!y.emissiveMap,R=!!y.metalnessMap,E=!!y.roughnessMap,j=y.anisotropy>0,xt=y.clearcoat>0,wt=y.iridescence>0,k=y.sheen>0,$=y.transmission>0,Q=j&&!!y.anisotropyMap,st=xt&&!!y.clearcoatMap,M=xt&&!!y.clearcoatNormalMap,A=xt&&!!y.clearcoatRoughnessMap,P=wt&&!!y.iridescenceMap,tt=wt&&!!y.iridescenceThicknessMap,nt=k&&!!y.sheenColorMap,gt=k&&!!y.sheenRoughnessMap,ct=!!y.specularMap,J=!!y.specularColorMap,Y=!!y.specularIntensityMap,it=$&&!!y.transmissionMap,At=$&&!!y.thicknessMap,It=!!y.gradientMap,Mt=!!y.alphaMap,H=y.alphaTest>0,Ut=!!y.alphaHash,kt=!!y.extensions,Qt=!!O.attributes.uv1,Jt=!!O.attributes.uv2,de=!!O.attributes.uv3;let Zt=pi;return y.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(Zt=s.toneMapping),{isWebGL2:h,shaderID:_t,shaderType:y.type,shaderName:y.name,vertexShader:at,fragmentShader:St,defines:y.defines,customVertexShaderID:Rt,customFragmentShaderID:zt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Yt,instancing:Wt,instancingColor:Wt&&K.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Ot===null?s.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:ii,map:Xt,matcap:Nt,envMap:N,envMapMode:N&&mt.mapping,envMapCubeUVHeight:ft,aoMap:Et,lightMap:lt,bumpMap:pt,normalMap:dt,displacementMap:d&&Ht,emissiveMap:Ft,normalMapObjectSpace:dt&&y.normalMapType===rd,normalMapTangentSpace:dt&&y.normalMapType===mu,metalnessMap:R,roughnessMap:E,anisotropy:j,anisotropyMap:Q,clearcoat:xt,clearcoatMap:st,clearcoatNormalMap:M,clearcoatRoughnessMap:A,iridescence:wt,iridescenceMap:P,iridescenceThicknessMap:tt,sheen:k,sheenColorMap:nt,sheenRoughnessMap:gt,specularMap:ct,specularColorMap:J,specularIntensityMap:Y,transmission:$,transmissionMap:it,thicknessMap:At,gradientMap:It,opaque:y.transparent===!1&&y.blending===Es,alphaMap:Mt,alphaTest:H,alphaHash:Ut,combine:y.combine,mapUv:Xt&&v(y.map.channel),aoMapUv:Et&&v(y.aoMap.channel),lightMapUv:lt&&v(y.lightMap.channel),bumpMapUv:pt&&v(y.bumpMap.channel),normalMapUv:dt&&v(y.normalMap.channel),displacementMapUv:Ht&&v(y.displacementMap.channel),emissiveMapUv:Ft&&v(y.emissiveMap.channel),metalnessMapUv:R&&v(y.metalnessMap.channel),roughnessMapUv:E&&v(y.roughnessMap.channel),anisotropyMapUv:Q&&v(y.anisotropyMap.channel),clearcoatMapUv:st&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:A&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:P&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:gt&&v(y.sheenRoughnessMap.channel),specularMapUv:ct&&v(y.specularMap.channel),specularColorMapUv:J&&v(y.specularColorMap.channel),specularIntensityMapUv:Y&&v(y.specularIntensityMap.channel),transmissionMapUv:it&&v(y.transmissionMap.channel),thicknessMapUv:At&&v(y.thicknessMap.channel),alphaMapUv:Mt&&v(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(dt||j),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Qt,vertexUv2s:Jt,vertexUv3s:de,pointsUvs:K.isPoints===!0&&!!O.attributes.uv&&(Xt||Mt),fog:!!U,useFog:y.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:K.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Tt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&X.length>0,shadowMapType:s.shadowMap.type,toneMapping:Zt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Xt&&y.map.isVideoTexture===!0&&ve.getTransfer(y.map.colorSpace)===Se,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===nn,flipSided:y.side===hn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:kt&&y.extensions.derivatives===!0,extensionFragDepth:kt&&y.extensions.fragDepth===!0,extensionDrawBuffers:kt&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:kt&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:kt&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function f(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const X in y.defines)w.push(X),w.push(y.defines[X]);return y.isRawShaderMaterial===!1&&(_(w,y),x(w,y),w.push(s.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function _(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function x(y,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function b(y){const w=g[y.type];let X;if(w){const F=In[w];X=Ds.clone(F.uniforms)}else X=y.uniforms;return X}function L(y,w){let X;for(let F=0,K=c.length;F<K;F++){const U=c[F];if(U.cacheKey===w){X=U,++X.usedTimes;break}}return X===void 0&&(X=new Xg(s,w,y,r),c.push(X)),X}function T(y){if(--y.usedTimes===0){const w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),y.destroy()}}function C(y){l.remove(y)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:L,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:I}}function Jg(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Zg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function hh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function uh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,p,g,v,m){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function a(u,d,p,g,v,m){const f=o(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(u,d,p,g,v,m){const f=o(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Zg),n.length>1&&n.sort(d||hh),i.length>1&&i.sort(d||hh)}function h(){for(let u=t,d=s.length;u<d;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Kg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new uh,s.set(n,[o])):i>=r.length?(o=new uh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Qg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new $t};break;case"SpotLight":e={position:new z,direction:new z,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function t1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let e1=0;function n1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function i1(s,t){const e=new Qg,n=t1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new z);const r=new z,o=new fe,a=new fe;function l(h,u){let d=0,p=0,g=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let v=0,m=0,f=0,_=0,x=0,b=0,L=0,T=0,C=0,I=0,y=0;h.sort(n1);const w=u===!0?Math.PI:1;for(let F=0,K=h.length;F<K;F++){const U=h[F],O=U.color,q=U.intensity,mt=U.distance,ft=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=O.r*q*w,p+=O.g*q*w,g+=O.b*q*w;else if(U.isLightProbe){for(let _t=0;_t<9;_t++)i.probe[_t].addScaledVector(U.sh.coefficients[_t],q);y++}else if(U.isDirectionalLight){const _t=e.get(U);if(_t.color.copy(U.color).multiplyScalar(U.intensity*w),U.castShadow){const ht=U.shadow,vt=n.get(U);vt.shadowBias=ht.bias,vt.shadowNormalBias=ht.normalBias,vt.shadowRadius=ht.radius,vt.shadowMapSize=ht.mapSize,i.directionalShadow[v]=vt,i.directionalShadowMap[v]=ft,i.directionalShadowMatrix[v]=U.shadow.matrix,b++}i.directional[v]=_t,v++}else if(U.isSpotLight){const _t=e.get(U);_t.position.setFromMatrixPosition(U.matrixWorld),_t.color.copy(O).multiplyScalar(q*w),_t.distance=mt,_t.coneCos=Math.cos(U.angle),_t.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),_t.decay=U.decay,i.spot[f]=_t;const ht=U.shadow;if(U.map&&(i.spotLightMap[C]=U.map,C++,ht.updateMatrices(U),U.castShadow&&I++),i.spotLightMatrix[f]=ht.matrix,U.castShadow){const vt=n.get(U);vt.shadowBias=ht.bias,vt.shadowNormalBias=ht.normalBias,vt.shadowRadius=ht.radius,vt.shadowMapSize=ht.mapSize,i.spotShadow[f]=vt,i.spotShadowMap[f]=ft,T++}f++}else if(U.isRectAreaLight){const _t=e.get(U);_t.color.copy(O).multiplyScalar(q),_t.halfWidth.set(U.width*.5,0,0),_t.halfHeight.set(0,U.height*.5,0),i.rectArea[_]=_t,_++}else if(U.isPointLight){const _t=e.get(U);if(_t.color.copy(U.color).multiplyScalar(U.intensity*w),_t.distance=U.distance,_t.decay=U.decay,U.castShadow){const ht=U.shadow,vt=n.get(U);vt.shadowBias=ht.bias,vt.shadowNormalBias=ht.normalBias,vt.shadowRadius=ht.radius,vt.shadowMapSize=ht.mapSize,vt.shadowCameraNear=ht.camera.near,vt.shadowCameraFar=ht.camera.far,i.pointShadow[m]=vt,i.pointShadowMap[m]=ft,i.pointShadowMatrix[m]=U.shadow.matrix,L++}i.point[m]=_t,m++}else if(U.isHemisphereLight){const _t=e.get(U);_t.skyColor.copy(U.color).multiplyScalar(q*w),_t.groundColor.copy(U.groundColor).multiplyScalar(q*w),i.hemi[x]=_t,x++}}_>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=g;const X=i.hash;(X.directionalLength!==v||X.pointLength!==m||X.spotLength!==f||X.rectAreaLength!==_||X.hemiLength!==x||X.numDirectionalShadows!==b||X.numPointShadows!==L||X.numSpotShadows!==T||X.numSpotMaps!==C||X.numLightProbes!==y)&&(i.directional.length=v,i.spot.length=f,i.rectArea.length=_,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=L,i.pointShadowMap.length=L,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=L,i.spotLightMatrix.length=T+C-I,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=y,X.directionalLength=v,X.pointLength=m,X.spotLength=f,X.rectAreaLength=_,X.hemiLength=x,X.numDirectionalShadows=b,X.numPointShadows=L,X.numSpotShadows=T,X.numSpotMaps=C,X.numLightProbes=y,i.version=e1++)}function c(h,u){let d=0,p=0,g=0,v=0,m=0;const f=u.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){const b=h[_];if(b.isDirectionalLight){const L=i.directional[d];L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(f),d++}else if(b.isSpotLight){const L=i.spot[g];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(f),L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(f),g++}else if(b.isRectAreaLight){const L=i.rectArea[v];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(f),a.identity(),o.copy(b.matrixWorld),o.premultiply(f),a.extractRotation(o),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){const L=i.point[p];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){const L=i.hemi[m];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(f),m++}}}return{setup:l,setupView:c,state:i}}function fh(s,t){const e=new i1(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function s1(s,t){let e=new WeakMap;function n(r,o=0){const a=e.get(r);let l;return a===void 0?(l=new fh(s,t),e.set(r,[l])):o>=a.length?(l=new fh(s,t),a.push(l)):l=a[o],l}function i(){e=new WeakMap}return{get:n,dispose:i}}class r1 extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class o1 extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const a1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l1=`uniform sampler2D shadow_pass;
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
}`;function c1(s,t,e){let n=new wl;const i=new Ct,r=new Ct,o=new Ae,a=new r1({depthPacking:sd}),l=new o1,c={},h=e.maxTextureSize,u={[ni]:hn,[hn]:ni,[nn]:nn},d=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:a1,fragmentShader:l1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Te;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new re(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qh;let f=this.type;this.render=function(T,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const y=s.getRenderTarget(),w=s.getActiveCubeFace(),X=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ti),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const K=f!==Yn&&this.type===Yn,U=f===Yn&&this.type!==Yn;for(let O=0,q=T.length;O<q;O++){const mt=T[O],ft=mt.shadow;if(ft===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(ft.autoUpdate===!1&&ft.needsUpdate===!1)continue;i.copy(ft.mapSize);const _t=ft.getFrameExtents();if(i.multiply(_t),r.copy(ft.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/_t.x),i.x=r.x*_t.x,ft.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/_t.y),i.y=r.y*_t.y,ft.mapSize.y=r.y)),ft.map===null||K===!0||U===!0){const vt=this.type!==Yn?{minFilter:ln,magFilter:ln}:{};ft.map!==null&&ft.map.dispose(),ft.map=new wn(i.x,i.y,vt),ft.map.texture.name=mt.name+".shadowMap",ft.camera.updateProjectionMatrix()}s.setRenderTarget(ft.map),s.clear();const ht=ft.getViewportCount();for(let vt=0;vt<ht;vt++){const Tt=ft.getViewport(vt);o.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),F.viewport(o),ft.updateMatrices(mt,vt),n=ft.getFrustum(),b(C,I,ft.camera,mt,this.type)}ft.isPointLightShadow!==!0&&this.type===Yn&&_(ft,I),ft.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(y,w,X)};function _(T,C){const I=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new wn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(C,null,I,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(C,null,I,p,v,null)}function x(T,C,I,y){let w=null;const X=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(X!==void 0)w=X;else if(w=I.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const F=w.uuid,K=C.uuid;let U=c[F];U===void 0&&(U={},c[F]=U);let O=U[K];O===void 0&&(O=w.clone(),U[K]=O,C.addEventListener("dispose",L)),w=O}if(w.visible=C.visible,w.wireframe=C.wireframe,y===Yn?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const F=s.properties.get(w);F.light=I}return w}function b(T,C,I,y,w){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===Yn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const K=t.update(T),U=T.material;if(Array.isArray(U)){const O=K.groups;for(let q=0,mt=O.length;q<mt;q++){const ft=O[q],_t=U[ft.materialIndex];if(_t&&_t.visible){const ht=x(T,_t,y,w);T.onBeforeShadow(s,T,C,I,K,ht,ft),s.renderBufferDirect(I,null,K,ht,T,ft),T.onAfterShadow(s,T,C,I,K,ht,ft)}}}else if(U.visible){const O=x(T,U,y,w);T.onBeforeShadow(s,T,C,I,K,O,null),s.renderBufferDirect(I,null,K,O,T,null),T.onAfterShadow(s,T,C,I,K,O,null)}}const F=T.children;for(let K=0,U=F.length;K<U;K++)b(F[K],C,I,y,w)}function L(T){T.target.removeEventListener("dispose",L);for(const I in c){const y=c[I],w=T.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}function h1(s,t,e){const n=e.isWebGL2;function i(){let H=!1;const Ut=new Ae;let kt=null;const Qt=new Ae(0,0,0,0);return{setMask:function(Jt){kt!==Jt&&!H&&(s.colorMask(Jt,Jt,Jt,Jt),kt=Jt)},setLocked:function(Jt){H=Jt},setClear:function(Jt,de,Zt,pe,Me){Me===!0&&(Jt*=pe,de*=pe,Zt*=pe),Ut.set(Jt,de,Zt,pe),Qt.equals(Ut)===!1&&(s.clearColor(Jt,de,Zt,pe),Qt.copy(Ut))},reset:function(){H=!1,kt=null,Qt.set(-1,0,0,0)}}}function r(){let H=!1,Ut=null,kt=null,Qt=null;return{setTest:function(Jt){Jt?Yt(s.DEPTH_TEST):Xt(s.DEPTH_TEST)},setMask:function(Jt){Ut!==Jt&&!H&&(s.depthMask(Jt),Ut=Jt)},setFunc:function(Jt){if(kt!==Jt){switch(Jt){case Ff:s.depthFunc(s.NEVER);break;case kf:s.depthFunc(s.ALWAYS);break;case Bf:s.depthFunc(s.LESS);break;case Do:s.depthFunc(s.LEQUAL);break;case Hf:s.depthFunc(s.EQUAL);break;case Gf:s.depthFunc(s.GEQUAL);break;case Vf:s.depthFunc(s.GREATER);break;case Wf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}kt=Jt}},setLocked:function(Jt){H=Jt},setClear:function(Jt){Qt!==Jt&&(s.clearDepth(Jt),Qt=Jt)},reset:function(){H=!1,Ut=null,kt=null,Qt=null}}}function o(){let H=!1,Ut=null,kt=null,Qt=null,Jt=null,de=null,Zt=null,pe=null,Me=null;return{setTest:function(ue){H||(ue?Yt(s.STENCIL_TEST):Xt(s.STENCIL_TEST))},setMask:function(ue){Ut!==ue&&!H&&(s.stencilMask(ue),Ut=ue)},setFunc:function(ue,D,B){(kt!==ue||Qt!==D||Jt!==B)&&(s.stencilFunc(ue,D,B),kt=ue,Qt=D,Jt=B)},setOp:function(ue,D,B){(de!==ue||Zt!==D||pe!==B)&&(s.stencilOp(ue,D,B),de=ue,Zt=D,pe=B)},setLocked:function(ue){H=ue},setClear:function(ue){Me!==ue&&(s.clearStencil(ue),Me=ue)},reset:function(){H=!1,Ut=null,kt=null,Qt=null,Jt=null,de=null,Zt=null,pe=null,Me=null}}}const a=new i,l=new r,c=new o,h=new WeakMap,u=new WeakMap;let d={},p={},g=new WeakMap,v=[],m=null,f=!1,_=null,x=null,b=null,L=null,T=null,C=null,I=null,y=new $t(0,0,0),w=0,X=!1,F=null,K=null,U=null,O=null,q=null;const mt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ft=!1,_t=0;const ht=s.getParameter(s.VERSION);ht.indexOf("WebGL")!==-1?(_t=parseFloat(/^WebGL (\d)/.exec(ht)[1]),ft=_t>=1):ht.indexOf("OpenGL ES")!==-1&&(_t=parseFloat(/^OpenGL ES (\d)/.exec(ht)[1]),ft=_t>=2);let vt=null,Tt={};const at=s.getParameter(s.SCISSOR_BOX),St=s.getParameter(s.VIEWPORT),Rt=new Ae().fromArray(at),zt=new Ae().fromArray(St);function Ot(H,Ut,kt,Qt){const Jt=new Uint8Array(4),de=s.createTexture();s.bindTexture(H,de),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<kt;Zt++)n&&(H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY)?s.texImage3D(Ut,0,s.RGBA,1,1,Qt,0,s.RGBA,s.UNSIGNED_BYTE,Jt):s.texImage2D(Ut+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Jt);return de}const Wt={};Wt[s.TEXTURE_2D]=Ot(s.TEXTURE_2D,s.TEXTURE_2D,1),Wt[s.TEXTURE_CUBE_MAP]=Ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Wt[s.TEXTURE_2D_ARRAY]=Ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Wt[s.TEXTURE_3D]=Ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Yt(s.DEPTH_TEST),l.setFunc(Do),Ft(!1),R(Jl),Yt(s.CULL_FACE),dt(ti);function Yt(H){d[H]!==!0&&(s.enable(H),d[H]=!0)}function Xt(H){d[H]!==!1&&(s.disable(H),d[H]=!1)}function Nt(H,Ut){return p[H]!==Ut?(s.bindFramebuffer(H,Ut),p[H]=Ut,n&&(H===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=Ut),H===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=Ut)),!0):!1}function N(H,Ut){let kt=v,Qt=!1;if(H)if(kt=g.get(Ut),kt===void 0&&(kt=[],g.set(Ut,kt)),H.isWebGLMultipleRenderTargets){const Jt=H.texture;if(kt.length!==Jt.length||kt[0]!==s.COLOR_ATTACHMENT0){for(let de=0,Zt=Jt.length;de<Zt;de++)kt[de]=s.COLOR_ATTACHMENT0+de;kt.length=Jt.length,Qt=!0}}else kt[0]!==s.COLOR_ATTACHMENT0&&(kt[0]=s.COLOR_ATTACHMENT0,Qt=!0);else kt[0]!==s.BACK&&(kt[0]=s.BACK,Qt=!0);Qt&&(e.isWebGL2?s.drawBuffers(kt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(kt))}function Et(H){return m!==H?(s.useProgram(H),m=H,!0):!1}const lt={[Oi]:s.FUNC_ADD,[Sf]:s.FUNC_SUBTRACT,[wf]:s.FUNC_REVERSE_SUBTRACT};if(n)lt[Ql]=s.MIN,lt[tc]=s.MAX;else{const H=t.get("EXT_blend_minmax");H!==null&&(lt[Ql]=H.MIN_EXT,lt[tc]=H.MAX_EXT)}const pt={[Ef]:s.ZERO,[Tf]:s.ONE,[Af]:s.SRC_COLOR,[ja]:s.SRC_ALPHA,[Uf]:s.SRC_ALPHA_SATURATE,[Lf]:s.DST_COLOR,[Rf]:s.DST_ALPHA,[Cf]:s.ONE_MINUS_SRC_COLOR,[Ja]:s.ONE_MINUS_SRC_ALPHA,[Df]:s.ONE_MINUS_DST_COLOR,[Pf]:s.ONE_MINUS_DST_ALPHA,[If]:s.CONSTANT_COLOR,[Nf]:s.ONE_MINUS_CONSTANT_COLOR,[zf]:s.CONSTANT_ALPHA,[Of]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(H,Ut,kt,Qt,Jt,de,Zt,pe,Me,ue){if(H===ti){f===!0&&(Xt(s.BLEND),f=!1);return}if(f===!1&&(Yt(s.BLEND),f=!0),H!==bf){if(H!==_||ue!==X){if((x!==Oi||T!==Oi)&&(s.blendEquation(s.FUNC_ADD),x=Oi,T=Oi),ue)switch(H){case Es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lo:s.blendFunc(s.ONE,s.ONE);break;case Zl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Zl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}b=null,L=null,C=null,I=null,y.set(0,0,0),w=0,_=H,X=ue}return}Jt=Jt||Ut,de=de||kt,Zt=Zt||Qt,(Ut!==x||Jt!==T)&&(s.blendEquationSeparate(lt[Ut],lt[Jt]),x=Ut,T=Jt),(kt!==b||Qt!==L||de!==C||Zt!==I)&&(s.blendFuncSeparate(pt[kt],pt[Qt],pt[de],pt[Zt]),b=kt,L=Qt,C=de,I=Zt),(pe.equals(y)===!1||Me!==w)&&(s.blendColor(pe.r,pe.g,pe.b,Me),y.copy(pe),w=Me),_=H,X=!1}function Ht(H,Ut){H.side===nn?Xt(s.CULL_FACE):Yt(s.CULL_FACE);let kt=H.side===hn;Ut&&(kt=!kt),Ft(kt),H.blending===Es&&H.transparent===!1?dt(ti):dt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),a.setMask(H.colorWrite);const Qt=H.stencilWrite;c.setTest(Qt),Qt&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),j(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Yt(s.SAMPLE_ALPHA_TO_COVERAGE):Xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(H){F!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),F=H)}function R(H){H!==yf?(Yt(s.CULL_FACE),H!==K&&(H===Jl?s.cullFace(s.BACK):H===Mf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Xt(s.CULL_FACE),K=H}function E(H){H!==U&&(ft&&s.lineWidth(H),U=H)}function j(H,Ut,kt){H?(Yt(s.POLYGON_OFFSET_FILL),(O!==Ut||q!==kt)&&(s.polygonOffset(Ut,kt),O=Ut,q=kt)):Xt(s.POLYGON_OFFSET_FILL)}function xt(H){H?Yt(s.SCISSOR_TEST):Xt(s.SCISSOR_TEST)}function wt(H){H===void 0&&(H=s.TEXTURE0+mt-1),vt!==H&&(s.activeTexture(H),vt=H)}function k(H,Ut,kt){kt===void 0&&(vt===null?kt=s.TEXTURE0+mt-1:kt=vt);let Qt=Tt[kt];Qt===void 0&&(Qt={type:void 0,texture:void 0},Tt[kt]=Qt),(Qt.type!==H||Qt.texture!==Ut)&&(vt!==kt&&(s.activeTexture(kt),vt=kt),s.bindTexture(H,Ut||Wt[H]),Qt.type=H,Qt.texture=Ut)}function $(){const H=Tt[vt];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function M(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function A(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function P(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(H){Rt.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),Rt.copy(H))}function it(H){zt.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),zt.copy(H))}function At(H,Ut){let kt=u.get(Ut);kt===void 0&&(kt=new WeakMap,u.set(Ut,kt));let Qt=kt.get(H);Qt===void 0&&(Qt=s.getUniformBlockIndex(Ut,H.name),kt.set(H,Qt))}function It(H,Ut){const Qt=u.get(Ut).get(H);h.get(Ut)!==Qt&&(s.uniformBlockBinding(Ut,Qt,H.__bindingPointIndex),h.set(Ut,Qt))}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},vt=null,Tt={},p={},g=new WeakMap,v=[],m=null,f=!1,_=null,x=null,b=null,L=null,T=null,C=null,I=null,y=new $t(0,0,0),w=0,X=!1,F=null,K=null,U=null,O=null,q=null,Rt.set(0,0,s.canvas.width,s.canvas.height),zt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Yt,disable:Xt,bindFramebuffer:Nt,drawBuffers:N,useProgram:Et,setBlending:dt,setMaterial:Ht,setFlipSided:Ft,setCullFace:R,setLineWidth:E,setPolygonOffset:j,setScissorTest:xt,activeTexture:wt,bindTexture:k,unbindTexture:$,compressedTexImage2D:Q,compressedTexImage3D:st,texImage2D:ct,texImage3D:J,updateUBOMapping:At,uniformBlockBinding:It,texStorage2D:nt,texStorage3D:gt,texSubImage2D:M,texSubImage3D:A,compressedTexSubImage2D:P,compressedTexSubImage3D:tt,scissor:Y,viewport:it,reset:Mt}}function u1(s,t,e,n,i,r,o){const a=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return p?new OffscreenCanvas(R,E):Fo("canvas")}function v(R,E,j,xt){let wt=1;if((R.width>xt||R.height>xt)&&(wt=xt/Math.max(R.width,R.height)),wt<1||E===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){const k=E?il:Math.floor,$=k(wt*R.width),Q=k(wt*R.height);u===void 0&&(u=g($,Q));const st=j?g($,Q):u;return st.width=$,st.height=Q,st.getContext("2d").drawImage(R,0,0,$,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+$+"x"+Q+")."),st}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function m(R){return Rc(R.width)&&Rc(R.height)}function f(R){return a?!1:R.wrapS!==Pn||R.wrapT!==Pn||R.minFilter!==ln&&R.minFilter!==bn}function _(R,E){return R.generateMipmaps&&E&&R.minFilter!==ln&&R.minFilter!==bn}function x(R){s.generateMipmap(R)}function b(R,E,j,xt,wt=!1){if(a===!1)return E;if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let k=E;if(E===s.RED&&(j===s.FLOAT&&(k=s.R32F),j===s.HALF_FLOAT&&(k=s.R16F),j===s.UNSIGNED_BYTE&&(k=s.R8)),E===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(k=s.R8UI),j===s.UNSIGNED_SHORT&&(k=s.R16UI),j===s.UNSIGNED_INT&&(k=s.R32UI),j===s.BYTE&&(k=s.R8I),j===s.SHORT&&(k=s.R16I),j===s.INT&&(k=s.R32I)),E===s.RG&&(j===s.FLOAT&&(k=s.RG32F),j===s.HALF_FLOAT&&(k=s.RG16F),j===s.UNSIGNED_BYTE&&(k=s.RG8)),E===s.RGBA){const $=wt?Io:ve.getTransfer(xt);j===s.FLOAT&&(k=s.RGBA32F),j===s.HALF_FLOAT&&(k=s.RGBA16F),j===s.UNSIGNED_BYTE&&(k=$===Se?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(k=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(k=s.RGB5_A1)}return(k===s.R16F||k===s.R32F||k===s.RG16F||k===s.RG32F||k===s.RGBA16F||k===s.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function L(R,E,j){return _(R,j)===!0||R.isFramebufferTexture&&R.minFilter!==ln&&R.minFilter!==bn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function T(R){return R===ln||R===ec||R===aa?s.NEAREST:s.LINEAR}function C(R){const E=R.target;E.removeEventListener("dispose",C),y(E),E.isVideoTexture&&h.delete(E)}function I(R){const E=R.target;E.removeEventListener("dispose",I),X(E)}function y(R){const E=n.get(R);if(E.__webglInit===void 0)return;const j=R.source,xt=d.get(j);if(xt){const wt=xt[E.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&w(R),Object.keys(xt).length===0&&d.delete(j)}n.remove(R)}function w(R){const E=n.get(R);s.deleteTexture(E.__webglTexture);const j=R.source,xt=d.get(j);delete xt[E.__cacheKey],o.memory.textures--}function X(R){const E=R.texture,j=n.get(R),xt=n.get(E);if(xt.__webglTexture!==void 0&&(s.deleteTexture(xt.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let wt=0;wt<6;wt++){if(Array.isArray(j.__webglFramebuffer[wt]))for(let k=0;k<j.__webglFramebuffer[wt].length;k++)s.deleteFramebuffer(j.__webglFramebuffer[wt][k]);else s.deleteFramebuffer(j.__webglFramebuffer[wt]);j.__webglDepthbuffer&&s.deleteRenderbuffer(j.__webglDepthbuffer[wt])}else{if(Array.isArray(j.__webglFramebuffer))for(let wt=0;wt<j.__webglFramebuffer.length;wt++)s.deleteFramebuffer(j.__webglFramebuffer[wt]);else s.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&s.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&s.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let wt=0;wt<j.__webglColorRenderbuffer.length;wt++)j.__webglColorRenderbuffer[wt]&&s.deleteRenderbuffer(j.__webglColorRenderbuffer[wt]);j.__webglDepthRenderbuffer&&s.deleteRenderbuffer(j.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let wt=0,k=E.length;wt<k;wt++){const $=n.get(E[wt]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(E[wt])}n.remove(E),n.remove(R)}let F=0;function K(){F=0}function U(){const R=F;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),F+=1,R}function O(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function q(R,E){const j=n.get(R);if(R.isVideoTexture&&Ht(R),R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){const xt=R.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(j,R,E);return}}e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+E)}function mt(R,E){const j=n.get(R);if(R.version>0&&j.__version!==R.version){Rt(j,R,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+E)}function ft(R,E){const j=n.get(R);if(R.version>0&&j.__version!==R.version){Rt(j,R,E);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+E)}function _t(R,E){const j=n.get(R);if(R.version>0&&j.__version!==R.version){zt(j,R,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+E)}const ht={[Uo]:s.REPEAT,[Pn]:s.CLAMP_TO_EDGE,[Qa]:s.MIRRORED_REPEAT},vt={[ln]:s.NEAREST,[ec]:s.NEAREST_MIPMAP_NEAREST,[aa]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[Yf]:s.LINEAR_MIPMAP_NEAREST,[_r]:s.LINEAR_MIPMAP_LINEAR},Tt={[od]:s.NEVER,[fd]:s.ALWAYS,[ad]:s.LESS,[gu]:s.LEQUAL,[ld]:s.EQUAL,[ud]:s.GEQUAL,[cd]:s.GREATER,[hd]:s.NOTEQUAL};function at(R,E,j){if(j?(s.texParameteri(R,s.TEXTURE_WRAP_S,ht[E.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ht[E.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ht[E.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,vt[E.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,vt[E.minFilter])):(s.texParameteri(R,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(R,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(E.wrapS!==Pn||E.wrapT!==Pn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(R,s.TEXTURE_MAG_FILTER,T(E.magFilter)),s.texParameteri(R,s.TEXTURE_MIN_FILTER,T(E.minFilter)),E.minFilter!==ln&&E.minFilter!==bn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Tt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const xt=t.get("EXT_texture_filter_anisotropic");if(E.magFilter===ln||E.minFilter!==aa&&E.minFilter!==_r||E.type===di&&t.has("OES_texture_float_linear")===!1||a===!1&&E.type===Nn&&t.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(s.texParameterf(R,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function St(R,E){let j=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",C));const xt=E.source;let wt=d.get(xt);wt===void 0&&(wt={},d.set(xt,wt));const k=O(E);if(k!==R.__cacheKey){wt[k]===void 0&&(wt[k]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),wt[k].usedTimes++;const $=wt[R.__cacheKey];$!==void 0&&(wt[R.__cacheKey].usedTimes--,$.usedTimes===0&&w(E)),R.__cacheKey=k,R.__webglTexture=wt[k].texture}return j}function Rt(R,E,j){let xt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(xt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(xt=s.TEXTURE_3D);const wt=St(R,E),k=E.source;e.bindTexture(xt,R.__webglTexture,s.TEXTURE0+j);const $=n.get(k);if(k.version!==$.__version||wt===!0){e.activeTexture(s.TEXTURE0+j);const Q=ve.getPrimaries(ve.workingColorSpace),st=E.colorSpace===Sn?null:ve.getPrimaries(E.colorSpace),M=E.colorSpace===Sn||Q===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,M);const A=f(E)&&m(E.image)===!1;let P=v(E.image,A,!1,i.maxTextureSize);P=Ft(E,P);const tt=m(P)||a,nt=r.convert(E.format,E.colorSpace);let gt=r.convert(E.type),ct=b(E.internalFormat,nt,gt,E.colorSpace,E.isVideoTexture);at(xt,E,tt);let J;const Y=E.mipmaps,it=a&&E.isVideoTexture!==!0&&ct!==du,At=$.__version===void 0||wt===!0,It=L(E,P,tt);if(E.isDepthTexture)ct=s.DEPTH_COMPONENT,a?E.type===di?ct=s.DEPTH_COMPONENT32F:E.type===fi?ct=s.DEPTH_COMPONENT24:E.type===Bi?ct=s.DEPTH24_STENCIL8:ct=s.DEPTH_COMPONENT16:E.type===di&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Hi&&ct===s.DEPTH_COMPONENT&&E.type!==Ml&&E.type!==fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=fi,gt=r.convert(E.type)),E.format===Ps&&ct===s.DEPTH_COMPONENT&&(ct=s.DEPTH_STENCIL,E.type!==Bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Bi,gt=r.convert(E.type))),At&&(it?e.texStorage2D(s.TEXTURE_2D,1,ct,P.width,P.height):e.texImage2D(s.TEXTURE_2D,0,ct,P.width,P.height,0,nt,gt,null));else if(E.isDataTexture)if(Y.length>0&&tt){it&&At&&e.texStorage2D(s.TEXTURE_2D,It,ct,Y[0].width,Y[0].height);for(let Mt=0,H=Y.length;Mt<H;Mt++)J=Y[Mt],it?e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,J.width,J.height,nt,gt,J.data):e.texImage2D(s.TEXTURE_2D,Mt,ct,J.width,J.height,0,nt,gt,J.data);E.generateMipmaps=!1}else it?(At&&e.texStorage2D(s.TEXTURE_2D,It,ct,P.width,P.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,P.width,P.height,nt,gt,P.data)):e.texImage2D(s.TEXTURE_2D,0,ct,P.width,P.height,0,nt,gt,P.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){it&&At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,It,ct,Y[0].width,Y[0].height,P.depth);for(let Mt=0,H=Y.length;Mt<H;Mt++)J=Y[Mt],E.format!==Ln?nt!==null?it?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,J.width,J.height,P.depth,nt,J.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Mt,ct,J.width,J.height,P.depth,0,J.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?e.texSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,J.width,J.height,P.depth,nt,gt,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Mt,ct,J.width,J.height,P.depth,0,nt,gt,J.data)}else{it&&At&&e.texStorage2D(s.TEXTURE_2D,It,ct,Y[0].width,Y[0].height);for(let Mt=0,H=Y.length;Mt<H;Mt++)J=Y[Mt],E.format!==Ln?nt!==null?it?e.compressedTexSubImage2D(s.TEXTURE_2D,Mt,0,0,J.width,J.height,nt,J.data):e.compressedTexImage2D(s.TEXTURE_2D,Mt,ct,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,J.width,J.height,nt,gt,J.data):e.texImage2D(s.TEXTURE_2D,Mt,ct,J.width,J.height,0,nt,gt,J.data)}else if(E.isDataArrayTexture)it?(At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,It,ct,P.width,P.height,P.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,nt,gt,P.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,ct,P.width,P.height,P.depth,0,nt,gt,P.data);else if(E.isData3DTexture)it?(At&&e.texStorage3D(s.TEXTURE_3D,It,ct,P.width,P.height,P.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,nt,gt,P.data)):e.texImage3D(s.TEXTURE_3D,0,ct,P.width,P.height,P.depth,0,nt,gt,P.data);else if(E.isFramebufferTexture){if(At)if(it)e.texStorage2D(s.TEXTURE_2D,It,ct,P.width,P.height);else{let Mt=P.width,H=P.height;for(let Ut=0;Ut<It;Ut++)e.texImage2D(s.TEXTURE_2D,Ut,ct,Mt,H,0,nt,gt,null),Mt>>=1,H>>=1}}else if(Y.length>0&&tt){it&&At&&e.texStorage2D(s.TEXTURE_2D,It,ct,Y[0].width,Y[0].height);for(let Mt=0,H=Y.length;Mt<H;Mt++)J=Y[Mt],it?e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,nt,gt,J):e.texImage2D(s.TEXTURE_2D,Mt,ct,nt,gt,J);E.generateMipmaps=!1}else it?(At&&e.texStorage2D(s.TEXTURE_2D,It,ct,P.width,P.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt,gt,P)):e.texImage2D(s.TEXTURE_2D,0,ct,nt,gt,P);_(E,tt)&&x(xt),$.__version=k.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function zt(R,E,j){if(E.image.length!==6)return;const xt=St(R,E),wt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+j);const k=n.get(wt);if(wt.version!==k.__version||xt===!0){e.activeTexture(s.TEXTURE0+j);const $=ve.getPrimaries(ve.workingColorSpace),Q=E.colorSpace===Sn?null:ve.getPrimaries(E.colorSpace),st=E.colorSpace===Sn||$===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const M=E.isCompressedTexture||E.image[0].isCompressedTexture,A=E.image[0]&&E.image[0].isDataTexture,P=[];for(let Mt=0;Mt<6;Mt++)!M&&!A?P[Mt]=v(E.image[Mt],!1,!0,i.maxCubemapSize):P[Mt]=A?E.image[Mt].image:E.image[Mt],P[Mt]=Ft(E,P[Mt]);const tt=P[0],nt=m(tt)||a,gt=r.convert(E.format,E.colorSpace),ct=r.convert(E.type),J=b(E.internalFormat,gt,ct,E.colorSpace),Y=a&&E.isVideoTexture!==!0,it=k.__version===void 0||xt===!0;let At=L(E,tt,nt);at(s.TEXTURE_CUBE_MAP,E,nt);let It;if(M){Y&&it&&e.texStorage2D(s.TEXTURE_CUBE_MAP,At,J,tt.width,tt.height);for(let Mt=0;Mt<6;Mt++){It=P[Mt].mipmaps;for(let H=0;H<It.length;H++){const Ut=It[H];E.format!==Ln?gt!==null?Y?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H,0,0,Ut.width,Ut.height,gt,Ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H,J,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H,0,0,Ut.width,Ut.height,gt,ct,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H,J,Ut.width,Ut.height,0,gt,ct,Ut.data)}}}else{It=E.mipmaps,Y&&it&&(It.length>0&&At++,e.texStorage2D(s.TEXTURE_CUBE_MAP,At,J,P[0].width,P[0].height));for(let Mt=0;Mt<6;Mt++)if(A){Y?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,P[Mt].width,P[Mt].height,gt,ct,P[Mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,J,P[Mt].width,P[Mt].height,0,gt,ct,P[Mt].data);for(let H=0;H<It.length;H++){const kt=It[H].image[Mt].image;Y?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H+1,0,0,kt.width,kt.height,gt,ct,kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H+1,J,kt.width,kt.height,0,gt,ct,kt.data)}}else{Y?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,gt,ct,P[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,J,gt,ct,P[Mt]);for(let H=0;H<It.length;H++){const Ut=It[H];Y?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H+1,0,0,gt,ct,Ut.image[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H+1,J,gt,ct,Ut.image[Mt])}}}_(E,nt)&&x(s.TEXTURE_CUBE_MAP),k.__version=wt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ot(R,E,j,xt,wt,k){const $=r.convert(j.format,j.colorSpace),Q=r.convert(j.type),st=b(j.internalFormat,$,Q,j.colorSpace);if(!n.get(E).__hasExternalTextures){const A=Math.max(1,E.width>>k),P=Math.max(1,E.height>>k);wt===s.TEXTURE_3D||wt===s.TEXTURE_2D_ARRAY?e.texImage3D(wt,k,st,A,P,E.depth,0,$,Q,null):e.texImage2D(wt,k,st,A,P,0,$,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),dt(E)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,wt,n.get(j).__webglTexture,0,pt(E)):(wt===s.TEXTURE_2D||wt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xt,wt,n.get(j).__webglTexture,k),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wt(R,E,j){if(s.bindRenderbuffer(s.RENDERBUFFER,R),E.depthBuffer&&!E.stencilBuffer){let xt=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(j||dt(E)){const wt=E.depthTexture;wt&&wt.isDepthTexture&&(wt.type===di?xt=s.DEPTH_COMPONENT32F:wt.type===fi&&(xt=s.DEPTH_COMPONENT24));const k=pt(E);dt(E)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,k,xt,E.width,E.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,k,xt,E.width,E.height)}else s.renderbufferStorage(s.RENDERBUFFER,xt,E.width,E.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,R)}else if(E.depthBuffer&&E.stencilBuffer){const xt=pt(E);j&&dt(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,s.DEPTH24_STENCIL8,E.width,E.height):dt(E)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,s.DEPTH24_STENCIL8,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,R)}else{const xt=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let wt=0;wt<xt.length;wt++){const k=xt[wt],$=r.convert(k.format,k.colorSpace),Q=r.convert(k.type),st=b(k.internalFormat,$,Q,k.colorSpace),M=pt(E);j&&dt(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,M,st,E.width,E.height):dt(E)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,M,st,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,st,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Yt(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),q(E.depthTexture,0);const xt=n.get(E.depthTexture).__webglTexture,wt=pt(E);if(E.depthTexture.format===Hi)dt(E)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xt,0,wt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xt,0);else if(E.depthTexture.format===Ps)dt(E)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xt,0,wt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Xt(R){const E=n.get(R),j=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Yt(E.__webglFramebuffer,R)}else if(j){E.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[xt]),E.__webglDepthbuffer[xt]=s.createRenderbuffer(),Wt(E.__webglDepthbuffer[xt],R,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=s.createRenderbuffer(),Wt(E.__webglDepthbuffer,R,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(R,E,j){const xt=n.get(R);E!==void 0&&Ot(xt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Xt(R)}function N(R){const E=R.texture,j=n.get(R),xt=n.get(E);R.addEventListener("dispose",I),R.isWebGLMultipleRenderTargets!==!0&&(xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture()),xt.__version=E.version,o.memory.textures++);const wt=R.isWebGLCubeRenderTarget===!0,k=R.isWebGLMultipleRenderTargets===!0,$=m(R)||a;if(wt){j.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(a&&E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer[Q]=[];for(let st=0;st<E.mipmaps.length;st++)j.__webglFramebuffer[Q][st]=s.createFramebuffer()}else j.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)j.__webglFramebuffer[Q]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(k)if(i.drawBuffers){const Q=R.texture;for(let st=0,M=Q.length;st<M;st++){const A=n.get(Q[st]);A.__webglTexture===void 0&&(A.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&dt(R)===!1){const Q=k?E:[E];j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let st=0;st<Q.length;st++){const M=Q[st];j.__webglColorRenderbuffer[st]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[st]);const A=r.convert(M.format,M.colorSpace),P=r.convert(M.type),tt=b(M.internalFormat,A,P,M.colorSpace,R.isXRRenderTarget===!0),nt=pt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,tt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,j.__webglColorRenderbuffer[st])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),Wt(j.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(wt){e.bindTexture(s.TEXTURE_CUBE_MAP,xt.__webglTexture),at(s.TEXTURE_CUBE_MAP,E,$);for(let Q=0;Q<6;Q++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)Ot(j.__webglFramebuffer[Q][st],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,st);else Ot(j.__webglFramebuffer[Q],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);_(E,$)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(k){const Q=R.texture;for(let st=0,M=Q.length;st<M;st++){const A=Q[st],P=n.get(A);e.bindTexture(s.TEXTURE_2D,P.__webglTexture),at(s.TEXTURE_2D,A,$),Ot(j.__webglFramebuffer,R,A,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,0),_(A,$)&&x(s.TEXTURE_2D)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?Q=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Q,xt.__webglTexture),at(Q,E,$),a&&E.mipmaps&&E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)Ot(j.__webglFramebuffer[st],R,E,s.COLOR_ATTACHMENT0,Q,st);else Ot(j.__webglFramebuffer,R,E,s.COLOR_ATTACHMENT0,Q,0);_(E,$)&&x(Q),e.unbindTexture()}R.depthBuffer&&Xt(R)}function Et(R){const E=m(R)||a,j=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let xt=0,wt=j.length;xt<wt;xt++){const k=j[xt];if(_(k,E)){const $=R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Q=n.get(k).__webglTexture;e.bindTexture($,Q),x($),e.unbindTexture()}}}function lt(R){if(a&&R.samples>0&&dt(R)===!1){const E=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],j=R.width,xt=R.height;let wt=s.COLOR_BUFFER_BIT;const k=[],$=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=n.get(R),st=R.isWebGLMultipleRenderTargets===!0;if(st)for(let M=0;M<E.length;M++)e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+M,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+M,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let M=0;M<E.length;M++){k.push(s.COLOR_ATTACHMENT0+M),R.depthBuffer&&k.push($);const A=Q.__ignoreDepthValues!==void 0?Q.__ignoreDepthValues:!1;if(A===!1&&(R.depthBuffer&&(wt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&(wt|=s.STENCIL_BUFFER_BIT)),st&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Q.__webglColorRenderbuffer[M]),A===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[$]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[$])),st){const P=n.get(E[M]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,j,xt,0,0,j,xt,wt,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,k)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),st)for(let M=0;M<E.length;M++){e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+M,s.RENDERBUFFER,Q.__webglColorRenderbuffer[M]);const A=n.get(E[M]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+M,s.TEXTURE_2D,A,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}}function pt(R){return Math.min(i.maxSamples,R.samples)}function dt(R){const E=n.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ht(R){const E=o.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Ft(R,E){const j=R.colorSpace,xt=R.format,wt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===el||j!==ii&&j!==Sn&&(ve.getTransfer(j)===Se?a===!1?t.has("EXT_sRGB")===!0&&xt===Ln?(R.format=el,R.minFilter=bn,R.generateMipmaps=!1):E=xu.sRGBToLinear(E):(xt!==Ln||wt!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),E}this.allocateTextureUnit=U,this.resetTextureUnits=K,this.setTexture2D=q,this.setTexture2DArray=mt,this.setTexture3D=ft,this.setTextureCube=_t,this.rebindTextures=Nt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=dt}function f1(s,t,e){const n=e.isWebGL2;function i(r,o=Sn){let a;const l=ve.getTransfer(o);if(r===mi)return s.UNSIGNED_BYTE;if(r===lu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===cu)return s.UNSIGNED_SHORT_5_5_5_1;if(r===jf)return s.BYTE;if(r===Jf)return s.SHORT;if(r===Ml)return s.UNSIGNED_SHORT;if(r===au)return s.INT;if(r===fi)return s.UNSIGNED_INT;if(r===di)return s.FLOAT;if(r===Nn)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Zf)return s.ALPHA;if(r===Ln)return s.RGBA;if(r===Kf)return s.LUMINANCE;if(r===Qf)return s.LUMINANCE_ALPHA;if(r===Hi)return s.DEPTH_COMPONENT;if(r===Ps)return s.DEPTH_STENCIL;if(r===el)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===td)return s.RED;if(r===hu)return s.RED_INTEGER;if(r===ed)return s.RG;if(r===uu)return s.RG_INTEGER;if(r===fu)return s.RGBA_INTEGER;if(r===la||r===ca||r===ha||r===ua)if(l===Se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===la)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===la)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ca)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ha)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ua)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===nc||r===ic||r===sc||r===rc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===nc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ic)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===sc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===rc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===du)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===oc||r===ac)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===oc)return l===Se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ac)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===lc||r===cc||r===hc||r===uc||r===fc||r===dc||r===pc||r===mc||r===gc||r===vc||r===xc||r===_c||r===yc||r===Mc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===lc)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===cc)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===hc)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===uc)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===fc)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===dc)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===pc)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===mc)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===gc)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===vc)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===xc)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===_c)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===yc)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Mc)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fa||r===bc||r===Sc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===fa)return l===Se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===bc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Sc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===nd||r===wc||r===Ec||r===Tc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===fa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===wc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ec)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Tc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Bi?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class d1 extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ye extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const p1={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p1)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class m1 extends Hs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const v=e.getContextAttributes();let m=null,f=null;const _=[],x=[],b=new Ct;let L=null;const T=new cn;T.layers.enable(1),T.viewport=new Ae;const C=new cn;C.layers.enable(2),C.viewport=new Ae;const I=[T,C],y=new d1;y.layers.enable(1),y.layers.enable(2);let w=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let St=_[at];return St===void 0&&(St=new za,_[at]=St),St.getTargetRaySpace()},this.getControllerGrip=function(at){let St=_[at];return St===void 0&&(St=new za,_[at]=St),St.getGripSpace()},this.getHand=function(at){let St=_[at];return St===void 0&&(St=new za,_[at]=St),St.getHandSpace()};function F(at){const St=x.indexOf(at.inputSource);if(St===-1)return;const Rt=_[St];Rt!==void 0&&(Rt.update(at.inputSource,at.frame,c||o),Rt.dispatchEvent({type:at.type,data:at.inputSource}))}function K(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",U);for(let at=0;at<_.length;at++){const St=x[at];St!==null&&(x[at]=null,_[at].disconnect(St))}w=null,X=null,t.setRenderTarget(m),p=null,d=null,u=null,i=null,f=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(at){if(i=at,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",K),i.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const St={antialias:i.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new wn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let St=null,Rt=null,zt=null;v.depth&&(zt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?Ps:Hi,Rt=v.stencil?Bi:fi);const Ot={colorFormat:e.RGBA8,depthFormat:zt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Ot),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new wn(d.textureWidth,d.textureHeight,{format:Ln,type:mi,depthTexture:new Cu(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});const Wt=t.properties.get(f);Wt.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Tt.setContext(i),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function U(at){for(let St=0;St<at.removed.length;St++){const Rt=at.removed[St],zt=x.indexOf(Rt);zt>=0&&(x[zt]=null,_[zt].disconnect(Rt))}for(let St=0;St<at.added.length;St++){const Rt=at.added[St];let zt=x.indexOf(Rt);if(zt===-1){for(let Wt=0;Wt<_.length;Wt++)if(Wt>=x.length){x.push(Rt),zt=Wt;break}else if(x[Wt]===null){x[Wt]=Rt,zt=Wt;break}if(zt===-1)break}const Ot=_[zt];Ot&&Ot.connect(Rt)}}const O=new z,q=new z;function mt(at,St,Rt){O.setFromMatrixPosition(St.matrixWorld),q.setFromMatrixPosition(Rt.matrixWorld);const zt=O.distanceTo(q),Ot=St.projectionMatrix.elements,Wt=Rt.projectionMatrix.elements,Yt=Ot[14]/(Ot[10]-1),Xt=Ot[14]/(Ot[10]+1),Nt=(Ot[9]+1)/Ot[5],N=(Ot[9]-1)/Ot[5],Et=(Ot[8]-1)/Ot[0],lt=(Wt[8]+1)/Wt[0],pt=Yt*Et,dt=Yt*lt,Ht=zt/(-Et+lt),Ft=Ht*-Et;St.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(Ft),at.translateZ(Ht),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert();const R=Yt+Ht,E=Xt+Ht,j=pt-Ft,xt=dt+(zt-Ft),wt=Nt*Xt/E*R,k=N*Xt/E*R;at.projectionMatrix.makePerspective(j,xt,wt,k,R,E),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}function ft(at,St){St===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(St.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(i===null)return;y.near=C.near=T.near=at.near,y.far=C.far=T.far=at.far,(w!==y.near||X!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),w=y.near,X=y.far);const St=at.parent,Rt=y.cameras;ft(y,St);for(let zt=0;zt<Rt.length;zt++)ft(Rt[zt],St);Rt.length===2?mt(y,T,C):y.projectionMatrix.copy(T.projectionMatrix),_t(at,y,St)};function _t(at,St,Rt){Rt===null?at.matrix.copy(St.matrixWorld):(at.matrix.copy(Rt.matrixWorld),at.matrix.invert(),at.matrix.multiply(St.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(St.projectionMatrix),at.projectionMatrixInverse.copy(St.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=nl*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(at){l=at,d!==null&&(d.fixedFoveation=at),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=at)};let ht=null;function vt(at,St){if(h=St.getViewerPose(c||o),g=St,h!==null){const Rt=h.views;p!==null&&(t.setRenderTargetFramebuffer(f,p.framebuffer),t.setRenderTarget(f));let zt=!1;Rt.length!==y.cameras.length&&(y.cameras.length=0,zt=!0);for(let Ot=0;Ot<Rt.length;Ot++){const Wt=Rt[Ot];let Yt=null;if(p!==null)Yt=p.getViewport(Wt);else{const Nt=u.getViewSubImage(d,Wt);Yt=Nt.viewport,Ot===0&&(t.setRenderTargetTextures(f,Nt.colorTexture,d.ignoreDepthValues?void 0:Nt.depthStencilTexture),t.setRenderTarget(f))}let Xt=I[Ot];Xt===void 0&&(Xt=new cn,Xt.layers.enable(Ot),Xt.viewport=new Ae,I[Ot]=Xt),Xt.matrix.fromArray(Wt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Wt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Ot===0&&(y.matrix.copy(Xt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),zt===!0&&y.cameras.push(Xt)}}for(let Rt=0;Rt<_.length;Rt++){const zt=x[Rt],Ot=_[Rt];zt!==null&&Ot!==void 0&&Ot.update(zt,St,c||o)}ht&&ht(at,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),g=null}const Tt=new Au;Tt.setAnimationLoop(vt),this.setAnimationLoop=function(at){ht=at},this.dispose=function(){}}}function g1(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,wu(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,_,x,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,_,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===hn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===hn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const _=t.get(f).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;const x=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*x,e(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,_,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===hn&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const _=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function v1(s,t,e,n){let i={},r={},o=[];const a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,x){const b=x.program;n.uniformBlockBinding(_,b)}function c(_,x){let b=i[_.id];b===void 0&&(g(_),b=h(_),i[_.id]=b,_.addEventListener("dispose",m));const L=x.program;n.updateUBOMapping(_,L);const T=t.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){const x=u();_.__bindingPointIndex=x;const b=s.createBuffer(),L=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,L,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,b),b}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const x=i[_.id],b=_.uniforms,L=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,C=b.length;T<C;T++){const I=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,w=I.length;y<w;y++){const X=I[y];if(p(X,T,y,L)===!0){const F=X.__offset,K=Array.isArray(X.value)?X.value:[X.value];let U=0;for(let O=0;O<K.length;O++){const q=K[O],mt=v(q);typeof q=="number"||typeof q=="boolean"?(X.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,F+U,X.__data)):q.isMatrix3?(X.__data[0]=q.elements[0],X.__data[1]=q.elements[1],X.__data[2]=q.elements[2],X.__data[3]=0,X.__data[4]=q.elements[3],X.__data[5]=q.elements[4],X.__data[6]=q.elements[5],X.__data[7]=0,X.__data[8]=q.elements[6],X.__data[9]=q.elements[7],X.__data[10]=q.elements[8],X.__data[11]=0):(q.toArray(X.__data,U),U+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,X.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(_,x,b,L){const T=_.value,C=x+"_"+b;if(L[C]===void 0)return typeof T=="number"||typeof T=="boolean"?L[C]=T:L[C]=T.clone(),!0;{const I=L[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return L[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(_){const x=_.uniforms;let b=0;const L=16;for(let C=0,I=x.length;C<I;C++){const y=Array.isArray(x[C])?x[C]:[x[C]];for(let w=0,X=y.length;w<X;w++){const F=y[w],K=Array.isArray(F.value)?F.value:[F.value];for(let U=0,O=K.length;U<O;U++){const q=K[U],mt=v(q),ft=b%L;ft!==0&&L-ft<mt.boundary&&(b+=L-ft),F.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=mt.storage}}}const T=b%L;return T>0&&(b+=L-T),_.__size=b,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){const x=_.target;x.removeEventListener("dispose",m);const b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function f(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}class Al{constructor(t={}){const{canvas:e=pd(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;const p=new Uint32Array(4),g=new Int32Array(4);let v=null,m=null;const f=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this._useLegacyLights=!1,this.toneMapping=pi,this.toneMappingExposure=1;const x=this;let b=!1,L=0,T=0,C=null,I=-1,y=null;const w=new Ae,X=new Ae;let F=null;const K=new $t(0);let U=0,O=e.width,q=e.height,mt=1,ft=null,_t=null;const ht=new Ae(0,0,O,q),vt=new Ae(0,0,O,q);let Tt=!1;const at=new wl;let St=!1,Rt=!1,zt=null;const Ot=new fe,Wt=new Ct,Yt=new z,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Nt(){return C===null?mt:1}let N=n;function Et(S,V){for(let Z=0;Z<S.length;Z++){const rt=S[Z],et=e.getContext(rt,V);if(et!==null)return et}return null}try{const S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_l}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",H,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),N===null){const V=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&V.shift(),N=Et(V,S),N===null)throw Et(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let lt,pt,dt,Ht,Ft,R,E,j,xt,wt,k,$,Q,st,M,A,P,tt,nt,gt,ct,J,Y,it;function At(){lt=new Am(N),pt=new Mm(N,lt,t),lt.init(pt),J=new f1(N,lt,pt),dt=new h1(N,lt,pt),Ht=new Pm(N),Ft=new Jg,R=new u1(N,lt,dt,Ft,pt,J,Ht),E=new Sm(x),j=new Tm(x),xt=new Fd(N,pt),Y=new _m(N,lt,xt,pt),wt=new Cm(N,xt,Ht,Y),k=new Im(N,wt,xt,Ht),nt=new Um(N,pt,R),A=new bm(Ft),$=new jg(x,E,j,lt,pt,Y,A),Q=new g1(x,Ft),st=new Kg,M=new s1(lt,pt),tt=new xm(x,E,j,dt,k,d,l),P=new c1(x,k,pt),it=new v1(N,Ht,pt,dt),gt=new ym(N,lt,Ht,pt),ct=new Rm(N,lt,Ht,pt),Ht.programs=$.programs,x.capabilities=pt,x.extensions=lt,x.properties=Ft,x.renderLists=st,x.shadowMap=P,x.state=dt,x.info=Ht}At();const It=new m1(x,N);this.xr=It,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const S=lt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=lt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(S){S!==void 0&&(mt=S,this.setSize(O,q,!1))},this.getSize=function(S){return S.set(O,q)},this.setSize=function(S,V,Z=!0){if(It.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=S,q=V,e.width=Math.floor(S*mt),e.height=Math.floor(V*mt),Z===!0&&(e.style.width=S+"px",e.style.height=V+"px"),this.setViewport(0,0,S,V)},this.getDrawingBufferSize=function(S){return S.set(O*mt,q*mt).floor()},this.setDrawingBufferSize=function(S,V,Z){O=S,q=V,mt=Z,e.width=Math.floor(S*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,S,V)},this.getCurrentViewport=function(S){return S.copy(w)},this.getViewport=function(S){return S.copy(ht)},this.setViewport=function(S,V,Z,rt){S.isVector4?ht.set(S.x,S.y,S.z,S.w):ht.set(S,V,Z,rt),dt.viewport(w.copy(ht).multiplyScalar(mt).floor())},this.getScissor=function(S){return S.copy(vt)},this.setScissor=function(S,V,Z,rt){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,V,Z,rt),dt.scissor(X.copy(vt).multiplyScalar(mt).floor())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(S){dt.setScissorTest(Tt=S)},this.setOpaqueSort=function(S){ft=S},this.setTransparentSort=function(S){_t=S},this.getClearColor=function(S){return S.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(S=!0,V=!0,Z=!0){let rt=0;if(S){let et=!1;if(C!==null){const Dt=C.texture.format;et=Dt===fu||Dt===uu||Dt===hu}if(et){const Dt=C.texture.type,Gt=Dt===mi||Dt===fi||Dt===Ml||Dt===Bi||Dt===lu||Dt===cu,qt=tt.getClearColor(),Kt=tt.getClearAlpha(),te=qt.r,ee=qt.g,ne=qt.b;Gt?(p[0]=te,p[1]=ee,p[2]=ne,p[3]=Kt,N.clearBufferuiv(N.COLOR,0,p)):(g[0]=te,g[1]=ee,g[2]=ne,g[3]=Kt,N.clearBufferiv(N.COLOR,0,g))}else rt|=N.COLOR_BUFFER_BIT}V&&(rt|=N.DEPTH_BUFFER_BIT),Z&&(rt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",H,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),st.dispose(),M.dispose(),Ft.dispose(),E.dispose(),j.dispose(),k.dispose(),Y.dispose(),it.dispose(),$.dispose(),It.dispose(),It.removeEventListener("sessionstart",Me),It.removeEventListener("sessionend",ue),zt&&(zt.dispose(),zt=null),D.stop()};function Mt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const S=Ht.autoReset,V=P.enabled,Z=P.autoUpdate,rt=P.needsUpdate,et=P.type;At(),Ht.autoReset=S,P.enabled=V,P.autoUpdate=Z,P.needsUpdate=rt,P.type=et}function Ut(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function kt(S){const V=S.target;V.removeEventListener("dispose",kt),Qt(V)}function Qt(S){Jt(S),Ft.remove(S)}function Jt(S){const V=Ft.get(S).programs;V!==void 0&&(V.forEach(function(Z){$.releaseProgram(Z)}),S.isShaderMaterial&&$.releaseShaderCache(S))}this.renderBufferDirect=function(S,V,Z,rt,et,Dt){V===null&&(V=Xt);const Gt=et.isMesh&&et.matrixWorld.determinant()<0,qt=ie(S,V,Z,rt,et);dt.setMaterial(rt,Gt);let Kt=Z.index,te=1;if(rt.wireframe===!0){if(Kt=wt.getWireframeAttribute(Z),Kt===void 0)return;te=2}const ee=Z.drawRange,ne=Z.attributes.position;let be=ee.start*te,qe=(ee.start+ee.count)*te;Dt!==null&&(be=Math.max(be,Dt.start*te),qe=Math.min(qe,(Dt.start+Dt.count)*te)),Kt!==null?(be=Math.max(be,0),qe=Math.min(qe,Kt.count)):ne!=null&&(be=Math.max(be,0),qe=Math.min(qe,ne.count));const Oe=qe-be;if(Oe<0||Oe===1/0)return;Y.setup(et,rt,qt,Z,Kt);let En,Re=gt;if(Kt!==null&&(En=xt.get(Kt),Re=ct,Re.setIndex(En)),et.isMesh)rt.wireframe===!0?(dt.setLineWidth(rt.wireframeLinewidth*Nt()),Re.setMode(N.LINES)):Re.setMode(N.TRIANGLES);else if(et.isLine){let le=rt.linewidth;le===void 0&&(le=1),dt.setLineWidth(le*Nt()),et.isLineSegments?Re.setMode(N.LINES):et.isLineLoop?Re.setMode(N.LINE_LOOP):Re.setMode(N.LINE_STRIP)}else et.isPoints?Re.setMode(N.POINTS):et.isSprite&&Re.setMode(N.TRIANGLES);if(et.isBatchedMesh)Re.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else if(et.isInstancedMesh)Re.renderInstances(be,Oe,et.count);else if(Z.isInstancedBufferGeometry){const le=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ia=Math.min(Z.instanceCount,le);Re.renderInstances(be,Oe,ia)}else Re.render(be,Oe)};function de(S,V,Z){S.transparent===!0&&S.side===nn&&S.forceSinglePass===!1?(S.side=hn,S.needsUpdate=!0,Pt(S,V,Z),S.side=ni,S.needsUpdate=!0,Pt(S,V,Z),S.side=nn):Pt(S,V,Z)}this.compile=function(S,V,Z=null){Z===null&&(Z=S),m=M.get(Z),m.init(),_.push(m),Z.traverseVisible(function(et){et.isLight&&et.layers.test(V.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),S!==Z&&S.traverseVisible(function(et){et.isLight&&et.layers.test(V.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),m.setupLights(x._useLegacyLights);const rt=new Set;return S.traverse(function(et){const Dt=et.material;if(Dt)if(Array.isArray(Dt))for(let Gt=0;Gt<Dt.length;Gt++){const qt=Dt[Gt];de(qt,Z,et),rt.add(qt)}else de(Dt,Z,et),rt.add(Dt)}),_.pop(),m=null,rt},this.compileAsync=function(S,V,Z=null){const rt=this.compile(S,V,Z);return new Promise(et=>{function Dt(){if(rt.forEach(function(Gt){Ft.get(Gt).currentProgram.isReady()&&rt.delete(Gt)}),rt.size===0){et(S);return}setTimeout(Dt,10)}lt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Zt=null;function pe(S){Zt&&Zt(S)}function Me(){D.stop()}function ue(){D.start()}const D=new Au;D.setAnimationLoop(pe),typeof self<"u"&&D.setContext(self),this.setAnimationLoop=function(S){Zt=S,It.setAnimationLoop(S),S===null?D.stop():D.start()},It.addEventListener("sessionstart",Me),It.addEventListener("sessionend",ue),this.render=function(S,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(It.cameraAutoUpdate===!0&&It.updateCamera(V),V=It.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,V,C),m=M.get(S,_.length),m.init(),_.push(m),Ot.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),at.setFromProjectionMatrix(Ot),Rt=this.localClippingEnabled,St=A.init(this.clippingPlanes,Rt),v=st.get(S,f.length),v.init(),f.push(v),B(S,V,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(ft,_t),this.info.render.frame++,St===!0&&A.beginShadows();const Z=m.state.shadowsArray;if(P.render(Z,S,V),St===!0&&A.endShadows(),this.info.autoReset===!0&&this.info.reset(),tt.render(v,S),m.setupLights(x._useLegacyLights),V.isArrayCamera){const rt=V.cameras;for(let et=0,Dt=rt.length;et<Dt;et++){const Gt=rt[et];G(v,S,Gt,Gt.viewport)}}else G(v,S,V);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(x,S,V),Y.resetDefaultState(),I=-1,y=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function B(S,V,Z,rt){if(S.visible===!1)return;if(S.layers.test(V.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(V);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||at.intersectsSprite(S)){rt&&Yt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ot);const Gt=k.update(S),qt=S.material;qt.visible&&v.push(S,Gt,qt,Z,Yt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||at.intersectsObject(S))){const Gt=k.update(S),qt=S.material;if(rt&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Yt.copy(S.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),Yt.copy(Gt.boundingSphere.center)),Yt.applyMatrix4(S.matrixWorld).applyMatrix4(Ot)),Array.isArray(qt)){const Kt=Gt.groups;for(let te=0,ee=Kt.length;te<ee;te++){const ne=Kt[te],be=qt[ne.materialIndex];be&&be.visible&&v.push(S,Gt,be,Z,Yt.z,ne)}}else qt.visible&&v.push(S,Gt,qt,Z,Yt.z,null)}}const Dt=S.children;for(let Gt=0,qt=Dt.length;Gt<qt;Gt++)B(Dt[Gt],V,Z,rt)}function G(S,V,Z,rt){const et=S.opaque,Dt=S.transmissive,Gt=S.transparent;m.setupLightsView(Z),St===!0&&A.setGlobalState(x.clippingPlanes,Z),Dt.length>0&&W(et,Dt,V,Z),rt&&dt.viewport(w.copy(rt)),et.length>0&&yt(et,V,Z),Dt.length>0&&yt(Dt,V,Z),Gt.length>0&&yt(Gt,V,Z),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function W(S,V,Z,rt){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;const Dt=pt.isWebGL2;zt===null&&(zt=new wn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")?Nn:mi,minFilter:_r,samples:Dt?4:0})),x.getDrawingBufferSize(Wt),Dt?zt.setSize(Wt.x,Wt.y):zt.setSize(il(Wt.x),il(Wt.y));const Gt=x.getRenderTarget();x.setRenderTarget(zt),x.getClearColor(K),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear();const qt=x.toneMapping;x.toneMapping=pi,yt(S,Z,rt),R.updateMultisampleRenderTarget(zt),R.updateRenderTargetMipmap(zt);let Kt=!1;for(let te=0,ee=V.length;te<ee;te++){const ne=V[te],be=ne.object,qe=ne.geometry,Oe=ne.material,En=ne.group;if(Oe.side===nn&&be.layers.test(rt.layers)){const Re=Oe.side;Oe.side=hn,Oe.needsUpdate=!0,bt(be,Z,rt,qe,Oe,En),Oe.side=Re,Oe.needsUpdate=!0,Kt=!0}}Kt===!0&&(R.updateMultisampleRenderTarget(zt),R.updateRenderTargetMipmap(zt)),x.setRenderTarget(Gt),x.setClearColor(K,U),x.toneMapping=qt}function yt(S,V,Z){const rt=V.isScene===!0?V.overrideMaterial:null;for(let et=0,Dt=S.length;et<Dt;et++){const Gt=S[et],qt=Gt.object,Kt=Gt.geometry,te=rt===null?Gt.material:rt,ee=Gt.group;qt.layers.test(Z.layers)&&bt(qt,V,Z,Kt,te,ee)}}function bt(S,V,Z,rt,et,Dt){S.onBeforeRender(x,V,Z,rt,et,Dt),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),et.onBeforeRender(x,V,Z,rt,S,Dt),et.transparent===!0&&et.side===nn&&et.forceSinglePass===!1?(et.side=hn,et.needsUpdate=!0,x.renderBufferDirect(Z,V,rt,et,S,Dt),et.side=ni,et.needsUpdate=!0,x.renderBufferDirect(Z,V,rt,et,S,Dt),et.side=nn):x.renderBufferDirect(Z,V,rt,et,S,Dt),S.onAfterRender(x,V,Z,rt,et,Dt)}function Pt(S,V,Z){V.isScene!==!0&&(V=Xt);const rt=Ft.get(S),et=m.state.lights,Dt=m.state.shadowsArray,Gt=et.state.version,qt=$.getParameters(S,et.state,Dt,V,Z),Kt=$.getProgramCacheKey(qt);let te=rt.programs;rt.environment=S.isMeshStandardMaterial?V.environment:null,rt.fog=V.fog,rt.envMap=(S.isMeshStandardMaterial?j:E).get(S.envMap||rt.environment),te===void 0&&(S.addEventListener("dispose",kt),te=new Map,rt.programs=te);let ee=te.get(Kt);if(ee!==void 0){if(rt.currentProgram===ee&&rt.lightsStateVersion===Gt)return jt(S,qt),ee}else qt.uniforms=$.getUniforms(S),S.onBuild(Z,qt,x),S.onBeforeCompile(qt,x),ee=$.acquireProgram(qt,Kt),te.set(Kt,ee),rt.uniforms=qt.uniforms;const ne=rt.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ne.clippingPlanes=A.uniform),jt(S,qt),rt.needsLights=ut(S),rt.lightsStateVersion=Gt,rt.needsLights&&(ne.ambientLightColor.value=et.state.ambient,ne.lightProbe.value=et.state.probe,ne.directionalLights.value=et.state.directional,ne.directionalLightShadows.value=et.state.directionalShadow,ne.spotLights.value=et.state.spot,ne.spotLightShadows.value=et.state.spotShadow,ne.rectAreaLights.value=et.state.rectArea,ne.ltc_1.value=et.state.rectAreaLTC1,ne.ltc_2.value=et.state.rectAreaLTC2,ne.pointLights.value=et.state.point,ne.pointLightShadows.value=et.state.pointShadow,ne.hemisphereLights.value=et.state.hemi,ne.directionalShadowMap.value=et.state.directionalShadowMap,ne.directionalShadowMatrix.value=et.state.directionalShadowMatrix,ne.spotShadowMap.value=et.state.spotShadowMap,ne.spotLightMatrix.value=et.state.spotLightMatrix,ne.spotLightMap.value=et.state.spotLightMap,ne.pointShadowMap.value=et.state.pointShadowMap,ne.pointShadowMatrix.value=et.state.pointShadowMatrix),rt.currentProgram=ee,rt.uniformsList=null,ee}function Lt(S){if(S.uniformsList===null){const V=S.currentProgram.getUniforms();S.uniformsList=Ao.seqWithValue(V.seq,S.uniforms)}return S.uniformsList}function jt(S,V){const Z=Ft.get(S);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function ie(S,V,Z,rt,et){V.isScene!==!0&&(V=Xt),R.resetTextureUnits();const Dt=V.fog,Gt=rt.isMeshStandardMaterial?V.environment:null,qt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ii,Kt=(rt.isMeshStandardMaterial?j:E).get(rt.envMap||Gt),te=rt.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ee=!!Z.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),ne=!!Z.morphAttributes.position,be=!!Z.morphAttributes.normal,qe=!!Z.morphAttributes.color;let Oe=pi;rt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Oe=x.toneMapping);const En=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Re=En!==void 0?En.length:0,le=Ft.get(rt),ia=m.state.lights;if(St===!0&&(Rt===!0||S!==y)){const xn=S===y&&rt.id===I;A.setState(rt,S,xn)}let Ue=!1;rt.version===le.__version?(le.needsLights&&le.lightsStateVersion!==ia.state.version||le.outputColorSpace!==qt||et.isBatchedMesh&&le.batching===!1||!et.isBatchedMesh&&le.batching===!0||et.isInstancedMesh&&le.instancing===!1||!et.isInstancedMesh&&le.instancing===!0||et.isSkinnedMesh&&le.skinning===!1||!et.isSkinnedMesh&&le.skinning===!0||et.isInstancedMesh&&le.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&le.instancingColor===!1&&et.instanceColor!==null||le.envMap!==Kt||rt.fog===!0&&le.fog!==Dt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==A.numPlanes||le.numIntersection!==A.numIntersection)||le.vertexAlphas!==te||le.vertexTangents!==ee||le.morphTargets!==ne||le.morphNormals!==be||le.morphColors!==qe||le.toneMapping!==Oe||pt.isWebGL2===!0&&le.morphTargetsCount!==Re)&&(Ue=!0):(Ue=!0,le.__version=rt.version);let wi=le.currentProgram;Ue===!0&&(wi=Pt(rt,V,et));let Yl=!1,qs=!1,sa=!1;const Qe=wi.getUniforms(),Ei=le.uniforms;if(dt.useProgram(wi.program)&&(Yl=!0,qs=!0,sa=!0),rt.id!==I&&(I=rt.id,qs=!0),Yl||y!==S){Qe.setValue(N,"projectionMatrix",S.projectionMatrix),Qe.setValue(N,"viewMatrix",S.matrixWorldInverse);const xn=Qe.map.cameraPosition;xn!==void 0&&xn.setValue(N,Yt.setFromMatrixPosition(S.matrixWorld)),pt.logarithmicDepthBuffer&&Qe.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Qe.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,qs=!0,sa=!0)}if(et.isSkinnedMesh){Qe.setOptional(N,et,"bindMatrix"),Qe.setOptional(N,et,"bindMatrixInverse");const xn=et.skeleton;xn&&(pt.floatVertexTextures?(xn.boneTexture===null&&xn.computeBoneTexture(),Qe.setValue(N,"boneTexture",xn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}et.isBatchedMesh&&(Qe.setOptional(N,et,"batchingTexture"),Qe.setValue(N,"batchingTexture",et._matricesTexture,R));const ra=Z.morphAttributes;if((ra.position!==void 0||ra.normal!==void 0||ra.color!==void 0&&pt.isWebGL2===!0)&&nt.update(et,Z,wi),(qs||le.receiveShadow!==et.receiveShadow)&&(le.receiveShadow=et.receiveShadow,Qe.setValue(N,"receiveShadow",et.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Ei.envMap.value=Kt,Ei.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),qs&&(Qe.setValue(N,"toneMappingExposure",x.toneMappingExposure),le.needsLights&&me(Ei,sa),Dt&&rt.fog===!0&&Q.refreshFogUniforms(Ei,Dt),Q.refreshMaterialUniforms(Ei,rt,mt,q,zt),Ao.upload(N,Lt(le),Ei,R)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Ao.upload(N,Lt(le),Ei,R),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Qe.setValue(N,"center",et.center),Qe.setValue(N,"modelViewMatrix",et.modelViewMatrix),Qe.setValue(N,"normalMatrix",et.normalMatrix),Qe.setValue(N,"modelMatrix",et.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const xn=rt.uniformsGroups;for(let oa=0,_f=xn.length;oa<_f;oa++)if(pt.isWebGL2){const jl=xn[oa];it.update(jl,wi),it.bind(jl,wi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return wi}function me(S,V){S.ambientLightColor.needsUpdate=V,S.lightProbe.needsUpdate=V,S.directionalLights.needsUpdate=V,S.directionalLightShadows.needsUpdate=V,S.pointLights.needsUpdate=V,S.pointLightShadows.needsUpdate=V,S.spotLights.needsUpdate=V,S.spotLightShadows.needsUpdate=V,S.rectAreaLights.needsUpdate=V,S.hemisphereLights.needsUpdate=V}function ut(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,V,Z){Ft.get(S.texture).__webglTexture=V,Ft.get(S.depthTexture).__webglTexture=Z;const rt=Ft.get(S);rt.__hasExternalTextures=!0,rt.__hasExternalTextures&&(rt.__autoAllocateDepthBuffer=Z===void 0,rt.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,V){const Z=Ft.get(S);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(S,V=0,Z=0){C=S,L=V,T=Z;let rt=!0,et=null,Dt=!1,Gt=!1;if(S){const Kt=Ft.get(S);Kt.__useDefaultFramebuffer!==void 0?(dt.bindFramebuffer(N.FRAMEBUFFER,null),rt=!1):Kt.__webglFramebuffer===void 0?R.setupRenderTarget(S):Kt.__hasExternalTextures&&R.rebindTextures(S,Ft.get(S.texture).__webglTexture,Ft.get(S.depthTexture).__webglTexture);const te=S.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Gt=!0);const ee=Ft.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ee[V])?et=ee[V][Z]:et=ee[V],Dt=!0):pt.isWebGL2&&S.samples>0&&R.useMultisampledRTT(S)===!1?et=Ft.get(S).__webglMultisampledFramebuffer:Array.isArray(ee)?et=ee[Z]:et=ee,w.copy(S.viewport),X.copy(S.scissor),F=S.scissorTest}else w.copy(ht).multiplyScalar(mt).floor(),X.copy(vt).multiplyScalar(mt).floor(),F=Tt;if(dt.bindFramebuffer(N.FRAMEBUFFER,et)&&pt.drawBuffers&&rt&&dt.drawBuffers(S,et),dt.viewport(w),dt.scissor(X),dt.setScissorTest(F),Dt){const Kt=Ft.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,Kt.__webglTexture,Z)}else if(Gt){const Kt=Ft.get(S.texture),te=V||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Kt.__webglTexture,Z||0,te)}I=-1},this.readRenderTargetPixels=function(S,V,Z,rt,et,Dt,Gt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Gt!==void 0&&(qt=qt[Gt]),qt){dt.bindFramebuffer(N.FRAMEBUFFER,qt);try{const Kt=S.texture,te=Kt.format,ee=Kt.type;if(te!==Ln&&J.convert(te)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ne=ee===Nn&&(lt.has("EXT_color_buffer_half_float")||pt.isWebGL2&&lt.has("EXT_color_buffer_float"));if(ee!==mi&&J.convert(ee)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ee===di&&(pt.isWebGL2||lt.has("OES_texture_float")||lt.has("WEBGL_color_buffer_float")))&&!ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=S.width-rt&&Z>=0&&Z<=S.height-et&&N.readPixels(V,Z,rt,et,J.convert(te),J.convert(ee),Dt)}finally{const Kt=C!==null?Ft.get(C).__webglFramebuffer:null;dt.bindFramebuffer(N.FRAMEBUFFER,Kt)}}},this.copyFramebufferToTexture=function(S,V,Z=0){const rt=Math.pow(2,-Z),et=Math.floor(V.image.width*rt),Dt=Math.floor(V.image.height*rt);R.setTexture2D(V,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,S.x,S.y,et,Dt),dt.unbindTexture()},this.copyTextureToTexture=function(S,V,Z,rt=0){const et=V.image.width,Dt=V.image.height,Gt=J.convert(Z.format),qt=J.convert(Z.type);R.setTexture2D(Z,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Z.unpackAlignment),V.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,rt,S.x,S.y,et,Dt,Gt,qt,V.image.data):V.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,rt,S.x,S.y,V.mipmaps[0].width,V.mipmaps[0].height,Gt,V.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,rt,S.x,S.y,Gt,qt,V.image),rt===0&&Z.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),dt.unbindTexture()},this.copyTextureToTexture3D=function(S,V,Z,rt,et=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Dt=S.max.x-S.min.x+1,Gt=S.max.y-S.min.y+1,qt=S.max.z-S.min.z+1,Kt=J.convert(rt.format),te=J.convert(rt.type);let ee;if(rt.isData3DTexture)R.setTexture3D(rt,0),ee=N.TEXTURE_3D;else if(rt.isDataArrayTexture||rt.isCompressedArrayTexture)R.setTexture2DArray(rt,0),ee=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,rt.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,rt.unpackAlignment);const ne=N.getParameter(N.UNPACK_ROW_LENGTH),be=N.getParameter(N.UNPACK_IMAGE_HEIGHT),qe=N.getParameter(N.UNPACK_SKIP_PIXELS),Oe=N.getParameter(N.UNPACK_SKIP_ROWS),En=N.getParameter(N.UNPACK_SKIP_IMAGES),Re=Z.isCompressedTexture?Z.mipmaps[et]:Z.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,Re.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Re.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,S.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,S.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,S.min.z),Z.isDataTexture||Z.isData3DTexture?N.texSubImage3D(ee,et,V.x,V.y,V.z,Dt,Gt,qt,Kt,te,Re.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(ee,et,V.x,V.y,V.z,Dt,Gt,qt,Kt,Re.data)):N.texSubImage3D(ee,et,V.x,V.y,V.z,Dt,Gt,qt,Kt,te,Re),N.pixelStorei(N.UNPACK_ROW_LENGTH,ne),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be),N.pixelStorei(N.UNPACK_SKIP_PIXELS,qe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Oe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,En),et===0&&rt.generateMipmaps&&N.generateMipmap(ee),dt.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?R.setTextureCube(S,0):S.isData3DTexture?R.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?R.setTexture2DArray(S,0):R.setTexture2D(S,0),dt.unbindTexture()},this.resetState=function(){L=0,T=0,C=null,dt.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===bl?"display-p3":"srgb",e.unpackColorSpace=ve.workingColorSpace===jo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ze?Gi:pu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Gi?ze:ii}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class x1 extends Al{}x1.prototype.isWebGL1Renderer=!0;class Ji{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new Ji(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Wi extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class _1{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new z;class ko{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ko(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Cl extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ps;const Zs=new z,ms=new z,gs=new z,vs=new Ct,Ks=new Ct,Iu=new fe,oo=new z,Qs=new z,ao=new z,dh=new Ct,Oa=new Ct,ph=new Ct;class Nu extends He{constructor(t=new Cl){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _1(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new ko(n,3,0,!1)),ps.setAttribute("uv",new ko(n,2,3,!1))}this.geometry=ps,this.material=t,this.center=new Ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Iu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;lo(oo.set(-.5,-.5,0),gs,o,ms,i,r),lo(Qs.set(.5,-.5,0),gs,o,ms,i,r),lo(ao.set(.5,.5,0),gs,o,ms,i,r),dh.set(0,0),Oa.set(1,0),ph.set(1,1);let a=t.ray.intersectTriangle(oo,Qs,ao,!1,Zs);if(a===null&&(lo(Qs.set(-.5,.5,0),gs,o,ms,i,r),Oa.set(0,1),a=t.ray.intersectTriangle(oo,ao,Qs,!1,Zs),a===null))return;const l=t.ray.origin.distanceTo(Zs);l<t.near||l>t.far||e.push({distance:l,point:Zs.clone(),uv:mn.getInterpolation(Zs,oo,Qs,ao,dh,Oa,ph,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function lo(s,t,e,n,i,r){vs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ks.x=r*vs.x-i*vs.y,Ks.y=i*vs.x+r*vs.y):Ks.copy(vs),s.copy(t),s.x+=Ks.x,s.y+=Ks.y,s.applyMatrix4(Iu)}class mh extends Ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new fe,gh=new fe,co=[],vh=new Yi,y1=new fe,tr=new re,er=new ji;class yr extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mh(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,y1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),vh.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(vh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),er.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const n=this.matrixWorld,i=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,xs),gh.multiplyMatrices(n,xs),tr.matrixWorld=gh,tr.raycast(t,co);for(let o=0,a=co.length;o<a;o++){const l=co[o];l.instanceId=r,l.object=this,e.push(l)}co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mh(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Rl extends bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xh=new z,_h=new z,yh=new fe,Fa=new Jo,ho=new ji;class M1 extends He{constructor(t=new Te,e=new Rl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)xh.fromBufferAttribute(e,i-1),_h.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=xh.distanceTo(_h);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(i),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;yh.copy(i).invert(),Fa.copy(t.ray).applyMatrix4(yh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new z,h=new z,u=new z,d=new z,p=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){const f=Math.max(0,o.start),_=Math.min(g.count,o.start+o.count);for(let x=f,b=_-1;x<b;x+=p){const L=g.getX(x),T=g.getX(x+1);if(c.fromBufferAttribute(m,L),h.fromBufferAttribute(m,T),Fa.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const I=t.ray.origin.distanceTo(d);I<t.near||I>t.far||e.push({distance:I,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{const f=Math.max(0,o.start),_=Math.min(m.count,o.start+o.count);for(let x=f,b=_-1;x<b;x+=p){if(c.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),Fa.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const T=t.ray.origin.distanceTo(d);T<t.near||T>t.far||e.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const Mh=new z,bh=new z;class zu extends M1{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Mh.fromBufferAttribute(e,i),bh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Mh.distanceTo(bh);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Pl extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sh=new fe,ol=new Jo,uo=new ji,fo=new z;class Ou extends He{constructor(t=new Te,e=new Pl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(i),uo.radius+=r,t.ray.intersectsSphere(uo)===!1)return;Sh.copy(i).invert(),ol.copy(t.ray).applyMatrix4(Sh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,v=p;g<v;g++){const m=c.getX(g);fo.fromBufferAttribute(u,m),wh(fo,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,v=p;g<v;g++)fo.fromBufferAttribute(u,g),wh(fo,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function wh(s,t,e,n,i,r,o){const a=ol.distanceSqToPoint(s);if(a<e){const l=new z;ol.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}class Ll extends un{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,p=(o-h)/d;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Ct:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new z,i=[],r=[],o=[],a=new z,l=new fe;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Je(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Je(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Dl extends Fn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){const n=e||new Ct,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class b1 extends Dl{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ul(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,i(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const po=new z,ka=new Ul,Ba=new Ul,Ha=new Ul;class S1 extends Fn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(po.subVectors(i[0],i[1]).add(i[0]),c=po);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(po.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=po),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ka.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Ba.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Ha.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ka.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ba.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ha.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ka.calc(l),Ba.calc(l),Ha.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Eh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function w1(s,t){const e=1-s;return e*e*t}function E1(s,t){return 2*(1-s)*s*t}function T1(s,t){return s*s*t}function dr(s,t,e,n){return w1(s,t)+E1(s,e)+T1(s,n)}function A1(s,t){const e=1-s;return e*e*e*t}function C1(s,t){const e=1-s;return 3*e*e*s*t}function R1(s,t){return 3*(1-s)*s*s*t}function P1(s,t){return s*s*s*t}function pr(s,t,e,n,i){return A1(s,t)+C1(s,e)+R1(s,n)+P1(s,i)}class Fu extends Fn{constructor(t=new Ct,e=new Ct,n=new Ct,i=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ct){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(t,i.x,r.x,o.x,a.x),pr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class L1 extends Fn{constructor(t=new z,e=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new z){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(t,i.x,r.x,o.x,a.x),pr(t,i.y,r.y,o.y,a.y),pr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ku extends Fn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class D1 extends Fn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bu extends Fn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,i.x,r.x,o.x),dr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class U1 extends Fn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,i.x,r.x,o.x),dr(t,i.y,r.y,o.y),dr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hu extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Eh(a,l.x,c.x,h.x,u.x),Eh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Ct().fromArray(i))}return this}}var al=Object.freeze({__proto__:null,ArcCurve:b1,CatmullRomCurve3:S1,CubicBezierCurve:Fu,CubicBezierCurve3:L1,EllipseCurve:Dl,LineCurve:ku,LineCurve3:D1,QuadraticBezierCurve:Bu,QuadraticBezierCurve3:U1,SplineCurve:Hu});class I1 extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new al[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new al[i.type]().fromJSON(i))}return this}}class ll extends I1{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ku(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Bu(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Fu(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Hu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Dl(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Il extends Te{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Je(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new z,d=new Ct,p=new z,g=new z,v=new z;let m=0,f=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let _=0;_<=e;_++){const x=n+_*h*i,b=Math.sin(x),L=Math.cos(x);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*b,u.y=t[T].y,u.z=t[T].x*L,o.push(u.x,u.y,u.z),d.x=_/e,d.y=T/(t.length-1),a.push(d.x,d.y);const C=l[3*T+0]*b,I=l[3*T+1],y=l[3*T+0]*L;c.push(C,I,y)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){const b=x+_*t.length,L=b,T=b+t.length,C=b+t.length+1,I=b+1;r.push(L,T,I),r.push(C,I,T)}this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("uv",new ae(a,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Il(t.points,t.segments,t.phiStart,t.phiLength)}}class Nl extends Il{constructor(t=1,e=1,n=4,i=8){const r=new ll;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Nl(t.radius,t.length,t.capSegments,t.radialSegments)}}class gn extends Te{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new z,h=new Ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Zi extends Te{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const v=[],m=n/2;let f=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(p,2));function _(){const b=new z,L=new z;let T=0;const C=(e-t)/n;for(let I=0;I<=r;I++){const y=[],w=I/r,X=w*(e-t)+t;for(let F=0;F<=i;F++){const K=F/i,U=K*l+a,O=Math.sin(U),q=Math.cos(U);L.x=X*O,L.y=-w*n+m,L.z=X*q,u.push(L.x,L.y,L.z),b.set(O,C,q).normalize(),d.push(b.x,b.y,b.z),p.push(K,1-w),y.push(g++)}v.push(y)}for(let I=0;I<i;I++)for(let y=0;y<r;y++){const w=v[y][I],X=v[y+1][I],F=v[y+1][I+1],K=v[y][I+1];h.push(w,X,K),h.push(X,F,K),T+=6}c.addGroup(f,T,0),f+=T}function x(b){const L=g,T=new Ct,C=new z;let I=0;const y=b===!0?t:e,w=b===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*w,0),d.push(0,w,0),p.push(.5,.5),g++;const X=g;for(let F=0;F<=i;F++){const U=F/i*l+a,O=Math.cos(U),q=Math.sin(U);C.x=y*q,C.y=m*w,C.z=y*O,u.push(C.x,C.y,C.z),d.push(0,w,0),T.x=O*.5+.5,T.y=q*.5*w+.5,p.push(T.x,T.y),g++}for(let F=0;F<i;F++){const K=L+F,U=X+F;b===!0?h.push(U,U+1,K):h.push(U+1,U,K),I+=3}c.addGroup(f,I,b===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lr extends Zi{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Lr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ko extends Te{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const x=new z,b=new z,L=new z;for(let T=0;T<e.length;T+=3)p(e[T+0],x),p(e[T+1],b),p(e[T+2],L),l(x,b,L,_)}function l(_,x,b,L){const T=L+1,C=[];for(let I=0;I<=T;I++){C[I]=[];const y=_.clone().lerp(b,I/T),w=x.clone().lerp(b,I/T),X=T-I;for(let F=0;F<=X;F++)F===0&&I===T?C[I][F]=y:C[I][F]=y.clone().lerp(w,F/X)}for(let I=0;I<T;I++)for(let y=0;y<2*(T-I)-1;y++){const w=Math.floor(y/2);y%2===0?(d(C[I][w+1]),d(C[I+1][w]),d(C[I][w])):(d(C[I][w+1]),d(C[I+1][w+1]),d(C[I+1][w]))}}function c(_){const x=new z;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(_),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function h(){const _=new z;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];const b=m(_)/2/Math.PI+.5,L=f(_)/Math.PI+.5;o.push(b,1-L)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const x=o[_+0],b=o[_+2],L=o[_+4],T=Math.max(x,b,L),C=Math.min(x,b,L);T>.9&&C<.1&&(x<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),L<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,x){const b=_*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function g(){const _=new z,x=new z,b=new z,L=new z,T=new Ct,C=new Ct,I=new Ct;for(let y=0,w=0;y<r.length;y+=9,w+=6){_.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),b.set(r[y+6],r[y+7],r[y+8]),T.set(o[w+0],o[w+1]),C.set(o[w+2],o[w+3]),I.set(o[w+4],o[w+5]),L.copy(_).add(x).add(b).divideScalar(3);const X=m(L);v(T,w+0,_,X),v(C,w+2,x,X),v(I,w+4,b,X)}}function v(_,x,b,L){L<0&&_.x===1&&(o[x]=_.x-1),b.x===0&&b.z===0&&(o[x]=L/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.vertices,t.indices,t.radius,t.details)}}const mo=new z,go=new z,Ga=new z,vo=new mn;class N1 extends Te{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(To*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:m,c:f}=vo;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),vo.getNormal(Ga),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){const x=(_+1)%3,b=u[_],L=u[x],T=vo[h[_]],C=vo[h[x]],I=`${b}_${L}`,y=`${L}_${b}`;y in d&&d[y]?(Ga.dot(d[y].normal)<=r&&(p.push(T.x,T.y,T.z),p.push(C.x,C.y,C.z)),d[y]=null):I in d||(d[I]={index0:c[_],index1:c[x],normal:Ga.clone()})}}for(const g in d)if(d[g]){const{index0:v,index1:m}=d[g];mo.fromBufferAttribute(a,v),go.fromBufferAttribute(a,m),p.push(mo.x,mo.y,mo.z),p.push(go.x,go.y,go.z)}this.setAttribute("position",new ae(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Us extends ll{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new ll().fromJSON(i))}return this}}const z1={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Gu(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,p;if(n&&(r=H1(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)u=s[g],d=s[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Mr(r,o,e,a,l,p,0),o}};function Gu(s,t,e,n,i){let r,o;if(i===K1(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Th(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Th(r,s[r],s[r+1],o);return o&&Qo(o,o.next)&&(Sr(o),o=o.next),o}function Xi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Qo(e,e.next)||De(e.prev,e,e.next)===0)){if(Sr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&q1(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?F1(s,n,i,r):O1(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Sr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=k1(Xi(s),t,e),Mr(s,t,e,n,i,r,2)):o===2&&B1(s,t,e,n,i,r):Mr(Xi(s),t,e,n,i,r,1);break}}}function O1(s){const t=s.prev,e=s,n=s.next;if(De(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&bs(i,a,r,l,o,c,g.x,g.y)&&De(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function F1(s,t,e,n){const i=s.prev,r=s,o=s.next;if(De(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=cl(p,g,t,e,n),_=cl(v,m,t,e,n);let x=s.prevZ,b=s.nextZ;for(;x&&x.z>=f&&b&&b.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&bs(a,h,l,u,c,d,x.x,x.y)&&De(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=p&&b.x<=v&&b.y>=g&&b.y<=m&&b!==i&&b!==o&&bs(a,h,l,u,c,d,b.x,b.y)&&De(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&bs(a,h,l,u,c,d,x.x,x.y)&&De(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=_;){if(b.x>=p&&b.x<=v&&b.y>=g&&b.y<=m&&b!==i&&b!==o&&bs(a,h,l,u,c,d,b.x,b.y)&&De(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function k1(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Qo(i,r)&&Vu(i,n,n.next,r)&&br(i,r)&&br(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Sr(n),Sr(n.next),n=s=r),n=n.next}while(n!==s);return Xi(n)}function B1(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&j1(o,a)){let l=Wu(o,a);o=Xi(o,o.next),l=Xi(l,l.next),Mr(o,t,e,n,i,r,0),Mr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function H1(s,t,e,n){const i=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Gu(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Y1(c));for(i.sort(G1),r=0;r<i.length;r++)e=V1(i[r],e);return e}function G1(s,t){return s.x-t.x}function V1(s,t){const e=W1(s,t);if(!e)return t;const n=Wu(e,s);return Xi(n,n.next),Xi(e,e.next)}function W1(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&bs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),br(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&X1(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function X1(s,t){return De(s.prev,s,t.prev)<0&&De(t.next,s,s.next)<0}function q1(s,t,e,n){let i=s;do i.z===0&&(i.z=cl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,$1(i)}function $1(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function cl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Y1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function bs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function j1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!J1(s,t)&&(br(s,t)&&br(t,s)&&Z1(s,t)&&(De(s.prev,s,t.prev)||De(s,t.prev,t))||Qo(s,t)&&De(s.prev,s,s.next)>0&&De(t.prev,t,t.next)>0)}function De(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Qo(s,t){return s.x===t.x&&s.y===t.y}function Vu(s,t,e,n){const i=_o(De(s,t,e)),r=_o(De(s,t,n)),o=_o(De(e,n,s)),a=_o(De(e,n,t));return!!(i!==r&&o!==a||i===0&&xo(s,e,t)||r===0&&xo(s,n,t)||o===0&&xo(e,s,n)||a===0&&xo(e,t,n))}function xo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function _o(s){return s>0?1:s<0?-1:0}function J1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Vu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function br(s,t){return De(s.prev,s,s.next)<0?De(s,t,s.next)>=0&&De(s,s.prev,t)>=0:De(s,t,s.prev)<0||De(s,s.next,t)<0}function Z1(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Wu(s,t){const e=new hl(s.i,s.x,s.y),n=new hl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Th(s,t,e,n){const i=new hl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Sr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function hl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function K1(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class mr{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return mr.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Ah(t),Ch(n,t);let o=t.length;e.forEach(Ah);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Ch(n,e[l]);const a=z1.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Ah(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ch(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class qi extends Te{constructor(t=new Us([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ae(i,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Q1;let x,b=!1,L,T,C,I;f&&(x=f.getSpacedPoints(h),b=!0,d=!1,L=f.computeFrenetFrames(h,!1),T=new z,C=new z,I=new z),d||(m=0,p=0,g=0,v=0);const y=a.extractPoints(c);let w=y.shape;const X=y.holes;if(!mr.isClockWise(w)){w=w.reverse();for(let N=0,Et=X.length;N<Et;N++){const lt=X[N];mr.isClockWise(lt)&&(X[N]=lt.reverse())}}const K=mr.triangulateShape(w,X),U=w;for(let N=0,Et=X.length;N<Et;N++){const lt=X[N];w=w.concat(lt)}function O(N,Et,lt){return Et||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(Et,lt)}const q=w.length,mt=K.length;function ft(N,Et,lt){let pt,dt,Ht;const Ft=N.x-Et.x,R=N.y-Et.y,E=lt.x-N.x,j=lt.y-N.y,xt=Ft*Ft+R*R,wt=Ft*j-R*E;if(Math.abs(wt)>Number.EPSILON){const k=Math.sqrt(xt),$=Math.sqrt(E*E+j*j),Q=Et.x-R/k,st=Et.y+Ft/k,M=lt.x-j/$,A=lt.y+E/$,P=((M-Q)*j-(A-st)*E)/(Ft*j-R*E);pt=Q+Ft*P-N.x,dt=st+R*P-N.y;const tt=pt*pt+dt*dt;if(tt<=2)return new Ct(pt,dt);Ht=Math.sqrt(tt/2)}else{let k=!1;Ft>Number.EPSILON?E>Number.EPSILON&&(k=!0):Ft<-Number.EPSILON?E<-Number.EPSILON&&(k=!0):Math.sign(R)===Math.sign(j)&&(k=!0),k?(pt=-R,dt=Ft,Ht=Math.sqrt(xt)):(pt=Ft,dt=R,Ht=Math.sqrt(xt/2))}return new Ct(pt/Ht,dt/Ht)}const _t=[];for(let N=0,Et=U.length,lt=Et-1,pt=N+1;N<Et;N++,lt++,pt++)lt===Et&&(lt=0),pt===Et&&(pt=0),_t[N]=ft(U[N],U[lt],U[pt]);const ht=[];let vt,Tt=_t.concat();for(let N=0,Et=X.length;N<Et;N++){const lt=X[N];vt=[];for(let pt=0,dt=lt.length,Ht=dt-1,Ft=pt+1;pt<dt;pt++,Ht++,Ft++)Ht===dt&&(Ht=0),Ft===dt&&(Ft=0),vt[pt]=ft(lt[pt],lt[Ht],lt[Ft]);ht.push(vt),Tt=Tt.concat(vt)}for(let N=0;N<m;N++){const Et=N/m,lt=p*Math.cos(Et*Math.PI/2),pt=g*Math.sin(Et*Math.PI/2)+v;for(let dt=0,Ht=U.length;dt<Ht;dt++){const Ft=O(U[dt],_t[dt],pt);Ot(Ft.x,Ft.y,-lt)}for(let dt=0,Ht=X.length;dt<Ht;dt++){const Ft=X[dt];vt=ht[dt];for(let R=0,E=Ft.length;R<E;R++){const j=O(Ft[R],vt[R],pt);Ot(j.x,j.y,-lt)}}}const at=g+v;for(let N=0;N<q;N++){const Et=d?O(w[N],Tt[N],at):w[N];b?(C.copy(L.normals[0]).multiplyScalar(Et.x),T.copy(L.binormals[0]).multiplyScalar(Et.y),I.copy(x[0]).add(C).add(T),Ot(I.x,I.y,I.z)):Ot(Et.x,Et.y,0)}for(let N=1;N<=h;N++)for(let Et=0;Et<q;Et++){const lt=d?O(w[Et],Tt[Et],at):w[Et];b?(C.copy(L.normals[N]).multiplyScalar(lt.x),T.copy(L.binormals[N]).multiplyScalar(lt.y),I.copy(x[N]).add(C).add(T),Ot(I.x,I.y,I.z)):Ot(lt.x,lt.y,u/h*N)}for(let N=m-1;N>=0;N--){const Et=N/m,lt=p*Math.cos(Et*Math.PI/2),pt=g*Math.sin(Et*Math.PI/2)+v;for(let dt=0,Ht=U.length;dt<Ht;dt++){const Ft=O(U[dt],_t[dt],pt);Ot(Ft.x,Ft.y,u+lt)}for(let dt=0,Ht=X.length;dt<Ht;dt++){const Ft=X[dt];vt=ht[dt];for(let R=0,E=Ft.length;R<E;R++){const j=O(Ft[R],vt[R],pt);b?Ot(j.x,j.y+x[h-1].y,x[h-1].x+lt):Ot(j.x,j.y,u+lt)}}}St(),Rt();function St(){const N=i.length/3;if(d){let Et=0,lt=q*Et;for(let pt=0;pt<mt;pt++){const dt=K[pt];Wt(dt[2]+lt,dt[1]+lt,dt[0]+lt)}Et=h+m*2,lt=q*Et;for(let pt=0;pt<mt;pt++){const dt=K[pt];Wt(dt[0]+lt,dt[1]+lt,dt[2]+lt)}}else{for(let Et=0;Et<mt;Et++){const lt=K[Et];Wt(lt[2],lt[1],lt[0])}for(let Et=0;Et<mt;Et++){const lt=K[Et];Wt(lt[0]+q*h,lt[1]+q*h,lt[2]+q*h)}}n.addGroup(N,i.length/3-N,0)}function Rt(){const N=i.length/3;let Et=0;zt(U,Et),Et+=U.length;for(let lt=0,pt=X.length;lt<pt;lt++){const dt=X[lt];zt(dt,Et),Et+=dt.length}n.addGroup(N,i.length/3-N,1)}function zt(N,Et){let lt=N.length;for(;--lt>=0;){const pt=lt;let dt=lt-1;dt<0&&(dt=N.length-1);for(let Ht=0,Ft=h+m*2;Ht<Ft;Ht++){const R=q*Ht,E=q*(Ht+1),j=Et+pt+R,xt=Et+dt+R,wt=Et+dt+E,k=Et+pt+E;Yt(j,xt,wt,k)}}}function Ot(N,Et,lt){l.push(N),l.push(Et),l.push(lt)}function Wt(N,Et,lt){Xt(N),Xt(Et),Xt(lt);const pt=i.length/3,dt=_.generateTopUV(n,i,pt-3,pt-2,pt-1);Nt(dt[0]),Nt(dt[1]),Nt(dt[2])}function Yt(N,Et,lt,pt){Xt(N),Xt(Et),Xt(pt),Xt(Et),Xt(lt),Xt(pt);const dt=i.length/3,Ht=_.generateSideWallUV(n,i,dt-6,dt-3,dt-2,dt-1);Nt(Ht[0]),Nt(Ht[1]),Nt(Ht[3]),Nt(Ht[1]),Nt(Ht[2]),Nt(Ht[3])}function Xt(N){i.push(l[N*3+0]),i.push(l[N*3+1]),i.push(l[N*3+2])}function Nt(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tv(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new al[i.type]().fromJSON(i)),new qi(n,t.options)}}const Q1={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Ct(r,o),new Ct(a,l),new Ct(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],p=t[i*3+1],g=t[i*3+2],v=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ct(o,1-l),new Ct(c,1-u),new Ct(d,1-g),new Ct(v,1-f)]:[new Ct(a,1-l),new Ct(h,1-u),new Ct(p,1-g),new Ct(m,1-f)]}};function tv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class _i extends Ko{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _i(t.radius,t.detail)}}class zl extends Ko{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zl(t.radius,t.detail)}}class wr extends Te{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,p=new z,g=new Ct;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const f=r+m/n*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let f=0;f<n;f++){const _=f+m,x=_,b=_+n+1,L=_+n+2,T=_+1;a.push(x,b,T),a.push(b,L,T)}}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ws extends Te{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new z,d=new z,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const _=[],x=f/n;let b=0;f===0&&o===0?b=.5/e:f===n&&l===Math.PI&&(b=-.5/e);for(let L=0;L<=e;L++){const T=L/e;u.x=-t*Math.cos(i+T*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+T*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+b,1-x),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){const x=h[f][_+1],b=h[f][_],L=h[f+1][_],T=h[f+1][_+1];(f!==0||o>0)&&p.push(x,b,T),(f!==n-1||l<Math.PI)&&p.push(b,L,T)}this.setIndex(p),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ol extends Te{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new z,u=new z,d=new z;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const v=g/i*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const v=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,_=(i+1)*p+g;o.push(v,m,_),o.push(m,f,_)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ev extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ke extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fl extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class Is extends Fl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Va=new fe,Rh=new z,Ph=new z;class Xu{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wl,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rh),Ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ph),e.updateMatrixWorld(),Va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Lh=new fe,nr=new z,Wa=new z;class nv extends Xu{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),nr.setFromMatrixPosition(t.matrixWorld),n.position.copy(nr),Wa.copy(n.position),Wa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Wa),n.updateMatrixWorld(),i.makeTranslation(-nr.x,-nr.y,-nr.z),Lh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh)}}class iv extends Fl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class sv extends Xu{constructor(){super(new El(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qu extends Fl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new sv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class rv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Dh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Dh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Dh(){return(typeof performance>"u"?Date:performance).now()}class ov{constructor(t,e,n=0,i=1/0){this.ray=new Jo(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Sl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return ul(t,this,n,e),n.sort(Uh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)ul(t[i],this,n,e);return n.sort(Uh),n}}function Uh(s,t){return s.distance-t.distance}function ul(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)ul(i[r],t,e,!0)}}class av extends zu{constructor(t=10,e=10,n=4473924,i=8947848){n=new $t(n),i=new $t(i);const r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,p=0,g=-a;d<=e;d++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const v=d===r?n:i;v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3}const h=new Te;h.setAttribute("position",new ae(l,3)),h.setAttribute("color",new ae(c,3));const u=new Rl({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_l}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_l);const $u={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Xs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const lv=new El(-1,1,1,-1,0,1);class cv extends Te{constructor(){super(),this.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ae([0,2,0,0,2,0],2))}}const hv=new cv;class kl{constructor(t){this._mesh=new re(hv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class uv extends Xs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ds.clone(t.uniforms),this.material=new Ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new kl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ih extends Xs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class fv extends Xs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class dv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Ct);this._width=n.width,this._height=n.height,e=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uv($u),this.copyPass.material.blending=ti,this.clock=new rv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ih!==void 0&&(o instanceof Ih?n=!0:o instanceof fv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class pv extends Xs{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new $t}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const mv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ns extends Xs{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Ct(t.x,t.y):new Ct(256,256),this.clearColor=new $t(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(r,o,{type:Nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new wn(r,o,{type:Nn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new wn(r,o,{type:Nn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}const a=mv;this.highPassUniforms=Ds.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ve({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ct(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=$u;this.copyUniforms=Ds.clone(h.uniforms),this.blendMaterial=new Ve({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Lo,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new $t,this.oldClearAlpha=1,this.basic=new zn,this.fsQuad=new kl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Ct(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ns.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ns.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ct(.5,.5)},direction:{value:new Ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ns.BlurDirectionX=new Ct(1,0);Ns.BlurDirectionY=new Ct(0,1);const gv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class vv extends Xs{constructor(){super();const t=gv;this.uniforms=Ds.clone(t.uniforms),this.material=new ev({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new kl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ve.getTransfer(this._outputColorSpace)===Se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===iu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===su?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===yl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ru&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class xv{constructor(t,e){this.ui=e,this.keys=new Set,this.mx=0,this.mz=0,this.jump=!1,this.interact=!1,this.yawD=0,this.pitchD=0,this.enabled=!0,this.touch=!1,this.joy=null,this.cam=null,this.drag=!1,this.lx=0,this.ly=0,this.zoomD=0,this.noJump=!1,addEventListener("keydown",i=>{i.target instanceof HTMLInputElement||(this.keys.add(i.code),i.code==="Space"&&(this.jump=!0,i.preventDefault()),i.code==="KeyE"&&(this.interact=!0))}),addEventListener("keyup",i=>this.keys.delete(i.code)),addEventListener("blur",()=>this.keys.clear()),t.addEventListener("pointerdown",i=>{i.pointerType==="touch"?(this.touch=!0,i.clientX<innerWidth*.45&&!this.joy?(this.joy={id:i.pointerId,ox:i.clientX,oy:i.clientY},this.showJoy(i.clientX,i.clientY)):this.cam||(this.cam={id:i.pointerId,x:i.clientX,y:i.clientY})):(this.drag=!0,this.lx=i.clientX,this.ly=i.clientY)}),addEventListener("pointermove",i=>{if(i.pointerType==="touch"){if(this.joy&&i.pointerId===this.joy.id){let r=(i.clientX-this.joy.ox)/55,o=(i.clientY-this.joy.oy)/55;const a=Math.hypot(r,o);a>1&&(r/=a,o/=a),this.mx=r,this.mz=o,this.moveJoy(r,o)}this.cam&&i.pointerId===this.cam.id&&(this.yawD-=(i.clientX-this.cam.x)*.006,this.pitchD-=(i.clientY-this.cam.y)*.005,this.cam.x=i.clientX,this.cam.y=i.clientY)}else this.drag&&(this.yawD-=(i.clientX-this.lx)*.005,this.pitchD-=(i.clientY-this.ly)*.004,this.lx=i.clientX,this.ly=i.clientY)});const n=i=>{this.drag=!1,this.joy&&i.pointerId===this.joy.id&&(this.joy=null,this.mx=this.mz=0,this.hideJoy()),this.cam&&i.pointerId===this.cam.id&&(this.cam=null)};addEventListener("pointerup",n),addEventListener("pointercancel",n),addEventListener("wheel",i=>{this.zoomD+=i.deltaY*.01},{passive:!0}),this.mkTouchUI()}mkTouchUI(){const t=document.createElement("div");t.id="touchui",t.style.cssText="display:none;position:fixed;inset:0;pointer-events:none;z-index:5",t.innerHTML='<div id="jr" style="position:absolute;width:110px;height:110px;border-radius:50%;border:2px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);display:none"><div id="jk" style="position:absolute;left:35px;top:35px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.5)"></div></div><button id="jb" style="position:absolute;right:22px;bottom:92px;width:84px;height:84px;border-radius:50%;background:rgba(20,34,90,.6);border:2px solid rgba(255,255,255,.6);pointer-events:auto;font-weight:900;font-size:15px;letter-spacing:0">Jump</button><button id="ib" style="position:absolute;right:118px;bottom:122px;width:66px;height:66px;border-radius:50%;background:rgba(90,70,180,.75);border:2px solid rgba(255,255,255,.6);pointer-events:auto;font-weight:900;font-size:14px;display:none">Use</button>',this.ui.appendChild(t),this.jb=t.querySelector("#jb"),this.ib=t.querySelector("#ib"),this.jr=t.querySelector("#jr"),this.jk=t.querySelector("#jk"),this.jb.addEventListener("pointerdown",e=>{e.stopPropagation(),this.jump=!0}),this.ib.addEventListener("pointerdown",e=>{e.stopPropagation(),this.interact=!0}),addEventListener("pointerdown",e=>{e.pointerType==="touch"&&(t.style.display="block")},{once:!1})}frame(){const e=!this.enabled||this.noJump?"none":"block";this.jb.style.display!==e&&(this.jb.style.display=e)}setUseVisible(t){this.ib.style.display=t&&this.touch?"block":"none"}showJoy(t,e){this.jr.style.display="block",this.jr.style.left=t-55+"px",this.jr.style.top=e-55+"px",this.jk.style.left="35px",this.jk.style.top="35px"}moveJoy(t,e){this.jk.style.left=35+t*35+"px",this.jk.style.top=35+e*35+"px"}hideJoy(){this.jr.style.display="none"}axis(){if(!this.enabled)return{x:0,z:0};const t=this.keys;let e=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),n=(t.has("KeyS")||t.has("ArrowDown")?1:0)-(t.has("KeyW")||t.has("ArrowUp")?1:0);e+=this.mx,n+=this.mz;const i=Math.hypot(e,n);return i>1&&(e/=i,n/=i),{x:e,z:n}}takeJump(){const t=this.jump&&this.enabled;return this.jump=!1,t}takeUse(){const t=this.interact&&this.enabled;return this.interact=!1,t}takeLook(){const t={yaw:this.yawD,pitch:this.pitchD,zoom:this.zoomD};return this.yawD=this.pitchD=this.zoomD=0,t}get holdJump(){return this.keys.has("Space")}}const Pi=(s,t=[])=>s.map((e,n)=>({id:n,name:e,price:t[n]||0})),Er={hair:Pi(["Bald","Short","Spiky","Bun","Long","Mohawk","Puff"],[0,0,0,0,0,150,120]),face:Pi(["Smile","Happy","Cool","Wow","Wink"]),hat:Pi(["None","Cap","Beanie","Crown","Headphones","Antenna","Star Halo"],[0,0,0,400,200,120,300]),back:Pi(["None","Backpack","Wings","Cape"],[0,0,350,200]),topStyle:Pi(["Tee","Hoodie","Jacket"],[0,0,100]),bottomStyle:Pi(["Pants","Shorts"]),anim:Pi(["Default","Bouncy","Cool Walk"],[0,120,120])},Yu=[16175792,15251596,13208154,9394742,5978662,16768976,12120280,13482239],ju=[1447452,4860954,9067051,14200906,14211296,14697851,3111935,9067775,3133578,16742960],Rn=[16731501,16752412,16765503,4054148,3065014,3111935,7101671,14048689,16777215,2830154,1382438,10119999],Bl={skin:1,hair:1,hairColor:1,face:0,hat:0,hatColor:5,back:0,backColor:5,topStyle:0,topColor:5,bottomStyle:0,bottomColor:9,shoeColor:8,anim:0},Dr="mvx.accounts.v1",Ur="mvx.session.v1",Ju="mvx.settings.v1";function Hl(s,t){try{const e=localStorage.getItem(s);return e?JSON.parse(e):t}catch{return t}}function yi(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}}const Zu=s=>[...new Uint8Array(s)].map(t=>t.toString(16).padStart(2,"0")).join("");async function Tr(s,t){if(!crypto.subtle)throw new Error("Secure storage needs https or localhost");const e=await crypto.subtle.importKey("raw",new TextEncoder().encode(s),"PBKDF2",!1,["deriveBits"]),n=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:new TextEncoder().encode(t),iterations:15e4},e,256);return Zu(n)}const Bo=s=>Zu(crypto.getRandomValues(new Uint8Array(s)).buffer),fl=()=>new Date().toISOString().slice(0,10),Be=Object.assign({gfx:"medium",sound:.7,sens:1,online:!0},Hl(Ju,{}));function gr(){yi(Ju,Be)}let Dn=Hl(Dr,{}),he=null;function zs(s){return Math.floor(Math.sqrt(s/60))+1}function Ku(s){const t=zs(s),e=60*(t-1)**2,n=60*t*t;return(s-e)/(n-e)}function Gl(s,t,e,n,i){return{id:"P"+Bo(5).toUpperCase(),username:s,display:t,salt:n,hash:i,created:Date.now(),guest:e,avatar:{...Bl},xp:0,credits:200,owned:[],presets:[null,null,null],obby:{best:{},runs:{},stars:0,done:0},missions:{day:fl(),stars:0,done:0,edits:0,claimed:[],jobs:0,blocks:0},achievements:[],favorites:[],recent:[],ghosts:{},city:{found:[],jobs:0,best:0},builds:[null,null,null],hubStars:""}}function je(){he&&(Dn[he.username.toLowerCase()]=he,yi(Dr,Dn))}function _v(s){const t=Gl(s.username,s.display,s.guest,"","");for(const e of Object.keys(t))s[e]===void 0&&(s[e]=t[e]);s.missions={...t.missions,...s.missions},s.avatar={...Bl,...s.avatar},s.guest&&s.display==="Guest"&&(s.display="Explorer "+(100+parseInt(s.id.slice(1,5),16)%900))}function Qu(s){_v(s),s.missions.day!==fl()&&(s.missions={day:fl(),stars:0,done:0,edits:0,claimed:[],jobs:0,blocks:0})}async function tf(s,t,e){if(s=s.trim(),t=t.trim()||s,!/^[A-Za-z0-9_]{3,16}$/.test(s))return{ok:!1,err:"Username: 3-16 letters, numbers or _"};if(e.length<6)return{ok:!1,err:"Password must be at least 6 characters"};if(Dn[s.toLowerCase()])return{ok:!1,err:"That username is taken on this device"};const n=Bo(16),i=await Tr(e,n),r=Bo(6).toUpperCase().match(/.{4}/g).join("-"),o=Gl(s,t.slice(0,20),!1,n,i);return o.rec=await Tr(r,n),Dn[s.toLowerCase()]=o,he=o,yi(Dr,Dn),yi(Ur,o.username),{ok:!0,recovery:r}}async function ef(s,t){const e=Dn[s.trim().toLowerCase()];return!e||e.guest?{ok:!1,err:"Wrong username or password"}:await Tr(t,e.salt)!==e.hash?{ok:!1,err:"Wrong username or password"}:(he=e,Qu(e),yi(Ur,e.username),je(),{ok:!0})}async function nf(s,t,e){const n=Dn[s.trim().toLowerCase()];return!n||!n.rec?{ok:!1,err:"No recovery data for that account"}:e.length<6?{ok:!1,err:"New password must be at least 6 characters"}:await Tr(t.trim().toUpperCase(),n.salt)!==n.rec?{ok:!1,err:"Recovery code is wrong"}:(n.hash=await Tr(e,n.salt),yi(Dr,Dn),{ok:!0})}function sf(){const s="guest"+Bo(2);return he=Gl(s,"Explorer "+(100+Math.floor(Math.random()*900)),!0,"",""),Dn[s]=he,yi(Dr,Dn),yi(Ur,s),he}function rf(){const s=Hl(Ur,""),t=s&&Dn[s.toLowerCase()];return t?(he=t,Qu(t),t):null}function of(){je(),he=null;try{localStorage.removeItem(Ur)}catch{}}function ta(s,t){return Er[s][t].price===0||!!he?.owned.includes(s+":"+t)}function Vl(s,t){if(!he||ta(s,t))return!1;const e=Er[s][t].price;return he.credits<e?!1:(he.credits-=e,he.owned.push(s+":"+t),je(),!0)}function Vi(s){return!he||he.achievements.includes(s)?!1:(he.achievements.push(s),je(),!0)}function Os(s,t){if(!he)return;const e=zs(he.xp);return he.xp+=s,he.credits+=t,je(),zs(he.xp)>e}const yv=Object.freeze(Object.defineProperty({__proto__:null,achieve:Vi,addReward:Os,buy:Vl,guest:sf,level:zs,levelProgress:Ku,login:ef,logout:of,get me(){return he},owns:ta,persist:je,recover:nf,register:tf,resume:rf,saveSettings:gr,settings:Be},Symbol.toStringTag,{value:"Module"}));let ki=null;function af(){if(!ki)try{ki=new(window.AudioContext||window.webkitAudioContext)}catch{return null}return ki.state==="suspended"&&ki.resume(),ki}function we(s,t=.12,e="sine",n=.18,i,r=0){const o=af();if(!o||Be.sound<=0)return;const a=o.currentTime+r,l=o.createOscillator(),c=o.createGain();l.type=e,l.frequency.setValueAtTime(s,a),i&&l.frequency.exponentialRampToValueAtTime(i,a+t),c.gain.setValueAtTime(n*Be.sound,a),c.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c),c.connect(o.destination),l.start(a),l.stop(a+t+.02)}const ge={jump:()=>we(300,.14,"square",.08,640),land:()=>we(120,.08,"sine",.12,70),star:()=>{we(880,.1,"triangle",.16),we(1320,.14,"triangle",.14,void 0,.07)},check:()=>{we(523,.12,"triangle",.16),we(784,.18,"triangle",.16,void 0,.09)},fall:()=>we(400,.4,"sawtooth",.1,70),win:()=>[523,659,784,1047].forEach((s,t)=>we(s,.22,"triangle",.17,void 0,t*.1)),click:()=>we(660,.05,"triangle",.1),intro:()=>{we(110,1.6,"sine",.12,220),we(440,1.2,"triangle",.05,880,.5)}},vn={bounce:()=>{we(240,.22,"sine",.2,760)},hit:()=>{we(160,.18,"square",.12,60)},crumble:()=>{we(190,.2,"sawtooth",.05,80)},place:()=>we(420,.06,"triangle",.16,300),erase:()=>we(260,.09,"triangle",.14,120),count:()=>we(520,.14,"triangle",.18),go:()=>we(1040,.4,"triangle",.18),door:()=>{we(180,.09,"triangle",.16),we(120,.12,"triangle",.14,void 0,.07)},cash:()=>{we(980,.08,"triangle",.14),we(1470,.2,"triangle",.12,void 0,.08)}};let Wn=null,Li=null,Di=null;function ir(s,t=0){const e=af();if(e&&(s&&!Wn&&(Wn=e.createOscillator(),Li=e.createGain(),Di=e.createBiquadFilter(),Wn.type="sawtooth",Di.type="lowpass",Di.frequency.value=420,Li.gain.value=0,Wn.connect(Di),Di.connect(Li),Li.connect(e.destination),Wn.start()),!(!Wn||!Li||!Di))){if(!s){Li.gain.setTargetAtTime(0,e.currentTime,.08);const n=Wn;setTimeout(()=>n.stop(),400),Wn=null;return}Wn.frequency.setTargetAtTime(48+t*105,e.currentTime,.06),Di.frequency.setTargetAtTime(300+t*900,e.currentTime,.08),Li.gain.setTargetAtTime((.022+t*.035)*Be.sound,e.currentTime,.06)}}let Nh=0,yo=0,zh=null;function Mv(s){if(s===zh||(zh=s,clearInterval(Nh),!s))return;const t={hub:[261.6,220,174.6,196],obby:[293.7,246.9,220,329.6],city:[233.1,196,155.6,174.6],build:[261.6,196,220,174.6]}[s],e={hub:330,obby:210,city:290,build:380}[s],n=[1,1.125,1.25,1.5,1.667,2];yo=0,Nh=window.setInterval(()=>{if(document.hidden||Be.sound<=0||!ki||ki.state!=="running")return;const i=Math.floor(yo/16)%4,r=t[i],o=yo%16;o===0&&(we(r/2,e*.015,"sine",.045),we(r*.75,e*.015,"sine",.025)),o%4===0&&we(r/4,.3,"triangle",.05),([0,3,6,8,11,14].includes(o)||Math.random()<.18)&&we(r*n[(o*5+i*2+Math.floor(Math.random()*2))%6]*(o>8?2:1),.42,"triangle",.028),yo++},e)}const $o=class $o{constructor(t){this.u={uT:{value:0},top:{value:new $t(t.top)},mid:{value:new $t(t.mid)},bot:{value:new $t(t.bot)},sd:{value:new z(...t.sun).normalize()},sc:{value:new $t(t.sunCol)},hd:{value:$o.hdr?1:0},cl:{value:t.cloud??.55},st:{value:t.star??0}},this.mesh=new re(new Ws(900,32,20),new Ve({side:hn,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:this.u,vertexShader:"varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=q;}",fragmentShader:`varying vec3 p;uniform vec3 top,mid,bot,sd,sc;uniform float uT,cl,st,hd;
      float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.07+3.1;a*=.5;}return s;}
      void main(){vec3 d=normalize(p);float h=d.y;vec3 c=h>0.?mix(mid,top,pow(h,.55)):mix(mid,bot,pow(min(1.,-h*1.6),.6));
      float s=max(0.,dot(d,sd));c+=sc*(pow(s,900.)*2.5+pow(s,60.)*.35+pow(s,6.)*.16);
      if(st>.01&&h>0.){vec2 q=d.xz/(h+.35)*38.;vec2 id=floor(q);float r=h2(id);float k=smoothstep(.12,.0,length(fract(q)-.5))*step(.93,r);c+=k*st*(.6+.4*sin(uT*2.+r*90.));}
      if(h>.015){vec2 q=d.xz/(h+.16)*1.15+uT*.006;float n=fb(q);float n2=fb(q+sd.xz*.12);float a=smoothstep(.62-cl*.2,.86-cl*.1,n)*smoothstep(.015,.2,h);vec3 cc=mix(mix(mid,vec3(1.),.75),sc,.18)*(1.-clamp((n2-n)*-2.2+.05,-.1,.35))*(1.-st*.72);c=mix(c,cc,a*cl*1.35);}
      if(hd>.5)c=pow(c,vec3(1.3))*1.75;gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10}};$o.hdr=!1;let si=$o;function Ir(s,t,e=6978133){const n=new Wi;n.add(new si({...t,cloud:.3}).mesh);const i=new re(new gn(400,24),new zn({color:e}));i.rotation.x=-Math.PI/2,i.position.y=-40,n.add(i);const r=new sl(s),o=r.fromScene(n,.03,.1,2e3);return r.dispose(),o.texture}function Nr(s,t,e,n,i,r=34){const o=new qu(e,n);o.position.set(...t).normalize().multiplyScalar(80),o.castShadow=i,o.shadow.mapSize.set(2048,2048);const a=o.shadow.camera;return a.left=a.bottom=-r,a.right=a.top=r,a.near=5,a.far=200,o.shadow.bias=-3e-4,o.shadow.normalBias=.04,s.add(o,o.target),o}const bv=new Ke({color:16777215,roughness:1,emissive:11451596,emissiveIntensity:.35});function zr(s,t,e,n=1,i=1){const r=new ye;let o=i*97;const a=()=>(o=o*16807%2147483647,o/2147483647);for(let l=0;l<7;l++){const c=new re(new _i(1.6+a()*1.9-Math.abs(l-3)*.3,2),bv);c.position.set(l*1.9-5.7,a()*.9,(a()-.5)*2.4),c.scale.y=.62,r.add(c)}return r.position.set(s,t,e),r.scale.setScalar(n),r}const sr=new z;function yn(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;sr.copy(t),sr[n]=0,sr.normalize();const c=.5*o/(o+a),h=1-sr.angleTo(s)/l;return Math.sign(sr[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Sv extends On{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new z,l=new z,c=new z(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new z,v=.5/i;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=yn(g,l,"z","y",r,n),d[f+1]=1-yn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[f+0]=1-yn(g,l,"z","y",r,n),d[f+1]=1-yn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[f+0]=1-yn(g,l,"x","z",r,t),d[f+1]=yn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[f+0]=1-yn(g,l,"x","z",r,t),d[f+1]=1-yn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[f+0]=1-yn(g,l,"x","y",r,t),d[f+1]=1-yn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[f+0]=yn(g,l,"x","y",r,t),d[f+1]=1-yn(g,l,"y","x",r,e);break}}}function Fs(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Te;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const p=s[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Oh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][d]);const g=Oh(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Oh(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}const o=new t(r);let a=0;for(let c=0;c<s.length;++c)o.set(s[c].array,a),a+=s[c].array.length;const l=new Ce(o,e,n);return i!==void 0&&(l.gpuType=i),l}const Fh=new Map,Si=(s,t)=>{let e=Fh.get(s);return e||(e=t(),Fh.set(s,e)),e},ot=(s,t,e,n=.06,i=2)=>Si(`rb${s},${t},${e},${n},${i}`,()=>new Sv(s,t,e,i,Math.min(n,s/2.01,t/2.01,e/2.01))),Ne=(s,t,e)=>Si(`b${s},${t},${e}`,()=>new On(s,t,e)),Vt=(s,t,e,n=16,i=!1)=>Si(`c${s},${t},${e},${n},${i}`,()=>new Zi(s,t,e,n,1,i)),Ze=(s,t,e=10)=>Si(`k${s},${t},${e}`,()=>new Lr(s,t,e)),oe=(s,t=16,e=12)=>Si(`s${s},${t},${e}`,()=>new Ws(s,t,e)),Ar=(s,t=20,e=8,n=Math.PI/2)=>Si(`d${s},${t},${e},${n}`,()=>new Ws(s,t,e,0,Math.PI*2,0,n)),Xn=(s,t,e=12)=>Si(`p${s},${t},${e}`,()=>new Nl(s,t,5,e)),Ge=(s,t,e=8,n=28,i=Math.PI*2)=>Si(`t${s},${t},${e},${n},${i}`,()=>new Ol(s,t,e,n,i)),Wl={std:new Ke({vertexColors:!0,roughness:.72,metalness:0}),soft:new Ke({vertexColors:!0,roughness:.5,metalness:0}),metal:new Ke({vertexColors:!0,roughness:.3,metalness:.65}),rock:new Ke({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0}),glow:new zn({vertexColors:!0,toneMapped:!1})},gi=new fe,Ho=new Gs,Go=new Pr,an=new z,vr=new z,Pe=new $t,Qn=new $t;class Ee{constructor(){this.g={}}put(t,e,n=0,i=0,r=0,o={},a="std"){var m,f;const l=t.index?t.toNonIndexed():t.clone();for(const _ of Object.keys(l.attributes))_!=="position"&&_!=="normal"&&l.deleteAttribute(_);const c=l.attributes.position,h=c.count,u=new Float32Array(h*3),d=o.ao??.18;t.computeBoundingBox();const p=t.boundingBox,g=Math.max(1e-4,p.max.y-p.min.y);Pe.setHex(e),o.top!==void 0&&Qn.setHex(o.top);for(let _=0;_<h;_++){const x=(c.getY(_)-p.min.y)/g,b=1-d*(1-x);o.top!==void 0?(u[_*3]=(Pe.r+(Qn.r-Pe.r)*x)*b,u[_*3+1]=(Pe.g+(Qn.g-Pe.g)*x)*b,u[_*3+2]=(Pe.b+(Qn.b-Pe.b)*x)*b):(u[_*3]=Pe.r*b,u[_*3+1]=Pe.g*b,u[_*3+2]=Pe.b*b)}l.setAttribute("color",new Ce(u,3));const v=o.s??1;return typeof v=="number"?vr.set(v,v,v):vr.set(...v),Go.set(...o.r??[0,0,0]),Ho.setFromEuler(Go),gi.compose(an.set(n,i,r),Ho,vr),o.m&&gi.premultiply(o.m),l.applyMatrix4(gi),((m=this.g)[f=o.glow?"glow":a]||(m[f]=[])).push(l),this}build(t,e=!0,n={}){const i=[];for(const r of Object.keys(this.g)){const o=new re(Fs(this.g[r],!1),n[r]??Wl[r]);this.g[r].forEach(a=>a.dispose()),r!=="glow"&&(o.castShadow=e,o.receiveShadow=e),t.add(o),i.push(o)}return this.g={},i}}function sn(s){let t=s%2147483647;return t<=0&&(t+=2147483646),(e=0,n=1)=>(t=t*16807%2147483647,e+t/2147483647*(n-e))}function ks(s,t,e,n,i=!0){const r=document.createElement("canvas");r.width=s,r.height=t,e(r.getContext("2d"));const o=new Ll(r);return i&&(o.colorSpace=ze),o.anisotropy=8,n&&(o.wrapS=o.wrapT=Uo,o.repeat.set(...n)),o}const kh=new Map;function lf(s){let t=kh.get(s);if(t)return t;const e=512,n=sn(s.length*991+7);return t=ks(e,e,i=>{const r=(o,a,l,c,h=0)=>{for(let u=0;u<o;u++){const d=n(0,e),p=n(0,e),g=n(l,c);i.globalAlpha=n(.15,.6),i.fillStyle=i.strokeStyle=a[Math.floor(n(0,a.length-.01))];for(const v of[0,d<20?e:d>e-20?-e:0])for(const m of[0,p<20?e:p>e-20?-e:0])h?(i.lineWidth=g,i.beginPath(),i.moveTo(d+v,p+m),i.lineTo(d+v+n(-3,3),p+m-n(h*.5,h)),i.stroke()):(i.beginPath(),i.arc(d+v,p+m,g,0,7),i.fill())}i.globalAlpha=1};if(s==="grass"&&(i.fillStyle="#c9d6b4",i.fillRect(0,0,e,e),r(160,["#b4c79a","#dbe6c2","#a9bd92"],14,44),r(5200,["#9fb884","#e6efcf","#8fab78","#d2dfb6"],1,2.2,13)),s==="sand"&&(i.fillStyle="#efe6d2",i.fillRect(0,0,e,e),r(3800,["#d9cbb0","#fff8e8","#cbb996"],.6,1.7)),s==="asphalt"&&(i.fillStyle="#b9bcc2",i.fillRect(0,0,e,e),r(7e3,["#9da1a8","#d2d5da","#8f939a"],.6,1.6)),s==="pave"){i.fillStyle="#a9a294",i.fillRect(0,0,e,e);const o=8,a=e/o;for(let l=0;l<o;l++)for(let c=-1;c<o;c++){const h=Math.floor(n(222,250));i.fillStyle=`rgb(${h},${h-5},${h-14})`,i.beginPath(),i.roundRect(c*a+(l%2?a/2:0)+2,l*a+2,a-4,a-4,6),i.fill(),l%2&&c===o-1&&(i.beginPath(),i.roundRect(-a/2+2,l*a+2,a-4,a-4,6),i.fill())}r(1500,["#c8c0b0","#ffffff"],.5,1.4)}if(s==="stone"&&(i.fillStyle="#dcd8d0",i.fillRect(0,0,e,e),r(90,["#c8c3b9","#ece9e2","#bdb8ae"],16,52),r(2600,["#b5b0a6","#f7f4ee"],.6,1.8)),s==="wood"){for(let o=0;o<8;o++){const a=Math.floor(n(205,240));i.fillStyle=`rgb(${a},${a-18},${a-40})`,i.fillRect(0,o*64,e,62),i.fillStyle="#7a6548",i.fillRect(0,o*64+62,e,2);const l=n(0,e);i.fillRect(l,o*64,2,62)}r(500,["#a98c62","#f2e2c2"],.5,1.4,0)}if(s==="ice"){i.fillStyle="#e6f3fa",i.fillRect(0,0,e,e),r(50,["#cfe6f3","#ffffff"],20,60),i.strokeStyle="#ffffff",i.globalAlpha=.8;for(let o=0;o<26;o++){i.lineWidth=n(1,2.5),i.beginPath();let a=n(0,e),l=n(0,e);i.moveTo(a,l);for(let c=0;c<4;c++)a+=n(-60,60),l+=n(-60,60),i.lineTo(a,l);i.stroke()}i.globalAlpha=1}},[1,1]),kh.set(s,t),t}function cf(s,t,e=.22,n=.95){const i=new Ke({map:lf(s),color:t,roughness:n});return i.userData.sc=e,i}function hf(s,t){const e=s.attributes.position,n=new Float32Array(e.count*2);for(let i=0;i<e.count;i++)n[i*2]=e.getX(i)*t,n[i*2+1]=e.getZ(i)*t;return s.setAttribute("uv",new Ce(n,2)),s}function pn(s,t,e,n,i=0,r=.22){const o=new re(hf(t,r),cf(e,n));return o.position.y=i,o.receiveShadow=!0,s.add(o),o}const ke=s=>s.rotateX(-Math.PI/2),uf={uT:{value:0}};function Or(s){uf.uT.value=s}function ff(s,t,e=!1){const n=new Ke({vertexColors:!0,roughness:s,side:e?nn:ni});return n.onBeforeCompile=i=>{i.uniforms.uT=uf.uT,i.vertexShader=`uniform float uT;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec4 wp=instanceMatrix*vec4(0.,0.,0.,1.); float ww=sin(uT*1.6+wp.x*.35+wp.z*.27+position.y*.6)*${t.toFixed(3)}*max(0.,position.y); transformed.x+=ww; transformed.z+=ww*.6;
  #endif`),e&&(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",se.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")))},n}const wv=ff(.85,.012),Ev=ff(.95,.35,!0);function dl(s,t,e){const n=s.attributes.position,i=new Float32Array(n.count*3);s.computeBoundingBox();const r=s.boundingBox;Pe.setHex(t),Qn.setHex(e);for(let o=0;o<n.count;o++){const a=Math.pow((n.getY(o)-r.min.y)/(r.max.y-r.min.y),.9);i[o*3]=Pe.r+(Qn.r-Pe.r)*a,i[o*3+1]=Pe.g+(Qn.g-Pe.g)*a,i[o*3+2]=Pe.b+(Qn.b-Pe.b)*a}return s.setAttribute("color",new Ce(i,3)),s}function qn(s,t,e,n,i,r,o,a){const l=new _i(s,2),c=l.attributes.position;for(let h=0;h<c.count;h++){an.fromBufferAttribute(c,h);const u=Math.sin(an.x*5.1+a)*Math.cos(an.y*4.7+a*2)*Math.sin(an.z*5.3+a*3);an.multiplyScalar(1+u*.16),c.setXYZ(h,an.x*t+i,an.y*e+r,an.z*n+o)}return l.deleteAttribute("uv"),l}function Tv(s){const t=(n,i,r)=>{const o=Fs(n.map(a=>{const l=a.index?a.toNonIndexed():a;l.deleteAttribute("normal"),l.attributes.uv&&l.deleteAttribute("uv");const c=l.attributes.position,h=new Float32Array(c.count*3);a.computeBoundingSphere();const u=a.boundingSphere.center;for(let d=0;d<c.count;d++)an.fromBufferAttribute(c,d).sub(u).normalize(),h.set([an.x,an.y,an.z],d*3);return l.setAttribute("normal",new Ce(h,3)),l}));return dl(o,i,r)},e=(n,i,r)=>{const o=new Zi(i,r,n,8,4),a=o.attributes.position;for(let l=0;l<a.count;l++){const c=a.getY(l)/n+.5;a.setX(l,a.getX(l)*(1+Math.pow(1-c,4)*.9)+Math.sin(c*3)*.08),a.setZ(l,a.getZ(l)*(1+Math.pow(1-c,4)*.9))}return o.translate(0,n/2,0),o.computeVertexNormals(),o.deleteAttribute("uv"),dl(o,5914672,9071180)};if(s==="oak"||s==="blossom"){const n=[qn(1.15,1.1,.95,1.1,0,3.3,0,1),qn(.85,1,.9,1,.85,2.75,.3,2),qn(.8,1,.9,1,-.8,2.85,-.25,3),qn(.75,1,.9,1,.1,2.7,-.85,4),qn(.72,1,.9,1,-.2,2.75,.85,5),qn(.7,1,.85,1,.25,4.1,.1,6)];return{leaf:s==="oak"?t(n,3103276,9287248):t(n,12083836,16765916),trunk:e(2.6,.14,.24)}}if(s==="pine"){const n=[];for(let i=0;i<4;i++){const r=new Lr(1.25-i*.27,1.5,14,3),o=r.attributes.position;for(let a=0;a<o.count;a++){const l=Math.atan2(o.getZ(a),o.getX(a));o.getY(a)<0&&o.setY(a,o.getY(a)+Math.sin(l*7)*.1)}r.translate(0,1.6+i*.85,0),n.push(r)}return{leaf:t(n,2049588,7314534),trunk:e(1.4,.13,.2)}}if(s==="palm"){const n=[];for(let i=0;i<9;i++){const r=new Le(.5,2.1,2,6);r.translate(0,1.05,0);const o=r.attributes.position;for(let h=0;h<o.count;h++){const u=o.getY(h)/2.1,d=o.getX(h)*Math.sin(Math.min(1,u*1.15+.12)*3.1);o.setXYZ(h,d,.55*u-1.5*u*u-Math.abs(d)*.5,u*1.9)}r.rotateY(i/9*6.283),r.translate(.08,4.35,0);const a=r.toNonIndexed(),l=a.clone(),c=l.attributes.position;for(let h=0;h<c.count;h+=3){const u=[c.getX(h),c.getY(h),c.getZ(h)];c.setXYZ(h,c.getX(h+1),c.getY(h+1),c.getZ(h+1)),c.setXYZ(h+1,u[0],u[1],u[2])}n.push(a,l)}return{leaf:t(n,4156980,10273370),trunk:e(4.4,.1,.18)}}return{leaf:t([qn(.55,1.2,.8,1.1,0,.35,0,7),qn(.4,1,.8,1,.5,.26,.15,8),qn(.42,1,.8,1,-.45,.28,-.1,9)],3366959,8826196),trunk:null}}const Bh=new Map,Av=new Ke({vertexColors:!0,roughness:.95});function Mi(s,t,e=!0){const n=sn(77);["oak","pine","blossom","palm","bush"].forEach(i=>{const r=t.filter(c=>c.k===i);if(!r.length)return;let o=Bh.get(i);o||(o=Tv(i),Bh.set(i,o));const a=new yr(o.leaf,wv,r.length),l=o.trunk&&new yr(o.trunk,Av,r.length);r.forEach((c,h)=>{gi.compose(an.set(c.x,c.y,c.z),Ho.setFromEuler(Go.set(0,n(0,6.28),0)),vr.set(c.s,c.s*n(.92,1.12),c.s)),a.setMatrixAt(h,gi),l?.setMatrixAt(h,gi),a.setColorAt(h,Pe.setHSL(0,0,n(.82,1)).multiply(Qn.setRGB(n(.92,1.08),1,n(.88,1))))}),a.castShadow=e,a.receiveShadow=e,a.computeBoundingSphere(),s.add(a),l&&(l.castShadow=e,l.receiveShadow=e,l.computeBoundingSphere(),s.add(l))})}function Xl(s,t,e,n=6261308,i=11126630){if(!t)return;const r=[];for(let h=0;h<4;h++){const u=new Te,d=h*1.7,p=.028,g=.13+h*.035,v=Math.cos(d),m=Math.sin(d),f=v*.05,_=m*.05;u.setAttribute("position",new Ce(new Float32Array([f-m*p,0,_+v*p,f+m*p,0,_-v*p,f*2.4,g,_*2.4]),3)),u.setAttribute("normal",new Ce(new Float32Array([0,1,0,0,1,0,0,1,0]),3)),r.push(u)}const o=dl(Fs(r),n,i),a=new yr(o,Ev,t),l=sn(4242);let c=0;for(let h=0;h<t*2&&c<t;h++){const u=e(l);u&&(gi.compose(an.set(...u),Ho.setFromEuler(Go.set(0,l(0,6.28),0)),vr.setScalar(l(.7,1.5))),a.setMatrixAt(c,gi),a.setColorAt(c,Pe.setHSL(0,0,l(.8,1))),c++)}return a.count=c,a.receiveShadow=!0,a.computeBoundingSphere(),s.add(a),a}const ql="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}";function Cr(s,t,e=.92,n=.6){return new Ve({transparent:!0,fog:!0,uniforms:Ds.merge([Bt.fog,{uT:{value:0},a:{value:new $t(s)},b:{value:new $t(t)},op:{value:e},sc:{value:n},day:{value:1}}]),vertexShader:`varying vec3 w;varying vec3 v;
#include <fog_pars_vertex>
void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;v=cameraPosition-q.xyz;vec4 mvPosition=viewMatrix*q;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float uT,op,sc,day;uniform vec3 a,b;varying vec3 w;varying vec3 v;${ql}
#include <fog_pars_fragment>
void main(){vec2 p=w.xz*sc;float n=vn(p+uT*.35)+vn(p*2.1-uT*.5)*.5;float n2=vn(p+vec2(.08,0.)+uT*.35)+vn((p+vec2(.08,0.))*2.1-uT*.5)*.5;vec3 N=normalize(vec3((n-n2)*3.,1.,(n2-n)*2.));float f=pow(1.-max(0.,dot(normalize(v),N)),3.);vec3 c=mix(a,b,smoothstep(.5,1.3,n));c=mix(c,vec3(.86,.94,1.),f*.65);float s=smoothstep(1.24,1.34,n);c+=s*.35;gl_FragColor=vec4(c*day,op);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`})}function Cv(){return new Ve({transparent:!0,side:nn,depthWrite:!1,uniforms:{uT:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT;varying vec2 u;${ql}void main(){float n=vn(vec2(u.x*16.,u.y*7.+uT*3.2))*.6+vn(vec2(u.x*34.,u.y*15.+uT*5.))*.4;float e=smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x);float a=e*(.35+n*.65)*smoothstep(0.,.55,u.y);gl_FragColor=vec4(mix(vec3(.45,.72,.86),vec3(1.),smoothstep(.35,.75,n)),a);
#include <colorspace_fragment>
}`})}function df(s,t,e){return new Ve({transparent:!0,side:nn,depthWrite:!1,uniforms:{uT:{value:0},a:{value:new $t(s)},b:{value:new $t(t)},on:{value:e}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT,on;uniform vec3 a,b;varying vec2 u;${ql}void main(){vec2 p=(u-.5)*2.;float r=length(p),t=atan(p.y,p.x);float n=vn(vec2(t*1.6+r*5.-uT*1.2,r*4.-uT*.8))*.6+vn(vec2(-t*2.+r*9.+uT,r*7.))*.4;vec3 c=mix(a,b,n);c+=smoothstep(.62,.9,n)*.5;c+=smoothstep(.55,0.,r)*.35*b;float al=(.55+n*.4)*smoothstep(1.02,.9,r);gl_FragColor=vec4(c,al*on);
#include <colorspace_fragment>
}`})}let Hh=null;function Rr(s,t,e=.7){Hh||(Hh=ks(128,128,i=>{const r=i.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.3,"rgba(255,255,255,.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128)}));const n=new Nu(new Cl({map:Hh,color:s,transparent:!0,opacity:e,blending:Lo,depthWrite:!1,fog:!1}));return n.scale.setScalar(t),n}function Gh(s,t,e="#fff",n=512,i=128){return ks(n,i,r=>{r.fillStyle=t,r.fillRect(0,0,n,i),r.strokeStyle="rgba(255,255,255,.55)",r.lineWidth=5,r.strokeRect(9,9,n-18,i-18),r.fillStyle=e,r.font=`800 ${Math.floor(i*.5)}px "Trebuchet MS",sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(s,n/2,i/2+4,n-50)})}function Co(s,t,e,n,i="#fff"){return new re(new Le(e,n),new Ke({map:Gh(s,t,i,512,Math.round(512*n/e)),roughness:.6,emissive:16777215,emissiveMap:Gh(s,t,i,512,Math.round(512*n/e)),emissiveIntensity:.25}))}function $i(s,t,e,n,i=9417564,r=9075304){const o=sn(n),a=Math.max(20,Math.round(t*3)),l=[];for(let f=0;f<=a;f++){const _=f/a*6.283;l.push(1+Math.sin(_*3+n)*.035+Math.sin(_*7+n*2)*.02)}l[a]=l[0];const c=new gn(t,a);{const f=c.attributes.position;for(let _=1;_<f.count;_++)f.setXY(_,f.getX(_)*l[_-1],f.getY(_)*l[_-1])}ke(c);const h=new ye;pn(h,c,"grass",i);const u=9,d=[],p=[],g=[];for(let f=0;f<=u;f++){const _=f/u,x=f===0?0:-.5-Math.pow(_,1.25)*e,b=f===0?1:f===1?1.012:Math.pow(1-_,.72)*(.98+o(-.03,.03));for(let L=0;L<=a;L++){const T=L/a*6.283,C=f>1&&f<u?1+Math.sin(T*11+f*2.3+n)*.07+Math.sin(T*5-f*1.7)*.06:1;d.push(Math.cos(T)*t*l[L]*b*C,x,-Math.sin(T)*t*l[L]*b*C),Pe.setHex(f===0?7311172:f===1?8019006:r).multiplyScalar(f>1?.78+.25*Math.sin(f*2.1+Math.sin(T*4))*.5+.12:1),p.push(Pe.r,Pe.g,Pe.b)}}for(let f=0;f<u;f++)for(let _=0;_<a;_++){const x=f*(a+1)+_,b=x+a+1;g.push(x,b,x+1,b,b+1,x+1)}const v=new Te;v.setAttribute("position",new ae(d,3)),v.setAttribute("color",new ae(p,3)),v.setIndex(g),v.computeVertexNormals();const m=new re(v,Wl.rock);return m.receiveShadow=!0,m.castShadow=!1,h.add(m),s.add(h),h}function Vo(s,t,e,n,i=3.4){s.put(Vt(.16,.22,.3,12),3817544,t,e+.15,n,{},"metal").put(Vt(.05,.07,i,10),4146510,t,e+i/2,n,{},"metal").put(Vt(.2,.12,.14,12),3817544,t,e+i,n,{},"metal").put(oe(.19,14,10),16771517,t,e+i+.22,n,{glow:!0,ao:0}).put(Ze(.24,.16,12),3817544,t,e+i+.44,n,{},"metal")}function Ro(s,t,e,n,i){const r=new fe().makeRotationY(i).setPosition(t,e,n);for(let o=0;o<3;o++)s.put(ot(1.8,.06,.14,.02),11105866,0,.46,-.16+o*.17,{m:r});for(let o=0;o<2;o++)s.put(ot(1.8,.14,.05,.02),11105866,0,.68+o*.19,-.29,{m:r,r:[-.15,0,0]});for(const o of[-.75,.75])s.put(Ne(.07,.46,.42),3817544,o,.23,0,{m:r}),s.put(Ne(.07,.5,.06),3817544,o,.7,-.27,{m:r})}function Wo(s,t,e,n,i,r,o,a=[15246138,16050652,13194602]){const l=sn(o);for(let c=0;c<r;c++){const h=l(0,6.28),u=Math.sqrt(l())*i,d=t+Math.cos(h)*u,p=n+Math.sin(h)*u,g=l(.16,.34);s.put(Vt(.012,.016,g,4),5933626,d,e+g/2,p,{ao:0}),s.put(oe(.065,6,4),a[c%a.length],d,e+g,p,{s:[1,.6,1],ao:.1})}}const Vh=["idle","walk","run","jump","fall","land","wave","dance","sit","cheer","drive"],Wh=new Map;function Rv(s){const t=String(s);let e=Wh.get(t);if(e)return e;const n=document.createElement("canvas");n.width=1024,n.height=512;const i=n.getContext("2d");i.lineCap=i.lineJoin="round";for(let r=0;r<2;r++){i.save(),i.beginPath(),i.rect(r*512,0,512,512),i.clip(),i.translate(r*512,0);const o="#231a24",a=(p,g,v=1)=>{if(r){i.strokeStyle=o,i.lineWidth=13,i.beginPath(),i.arc(p,g-14,34*v,.35,Math.PI-.35),i.stroke();return}i.fillStyle="#fffdfa",i.beginPath(),i.ellipse(p,g,41*v,51*v,0,0,7),i.fill();const m=i.createLinearGradient(0,g-45,0,g+45);m.addColorStop(0,"#2a1c17"),m.addColorStop(.55,"#5b3b27"),m.addColorStop(1,"#a8764a"),i.fillStyle=m,i.beginPath(),i.ellipse(p,g+3,31*v,41*v,0,0,7),i.fill(),i.fillStyle="#140d10",i.beginPath(),i.ellipse(p,g+2,17*v,23*v,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.ellipse(p-11*v,g-17*v,11*v,14*v,0,0,7),i.fill(),i.beginPath(),i.arc(p+12*v,g+18*v,6*v,0,7),i.fill(),i.strokeStyle=o,i.lineWidth=11,i.beginPath(),i.ellipse(p,g,42*v,53*v,0,Math.PI*1.08,Math.PI*1.92),i.stroke()},l=(p,g,v)=>{i.strokeStyle="rgba(45,30,28,.85)",i.lineWidth=13,i.beginPath(),i.moveTo(p-34,g+v),i.quadraticCurveTo(p,g-14,p+34,g-v),i.stroke()},c=(p,g)=>{i.strokeStyle=o,i.lineWidth=15,i.beginPath(),i.arc(p,g+24,36,Math.PI*1.1,Math.PI*1.9),i.stroke()},h=()=>{for(const p of[92,420]){const g=i.createRadialGradient(p,330,4,p,330,46);g.addColorStop(0,"rgba(232,96,96,.38)"),g.addColorStop(1,"rgba(232,96,96,0)"),i.fillStyle=g,i.beginPath(),i.arc(p,330,46,0,7),i.fill()}},u=p=>{i.strokeStyle="#7a3a34",i.lineWidth=12,i.beginPath(),i.moveTo(256-p,366),i.quadraticCurveTo(256,366+p*.75,256+p,366),i.stroke()},d=p=>{i.fillStyle="#7a2a2c",i.beginPath(),i.moveTo(256-p,356),i.quadraticCurveTo(256,356+p*2,256+p,356),i.closePath(),i.fill(),i.fillStyle="#fff",i.beginPath(),i.moveTo(256-p+8,358),i.lineTo(256+p-8,358),i.lineTo(256+p-18,374),i.lineTo(256-p+18,374),i.fill()};if(h(),s===0)a(150,240),a(362,240),l(150,158,4),l(362,158,-4),u(44);else if(s===1)c(150,230),c(362,230),l(150,150,0),l(362,150,0),d(56);else if(s===2){i.fillStyle="#17191f",i.beginPath(),i.roundRect(66,186,380,104,40),i.fill();const p=i.createLinearGradient(66,186,446,290);p.addColorStop(0,"rgba(120,190,220,.75)"),p.addColorStop(.5,"rgba(120,190,220,.05)"),p.addColorStop(1,"rgba(255,190,120,.55)"),i.fillStyle=p,i.beginPath(),i.roundRect(78,198,356,80,30),i.fill(),i.strokeStyle="#7a3a34",i.lineWidth=12,i.beginPath(),i.moveTo(212,374),i.quadraticCurveTo(266,388,304,360),i.stroke()}else s===3?(a(150,236,1.14),a(362,236,1.14),l(150,142,0),l(362,142,0),i.fillStyle="#7a2a2c",i.beginPath(),i.ellipse(256,388,24,32,0,0,7),i.fill()):(a(150,240),c(362,226),l(150,156,6),l(362,168,0),d(44));i.restore()}return e=new Ll(n),e.colorSpace=ze,e.anisotropy=8,e.repeat.set(.5,1),Wh.set(t,e),e}function pl(s,t="#e8c27a"){const e=document.createElement("canvas");e.width=512,e.height=96;const n=e.getContext("2d");n.font='800 42px "Trebuchet MS",sans-serif';const i=Math.min(490,n.measureText(s).width+52);n.fillStyle="rgba(16,20,30,.72)",n.beginPath(),n.roundRect(256-i/2,14,i,64,32),n.fill(),n.strokeStyle=t,n.lineWidth=3,n.stroke(),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.fillText(s,256,48,440);const r=new Ll(e);r.colorSpace=ze;const o=new Nu(new Cl({map:r,depthWrite:!1,transparent:!0,toneMapped:!1}));return o.scale.set(1.5,.28,1),o}const Xh=(s,t)=>{const e=new $t(s),n={h:0,s:0,l:0};return e.getHSL(n,ze),e.setHSL(n.h,n.s,Math.min(.96,n.l*t+(t>1?.025:0)),ze).getHex()},Mo=(s,t,e,n=.12)=>{const i=new Us,r=s/2,o=e/2;i.moveTo(-r+n,-o),i.lineTo(r-n,-o),i.quadraticCurveTo(r,-o,r,-o+n),i.lineTo(r,o-n),i.quadraticCurveTo(r,o,r-n,o),i.lineTo(-r+n,o),i.quadraticCurveTo(-r,o,-r,o-n),i.lineTo(-r,-o+n),i.quadraticCurveTo(-r,-o,-r+n,-o);const a=new qi(i,{depth:t,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:8});return a.translate(0,0,-t/2),a.rotateX(-Math.PI/2),a},hi=(s,t,e)=>new $t(s).lerp(new $t(t),e).getHex();class vi{constructor(t,e="",n=!1){this.root=new ye,this.body=new ye,this.name="",this.state="idle",this.t=Math.random()*6,this.j={},this.wings=[],this.blink=2,this.land=0,this.prev="idle",this.cfg={...t},this.name=e,n&&(this.ghost=new zn({color:16777215,transparent:!0,opacity:.28,depthWrite:!1})),this.root.add(this.body),this.build()}setCfg(t){this.cfg={...t},this.build()}dispose(){this.body.traverse(t=>{const e=t;e.isMesh&&e.geometry.dispose()}),this.ft?.dispose(),this.root.removeFromParent()}build(){const t=this.cfg;this.body.traverse(C=>{const I=C;I.isMesh&&I.geometry.dispose()}),this.body.clear(),this.wings=[],this.cape=void 0,this.halo=void 0;const e=this.j={},n=(C,I,y,w,X)=>{const F=new ye;return F.position.set(y,w,X),I.add(F),e[C]=F,F},i=Yu[t.skin],r=hi(i,9058858,.12),o=Rn[t.topColor],a=hi(o,1053208,.35),l=hi(o,16777215,.75),c=Rn[t.bottomColor],h=hi(c,0,.35),u=Rn[t.shoeColor],d=hi(u,1382172,.6),p=this.ghost?{std:this.ghost,soft:this.ghost,metal:this.ghost,glow:this.ghost,rock:this.ghost}:{},g=!this.ghost,v="soft",m=n("hips",this.body,0,.66,0),f=n("torso",m,0,.02,0),_=(C,I,y,w,X)=>{const F=ot(C,I,y,w,4).clone(),K=F.attributes.position;for(let U=0;U<K.count;U++){const O=K.getY(U)/I+.5,q=1-X*(1-O);K.setX(U,K.getX(U)*q),K.setZ(U,K.getZ(U)*(1-X*.5*(1-O)))}return F.computeVertexNormals(),F},x=new Ee;if(x.put(ot(.42,.2,.28,.09,4),c,0,0,0,{},v),x.put(_(.54,.54,.33,.13,.16),o,0,.33,0,{},v),x.put(Mo(.456,.04,.304),h,0,.09,0,{},v).put(ot(.09,.075,.04,.015),14267242,0,.09,.15,{},"metal"),x.put(Vt(.085,.1,.12,14),r,0,.62,0,{},v),t.topStyle===0&&(x.put(Ge(.105,.026,8,22),a,0,.595,.005,{r:[Math.PI/2,0,0],s:[1.1,1,1]},v),x.put(Mo(.502,.06,.322,.13),l,0,.35,0,{},v),x.put(ot(.1,.1,.02,.008),a,.13,.45,.158,{},v)),t.topStyle===1){x.put(Ge(.15,.062,10,22),o,0,.6,-.03,{r:[Math.PI/2-.25,0,0],s:[1.1,1.05,1]},v),x.put(oe(.17,14,10),a,0,.55,-.15,{s:[1.05,.8,.55]},v),x.put(ot(.3,.15,.05,.04,3),a,0,.2,.145,{},v);for(const C of[-1,1])x.put(Xn(.011,.14,6),l,C*.05,.48,.17,{},v),x.put(oe(.016,6,5),14267242,C*.05,.4,.172,{},"metal");x.put(Mo(.468,.045,.308),a,0,.13,0,{},v)}if(t.topStyle===2){x.put(ot(.17,.47,.03,.012),15854818,0,.35,.153,{r:[.03,0,0]},v);for(const C of[-1,1])x.put(ot(.05,.49,.035,.015),a,C*.1,.35,.156,{},v),x.put(ot(.14,.09,.06,.025),a,C*.1,.585,.1,{r:[.35,C*.55,C*.3]},v),x.put(ot(.11,.025,.02,.008),14267242,C*.18,.25,.158,{r:[0,0,C*.35]},"metal"),x.put(ot(.1,.05,.3,.02),l,C*.215,.565,0,{r:[0,0,C*-.2]},v);x.put(ot(.2,.09,.05,.025),a,0,.6,-.12,{},v),x.put(Mo(.468,.05,.308),a,0,.13,0,{},v)}const b=t.topStyle!==0;for(const[C,I]of[["L",-1],["R",1]]){const y=n("a"+C,f,I*.3,.51,0),w=n("e"+C,y,I*.012,-.225,0),X=new Ee,F=new Ee,K=b?o:i;X.put(oe(.1,14,12),o,0,-.005,0,{},v),X.put(Xn(.083,b?.15:.1,14),o,0,b?-.11:-.08,0,{},v),b||(X.put(Xn(.066,.12,14),i,0,-.15,0,{},v),X.put(Ge(.074,.013,6,18),l,0,-.165,0,{r:[Math.PI/2,0,0]},v)),F.put(oe(b?.078:.066,12,10),K,0,0,0,{},v),F.put(Xn(b?.076:.062,.13,14),K,0,-.09,0,{},v),b&&F.put(Vt(.078,.074,.05,16),a,0,-.185,0,{},v),F.put(ot(.12,.13,.13,.055,4),i,0,-.255,.004,{},v),F.put(Xn(.027,.045,8),i,-I*.05,-.235,.06,{r:[.5,0,I*.4]},v),X.build(y,g,p),F.build(w,g,p)}for(const[C,I]of[["L",-1],["R",1]]){const y=n("l"+C,m,I*.115,-.04,0),w=n("k"+C,y,0,-.255,0),X=new Ee,F=new Ee,K=t.bottomStyle===1;X.put(Xn(.108,.13,14),c,0,-.1,0,{},v),K&&(X.put(Vt(.118,.122,.12,16),c,0,-.19,0,{},v),X.put(Ge(.12,.012,6,18),h,0,-.245,0,{r:[Math.PI/2,0,0]},v));const U=K?i:c;F.put(oe(K?.075:.096,12,10),U,0,0,0,{},v),F.put(Xn(K?.07:.092,.13,14),U,0,-.1,0,{},v),K?F.put(Vt(.08,.08,.08,14),15854818,0,-.2,0,{},v):F.put(Vt(.1,.098,.045,16),h,0,-.205,0,{},v),F.put(ot(.19,.14,.3,.065,4),u,0,-.285,.045,{},v),F.put(ot(.195,.045,.31,.02,3),15986662,0,-.343,.045,{},v),F.put(ot(.17,.07,.1,.035,3),d,0,-.305,.155,{},v),F.put(Vt(.088,.09,.07,14),d,0,-.225,-.01,{},v);for(let O=0;O<3;O++)F.put(ot(.1,.014,.02,.006,1),15986662,0,-.232-O*.012,.085+O*.036,{},v);X.build(y,g,p),F.build(w,g,p)}const L=n("head",f,0,.67,0),T=new Ee;T.put(ot(.56,.5,.5,.2,6),i,0,.25,0,{ao:.08},v);for(const C of[-1,1])T.put(oe(.07,12,10),i,C*.285,.22,-.01,{s:[.55,1,.85]},v),T.put(oe(.04,8,6),r,C*.31,.22,.005,{s:[.4,1,.8]},v);T.put(oe(.034,10,8),r,0,.195,.255,{s:[1,.85,.8]},v),this.hair(t,T),this.hat(t,T,L),T.build(L,g,p),this.ghost||(this.ft?.dispose(),this.ft=Rv(t.face).clone(),this.ft.needsUpdate=!0,this.face=new re(new Le(.4,.4),new Ke({map:this.ft,transparent:!0,depthWrite:!1,roughness:.45,polygonOffset:!0,polygonOffsetFactor:-3})),this.face.position.set(0,.235,.2525),L.add(this.face)),this.back(t,x,f),x.build(f,g,p),this.setName(this.name)}setName(t){this.name=t,this.tag&&(this.tag.material.map?.dispose(),this.tag.material.dispose(),this.tag.removeFromParent(),this.tag=void 0),t&&(this.tag=pl(t),this.tag.position.y=2.18,this.root.add(this.tag))}showName(t){this.tag&&(this.tag.visible=t)}hair(t,e){const n=t.hair;if(!n)return;const i=ju[t.hairColor],r=Xh(i,1.16),o=Xh(i,.82),a=t.hat===1||t.hat===2,l="soft",c=(d=.25)=>({ao:d}),h=(d,p,g,v,m,f,_,x,b=i)=>e.put(oe(1,10,8),b,d,p,g,{s:[m,v,m*.6],r:[f,_,x],ao:.3},l);if(n!==5){e.put(ot(a?.5:.57,a?.22:.3,a?.17:.2,.08,4),o,0,a?.24:.26,-.185,c(),l);for(const d of[-1,1])e.put(ot(.07,.19,.24,.03,3),i,d*.268,a?.27:.33,-.05,c(),l),h(d*.272,.27,.07,.085,.036,.1,Math.PI/2,0)}!a&&n!==5&&e.put(ot(.6,.24,.55,.12,5),i,0,.44,-.012,{ao:.12,top:r},l);const u=(d,p,g)=>{for(let v=0;v<d;v++){const m=v/(d-1)-.5;h(m*.45,(a?.345:.435)-Math.abs(m)*.03,.245-Math.abs(m)*.05,g+v%2*.018,.062,-.16,0,p+m*.7,v%2?i:r)}};if(n===1&&(a?u(5,.35,.06):u(7,.45,.09),!a))for(let d=0;d<5;d++)h(-.18+d*.09,.565,.05-d%2*.09,.15,.06,1.25,.2,.3,d%2?r:i);if(n===2&&(u(5,.1,a?.05:.07),!a))for(let d=0;d<16;d++){const p=d*2.4,g=.05+d/16*.2,v=Math.cos(p)*g*1.1,m=Math.sin(p)*g-.02;e.put(Ze(.075,.27,7),d%3?i:r,v,.62-g*.35,m,{r:[m*2.6,0,-v*2.8],ao:.35},l)}if(n===3&&(u(6,-.3,a?.055:.08),a||(e.put(oe(.145,16,12),i,0,.66,-.1,{top:r},l),e.put(Ge(.085,.022,8,18),Rn[t.topColor],0,.565,-.09,{r:[Math.PI/2,0,0]},l),h(.05,.72,-.05,.1,.05,.8,0,.6,r))),n===4){u(6,.25,a?.055:.085),e.put(ot(.6,.62,.17,.08,4),i,0,.04,-.2,{ao:.35},l);for(const d of[-1,1])e.put(ot(.1,.5,.2,.045,4),i,d*.29,.1,-.07,{ao:.35},l),h(d*.27,.05,.1,.24,.05,0,0,d*.06,r);for(let d=0;d<6;d++)h(-.24+d*.096,-.24,-.2,.12,.065,0,0,(d-2.5)*.06,d%2?i:o)}if(n===5&&(e.put(ot(.57,.12,.5,.06,4),o,0,.42,-.01,{s:[1,1,1],ao:.1},l),!a))for(let d=0;d<9;d++){const p=d/8,g=p*2.5-.7;e.put(Ze(.085,.36-Math.abs(p-.4)*.2,8),d%2?r:i,0,.3+Math.cos(g)*.32,-.03-Math.sin(g)*.3,{r:[-g,0,0],s:[.65,1,1],ao:.3},l)}if(n===6)if(u(5,0,.055),a)for(const d of[-1,1])for(let p=0;p<4;p++)e.put(oe(.1,9,7),i,d*(.29+p%2*.05),.2+p*.05,-.12+p*.05,{},l);else for(let d=0;d<22;d++){const p=d*2.4,g=.36+d/22*.36,v=.3*Math.sqrt(Math.max(.05,1-Math.pow((g-.42)/.34,2)));e.put(oe(.125,9,7),d%3?i:r,Math.cos(p)*v,g,Math.sin(p)*v*.85-.06,{ao:.25},l)}}hat(t,e,n){const i=t.hat,r=Rn[t.hatColor],o=hi(r,0,.3),a="soft";if(!i)return;if(i===1&&(e.put(Ar(.322,28,12),r,0,.37,-.02,{s:[1.02,.88,1],ao:.1},a),e.put(Vt(.325,.322,.06,30),o,0,.375,-.02,{s:[1.02,1,1]},a),e.put(ot(.42,.035,.27,.016,3),o,0,.385,.37,{r:[.12,0,0]},a),e.put(oe(.026,8,6),o,0,.652,-.02,{},a),e.put(ot(.12,.09,.03,.012),15854818,0,.47,.288,{r:[-.32,0,0]},a)),i===2){e.put(Ar(.325,24,10),r,0,.36,-.02,{s:[1.02,1.02,1],ao:.12},a),e.put(Ge(.3,.052,10,30),o,0,.375,-.02,{r:[Math.PI/2,0,0],s:[1.03,1,1.1]},a),e.put(oe(.085,12,10),15854818,0,.72,-.02,{},a);for(let c=0;c<10;c++){const h=c/10*6.28;e.put(Xn(.012,.16,5),o,Math.cos(h)*.295,.51,Math.sin(h)*.29-.02,{r:[Math.sin(h)*-.45,0,Math.cos(h)*.45]},a)}}const l=t.hair&&t.hair!==5?.6:.52;if(i===3){e.put(Vt(.2,.185,.09,24),14921802,0,l+.03,-.02,{},"metal");for(let c=0;c<6;c++){const h=c/6*6.283;e.put(Ze(.055,.15,5),14921802,Math.sin(h)*.17,l+.13,Math.cos(h)*.17-.02,{},"metal"),e.put(oe(.026,8,6),c%2?12075343:4161439,Math.sin(h)*.2,l+.03,Math.cos(h)*.2-.02,{},a)}}if(i===4){e.put(Ge(.33,.026,8,28,Math.PI),2830136,0,.27,-.01,{s:[.98,1.08,1]},"metal");for(const c of[-1,1])e.put(Vt(.105,.105,.09,20),2830136,c*.335,.23,-.01,{r:[0,0,Math.PI/2]},a),e.put(Vt(.085,.085,.1,20),r,c*.35,.23,-.01,{r:[0,0,Math.PI/2]},a)}if(i===5&&e.put(Vt(.07,.09,.05,14),3817544,.1,l,0,{},"metal").put(Vt(.012,.012,.26,6),10134188,.1,l+.15,0,{},"metal").put(oe(.045,12,10),16757850,.1,l+.3,0,{glow:!0,ao:0}),i===6){const c=new ye;c.position.set(0,l+.18,-.02);const h=new Ee;h.put(Ge(.2,.018,8,34),16769952,0,0,0,{r:[Math.PI/2,0,0],glow:!0,ao:0});for(let u=0;u<5;u++){const d=u/5*6.28;h.put(Ze(.03,.07,4),16774095,Math.cos(d)*.2,.02,Math.sin(d)*.2,{glow:!0,ao:0})}h.build(c,!1),n.add(c),this.halo=c}}back(t,e,n){const i=t.back,r=Rn[t.backColor],o=hi(r,1053208,.35),a="soft";if(i){if(i===1){e.put(ot(.36,.4,.19,.085,4),r,0,.35,-.255,{},a),e.put(ot(.27,.17,.09,.04,3),o,0,.25,-.35,{},a),e.put(ot(.34,.12,.17,.05,3),o,0,.51,-.26,{},a),e.put(ot(.05,.04,.03,.01),14267242,0,.45,-.352,{},"metal"),e.put(Xn(.055,.28,10),13218442,0,.6,-.27,{r:[0,0,Math.PI/2]},a);for(const l of[-1,1])e.put(ot(.055,.42,.025,.012),o,l*.17,.4,.172,{r:[.02,0,0]},a)}if(i===2)for(const l of[-1,1]){const c=new ye;c.position.set(l*.08,.45,-.17),c.userData.s=l;const h=new Ee;for(let u=0;u<3;u++)for(let d=0;d<6-u;d++){const p=.95-d*.24-u*.05,g=.33-d*.022-u*.07;h.put(oe(1,8,6),u?hi(16052714,r,.22*u):16052714,l*Math.cos(p)*(g+.06),Math.sin(p)*g*1.35+.02,-.03-u*.014,{s:[g,.055,.014],r:[0,0,l>0?p:Math.PI-p],ao:.12},a)}h.build(c,!this.ghost,this.ghost?{soft:this.ghost}:{}),n.add(c),this.wings.push(c)}if(i===3){e.put(Ge(.17,.035,8,20),o,0,.585,-.02,{r:[Math.PI/2,0,0],s:[1.3,1.05,1]},a);const l=new Le(.5,.85,6,8);l.translate(0,-.425,0);const c=new re(l,this.ghost??new Ke({color:r,roughness:.75,side:nn}));c.position.set(0,.58,-.17),c.castShadow=!this.ghost,n.add(c),this.cape=c,c.userData.base=l.attributes.position.array.slice()}}}update(t,e,n=0){this.t+=t,this.state!==e&&((this.state==="fall"||this.state==="jump")&&e!=="fall"&&e!=="jump"&&(this.land=.16),this.prev=this.state,this.state=e),this.land=Math.max(0,this.land-t),this.body.position.set(e==="drive"?.38:0,e==="drive"?.42:0,e==="drive"?-.28:0);const i=this.cfg.anim,r=this.t,o=this.j;let a=0,l=0,c=-.18,h=-.18,u=0,d=0,p=.04,g=.04,v=-.1,m=.1,f=0,_=0,x=0,b=0,L=0,T=0,C=0;if(e==="walk"||e==="run"){const F=e==="run",K=r*(F?9.6:7.4)*Math.min(1.25,Math.max(.55,n/(F?7:4.2)))*(i===1?1.12:1),U=Math.sin(K),O=Math.cos(K),q=F?.95:.6;u=-U*q,d=U*q,p=Math.max(0,O)*(F?1.5:.85)+.08,g=Math.max(0,-O)*(F?1.5:.85)+.08,a=U*q*.9,l=-U*q*.9,c=h=F?-1.35:-.42,f=Math.abs(O)*(F?.055:.028)*(i===1?2:1),_=F?.2:.06,x=U*.13,b=-x,T=U*.03,i===2&&(_-=.1,a*=.6,l*=.6,T=U*.09,L=.05,v-=.1,m+=.1)}else if(e==="jump")a=-.6,l=-2.6,v=-.9,c=-.4,h=-.3,u=-.95,p=1.3,d=.25,g=.5,_=.05,L=-.15;else if(e==="fall"){const F=Math.sin(r*13)*.16;v=-1.7+F,m=1.7-F,c=h=-.35,u=-.35,d=.3,p=.7,g=.55,_=.12,L=.18}else if(e==="wave")m=2.55+Math.sin(r*9)*.1,h=0,l=0,o.eR.rotation.z=Math.sin(r*9)*.5,b=.12,T=-.04,f=Math.sin(r*2.2)*.008;else if(e==="dance"){const F=r*7.2,K=Math.sin(F),U=Math.floor(F/12.566)%2;f=-Math.abs(K)*.05,x=Math.sin(F/2)*.45,b=-x*.6,T=K*.08,U?(v=-2.3+K*.35,m=2.3+K*.35,c=h=-.5):(a=-1.1+K*.7,l=-1.1-K*.7,c=h=-1.4),u=K*.28,d=-K*.28,p=g=.3+Math.abs(K)*.25}else if(e==="cheer"){const F=Math.abs(Math.sin(r*6));f=F*.16,v=-2.6,m=2.6,c=h=-.3-F*.3,p=g=(1-F)*.4,L=-.15}else if(e==="sit"||e==="drive")C=-.27,u=d=-1.5,p=g=e==="drive"?1.1:1.45,a=l=e==="drive"?-1.15:-.35,c=h=e==="drive"?-.5:-.75,v=e==="drive"?.1:-.08,m=-v,b=e==="sit"?Math.sin(r*.7)*.25:0;else{const F=Math.sin(r*1.9);f=F*.007,a=F*.04,l=-F*.03,b=Math.sin(r*.63)*.22,L=Math.sin(r*.41)*.05,T=Math.sin(r*.5)*.015,i===2&&(h=-1,l=.1,m=.45)}this.land>0&&(C-=.09*Math.sin(this.land/.16*Math.PI),p+=.4,g+=.4,u-=.25,d-=.25);const I=1-Math.exp(-t*(e==="walk"||e==="run"?22:13)),y=(F,K,U)=>{F[K]+=(U-F[K])*I};y(o.aL.rotation,"x",a),y(o.aR.rotation,"x",l),y(o.aL.rotation,"z",v),y(o.aR.rotation,"z",m),y(o.eL.rotation,"x",c),y(o.eR.rotation,"x",h),e!=="wave"&&y(o.eR.rotation,"z",0),y(o.lL.rotation,"x",u),y(o.lR.rotation,"x",d),y(o.kL.rotation,"x",p),y(o.kR.rotation,"x",g),o.hips.position.y+=(.66+f+C-o.hips.position.y)*I,y(o.torso.rotation,"x",_),y(o.torso.rotation,"y",x),y(o.torso.rotation,"z",T),y(o.head.rotation,"y",b),y(o.head.rotation,"x",L-_*.6),this.blink-=t,this.face&&(this.ft.offset.x=this.blink<.13?.5:0,this.blink<0&&(this.blink=1.6+Math.random()*3.6));const w=e==="jump"||e==="fall",X=Math.sin(r*(w?16:2.2))*(w?.55:.12);for(const F of this.wings)F.rotation.y=F.userData.s*(.35+X);if(this.halo&&(this.halo.rotation.y+=t*1.4),this.cape){const F=this.cape.geometry.attributes.position,K=this.cape.userData.base,U=e==="run"?.85:e==="walk"?.4:w?1.1:.12;for(let O=0;O<F.count;O++){const q=-K[O*3+1]/.85,mt=K[O*3];F.setXYZ(O,mt*(1+q*.35),K[O*3+1]*(1-U*.22*q),-q*q*U*.55-.03-q*.05+Math.sin(r*5-q*4+mt*5)*.03*q)}F.needsUpdate=!0,this.cape.geometry.computeVertexNormals()}}}const pf=["skin","hair","hairColor","face","hat","hatColor","back","backColor","topStyle","topColor","bottomStyle","bottomColor","shoeColor","anim"],qh=s=>pf.map(t=>s[t]),$h=s=>Object.fromEntries(pf.map((t,e)=>[t,s[e]]));class Pv{constructor(t){this.url=t,this.status="off",this.reason="",this.id=0,this.remotes=new Map,this.counts={},this.room="",this.offset=0,this.on={},this.makeVehicle=null,this.ws=null,this.scene=null,this.delay=1200,this.acc=0,this.last="",this.keep=0,this.want="",this.tm=0,this.idleAt=performance.now(),this.blocked=new Set,this.hideAt=0,this.fails=0,this.force=!1;try{JSON.parse(localStorage.getItem("mvx.hidden.v1")||"[]").forEach(e=>this.blocked.add(e))}catch{}for(const e of["pointerdown","keydown","touchstart"])addEventListener(e,()=>{this.idleAt=performance.now(),this.want&&this.status==="off"&&this.reason==="idle"&&this.open()},{passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden?this.hideAt=window.setTimeout(()=>this.drop("idle"),3e4):(clearTimeout(this.hideAt),this.want&&this.status==="off"&&this.open())})}now(){return Date.now()+this.offset}enter(t,e){if(this.clear(),this.scene=e,this.want=t,this.room="",this.last="",!this.url||!Be.online){this.status="off",this.reason=Be.online?"nourl":"disabled",this.on.change?.();return}this.ws&&this.ws.readyState===1?this.join():this.open()}leave(){this.clear(),this.scene=null,this.want="",this.room="",this.close(),this.status="off",this.reason="",this.on={}}close(){clearTimeout(this.tm);const t=this.ws;if(this.ws=null,t){t.onclose=t.onmessage=t.onerror=t.onopen=null;try{t.close()}catch{}}}drop(t){this.close(),this.clear(),this.status="off",this.reason=t,this.on.change?.()}toggle(t){Be.online=t,gr(),t?this.want&&this.open():this.drop("disabled")}open(){this.close(),this.status="connecting",this.on.change?.();let t;try{t=new WebSocket(this.url)}catch{this.status="off",this.reason="error";return}this.ws=t;const e=window.setTimeout(()=>{t.readyState===0&&t.close()},9e3);t.onopen=()=>{clearTimeout(e),this.delay=1200,this.fails=0,this.join()},t.onmessage=n=>{try{this.msg(JSON.parse(n.data))}catch{}},t.onclose=()=>{clearTimeout(e),this.ws=null,this.clear(),this.room="",this.fails++,this.status="off",this.reason="unreachable",this.on.change?.(),this.want&&!document.hidden&&this.fails<6&&(this.tm=window.setTimeout(()=>this.open(),this.delay),this.delay=Math.min(3e4,this.delay*2))}}tx(t){this.ws?.readyState===1&&this.ws.send(JSON.stringify(t))}join(){this.want&&he&&this.tx({t:"join",room:this.want,n:he.display,av:qh(he.avatar)})}sendAvatar(){he&&this.tx({t:"av",av:qh(he.avatar)})}race(){this.tx({t:"race"})}go(){this.tx({t:"go"})}fin(){this.tx({t:"fin"})}add(t){if(!this.scene||t.id===this.id||this.remotes.has(t.id))return;const e=$h(t.av),n=new vi(e,t.n),i={id:t.id,name:t.n,av:n,buf:[],hidden:this.blocked.has(t.n),vid:0,cfg:e};n.root.visible=!1,this.scene.add(n.root),this.remotes.set(t.id,i),t.s&&this.push(i,t.s)}push(t,e){t.buf.push({t:performance.now(),x:e[0],y:e[1],z:e[2],f:e[3],a:e[4],v:e[5]}),t.buf.length>20&&t.buf.shift()}rm(t){const e=this.remotes.get(t);e&&(e.av.dispose(),e.veh?.removeFromParent(),this.remotes.delete(t))}clear(){[...this.remotes.keys()].forEach(t=>this.rm(t))}hide(t){const e=this.remotes.get(t);if(e){e.hidden=!e.hidden,e.hidden?this.blocked.add(e.name):this.blocked.delete(e.name);try{localStorage.setItem("mvx.hidden.v1",JSON.stringify([...this.blocked]))}catch{}}}msg(t){if(t.t==="hi")this.clear(),this.id=t.id,this.offset=t.now-Date.now(),this.room=t.room,this.counts=t.n,this.counts[t.room]=(this.counts[t.room]||0)+1,this.status="online",this.reason="",t.list.forEach(e=>this.add(e)),this.last="",this.on.change?.();else if(t.t==="in")this.add(t),this.on.change?.();else if(t.t==="out")this.rm(t.id),this.on.change?.();else if(t.t==="w")for(const e of t.w){const n=this.remotes.get(e[0]);n&&this.push(n,e.slice(1))}else if(t.t==="av"){const e=this.remotes.get(t.id);e&&(e.cfg=$h(t.av),e.av.setCfg(e.cfg))}else t.t==="fix"?(this.force=!0,this.last=""):t.t==="race"?this.on.race?.(t.at-this.offset,t.by):t.t==="fin"?this.on.fin?.(t.id,t.n,t.ms):t.t==="pong"&&(this.counts=t.n,this.on.change?.())}tick(t,e){if(this.status==="online"&&e){if(this.acc+=t,this.keep+=t,this.acc>.1||e.tp){this.acc=0,this.force&&(e.tp=!0,this.force=!1);const i=[+e.x.toFixed(2),+e.y.toFixed(2),+e.z.toFixed(2),+e.f.toFixed(2),Vh.indexOf(e.a),e.v,e.tp?1:0],r=i.join();r!==this.last&&(this.last=r,this.keep=0,this.tx({t:"s",s:i}))}this.keep>12&&(this.keep=0,this.tx({t:"ping"})),performance.now()-this.idleAt>24e4&&this.drop("idle")}const n=performance.now()-160;for(const i of this.remotes.values()){const r=i.buf;if(!r.length||i.hidden){i.av.root.visible=!1,i.veh&&(i.veh.visible=!1);continue}let o=r.length-1;for(;o>0&&r[o].t>n;)o--;const a=r[o],l=r[Math.min(o+1,r.length-1)];let c=l.t>a.t?Math.min(1,Math.max(0,(n-a.t)/(l.t-a.t))):1;const h=Math.hypot(l.x-a.x,l.z-a.z)>9;h&&(c=1);const u=i.av.root;u.visible=!0,u.position.set(a.x+(l.x-a.x)*c,a.y+(l.y-a.y)*c,a.z+(l.z-a.z)*c);let d=l.f-a.f;d=Math.atan2(Math.sin(d),Math.cos(d)),u.rotation.y=a.f+d*c;const p=l.t>a.t&&!h?Math.hypot(l.x-a.x,l.z-a.z)/Math.max(.08,(l.t-a.t)/1e3):0;i.av.update(t,Vh[l.a]||"idle",Math.min(8,p)),l.v!==i.vid&&(i.veh?.removeFromParent(),i.veh=void 0,i.vid=l.v,l.v&&this.makeVehicle&&this.scene&&(i.veh=this.makeVehicle(l.v),this.scene.add(i.veh))),i.veh&&(i.veh.visible=!0,i.veh.position.copy(u.position),i.veh.rotation.y=u.rotation.y)}}}const Lv=`<svg viewBox="0 0 120 120" width="100%" height="100%"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#aeb6c8"/><stop offset=".6" stop-color="#f4f6fb"/><stop offset="1" stop-color="#7d869b"/></linearGradient></defs>
<path d="M60 6 L108 34 V86 L60 114 L12 86 V34 Z" fill="none" stroke="url(#mg)" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M60 22 L94 42 V78 L60 98 L26 78 V42 Z" fill="none" stroke="url(#mg)" stroke-width="1.6" opacity=".7"/>
<path d="M30 78 L60 28 L90 78 Z" fill="url(#mg)" opacity=".95"/><path d="M60 28 L60 78 L30 78 Z" fill="#fff" opacity=".35"/><path d="M44 78 L60 52 L76 78" fill="none" stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M18 90 H102" stroke="url(#mg)" stroke-width="2.4"/></svg>`;function Dv(s){return new Promise(t=>{const e=document.createElement("div");e.className="layer",e.style.cssText="background:#000;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer",e.innerHTML=`<style>
    @keyframes ei{0%{opacity:0;transform:scale(.88)}100%{opacity:1;transform:scale(1)}}@keyframes ti{0%{opacity:0;letter-spacing:.9em}100%{opacity:1;letter-spacing:.55em}}
    @keyframes sh{0%{transform:translateX(-160%) skewX(-20deg)}100%{transform:translateX(260%) skewX(-20deg)}}@keyframes fo{to{opacity:0}}
    #iw{position:relative;width:min(34vw,190px);aspect-ratio:1;opacity:0;animation:ei 1.3s ease .5s forwards;filter:drop-shadow(0 0 22px rgba(190,205,255,.25));overflow:hidden}
    #iw i{position:absolute;top:0;bottom:0;width:36%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.85),transparent);mix-blend-mode:overlay;animation:sh 1.5s ease 1.5s forwards;transform:translateX(-160%)}
    #it{margin-top:26px;font-weight:300;font-size:min(5.4vw,26px);color:#d9deea;opacity:0;animation:ti 1.4s ease 2.0s forwards;padding-left:.55em}</style>
    <div id="iw">${Lv}<i></i></div><div id="it">DUSKWAY</div>`,s.appendChild(e);let n=!1;const i=()=>{n||(n=!0,e.style.animation="fo .7s forwards",setTimeout(()=>{e.remove(),t()},720))};try{ge.intro()}catch{}setTimeout(i,4800),e.addEventListener("pointerdown",i)})}function Uv(s,t){const e=document.createElement("div");e.className="layer",e.style.cssText="z-index:90;pointer-events:none";const n="MIVOXERA".split("").map((L,T)=>`<span style="animation-delay:${T*.07}s">${L}</span>`).join("");e.innerHTML=`<style>.lt{position:absolute;top:8vh;width:100%;text-align:center}.lg{font-size:min(12.5vw,92px);font-weight:900;letter-spacing:.1em;padding-left:.1em;color:#fff;text-shadow:0 2px 0 #b9cdf0,0 5px 0 #6f8fd0,0 14px 34px rgba(12,24,80,.55)}.lg span{display:inline-block;animation:lp .7s cubic-bezier(.2,1.5,.4,1) backwards,lf 3.6s ease-in-out 1s infinite}@keyframes lp{from{transform:translateY(-70px) rotate(-14deg);opacity:0}}@keyframes lf{0%,100%{transform:none}50%{transform:translateY(-7px)}}
  .lt p{margin:8px 0 0;font-size:min(3.6vw,17px);font-weight:700;text-shadow:0 2px 10px rgba(12,24,80,.7)}.ld{position:absolute;left:0;right:0;bottom:0;padding:70px min(8vw,80px) 28px;background:linear-gradient(0deg,rgba(9,14,46,.92),rgba(9,14,46,0))}.bar{height:12px;border-radius:9px;background:rgba(255,255,255,.18);overflow:hidden;margin:10px 0}.bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#2f7bff,#8a5cff,#5fe8ff);transition:width .3s;border-radius:9px}.st{display:flex;justify-content:space-between;font-size:13px;opacity:.88;gap:12px}</style>
  <div class="lt"><div class="lg">${n}</div><p>Imagine. Create. Play. Explore.</p></div><div class="ld"><div style="display:flex;justify-content:space-between;font-weight:800;font-size:16px"><span id="ll">Starting</span><span id="lp">0%</span></div><div class="bar"><i id="lb"></i></div><div class="st"><span>Game server: <b id="ls">checking</b></span><span>DUSKWAY presents</span></div></div>`,s.appendChild(e);const i=new Wi,r={top:4022960,mid:12175854,bot:14275822,sun:[.5,.45,.7],sunCol:16769208,cloud:.8},o=new si(r);i.add(o.mesh),i.environment=Ir(t,r),i.fog=new Ji(12175854,26,130),i.add(new Is(15002879,8026722,.6)),t.shadowMap.enabled=!0,Nr(i,[.5,.7,.65],16771270,3,!0,12);const a=new cn(46,1,.1,1800),l=$i(i,7,8,5),c=sn(99),h=[];for(let L=0;L<15;L++){const T=c(2.2,7.2),C=c(4.2,6.4),I=Math.cos(T)*C;I>1.6||h.push({k:["oak","pine","blossom","bush"][L%4],x:Math.sin(T)*C,y:0,z:I,s:c(.65,1)})}Mi(l,h),Xl(l,3800,L=>{const T=L(0,6.283),C=Math.sqrt(L())*6.7;return[Math.sin(T)*C,0,Math.cos(T)*C]});const d=[[{skin:1,hair:1,hairColor:1,topStyle:1,topColor:5,bottomColor:9,back:1,backColor:11},0,2.3,"wave"],[{skin:3,hair:6,hairColor:0,topStyle:0,topColor:1,bottomStyle:1,bottomColor:9,face:1,shoeColor:8},-1.75,1.5,"cheer"],[{skin:0,hair:4,hairColor:2,topStyle:2,topColor:4,bottomColor:10,face:4},1.75,1.5,"idle"],[{skin:4,hair:2,hairColor:0,topStyle:1,topColor:11,bottomColor:9,hat:2,hatColor:0,face:1},-3.3,.4,"dance"],[{skin:2,hair:3,hairColor:1,topStyle:0,topColor:8,bottomColor:5,hat:4,hatColor:7},3.3,.4,"dance"]].map(([L,T,C,I])=>{const y=new vi({...Bl,...L});return y.root.position.set(T,0,C),y.root.rotation.y=-T*.1,l.add(y.root),{a:y,s:I}}),p=[];for(let L=0;L<7;L++){const T=$i(i,c(3,6),7,L+20),C=(L%2?1:-1)*c(13,34),I=c(-7,6);T.position.set(C,I,c(-60,-16)),Mi(T,[...Array(6)].map((y,w)=>({k:["pine","oak","blossom"][w%3],x:c(-2,2),y:0,z:c(-2,2),s:c(.8,1.3)})),!1),p.push({g:T,y:I})}for(let L=0;L<9;L++)i.add(zr(c(-45,45),c(-14,-7),c(-50,2),c(.9,2),L+1));const g=new Ee;for(let L=0;L<5;L++)g.put(ot(.9,.16,.7,.06),14272678,c(-.25,.25),.03,3.6+L*.72-.4);g.build(l);let v=0,m=performance.now(),f=0;const _=()=>{const L=performance.now(),T=Math.min(.05,(L-m)/1e3);m=L,f+=T,Or(f),o.u.uT.value=f,d.forEach(I=>I.a.update(T,I.s)),p.forEach((I,y)=>{I.g.position.y=I.y+Math.sin(f*.6+y)*.5}),l.position.y=Math.sin(f*.7)*.08;const C=innerWidth<innerHeight;a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),a.position.set(Math.sin(f*.18)*1.6,2.1,C?14.5:9.6),a.lookAt(0,C?1.4:1.55,0),t.render(i,a),v=requestAnimationFrame(_)};_();const x=L=>e.querySelector("#"+L);return{step(L,T,C){x("ll").textContent=L,x("lp").textContent=Math.round(T)+"%",x("lb").style.width=T+"%",C&&(x("ls").textContent=C)},stop:()=>{cancelAnimationFrame(v),d.forEach(L=>L.a.dispose()),i.environment?.dispose()},done:()=>new Promise(L=>setTimeout(()=>{e.style.transition="opacity .5s",e.style.opacity="0",setTimeout(()=>{e.remove(),L()},520)},400))}}function Iv(s){return new Promise(t=>{const e=document.createElement("div");e.className="layer",e.style.cssText="z-index:60;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 30%,rgba(20,30,80,.25),rgba(5,8,28,.7))",e.innerHTML=`<style>.af{width:min(92vw,400px);padding:26px 26px 22px}.af input{width:100%;padding:12px 14px;margin:6px 0 10px;border-radius:12px;border:1px solid var(--line);background:rgba(5,10,40,.8);color:#fff;font:inherit;font-size:15px;user-select:text}
    .af label{font-size:13px;opacity:.85;font-weight:600}.tabs{display:flex;gap:6px;margin:14px 0 8px}.tabs button{flex:1;padding:9px;border-radius:10px;background:rgba(255,255,255,.07);font-weight:800;font-size:13px}.tabs button.on{background:linear-gradient(135deg,var(--blue),var(--violet))}
    .err{color:#ff8a9d;font-size:13px;min-height:18px;font-weight:700}.note{font-size:12.5px;opacity:.75;line-height:1.5;margin-top:12px}</style>
    <div class="glass af" style="background:rgba(12,19,56,.92)"><div style="font-size:30px;font-weight:900;letter-spacing:.22em;background:linear-gradient(90deg,#5fe8ff,#8a5cff);-webkit-background-clip:text;color:transparent">MIVOXERA</div>
    <div style="font-size:11px;letter-spacing:.3em;opacity:.7;margin-top:2px">IMAGINE. CREATE. PLAY. EXPLORE.</div>
    <div class="tabs"><button data-t="login" class="on">Login</button><button data-t="reg">Register</button><button data-t="rec">Recover</button></div>
    <div id="form"></div><div class="err" id="err"></div>
    <button class="btn ghost" id="guest" style="width:100%;margin-top:6px">Play as guest</button>
    <div class="note">Accounts are stored on this device only (passwords are hashed with PBKDF2, never saved as text). They do not follow you to another device yet.</div></div>`,s.appendChild(e);const n=e.querySelector("#form"),i=e.querySelector("#err");let r="login";const o=()=>{const h=(u,d,p="text")=>`<label>${d}</label><input id="${u}" type="${p}" autocomplete="off" maxlength="40">`;n.innerHTML=(r==="reg"?h("u","Username")+h("n","Display name (other players see this)")+h("p","Password","password"):r==="rec"?h("u","Username")+h("c","Recovery code")+h("p","New password","password"):h("u","Username")+h("p","Password","password"))+`<button class="btn" id="go" style="width:100%">${r==="reg"?"Create account":r==="rec"?"Reset password":"Enter MIVOXERA"}</button>`,i.textContent="",n.querySelector("#go").onclick=c,n.querySelectorAll("input").forEach(u=>u.addEventListener("keydown",d=>{d.key==="Enter"&&c()}))},a=h=>n.querySelector("#"+h)?.value??"",l=()=>{e.remove(),t()},c=async()=>{ge.click(),i.textContent="";const h=n.querySelector("#go");h.disabled=!0;try{if(r==="login"){const u=await ef(a("u"),a("p"));u.ok?l():i.textContent=u.err}else if(r==="reg"){const u=await tf(a("u"),a("n"),a("p"));u.ok?(n.innerHTML=`<div style="margin:14px 0;font-size:14px">Account created. Save this recovery code. It is the only way to reset your password on this device and is shown once:</div><div style="font-size:24px;font-weight:900;letter-spacing:.12em;text-align:center;padding:14px;border-radius:12px;background:rgba(95,232,255,.12);border:1px dashed var(--cyan);user-select:text">${u.recovery}</div><button class="btn" id="ok" style="width:100%;margin-top:14px">I saved it</button>`,n.querySelector("#ok").onclick=l):i.textContent=u.err}else{const u=await nf(a("u"),a("c"),a("p"));u.ok?(r="login",o(),i.style.color="#7dffb5",i.textContent="Password changed. Log in now."):i.textContent=u.err}}catch(u){i.textContent=u.message}h.disabled=!1};e.querySelectorAll(".tabs button").forEach(h=>h.onclick=()=>{r=h.dataset.t,e.querySelectorAll(".tabs button").forEach(u=>u.classList.toggle("on",u===h)),i.style.color="",o()}),e.querySelector("#guest").onclick=()=>{sf(),l()},o()})}const Ss=(s,t,e,n,i,r,o)=>({min:new z(s-n/2,t,e-r/2),max:new z(s+n/2,t+i,e+r/2),delta:new z,id:o});class ea{constructor(t){this.avatar=t,this.pos=new z,this.vel=new z,this.knock=new z,this.grounded=!1,this.face=0,this.standing=null,this.coyote=0,this.buffer=0,this.hs=0,this.locked=!1,this.emote=null,this.state="idle",this.teleported=!1,this.quiet=!1,this.R=.3,this.H=1.75,this.speed=7,this.jumpV=9.6,this.grav=27}teleport(t){this.pos.copy(t),this.vel.set(0,0,0),this.knock.set(0,0,0),this.standing=null,this.grounded=!1,this.teleported=!0}step(t,e,n,i,r,o,a){t=Math.min(t,.1),this.locked&&(e=n=0,r=!1),r&&(this.buffer=.14),this.standing&&this.pos.add(this.standing.delta);const l=Math.max(1,Math.ceil(t*60-.01)),c=t/l;for(let d=0;d<l;d++)this.sub(c,e,n,i,o,a);const h=this.hs,u=h>.8&&(e!==0||n!==0);(u||!this.grounded)&&(this.emote=null),this.state=!this.grounded&&this.coyote<=0?this.vel.y>.5?"jump":"fall":u?h>4.6?"run":"walk":this.emote??"idle",this.avatar&&(this.avatar.root.position.copy(this.pos),this.avatar.root.rotation.y=this.face,this.avatar.update(t,this.state,h))}sub(t,e,n,i,r,o){const a=-Math.sin(i),l=-Math.cos(i),c=Math.cos(i),h=-Math.sin(i),u=(c*e-a*n)*this.speed,d=(h*e-l*n)*this.speed,p=this.grounded?14:6.5;if(this.vel.x+=(u-this.vel.x)*Math.min(1,p*t),this.vel.z+=(d-this.vel.z)*Math.min(1,p*t),(this.hs=Math.hypot(this.vel.x,this.vel.z))>.6&&(e||n)){let _=Math.atan2(u,d)-this.face;_=Math.atan2(Math.sin(_),Math.cos(_)),this.face+=_*Math.min(1,14*t)}this.buffer-=t,this.coyote-=t,this.grounded&&(this.coyote=.12),this.buffer>0&&this.coyote>0&&(this.vel.y=this.jumpV,this.grounded=!1,this.standing=null,this.buffer=0,this.coyote=0,this.avatar&&!this.quiet&&ge.jump()),this.vel.y=Math.max(-42,this.vel.y-this.grav*t),this.knock.multiplyScalar(Math.max(0,1-3.2*t));const v=this.grounded,m=this.vel.y;this.grounded=!1,this.standing=null,this.pos.x+=(this.vel.x+this.knock.x)*t,this.hit(r,0),this.pos.z+=(this.vel.z+this.knock.z)*t,this.hit(r,2);const f=this.pos.y;if(this.pos.y+=this.vel.y*t,this.hit(r,1),o){const _=o(this.pos.x,this.pos.z);_!==null&&this.vel.y<=0&&f>=_-.35&&this.pos.y<=_+(v?.12:0)&&(this.pos.y=_,this.vel.y=0,this.grounded=!0)}this.grounded&&!v&&m<-4&&this.avatar&&!this.quiet&&ge.land()}bounce(t){this.vel.y=t,this.grounded=!1,this.standing=null,this.coyote=0}hit(t,e){const n=this.pos,i=this.R,r=this.H;for(const o of t)if(!(o.off||n.x+i<=o.min.x||n.x-i>=o.max.x||n.z+i<=o.min.z||n.z-i>=o.max.z||n.y+r<=o.min.y||n.y>=o.max.y))if(e===1)this.vel.y<=0?(n.y=o.max.y,this.vel.y=0,this.grounded=!0,this.standing=o):(n.y=o.min.y-r,this.vel.y=0);else if(o.max.y-n.y<=.34&&this.vel.y<=0)n.y=o.max.y,this.grounded=!0,this.standing=o;else{const a=e===0?(o.min.x+o.max.x)/2:(o.min.z+o.max.z)/2,l=e===0?"x":"z";n[l]=n[l]<a?o.min[l]-i:o.max[l]+i,this.vel[l]=0}}}class na{constructor(t=58){this.yaw=0,this.pitch=.28,this.dist=6.5,this.cur=new z,this.look=new z,this.d=6.5,this.first=!0,this.idle=0,this.near=!1,this.cam=new cn(t,innerWidth/innerHeight,.15,1800)}snap(){this.first=!0}resize(){const t=innerWidth/innerHeight;Math.abs(t-this.cam.aspect)>1e-4&&(this.cam.aspect=t,this.cam.updateProjectionMatrix())}update(t,e,n,i,r,o=[],a=3,l=13){const c=e.takeLook(),h=Be.sens;this.yaw+=c.yaw*h,this.pitch=Math.max(-.35,Math.min(1.35,this.pitch-c.pitch*h)),this.dist=Math.max(a,Math.min(l,this.dist+c.zoom)),this.idle=c.yaw||c.pitch?0:this.idle+t;const u=this.first?1:1-Math.exp(-t*16);this.look.x+=(n-this.look.x)*u,this.look.z+=(r-this.look.z)*u,this.look.y+=(i-this.look.y)*(this.first?1:1-Math.exp(-t*9));const d=Math.cos(this.pitch),p=Math.sin(this.yaw)*d,g=Math.sin(this.pitch),v=Math.cos(this.yaw)*d;let m=this.dist;if(o.length)for(let f=.8;f<this.dist;f+=.3){const _=this.look.x+p*f,x=this.look.y+g*f,b=this.look.z+v*f;let L=!1;for(const T of o)if(!T.off&&_>T.min.x-.2&&_<T.max.x+.2&&x>T.min.y-.1&&x<T.max.y+.2&&b>T.min.z-.2&&b<T.max.z+.2){L=!0;break}if(L){m=Math.max(.9,f-.35);break}}this.d=this.first||m<this.d?m:this.d+(m-this.d)*(1-Math.exp(-t*4)),this.cur.set(this.look.x+p*this.d,this.look.y+g*this.d,this.look.z+v*this.d),this.cam.position.copy(this.cur),this.cam.lookAt(this.look),this.first=!1,this.resize(),this.near=this.d<1.5}}const xr=[{id:"petopia",name:"Petopia",cat:"Pet Games",desc:"Original companions to collect and habitats to explore.",live:!1,c:["#5f8f5a","#a9c98a","#e8c27a"]},{id:"star",name:"Starquest",cat:"Adventure",desc:"Fantasy islands, quests and co-op puzzles.",live:!1,c:["#4a4f86","#8f8fc8","#e8c27a"]},{id:"city",name:"Nova City Life",cat:"Roleplay",desc:"A seaside city with day and night. Drive cars, deliver parcels and find every landmark.",live:!0,c:["#c46a4a","#f2b98c","#7fb0c0"]},{id:"obby",name:"Skybound Obby",cat:"Obby",desc:"Leap across sky islands, dodge spinning bars, ride lifts and race the clock or other players.",live:!0,c:["#2f6fae","#9fd8ee","#e8c27a"]},{id:"build",name:"Buildverse",cat:"Creative",desc:"Place, rotate and paint blocks, then walk around inside what you made.",live:!0,c:["#4f7a52","#b9dba0","#e8c27a"]},{id:"vel",name:"Velocity Island",cat:"Racing",desc:"Original vehicles, time trials and racing tracks.",live:!1,c:["#8a4438","#d9a07a","#e8c27a"]}];function Nv(s){if(s.live)return`./thumbs/${s.id}.jpg`;const t=document.createElement("canvas");t.width=320,t.height=180;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,180);n.addColorStop(0,s.c[0]),n.addColorStop(1,"#0b1240"),e.fillStyle=n,e.fillRect(0,0,320,180);let i=s.id.length*97+13;const r=()=>(i=i*16807%2147483647,i/2147483647);for(let o=0;o<26;o++)e.fillStyle="rgba(255,255,255,"+(.1+r()*.5)+")",e.beginPath(),e.arc(r()*320,r()*100,r()*1.8+.3,0,7),e.fill();for(let o=0;o<7;o++){const a=20+r()*260,l=70+r()*80,c=40+r()*70;e.fillStyle=s.c[1+o%2],e.beginPath(),e.roundRect(a,l,c,14,7),e.fill(),e.fillStyle="rgba(0,0,0,.28)",e.beginPath(),e.roundRect(a+4,l+11,c-8,9,5),e.fill()}return e.fillStyle="rgba(255,255,255,.95)",e.font='900 24px "Trebuchet MS",sans-serif',e.textAlign="left",e.shadowColor="rgba(0,0,0,.5)",e.shadowBlur=8,e.fillText(s.name.toUpperCase(),14,36,292),t.toDataURL("image/jpeg",.85)}const zv={discover:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',avatar:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',inventory:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M8 8V6a4 4 0 018 0v2"/>',market:'<path d="M4 9l2-5h12l2 5"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/>',friends:'<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.6"/><path d="M2.5 20c0-3.6 2.8-6 6.5-6s6.5 2.4 6.5 6M16 14c3 0 5.5 1.8 5.5 5"/>',msg:'<path d="M4 5h16v11H9l-5 4z"/>',missions:'<path d="M6 3v18"/><path d="M6 4h12l-3 4 3 4H6"/>',settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',coin:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.5 9.5h4a1.6 1.6 0 010 3.2h-3a1.6 1.6 0 000 3.2h4"/>',bell:'<path d="M6 17V11a6 6 0 0112 0v6l1.5 2h-15z"/><path d="M10 21h4"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 2.4 3 4 3s3-1 4-3"/><path d="M9 9.5v.5M15 9.5v.5"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',undo:'<path d="M8 5L4 9l4 4"/><path d="M4 9h10a6 6 0 010 12h-3"/>',redo:'<path d="M16 5l4 4-4 4"/><path d="M20 9H10a6 6 0 000 12h3"/>',erase:'<path d="M14 5l6 6-9 9H6l-3-3z"/><path d="M9 10l6 6"/>',paint:'<path d="M12 3s7 7.2 7 12a7 7 0 01-14 0c0-4.8 7-12 7-12z"/>',rotate:'<path d="M20 12a8 8 0 11-2.5-5.8"/><path d="M20 3v5h-5"/>',save:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',walk:'<circle cx="13" cy="4.5" r="2"/><path d="M9 21l3-6-2-3 1-4 4 3 3 1M10 12l-3 1-1 3M12 15l3 6"/>',box:'<path d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v9M8 6l8 4"/>',car:'<path d="M4 16v-4l2-5h12l2 5v4z"/><path d="M4 12h16"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',trophy:'<path d="M7 4h10v5a5 5 0 01-10 0z"/><path d="M7 6H4c0 3 1 5 3.5 5M17 6h3c0 3-1 5-3.5 5M12 14v4M8 20h8"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 018 0v3"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',play:'<path d="M8 5l11 7-11 7z"/>',heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/>',flag:'<path d="M6 3v18M6 4h11l-3 4 3 4H6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',check:'<path d="M5 12l5 5 9-10"/>'};function _e(s,t=20,e="currentColor",n=!1){return`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="${n?e:"none"}" stroke="${e}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle">${zv[s]||""}</svg>`}const bo=s=>s.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Ov(s,t){const e=he,n=document.createElement("div");n.className="layer",n.style.pointerEvents="none",n.innerHTML=`<style>
  .tp{position:absolute;top:10px;left:10px;right:10px;display:flex;justify-content:space-between;gap:8px;pointer-events:none}.tp>div{pointer-events:auto}
  .chip{display:flex;align-items:center;gap:11px;padding:7px 18px 7px 8px;border-radius:40px}.lv{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--blue),var(--violet));display:grid;place-items:center;font-weight:900;font-size:16px}
  .xp{height:6px;width:118px;border-radius:5px;background:rgba(255,255,255,.17);overflow:hidden;margin-top:5px}.xp i{display:block;height:100%;background:linear-gradient(90deg,var(--cyan),var(--violet))}
  .rg{display:flex;gap:8px;align-items:center;pointer-events:none}.rg>*{pointer-events:auto}.pill{padding:10px 15px;border-radius:30px;font-weight:800;font-size:14px;display:flex;gap:7px;align-items:center;height:42px}.dot{width:9px;height:9px;border-radius:50%;background:#e0a24a}.dot.on{background:#5fdc9c}
  .nv{position:absolute;left:10px;top:74px;display:flex;flex-direction:column;gap:3px;padding:7px;pointer-events:auto}.nv button{display:flex;align-items:center;gap:11px;padding:9px 14px 9px 10px;border-radius:12px;background:transparent;font-weight:700;font-size:13.5px;text-align:left}.nv button:hover{background:rgba(95,150,255,.24)}
  .bn{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:4px;padding:5px;border-radius:40px;pointer-events:auto}.bn button{padding:11px 21px;border-radius:30px;font-weight:800;font-size:14px;background:transparent}.bn button.on{background:linear-gradient(135deg,var(--blue),var(--violet))}
  .em{position:absolute;right:12px;bottom:14px;pointer-events:auto}.em>button{width:52px;height:52px;border-radius:50%;display:grid;place-items:center}.eml{position:absolute;right:0;bottom:60px;display:none;flex-direction:column;gap:4px;padding:6px}.eml.on{display:flex}.eml button{padding:9px 20px;border-radius:11px;background:transparent;font-weight:700;font-size:14px;text-align:left}.eml button:hover{background:rgba(95,150,255,.24)}
  .pnl{position:absolute;inset:0;display:grid;place-items:center;background:rgba(5,8,24,.5);pointer-events:auto;z-index:30}.pb{width:min(95vw,900px);max-height:88vh;overflow:auto;padding:20px 22px;background:rgba(12,19,56,.95)}.pb h2{font-size:22px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center}
  .wg{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:13px}.wc{border-radius:15px;overflow:hidden;background:rgba(255,255,255,.06);border:1px solid var(--line);display:flex;flex-direction:column}.wc img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;background:#16205a}.wb{padding:11px 13px 13px;display:flex;flex-direction:column;flex:1}.wb h3{font-size:17px;margin:0 0 5px}.wb p{margin:0 0 7px;font-size:13px;opacity:.85;line-height:1.4}.wm{font-size:12px;opacity:.72;margin:auto 0 9px}.wr{display:flex;gap:6px;align-items:center}
  .tag{display:inline-block;font-size:11px;padding:3px 9px;border-radius:9px;background:rgba(255,255,255,.12);margin-right:5px;font-weight:700}.live{background:rgba(95,220,156,.2);color:#9ff3c8}.soon{background:rgba(232,194,122,.18);color:#f3d79c}
  .rw{display:flex;justify-content:space-between;align-items:center;padding:11px 14px;border-radius:12px;background:rgba(255,255,255,.06);margin-bottom:8px;gap:10px;font-size:14px}.sl{width:100%;max-width:240px;accent-color:#5f8fff}.bar2{height:7px;border-radius:5px;background:rgba(255,255,255,.14);overflow:hidden;margin:7px 0 4px}.bar2 i{display:block;height:100%;background:linear-gradient(90deg,var(--blue),var(--cyan))}.nt{font-size:12.5px;opacity:.75;line-height:1.5;margin-top:10px}
  .inp{padding:11px 14px;border-radius:12px;border:1px solid var(--line);background:rgba(5,10,40,.85);user-select:text}.df{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.df button{padding:18px 8px;border-radius:15px;background:rgba(255,255,255,.07);border:1px solid var(--line);font-size:17px;font-weight:800;line-height:1.5}.df button:hover{background:rgba(95,150,255,.25)}.df span{display:block;font-size:12.5px;font-weight:600;opacity:.8}
  @media(max-width:760px),(max-height:480px){.nv button span{display:none}.nv button{padding:8px 10px}.nv{top:66px}.xp{width:74px}.bn button{padding:10px 13px;font-size:13px}.pill{padding:8px 12px;font-size:13px;height:38px}.pb{padding:16px 14px}.em{bottom:74px}.touch .em{display:none}}
  @media(max-height:480px){.nv{flex-direction:row;top:auto;bottom:10px;left:10px}.nv button{padding:7px}.bn{display:none}}
  </style>
  <div class="tp"><div class="glass chip"><div class="lv" id="hl"></div><div><div id="hn" style="font-weight:800;font-size:15px"></div><div class="xp"><i id="hx"></i></div></div></div>
  <div class="rg"><div class="glass pill" style="color:#ffd98a">${_e("coin",18,"#ffd98a")}<span id="hc"></span></div><button class="glass pill" id="onl"><span class="dot" id="hd"></span><span id="ho"></span></button></div></div>
  <div class="glass nv" id="nv"></div><div class="glass bn" id="bn"></div><div class="em"><div class="glass eml" id="eml"><button data-e="wave">Wave</button><button data-e="dance">Dance</button><button data-e="cheer">Cheer</button><button data-e="sit">Sit</button></div><button class="glass" id="eb" aria-label="Emotes">${_e("smile",26)}</button></div><div id="pp"></div>`,s.ui.appendChild(n);const i=I=>n.querySelector("#"+I),r=[["discover","Discover","discover"],["avatar","Avatar","avatar"],["inventory","Inventory","inventory"],["market","Marketplace","market"],["friends","Players","friends"],["missions","Missions","missions"],["profile","Profile","trophy"],["settings","Settings","settings"]];i("nv").innerHTML=r.map(([I,y,w])=>`<button data-k="${I}" aria-label="${y}">${_e(w,21)}<span>${y}</span></button>`).join(""),i("bn").innerHTML=[["Home",""],["Worlds","discover"],["Create","create"],["Community","friends"]].map(([I,y])=>`<button data-k="${y}" class="${y?"":"on"}">${I}</button>`).join(""),i("eb").onclick=()=>i("eml").classList.toggle("on"),n.querySelectorAll("[data-e]").forEach(I=>I.onclick=()=>{t.emote(I.dataset.e),i("eml").classList.remove("on")});const o=i("pp");let a="";const l=()=>{o.innerHTML="",a="",s.input.enabled=!0},c=(I,y)=>{s.input.enabled=!1;const w=o.querySelector(".pb")?.scrollTop||0,X=a===I;a=I,o.innerHTML=`<div class="pnl"><div class="glass pb"><h2><span>${I}</span><button class="btn ghost sm" id="xc" aria-label="Close">${_e("close",16)}</button></h2><div id="pbd"></div></div></div>`;const F=o.querySelector("#pbd");return typeof y=="string"?F.innerHTML=y:F.appendChild(y),X&&(o.querySelector(".pb").scrollTop=w),o.querySelector("#xc").onclick=l,o.querySelector(".pnl").onclick=K=>{K.target===K.currentTarget&&l()},F},h=I=>Object.entries(s.net.counts).filter(([y])=>y===I.id||y.startsWith(I.id+"-")).reduce((y,[,w])=>y+w,0),u=I=>{if(!I.live)return;if(e.recent=[I.id,...e.recent.filter(w=>w!==I.id)].slice(0,6),je(),I.id!=="obby"){l(),s.go(I.id);return}const y=document.createElement("div");y.className="df",[["easy","Easy","3 stages, slow bars"],["medium","Medium","4 stages, longer gaps"],["hard","Hard","5 stages, thin beams"]].forEach(([w,X,F])=>{const K=document.createElement("button"),U=e.obby.best[w];K.innerHTML=`${X}<span>${F}</span><span>${U?"Best "+Math.floor(U/60)+":"+(U%60).toFixed(1).padStart(4,"0"):"Not finished yet"}</span>`,K.onclick=()=>{l(),s.go("obby",w)},y.appendChild(K)}),c("Skybound Obby",y)};function d(){const I=document.createElement("div");I.innerHTML=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:13px"><input class="inp" id="sq" placeholder="Search worlds" style="flex:1;min-width:150px"><select class="inp" id="sc"><option>All</option><option>Favorites</option><option>Recently played</option>${[...new Set(xr.map(w=>w.cat))].map(w=>`<option>${w}</option>`).join("")}</select></div><div class="wg" id="wg"></div><div class="nt">Player counts are live numbers from the game server. ${s.net.status==="online"?"":"You are not connected right now, so no counts are shown."}</div>`;const y=()=>{const w=I.querySelector("#sq").value.toLowerCase(),X=I.querySelector("#sc").value,F=I.querySelector("#wg");F.innerHTML="";const K=xr.filter(U=>(X==="All"||U.cat===X||X==="Favorites"&&e.favorites.includes(U.id)||X==="Recently played"&&e.recent.includes(U.id))&&U.name.toLowerCase().includes(w)).sort((U,O)=>+O.live-+U.live);K.length||(F.innerHTML='<div style="opacity:.8;padding:10px">No worlds match.</div>'),K.forEach(U=>{const O=e.favorites.includes(U.id),q=document.createElement("div"),mt=h(U);q.className="wc",q.innerHTML=`<img src="${Nv(U)}" alt=""><div class="wb"><h3>${U.name}</h3><div style="margin-bottom:7px"><span class="tag ${U.live?"live":"soon"}">${U.live?"Playable":"Not built yet"}</span><span class="tag">${U.cat}</span></div><p>${U.desc}</p><div class="wm">MIVOXERA Studio${U.live?U.id==="build"?" / solo":s.net.status==="online"?` / ${mt} playing now`:"":""}</div><div class="wr"></div></div>`;const ft=q.querySelector(".wr"),_t=document.createElement("button");_t.className="btn sm",_t.disabled=!U.live,_t.innerHTML=U.live?_e("play",15,"#fff",!0)+" Play":"Coming later",_t.onclick=()=>u(U),ft.appendChild(_t);const ht=document.createElement("button");ht.className="btn ghost sm",ht.style.marginLeft="auto",ht.setAttribute("aria-label","Favorite"),ht.innerHTML=_e("heart",16,O?"#ff8fa3":"currentColor",O),ht.onclick=()=>{const vt=e.favorites.indexOf(U.id);vt>=0?e.favorites.splice(vt,1):e.favorites.push(U.id),je(),y()},ft.appendChild(ht),F.appendChild(q)})};I.querySelector("#sq").oninput=y,I.querySelector("#sc").onchange=y,c("Discover worlds",I),y()}const p={hair:"Hair",face:"Face",hat:"Hat",back:"Back",topStyle:"Top",bottomStyle:"Bottom",anim:"Walk style"};function g(I){const y=document.createElement("div");let w=0;return Object.keys(Er).forEach(X=>Er[X].forEach(F=>{const K=ta(X,F.id);if(F.price===0||K!==I)return;w++;const U=document.createElement("div");U.className="rw";const O=e.avatar[X]===F.id;U.innerHTML=`<span><b>${F.name}</b> &nbsp;<span class="tag">${p[X]}</span><span class="tag soon">${F.price>=300?"Rare":F.price>=150?"Uncommon":"Common"}</span></span>`;const q=document.createElement("button");if(q.className="btn sm"+(I&&O?" ghost":""),I)q.textContent=O?"Take off":"Wear",q.onclick=()=>{e.avatar[X]=O?X==="hair"?1:0:F.id,e.missions.edits++,je(),s.net.sendAvatar(),window.dispatchEvent(new Event("mvx-avatar")),c("Inventory",g(!0))};else{q.innerHTML=_e("coin",15,"#ffd98a")+" "+F.price;let mt=!1;q.onclick=()=>{if(e.credits<F.price){s.toast(`You need ${F.price-e.credits} more credits`);return}if(!mt){mt=!0,q.textContent="Buy for "+F.price+"?",setTimeout(()=>{q.isConnected&&mt&&(mt=!1,q.innerHTML=_e("coin",15,"#ffd98a")+" "+F.price)},3500);return}Vl(X,F.id)&&(ge.star(),s.toast(F.name+" is in your inventory"),L(),v())}}U.appendChild(q),y.appendChild(U)})),w||(y.innerHTML=`<div style="opacity:.85;padding:8px">${I?"You have not bought any special items yet. Free items are always in the Avatar editor.":"You own everything in the shop."}</div>`),y}const v=()=>{const I=g(!1);I.insertAdjacentHTML("beforeend",'<div class="nt">Everything here costs credits you earn by playing. There are no real-money purchases or random boxes, and items never change how strong you are.</div>'),c("Marketplace",I)};function m(){const I=e.missions,y=document.createElement("div");[["stars","Collect 10 stars in Skybound Obby",I.stars,10],["done","Finish a Skybound Obby run",I.done,1],["jobs","Deliver 3 parcels in Nova City",I.jobs,3],["blocks","Place 25 pieces in Buildverse",I.blocks,25],["edits","Change your avatar",I.edits,1]].forEach(([w,X,F,K])=>{const U=document.createElement("div");U.className="rw";const O=F>=K,q=I.claimed.includes(w);U.innerHTML=`<div style="flex:1"><b>${X}</b><div class="bar2"><i style="width:${Math.min(100,F/K*100)}%"></i></div><span style="font-size:12.5px;opacity:.75">${Math.min(F,K)} of ${K}</span></div>`;const mt=document.createElement("button");mt.className="btn sm"+(q?" ghost":""),mt.disabled=!O||q,mt.textContent=q?"Claimed":O?"Claim 50":"50 credits",mt.onclick=()=>{I.claimed.push(w);const ft=Os(50,50);s.toast(ft?"Level up!":"+50 XP and +50 credits"),ge.star(),L(),m()},U.appendChild(mt),y.appendChild(U)}),y.insertAdjacentHTML("beforeend",'<div class="nt">Missions reset every day.</div>'),c("Daily missions",y)}function f(){const I=s.net,y=document.createElement("div"),w=I.status==="online"?`Connected. ${I.remotes.size?"These real players are on this island with you.":"You are the only one on this island right now."}`:I.status==="connecting"?"Connecting to the game server.":I.reason==="disabled"?"Online play is switched off.":I.reason==="idle"?"Paused because you were away. Move to reconnect.":"The game server cannot be reached, so you are playing solo.";y.innerHTML=`<div class="rw"><span>${w}</span></div>`,I.remotes.forEach(K=>{const U=document.createElement("div");U.className="rw",U.innerHTML=`<b>${bo(K.name)}</b>`;const O=document.createElement("button");O.className="btn ghost sm",O.textContent=K.hidden?"Show":"Hide",O.onclick=()=>{I.hide(K.id),f()},U.appendChild(O),y.appendChild(U)});const X=document.createElement("div");X.className="rw",X.innerHTML="<b>Online play</b>";const F=document.createElement("button");F.className="btn sm"+(Be.online?"":" ghost"),F.textContent=Be.online?"On":"Off",F.onclick=()=>{I.toggle(!Be.online),f()},X.appendChild(F),y.appendChild(X),y.insertAdjacentHTML("beforeend",'<div class="nt">Other players see only your display name, avatar and moves. There is no chat, so nobody can message you. Friend lists and invites need a player database and are not built yet.</div>'),c("Players",y)}function _(){const I=e.obby,y=document.createElement("div");y.innerHTML=`<div class="rw"><span><b style="font-size:18px">${bo(e.display)}</b><br><span style="font-size:13px;opacity:.75">Player ID ${e.id}${e.guest?", guest on this device":""}</span></span><span>Level ${zs(e.xp)}<br><span style="font-size:13px;opacity:.75">${e.xp} XP</span></span></div><div class="rw"><span>Obby finishes</span><b>${I.done}</b></div><div class="rw"><span>Stars collected</span><b>${I.stars}</b></div><div class="rw"><span>Parcels delivered in Nova City</span><b>${e.city.jobs}</b></div><div class="rw"><span>City landmarks found</span><b>${e.city.found.length} of 8</b></div><h3 style="margin:14px 0 8px;font-size:16px">Badges</h3><div>${e.achievements.length?e.achievements.map(w=>`<span class="tag live" style="margin-bottom:6px">${bo(w)}</span>`).join(""):'<span style="opacity:.75;font-size:14px">None yet. Finish a world to earn your first one.</span>'}</div>`,c("Profile",y)}function x(){const I=document.createElement("div");I.innerHTML=`<div class="rw"><b>Graphics</b><span id="gq" style="display:flex;gap:6px"></span></div><div class="rw"><b>Sound volume</b><input class="sl" id="sv" type="range" min="0" max="1" step="0.05" value="${Be.sound}"></div><div class="rw"><b>Camera speed</b><input class="sl" id="ss" type="range" min="0.4" max="2" step="0.1" value="${Be.sens}"></div><div class="rw"><span><b>${bo(e.display)}</b>${e.guest?'<br><span style="font-size:13px;opacity:.75">Guest profile. It stays only in this browser.</span>':""}</span><button class="btn ghost sm" id="lo">Log out</button></div><div class="nt">Controls: WASD or arrow keys to move, Space to jump, drag to look, scroll to zoom, E to use. On a phone, use the left half of the screen to move and the right half to look.</div>`;const y=I.querySelector("#gq");["low","medium","high"].forEach(w=>{const X=document.createElement("button");X.className="btn sm"+(Be.gfx===w?"":" ghost"),X.textContent=w[0].toUpperCase()+w.slice(1),X.onclick=()=>{Be.gfx=w,gr(),l(),s.go("hub")},y.appendChild(X)}),I.querySelector("#sv").oninput=w=>{Be.sound=+w.target.value,gr()},I.querySelector("#ss").oninput=w=>{Be.sens=+w.target.value,gr()},I.querySelector("#lo").onclick=()=>{of(),location.reload()},c("Settings",I)}const b={"":l,discover:d,avatar:()=>{l(),t.openAvatar()},inventory:()=>{c("Inventory",g(!0))},market:v,missions:m,settings:x,friends:f,profile:_,create:()=>{l(),s.go("build")}};n.querySelectorAll("[data-k]").forEach(I=>I.onclick=()=>{ge.click(),b[I.dataset.k]()}),i("onl").onclick=f;const L=()=>{i("hl").textContent=String(zs(e.xp)),i("hn").textContent=e.display,i("hx").style.width=Ku(e.xp)*100+"%",i("hc").textContent=String(e.credits)};let T="";const C=()=>{const I=s.net,y=I.status==="online"?I.remotes.size+1+" here":I.status==="connecting"?"Connecting":"Solo";y!==T&&(T=y,i("ho").textContent=y,i("hd").classList.toggle("on",I.status==="online"),a==="Players"&&f()),n.classList.toggle("touch",s.input.touch)};return L(),C(),{el:n,refresh:L,destroy:()=>{l(),n.remove()},panelOpen:()=>!!a,closePanel:l,run:I=>b[I]?.(),enter:u,tick:C}}const Fv=s=>"#"+s.toString(16).padStart(6,"0");function kv(s,t,e){const n=he;let i={...n.avatar};const r=JSON.stringify(i),o=document.createElement("div");o.style.cssText="position:fixed;top:0;right:0;bottom:0;width:min(100vw,400px);z-index:40;display:flex;flex-direction:column;padding:12px;pointer-events:auto",o.className="edw",o.innerHTML=`<style>@media(max-width:760px){.edw{top:46vh!important;padding:6px!important}.ed{padding:10px!important}}.ed{flex:1;display:flex;flex-direction:column;overflow:hidden;padding:12px}.tb{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px}.tb button{padding:7px 11px;border-radius:9px;background:rgba(255,255,255,.07);font-weight:800;font-size:12.5px}.tb button.on{background:linear-gradient(135deg,var(--blue),var(--violet))}
  .eg{overflow:auto;flex:1;padding-right:2px}.og{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:10px}.op{padding:9px 4px;border-radius:11px;background:rgba(255,255,255,.07);border:2px solid transparent;font-weight:800;font-size:12.5px;position:relative;line-height:1.2}.op.on{border-color:var(--cyan);background:rgba(95,232,255,.14)}.op small{display:block;opacity:.8;font-weight:700;margin-top:2px;font-size:11px;color:#ffd86a}
  .sw{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px}.sw i{width:30px;height:30px;border-radius:9px;border:2px solid rgba(255,255,255,.25);cursor:pointer}.sw i.on{border-color:#fff;box-shadow:0 0 0 2px var(--blue)}.lb{font-size:13px;opacity:.8;font-weight:700;margin:8px 0 6px}</style>
  <div class="glass ed"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:18px">Your avatar</b><span style="color:#ffd86a;font-weight:800">${_e("coin",16,"#ffd86a")} <span id="cr">${n.credits}</span></span></div>
  <div class="tb" id="tb"></div><div class="eg" id="eg"></div>
  <div style="display:flex;gap:6px;margin:8px 0 4px" id="pr"></div>
  <div style="display:flex;gap:8px;margin-top:6px"><button class="btn ghost sm" id="emo" style="flex:1">Wave</button><button class="btn ghost sm" id="emd" style="flex:1">Dance</button><button class="btn sm" id="dn" style="flex:1.2">Save</button></div></div>`,s.ui.appendChild(o);const a=[["head","Head"],["body","Body"],["extra","Extras"]];let l="head";const c=g=>o.querySelector("#"+g),h=()=>{t.setCfg(i)},u=(g,v,m,f=!0)=>{const _=document.createElement("div");_.innerHTML=`<div class="lb">${g}</div><div class="sw"></div>`;const x=_.querySelector(".sw");return v.forEach((b,L)=>{const T=document.createElement("i");T.style.background=Fv(b),i[m]===(f?L:b)&&T.classList.add("on"),T.onclick=()=>{i={...i,[m]:L},h(),ge.click(),p()},x.appendChild(T)}),_},d=(g,v,m)=>{const f=document.createElement("div");f.innerHTML=`<div class="lb">${g}</div><div class="og"></div>`;const _=f.querySelector(".og");return Er[v].forEach(x=>{const b=document.createElement("button"),L=ta(v,x.id);b.className="op"+(i[m]===x.id?" on":""),b.innerHTML=x.name+(L?"":`<small>${_e("lock",11,"#ffd86a")} ${x.price}</small>`),b.onclick=()=>{if(!L)if(Vl(v,x.id))ge.star(),s.toast("Unlocked "+x.name),c("cr").textContent=String(n.credits);else{s.toast("Need "+x.price+" credits. Earn more in worlds.");return}i={...i,[m]:x.id},h(),ge.click(),p()},_.appendChild(b)}),f},p=()=>{const g=c("tb");g.innerHTML="",a.forEach(([f,_])=>{const x=document.createElement("button");x.textContent=_,f===l&&(x.className="on"),x.onclick=()=>{l=f,p()},g.appendChild(x)});const v=c("eg");v.innerHTML="",l==="head"&&v.append(d("Hair","hair","hair"),u("Hair color",ju,"hairColor"),d("Face","face","face"),u("Skin",Yu,"skin"),d("Hat","hat","hat"),u("Hat color",Rn,"hatColor")),l==="body"&&v.append(d("Top","topStyle","topStyle"),u("Top color",Rn,"topColor"),d("Bottom","bottomStyle","bottomStyle"),u("Bottom color",Rn,"bottomColor"),u("Shoes",Rn,"shoeColor")),l==="extra"&&v.append(d("Back","back","back"),u("Back color",Rn,"backColor"),d("Walk style","anim","anim"));const m=c("pr");m.innerHTML='<span style="font-size:13px;opacity:.8;align-self:center;font-weight:700">Outfits</span>';for(let f=0;f<3;f++){const _=n.presets[f],x=document.createElement("button");x.className="btn ghost sm",x.style.flex="1",x.textContent=_?"Slot "+(f+1):"Save "+(f+1),x.onclick=()=>{_&&!x.dataset.sv?(i={..._},h(),p(),s.toast("Outfit "+(f+1)+" loaded")):(n.presets[f]={...i},je(),p(),s.toast("Saved to slot "+(f+1)))},_&&(x.oncontextmenu=b=>{b.preventDefault(),n.presets[f]={...i},je(),s.toast("Slot "+(f+1)+" overwritten")}),m.appendChild(x)}};return c("emo").onclick=()=>{t.emoteReq="wave"},c("emd").onclick=()=>{t.emoteReq="dance"},c("dn").onclick=()=>{n.avatar={...i},JSON.stringify(i)!==r&&n.missions.edits++,je(),o.remove(),ge.click(),e()},p(),()=>o.remove()}const Ui=40,rr=27.5;function Bv(s){const t=he,e=s.gfx(),n=new Wi,i={top:4159669,mid:12900834,bot:14673634,sun:[.55,.42,.5],sunCol:16769712,cloud:.7},r=new si(i);n.add(r.mesh),n.environment=Ir(s.renderer,i),n.fog=new Ji(12900834,90,420),n.add(new Is(14478325,7174738,.55)),Nr(n,[.55,.62,.5],16770751,3.1,e.shadows,44);const o=[],a=sn(20261),l=new Ee,c=[],h=[],u=(k,$,Q,st,M,A)=>o.push(Ss(k,$,Q,st,M,A));$i(n,Ui,26,3,8825682),pn(n,ke(new gn(10.5,64)),"pave",15128765,.035,.16),pn(n,ke(new wr(10.5,11.3,64)),"stone",12167564,.05,.3),pn(n,ke(new wr(4.6,5.1,64)),"stone",13209438,.05,.3);const d=k=>k/xr.length*6.283;for(let k=0;k<xr.length;k++){const $=d(k),Q=new Le(3.4,rr-10.4,1,1),st=ke(Q);st.translate(0,0,(rr+10.4)/2),st.rotateY($),pn(n,st,"pave",14470059,.025,.16);for(const M of[-1,1])for(let A=0;A<11;A++){const P=11.6+A*1.45,tt=Math.sin($)*P+Math.cos($)*M*1.85,nt=Math.cos($)*P-Math.sin($)*M*1.85;l.put(ot(.34,.2,1.3,.08),13221026,tt,.06,nt,{r:[0,$,0]})}}l.put(Vt(3.1,3.3,.55,48),14207923,0,.275,0,{top:15787730}).put(Ge(3.05,.17,10,56),15853784,0,.56,0,{r:[Math.PI/2,0,0]}).put(Vt(.42,.66,1.5,20),14866111,0,1.1,0).put(Vt(1.35,.4,.34,32),15721939,0,1.85,0).put(Vt(.2,.3,.7,16),14866111,0,2.3,0).put(Vt(.62,.18,.2,24),15721939,0,2.68,0).put(oe(.17,14,10),14264655,0,2.95,0,{},"metal"),u(0,0,0,5.4,.72,5.4),u(0,.6,0,1.4,2,1.4);const p=Cr(3108748,8373199,.95,1.5),g=new re(ke(new gn(2.95,40)),p);g.position.y=.5,n.add(g);const v=new re(ke(new gn(1.25,28)),p);v.position.y=1.98,n.add(v);const m=e.grass?170:70,f=new Te,_=new Float32Array(m*3),x=[...Array(m)].map(()=>[a(0,6.283),a(.5,1.6),a(0,1)]);f.setAttribute("position",new Ce(_,3));const b=new Ou(f,new Pl({color:15333371,size:.085,transparent:!0,opacity:.85}));b.frustumCulled=!1,n.add(b),h.push(k=>{x.forEach(($,Q)=>{const st=(k*.75+$[2])%1;_[Q*3]=Math.sin($[0])*st*$[1],_[Q*3+1]=2.95+st*2.3-st*st*4.6,_[Q*3+2]=Math.cos($[0])*st*$[1]}),f.attributes.position.needsUpdate=!0});const L=[],T=(k,$,Q,st,M,A,P,tt,nt,gt)=>{const ct=d(k+.5),J=20.5,Y=new fe().makeRotationY(ct+Math.PI).setPosition(Math.sin(ct)*J,0,Math.cos(ct)*J),it=(Zt,pe,Me,ue,D,B={},G="std")=>l.put(Zt,pe,Me,ue,D,{...B,m:Y},G),At=15985368,It=4864560;if(it(ot(M+.5,.36,P+.5,.1),12168083,0,.18,0),it(ot(M,A,P,.22,3),Q,0,A/2+.2,0,{ao:.28}),it(ot(M+.12,.2,P+.12,.06),At,0,3.05,0),it(ot(M+.45,.28,P+.45,.1),At,0,A+.25,0),gt===0)it(Ze(1,2.4,4),st,0,A+1.55,0,{r:[0,Math.PI/4,0],s:[(M+.9)*.71,1,(P+.9)*.71],ao:.3}),it(ot(.7,1.5,.7,.08),11039834,M*.27,A+1.6,-P*.12),it(ot(.86,.16,.86,.05),At,M*.27,A+2.4,-P*.12);else if(gt===1)it(Ar(1,28,10),st,0,A+.35,0,{s:[M*.42,2.1,P*.42],ao:.25}),it(Vt(.07,.07,.9,8),14264655,0,A+2.8,0,{},"metal"),it(oe(.16,12,8),14264655,0,A+3.25,0,{},"metal");else{it(ot(M-.3,.12,P-.3,.04),8299346,0,A+.42,0);for(let Zt=0;Zt<5;Zt++)it(oe(.42,10,8),Zt%2?6262596:8826196,-M*.36+Zt*M*.18,A+.72,P*.3*(Zt%2?1:-1),{s:[1,.8,1]});it(ot(M*.45,1.5,P*.45,.12),Q,-M*.12,A+1.1,-P*.1),it(ot(M*.5,.18,P*.5,.06),At,-M*.12,A+1.9,-P*.1)}it(ot(1.7,2.5,.16,.1),At,0,1.55,P/2+.02),it(ot(1.35,2.25,.18,.08),It,0,1.45,P/2+.05),it(oe(.06,8,6),14264655,.46,1.4,P/2+.17,{},"metal"),it(ot(2.2,.16,.9,.05),13221026,0,.12,P/2+.55);const Mt=(Zt,pe,Me,ue)=>{it(ot(Me+.24,ue+.24,.12,.05),At,Zt,pe,P/2+.02),it(Ne(Me,ue,.1),10470607,Zt,pe,P/2+.05,{top:15332594,ao:0},"metal"),it(Ne(.06,ue,.12),At,Zt,pe,P/2+.06),it(Ne(Me,.06,.12),At,Zt,pe,P/2+.06),it(ot(Me+.3,.2,.32,.06),10120008,Zt,pe-ue/2-.14,P/2+.14);for(let D=0;D<5;D++)it(oe(.1,7,5),[13194602,15246138,7314508][D%3],Zt-Me/2+.1+D*(Me-.2)/4,pe-ue/2+.02,P/2+.2)};for(const Zt of[-1,1])Mt(Zt*M*.33,1.75,M*.19,1.35),A>4.6&&Mt(Zt*M*.31,4.35,M*.2,1.2);A>4.6&&Mt(0,4.35,M*.18,1.2);const H=Math.round(M/.55);for(let Zt=0;Zt<H;Zt++)it(ot(M/H,.06,1.15,.02),Zt%2?16183266:st,-M/2+(Zt+.5)*M/H,2.86,P/2+.6,{r:[.32,0,0]});for(const Zt of[-1,1])it(Vt(.035,.035,.9,6),3817544,Zt*(M/2-.1),2.55,P/2+.5,{r:[-.9,0,0]},"metal");const Ut=Co($,tt,Math.min(M*.62,4),.72,"#fff6e2");Ut.position.set(0,3.52,P/2+.19),Ut.applyMatrix4(Y),n.add(Ut);const kt=new z(0,0,0).applyMatrix4(Y),Qt=Math.abs(Math.cos(ct)),Jt=Math.abs(Math.sin(ct));u(kt.x,0,kt.z,M*Qt+P*Jt-.8*Qt*Jt*2,A+.5,M*Jt+P*Qt-.8*Qt*Jt*2);const de=new z(0,0,P/2+1.5).applyMatrix4(Y);nt&&L.push({x:de.x,z:de.z,label:$,run:nt});for(const Zt of[-1,1]){const pe=new z(Zt*(M/2+.6),0,P/2+1).applyMatrix4(Y);Vo(l,pe.x,0,pe.z,2.9)}};let C;T(0,"STYLE SHOP",15321512,11819071,7.4,5.6,5.4,"#8c4333",()=>C.run("avatar"),0),T(1,"WORLD HALL",14277843,5209990,7.8,5.8,5.6,"#2f5c66",()=>C.run("discover"),1),T(2,"GARDEN CAFE",15785920,7180110,7.2,4.2,5.2,"#4c6b34",null,2),T(3,"MARKET",14199178,9067068,7.6,5.4,5.4,"#7a4a2c",()=>C.run("market"),0),T(4,"MISSION HQ",13620944,12159550,7.4,5.6,5.4,"#8a6422",()=>C.run("missions"),1),T(5,"BUILD LAB",15127220,5599887,7.6,4.4,5.4,"#35506b",()=>s.go("build"),2);{const k=d(2.5),$=Math.sin(k)*14.6,Q=Math.cos(k)*14.6;for(const st of[-1,1]){const M=$+Math.cos(k)*st*2.6,A=Q-Math.sin(k)*st*2.6;l.put(Vt(.62,.62,.07,24),15985368,M,.78,A).put(Vt(.05,.07,2.5,8),3817544,M,1.25,A,{},"metal").put(Ze(1.35,.62,10),st>0?7180110:13007691,M,2.62,A,{ao:.3}).put(Vt(.3,.34,.06,14),3817544,M,.05,A,{},"metal"),u(M,0,A,.9,.82,.9);for(let P=0;P<3;P++){const tt=P*2.1+.4;l.put(Vt(.25,.22,.46,14),11105866,M+Math.cos(tt)*1.05,.23,A+Math.sin(tt)*1.05)}}}const I=[];xr.forEach((k,$)=>{const Q=d($),st=Math.sin(Q)*rr,M=Math.cos(Q)*rr,A=new fe().makeRotationY(Q+Math.PI).setPosition(st,0,M),P=J=>parseInt(k.c[J].slice(1),16),tt=k.live?14273716:11117206;l.put(Vt(3,3.3,.3,32),tt,st,.15,M,{top:15722198});for(let J=0;J<15;J++){const Y=-.35+J/14*(Math.PI+.7),it=2.05;l.put(ot(.78,.56,.8,.1),J%2?tt:13023131,Math.cos(Y)*it,2.45+Math.sin(Y)*it,0,{r:[0,0,Y],m:A})}l.put(ot(.7,.8,.95,.12),P(0),0,4.72,0,{m:A},"soft");for(const J of[-1,1]){l.put(ot(.95,.75,1,.1),13023131,J*1.95,.6,0,{m:A}),l.put(Vt(.12,.16,.5,10),7035461,J*2.75,.55,.4,{m:A}),l.put(oe(.15,12,9),k.live?P(1):9079430,J*2.75,.92,.4,{m:A,glow:k.live,ao:0});const Y=new z(J*2.05,0,0).applyMatrix4(A);u(Y.x,0,Y.z,.9,3,.9)}const nt=df(P(0),P(1),k.live?.95:.22),gt=new re(new gn(1.78,40),nt);if(gt.position.set(0,2.45,0),gt.applyMatrix4(A),n.add(gt),k.live){const J=Rr(P(1),7.5,.28);J.position.set(st,2.5,M),n.add(J)}const ct=pl(k.name+(k.live?"":" - later"),k.live?"#e8c27a":"#8a9099");ct.position.set(st,6.1,M),ct.scale.set(6.2,1.16,1),n.add(ct),I.push({x:st,z:M,w:k,m:nt})});const y=d(1.5)+.02,w=Math.sin(y)*32.5,X=Math.cos(y)*32.5,F=new re(ke(new gn(4.3,40)),Cr(2976376,8830904,.94,.8));F.position.set(w,.09,X),n.add(F);const K=ke(new Le(2.4,6));K.translate(0,0,37.2),K.rotateY(y);const U=new re(K,F.material);U.position.y=.085,n.add(U);const O=Cv(),q=new Le(2.6,24,1,8);{const k=q.attributes.position;for(let $=0;$<k.count;$++){const Q=12-k.getY($);k.setXYZ($,k.getX($)*(1+Q*.03),-Q,40.1+Math.sqrt(Q)*.55)}}q.rotateY(y);const mt=new re(q,O);n.add(mt);for(let k=0;k<26;k++){const $=k/26*6.283+a(-.08,.08),Q=4.35+a(0,.4),st=a(.25,.6),M=w+Math.cos($)*Q,A=X+Math.sin($)*Q;Math.hypot(M,A)>35.6||l.put(new _i(1,1),10853e3,M,.08,A,{s:[st,st*.65,st*.9],r:[a(0,3),a(0,3),0]},"rock")}h.push(k=>{for(const $ of[p,F.material,O])$.uniforms.uT.value=k;I.forEach($=>{$.m.uniforms.uT.value=k}),r.u.uT.value=k});const ft=[];for(const[k,$,Q]of[[.24,33,12999236],[2.76,33.4,13666876],[4.24,33,9396102]]){const st=d(k),M=Math.sin(st)*$,A=Math.cos(st)*$,P=new ye,tt=new Ee;tt.put(Vt(.45,.62,.7,16),15787213,0,.35,0).put(Ar(1.25,28,10),Q,0,.62,0,{s:[1,.55,1],ao:.25},"soft").put(Vt(1.2,.7,.16,28),15127732,0,.58,0);for(let nt=0;nt<7;nt++){const gt=nt*.9,ct=nt?.72:0;tt.put(oe(.17,9,6),16248541,Math.cos(gt)*ct,.62+.66*Math.sqrt(1-ct*ct*.64),Math.sin(gt)*ct,{s:[1,.35,1],ao:0},"soft")}tt.build(P,e.shadows),P.position.set(M,0,A),n.add(P),u(M,0,A,1.7,1.1,1.7),ft.push({x:M,z:A,s:P})}const _t=[];for(let k=0;k<6;k++){const $=d(k+.5),Q=Math.sin($)*9.1,st=Math.cos($)*9.1;if(k!==2){Ro(l,Q,0,st,$+Math.PI),_t.push({x:Q,z:st,ry:$+Math.PI});for(const M of[-1,1]){const A=$+M*.17,P=Math.sin(A)*9.6,tt=Math.cos(A)*9.6;l.put(Vt(.5,.38,.5,18),12154970,P,.25,tt,{top:13802104}),Wo(l,P,.42,tt,.42,16,k*7+M+3),c.push({k:"bush",x:P,y:.35,z:tt,s:.62}),u(P,0,tt,.8,.8,.8)}}}for(let k=0;k<12;k++){const $=k/12*6.283+.26;Vo(l,Math.sin($)*11.9,0,Math.cos($)*11.9,3.2)}const ht=(k,$,Q)=>{const st=Math.hypot(k,$);if(st<12.6+Q||st>Ui-1.6)return!1;const M=Math.atan2(k,$);for(let A=0;A<6;A++){const P=d(A),tt=Math.sin(P)*k+Math.cos(P)*$,nt=Math.abs(Math.cos(P)*k-Math.sin(P)*$);if(tt>0&&nt<2.5+Q&&tt<rr+3.5)return!1;const gt=d(A+.5),ct=Math.sin(gt)*k+Math.cos(gt)*$,J=Math.abs(Math.cos(gt)*k-Math.sin(gt)*$);if(ct>12&&ct<24.2+Q&&J<5+Q)return!1}return Math.hypot(k-w,$-X)<5+Q||Math.abs(M-y)<.09&&st>30?!1:!ft.some(A=>Math.hypot(k-A.x,$-A.z)<2+Q)};for(let k=0,$=0;k<900&&$<58;k++){const Q=a(0,6.283),st=Math.sqrt(a(.15,1))*Ui,M=Math.sin(Q)*st,A=Math.cos(Q)*st;if(!ht(M,A,.9)||c.some(nt=>nt.k!=="bush"&&Math.hypot(nt.x-M,nt.z-A)<3))continue;const P=a(),tt=a(.85,1.35);c.push({k:P<.5?"oak":P<.72?"pine":"blossom",x:M,y:0,z:A,s:tt}),u(M,0,A,.5,4,.5),$++}for(let k=0,$=0;k<700&&$<60;k++){const Q=a(0,6.283),st=a(13,Ui-1.5),M=Math.sin(Q)*st,A=Math.cos(Q)*st;ht(M,A,.3)&&($%3?c.push({k:"bush",x:M,y:0,z:A,s:a(.7,1.3)}):Wo(l,M,0,A,1.1,18,k),$++)}Xl(n,e.grass,k=>{const $=k(0,6.283),Q=Math.sqrt(k(.08,1))*Ui,st=Math.sin($)*Q,M=Math.cos($)*Q;return ht(st,M,-.1)?[st,0,M]:null}),Mi(n,c,e.shadows),l.build(n,e.shadows);for(let k=0;k<8;k++){const $=k/8*6.283+.35,Q=a(74,125),st=a(6,13),M=$i(n,st,st*1.2,k+11,8825682),A=a(-14,14),P=Math.sin($)*Q,tt=Math.cos($)*Q;M.position.set(P,A,tt);const nt=[];for(let ct=0;ct<st;ct++){const J=a(0,6.28),Y=Math.sqrt(a())*st*.8;nt.push({k:a()<.5?"pine":a()<.6?"oak":"blossom",x:Math.sin(J)*Y,y:0,z:Math.cos(J)*Y,s:a(.9,1.6)})}if(Mi(M,nt,!1),k%3===0){const ct=new re(new Le(2.2,20),O);ct.position.set(-Math.sin($)*(st+.3),-10,-Math.cos($)*(st+.3)),ct.rotation.y=$,M.add(ct)}const gt=a(0,6);h.push(ct=>{M.position.y=A+Math.sin(ct*.35+gt)*.7})}const vt=[];for(let k=0;k<12;k++){const $=a(0,6.28),Q=a(60,170),st=zr(Math.sin($)*Q,a(-34,-14),Math.cos($)*Q,a(1.6,3.4),k+2);n.add(st),vt.push(st)}h.push((k,$)=>vt.forEach((Q,st)=>{Q.position.x+=$*(.5+st*.05),Q.position.x>180&&(Q.position.x=-180)}));for(let k=0;k<3;k++){const $=new ye,Q=new Ee,st=[12999236,5209990,14264655][k];for(let M=0;M<12;M++)Q.put(new Ws(3,4,16,M/12*6.283,6.283/12),M%2?15985368:st,0,6,0,{s:[1,1.12,1],ao:.3},"soft");Q.put(Ze(1.55,2,16),st,0,2.6,0,{r:[Math.PI,0,0]},"soft").put(ot(1.3,.9,1.3,.12),10120008,0,.45,0);for(const M of[-.55,.55])for(const A of[-.55,.55])Q.put(Vt(.02,.02,1.6,4),5917242,M,1.6,A);Q.build($,!1),n.add($),h.push(M=>{const A=M*.02+k*2.1;$.position.set(Math.sin(A)*(58+k*12),15+k*6+Math.sin(M*.3+k)*1.4,Math.cos(A)*(58+k*12))})}const Tt=new Date().toISOString().slice(0,10),at=[],St=t.hubStars.startsWith(Tt)?t.hubStars.slice(11).split(",").filter(Boolean):[],Rt=sn(parseInt(Tt.replace(/-/g,""),10)%99991);for(let k=0;k<10;k++){let $=0,Q=0;for(let P=0;P<60;P++){const tt=Rt(0,6.283),nt=Rt(13.5,Ui-3);if($=Math.sin(tt)*nt,Q=Math.cos(tt)*nt,ht($,Q,.5)&&!c.some(gt=>gt.k!=="bush"&&Math.hypot(gt.x-$,gt.z-Q)<1))break}const st=new ye,M=new Ee;M.put(new zl(.24),16767370,0,0,0,{s:[.8,1.25,.8],glow:!0,ao:.35}),M.build(st,!1),st.add(Rr(16762726,1.5,.5)),st.position.set($,1,Q);const A=St.includes(String(k));st.visible=!A,n.add(st),at.push({m:st,x:$,z:Q,y:1,got:A})}const zt=new ye,Ot=new Ee;Ot.put(oe(.34,20,16),15854818,0,0,0,{ao:.2},"soft").put(ot(.46,.26,.1,.09,3),2106926,0,.04,.29,{},"soft").put(Vt(.05,.05,.1,8),14264655,0,.38,0,{},"metal").put(oe(.07,10,8),16762726,0,.47,0,{glow:!0,ao:0});for(const k of[-1,1])Ot.put(oe(.045,8,6),10479342,k*.1,.05,.345,{glow:!0,ao:0,s:[1,1.3,.5]}).put(ot(.07,.24,.16,.03),5209990,k*.37,-.03,0,{},"soft");Ot.build(zt,e.shadows);const Wt=pl("Guide robot","#9fe6ee");Wt.position.y=.86,zt.add(Wt),zt.position.set(3.4,1.35,7.6),n.add(zt);const Yt=["Walk through a lit arch to enter a world.","Your avatar is the same in every world.","Find 10 golden sparks on the island every day for credits.","The big mushrooms launch you into the air.","Finish Skybound Obby once and a ghost of your best run will race you.","In Nova City, press E next to a parked car to drive it."];let Xt=0;const Nt=new vi(t.avatar,t.display);n.add(Nt.root);const N=new ea(Nt),Et=new na;N.pos.set(0,0,14),N.face=Math.PI,Et.pitch=.2,Et.dist=6.4;let lt=!1,pt=.35,dt=null,Ht=!1;C=Ov(s,{openAvatar:()=>{lt||(lt=!0,Ht=!1,N.locked=!1,s.input.enabled=!1,Nt.showName(!1),dt=kv(s,Nt,()=>{lt=!1,s.input.enabled=!0,dt=null,Nt.setCfg(t.avatar),Nt.showName(!0),C.refresh(),C.el.style.visibility="",Et.snap(),s.net.sendAvatar()}),C.el.style.visibility="hidden")},emote:k=>{N.emote=k}});const R=document.createElement("button");R.className="glass prompt",R.style.display="none",s.ui.appendChild(R);let E=null,j=0;R.onclick=()=>E?.();function xt(){const k=N.pos;if(Ht)return["Stand up",()=>{Ht=!1,N.locked=!1,N.pos.y=0,N.emote=null}];for(const $ of I)if(Math.hypot($.x-k.x,$.z-k.z)<3.4)return $.w.live?["Enter "+$.w.name,()=>{ge.click(),C.enter($.w)}]:[$.w.name+" is planned for a later phase",()=>s.toast($.w.name+" is not built yet")];for(const $ of L)if(Math.hypot($.x-k.x,$.z-k.z)<2.1)return["Open "+$.label,()=>{vn.door(),$.run()}];if(Math.hypot(zt.position.x-k.x,zt.position.z-k.z)<2.2)return["Ask the guide robot",()=>{s.toast(Yt[Xt++%Yt.length]),ge.click()}];for(const $ of _t)if(Math.hypot($.x-k.x,$.z-k.z)<1.7)return["Sit down",()=>{Ht=!0,N.locked=!0,N.vel.set(0,0,0),N.pos.set($.x+Math.sin($.ry)*.05,.12,$.z+Math.cos($.ry)*.05),N.face=$.ry}];return null}function wt(k){if(j+=k,Or(j),h.forEach(Q=>Q(j,k)),lt){Nt.body.visible=!0;const Q=s.input.takeLook();pt+=Q.yaw,Nt.emoteReq&&(N.emote=Nt.emoteReq,Nt.emoteReq=void 0),N.step(k,0,0,0,!1,[],()=>0),Nt.root.rotation.y=pt;const st=innerWidth>760,M=st?.95:0,A=1-Math.exp(-k*6),P=Et.cam;P.position.lerp(new z(N.pos.x+M,1.35,N.pos.z+(st?3.5:4.6)),A),P.lookAt(N.pos.x+M*.98,st?.95:.15,N.pos.z),Et.resize()}else{const Q=s.input.axis(),st=s.input.takeJump();if(Ht&&(Q.x||Q.z||st?(Ht=!1,N.locked=!1):(Nt.root.position.copy(N.pos),Nt.root.rotation.y=N.face,Nt.update(k,"sit"),N.state="sit")),!Ht){N.step(k,Q.x,Q.z,Et.yaw,st,o,(M,A)=>Math.hypot(M,A)<Ui+.1?0:null);for(const M of ft)N.standing&&Math.hypot(N.pos.x-M.x,N.pos.z-M.z)<1.3&&N.pos.y>.9&&(N.bounce(17),vn.bounce(),M.s.scale.set(1.18,.7,1.18))}for(const M of ft)M.s.scale.lerp(new z(1,1,1),1-Math.exp(-k*9));N.pos.y<-22&&(N.teleport(new z(0,.5,14)),Et.snap(),s.toast("You fell off the island. Back to the plaza."),ge.fall()),Et.update(k,s.input,N.pos.x,N.pos.y+1.35,N.pos.z,o),Nt.body.visible=!Et.near}for(let Q=0;Q<10;Q++){const st=at[Q];if(!st.got&&(st.m.rotation.y=j*1.8,st.m.position.y=1+Math.sin(j*2.2+Q)*.13,Math.hypot(st.x-N.pos.x,st.z-N.pos.z)<1&&N.pos.y<1.6)){st.got=!0,st.m.visible=!1,St.push(String(Q)),t.hubStars=Tt+":"+St.join(",");const M=St.length===10;Os(M?40:4,M?60:4),ge.star(),s.toast(M?"All 10 daily sparks found! +60 credits":`Spark ${St.length} of 10`),C.refresh()}}zt.position.y=1.35+Math.sin(j*1.7)*.09,Math.hypot(zt.position.x-N.pos.x,zt.position.z-N.pos.z)<9&&(zt.rotation.y=Math.atan2(N.pos.x-zt.position.x,N.pos.z-zt.position.z));const $=!lt&&!C.panelOpen()?xt():null;if(E=$?$[1]:null,R.style.display=$?"":"none",$){const Q=(s.input.touch?"":"E  ")+$[0];R.textContent!==Q&&(R.textContent=Q)}s.input.setUseVisible(!!$),s.input.takeUse()&&E&&E(),C.tick()}return{scene:n,camera:Et.cam,room:"hub",avatar:Nt,update:wt,hud:C,dbg:{player:N,rig:Et,portals:I,doors:L},self(){const k=N.teleported;return N.teleported=!1,{x:N.pos.x,y:N.pos.y,z:N.pos.z,f:N.face,a:N.state,v:0,tp:k}},exit(){C.destroy(),R.remove(),dt?.(),s.input.setUseVisible(!1),s.input.enabled=!0}}}const Xo={easy:{stages:3,seg:3,gap:[1.3,2.1],size:3,beam:1.5,bar:1.1,hold:.9,xp:60,cr:40},medium:{stages:4,seg:4,gap:[1.8,2.8],size:2.5,beam:1.1,bar:1.55,hold:.7,xp:120,cr:80},hard:{stages:5,seg:5,gap:[2.3,3.4],size:2.1,beam:.85,bar:1.95,hold:.55,xp:200,cr:150}},Hv=["meadow","canyon","ice","sunset","meadow"];function Gv(s){const t=Xo[s];let e={easy:1187,medium:2393,hard:3761}[s];const n=(m,f)=>(e=e*16807%2147483647,m+e/2147483647*(f-m)),i=[{x:0,y:0,z:0,w:10,d:10,k:"start",th:"meadow"}],r=[],o=[0];let a=-5,l=0,c=0,h="meadow";const u=()=>n(t.gap[0],t.gap[1]),d=(m,f,_,x,b,L,T={})=>{const C=a-L-_/2;l=Math.max(-9,Math.min(9,l+x)),c+=b;const I={x:l,y:c,z:C,w:f,d:_,k:m,th:h,...T};return i.push(I),a=C-_/2,I},p=(m,f=1.15)=>r.push([m.x,m.y+f,m.z]),g=[],v=()=>{if(!g.length){g.push("hop","beam","mx","stair","bounce","crumble","spin","my");for(let m=g.length-1;m>0;m--){const f=Math.floor(n(0,m+.999));[g[m],g[f]]=[g[f],g[m]]}}return g.pop()};for(let m=0;m<t.stages;m++){h=Hv[m];for(let f=0;f<t.seg;f++){const _=m===0&&f===0?"hop":v();if(_==="hop")for(let b=0;b<4;b++){const L=d("pad",t.size,t.size,n(-1.9,1.9),n(-.25,.6),u());b===2&&p(L)}if(_==="beam"){const x=n(-1,1)>0?1:-1,b=d("beam",t.beam,8,0,.1,u()*.9);d("beam",t.beam,7,x*1.5,.3,1.5),p(b)}if(_==="mx"){d("mx",3,3,0,0,u(),{amp:2.6,per:s==="hard"?3.6:4.6,ph:n(0,6)});const x=d("mx",3,3,0,.3,u(),{amp:2.6,per:s==="hard"?3.2:4.2,ph:n(0,6)});p(x),d("pad",3,3,0,.2,u())}if(_==="stair"){let x=d("stair",2.4,2,n(-1,1),.7,1.3);for(let b=0;b<3;b++)x=d("stair",2.4,2,n(-1.3,1.3),.85,1.1);p(x)}if(_==="bounce"){d("bounce",2.6,2.6,0,-.2,u());const x=d("pad",4,4,0,3.1,2.4);p(x)}if(_==="crumble"){for(let x=0;x<4;x++){const b=d("crumble",t.size,t.size,n(-1.4,1.4),.1,u()*.95);x===1&&p(b)}d("pad",3,3,0,.1,u())}if(_==="spin"){const x=d("spin",8,8,0,0,u(),{dir:n(-1,1)>0?1:-1,ph:n(0,6)});r.push([x.x+2.8,x.y+1.15,x.z])}if(_==="my"){d("my",3,3,0,1.4,u(),{amp:1.4,per:s==="hard"?3.8:4.8,ph:0});const x=d("pad",3.2,3.2,0,1.2,u()*.85);p(x)}}m<t.stages-1&&(d("check",6,6,-l*.4,0,1.8,{ck:m+1}),o.push(i.length-1))}return h="sunset",d("fin",11,11,-l,.2,2),{pl:i,stars:r,cks:o,diff:s}}class Vv{constructor(t){this.c=t,this.sol=t.pl.map((e,n)=>({min:new z(e.x-e.w/2,e.y-.6,e.z-e.d/2),max:new z(e.x+e.w/2,e.y,e.z+e.d/2),delta:new z,id:n})),this.fallT=t.pl.map(()=>-1),this.ang=t.pl.map(e=>e.ph||0),this.pos=t.pl.map(e=>new z(e.x,e.y,e.z))}tick(t,e){const n=Xo[this.c.diff];this.c.pl.forEach((i,r)=>{const o=this.sol[r],a=this.pos[r];if(o.delta.set(0,0,0),i.k==="mx"||i.k==="my"){const l=Math.sin(t*6.28318/i.per+i.ph)*i.amp,c=i.k==="mx"?i.x+l:i.x,h=i.k==="my"?i.y+l:i.y;o.delta.set(c-a.x,h-a.y,0),a.set(c,h,i.z),o.min.set(c-i.w/2,h-.6,i.z-i.d/2),o.max.set(c+i.w/2,h,i.z+i.d/2)}if(i.k==="spin"&&(this.ang[r]=(i.ph+t*n.bar*i.dir)%6.28318),i.k==="crumble"&&this.fallT[r]>=0){this.fallT[r]+=e;const l=this.fallT[r];o.off=l>n.hold&&l<3.2,l>=3.2&&(this.fallT[r]=-1)}})}touch(t){let e=null;const n=t.standing;if(n&&n.id!==void 0){const r=this.c.pl[n.id];r.k==="bounce"?(t.bounce(15.2),e="bounce"):r.k==="crumble"&&this.fallT[n.id]<0&&(this.fallT[n.id]=0,e="crumble")}const i=t.pos;for(let r=0;r<this.c.pl.length;r++){const o=this.c.pl[r];if(o.k!=="spin")continue;const a=i.x-o.x,l=i.z-o.z,c=i.y-o.y;if(c>.62||c<-.4||a*a+l*l>17)continue;const h=this.ang[r],u=Math.cos(h),d=Math.sin(h),p=a*u-l*d,g=a*d+l*u;if(Math.abs(p)<3.9&&Math.abs(g)<.42){const m=Xo[this.c.diff].bar*o.dir>0?1:-1,f=Math.hypot(a,l)||1;t.knock.set(l/f*m*8.5,0,-a/f*m*8.5),t.vel.y=Math.max(t.vel.y,5),t.grounded=!1,e="hit"}}return e}}const $n={meadow:{tex:"grass",top:9417818,side:9070150,deep:6178354,sky:[4161472,12770538,15134440],tree:["oak","blossom"]},canyon:{tex:"sand",top:14461299,side:12087359,deep:8275240,sky:[4884152,15784376,15913636],tree:["palm","bush"]},ice:{tex:"ice",top:15004408,side:10274008,deep:6261928,sky:[3500190,13624560,15398136],tree:["pine"]},sunset:{tex:"stone",top:13350822,side:8811130,deep:5129044,sky:[4872852,15972748,16176816],tree:["blossom","pine"]}};function Wv(s,t){const e=he,n=s.gfx(),i=Gv(t),r=new Vv(i),o=i.pl,a=Xo[t],l=new Wi,c=r.sol,h={top:$n.meadow.sky[0],mid:$n.meadow.sky[1],bot:$n.meadow.sky[2],sun:[.5,.5,.55],sunCol:16770744,cloud:.75},u=new si(h);l.add(u.mesh),l.environment=Ir(s.renderer,h,10466495);const d=l.fog=new Ji($n.meadow.sky[1],60,300);l.add(new Is(14872310,9078136,.55));const p=Nr(l,[.45,.8,.5],16772296,3,n.shadows,24),g=p.position.clone(),v=[],m=[],f=new Map,_=(M,A)=>{const P=M+(A??"");let tt=f.get(P);return tt||(tt=cf($n[M].tex,A??$n[M].top),f.set(P,tt)),tt},x=[];o.forEach((M,A)=>{const P=$n[M.th],tt=new ye,nt=new Ee,gt=M.k==="spin";tt.position.set(M.x,M.y,M.z);const ct=gt?new Zi(M.w/2,M.w/2,.16,40):ot(M.w,.16,M.d,.07,3).clone();hf(ct,.3);const J=new re(ct,_(M.th,M.k==="crumble"?14206884:M.k==="mx"||M.k==="my"?14927758:M.k==="bounce"?14256730:M.k==="check"||M.k==="fin"?15785908:void 0));if(J.position.y=-.08,J.receiveShadow=!0,J.castShadow=n.shadows,tt.add(J),gt)nt.put(Vt(M.w/2-.05,M.w/2-1.1,.7,40),P.deep,0,-.5,0,{top:P.side}).put(Ze(M.w/2-1.1,2.2,14),P.deep,0,-1.9,0,{r:[Math.PI,0,0]},"rock");else if(M.k==="mx"||M.k==="my"){nt.put(ot(M.w-.1,.4,M.d-.1,.1,3),8018494,0,-.34,0);for(const Y of[-1,1])nt.put(ot(.16,.3,M.d+.06,.06),13212238,Y*(M.w/2-.12),-.3,0,{},"metal");nt.put(Vt(.5,.36,.3,18),4870232,0,-.68,0,{},"metal").put(Vt(.34,.12,.16,16),16765578,0,-.9,0,{glow:!0,ao:.4});for(const Y of[-1,1])nt.put(Ze(.17,.4,3),16774106,M.k==="mx"?Y*.75:0,.015,M.k==="my"?Y*.75:0,{r:[Math.PI/2,0,M.k==="mx"?-Y*Math.PI/2:Y>0?Math.PI:0],s:[1,1,.06],ao:0})}else if(M.k==="beam"){nt.put(ot(M.w-.06,.34,M.d-.1,.08,3),P.side,0,-.32,0);const Y=Math.floor(M.d/1.6);for(let it=0;it<=Y;it++)nt.put(ot(M.w+.12,.2,.16,.05),P.deep,0,-.3,-M.d/2+.2+it*(M.d-.4)/Y)}else if(M.k==="crumble"){const Y=sn(A*31+5);nt.put(ot(M.w-.2,.3,M.d-.2,.08),10126944,0,-.3,0);for(let it=0;it<7;it++)nt.put(ot(Y(.4,1.1),.012,.028,.005,1),9075288,Y(-.7,.7),.004,Y(-.7,.7),{r:[0,Y(0,3.1),0],ao:0})}else{nt.put(ot(M.w-.08,.42,M.d-.08,.1,3),P.side,0,-.35,0,{ao:.3});const Y=M.k==="stair"?1:Math.max(1,Math.round(M.w*M.d/10)),it=sn(A*17+3);for(let At=0;At<Math.min(8,Y+1);At++){const It=Math.min(M.w,M.d)*it(.26,.42),Mt=It*it(1.1,1.8);nt.put(new Lr(It,Mt,7),P.deep,it(-.2,.2)*M.w,-.42-Mt/2,it(-.2,.2)*M.d,{r:[Math.PI,it(0,3),0],top:P.side},"rock")}}if(M.k==="bounce"){nt.put(Ge(.92,.09,8,34),16181968,0,.03,0,{r:[Math.PI/2,0,0]},"soft").put(Vt(.86,.86,.06,30),12079162,0,.03,0,{},"soft");for(let Y=0;Y<3;Y++)nt.put(Ze(.3-Y*.06,.2,3),16769704,0,.075,.32-Y*.36,{r:[-Math.PI/2,0,0],s:[1,1,.1],ao:0,glow:!0})}if(M.k==="start"||M.k==="check"||M.k==="fin"){const Y=M.w/2-.7,it=M.k==="fin"?3.4:M.k==="start"?-4.2:0;for(const H of[-1,1])nt.put(Vt(.12,.17,3.3,12),15721679,H*Y,1.65,it).put(oe(.2,14,10),14264655,H*Y,3.4,it,{},"metal").put(Vt(.3,.36,.24,14),12167564,H*Y,.12,it);const At=new Ke({color:M.k==="check"?11051930:M.k==="fin"?14264655:5212786,roughness:.7,side:nn}),It=new Le(Y*2-.2,.75,18,3),Mt=new re(It,At);Mt.position.set(0,3,it),Mt.castShadow=n.shadows,tt.add(Mt),x.push({i:A,cloth:Mt,m:At})}if(nt.build(tt,n.shadows),l.add(tt),v.push(tt),gt){const Y=new ye,it=new Ee;it.put(Vt(.42,.5,.75,20),5917252,0,.375,0,{},"metal").put(oe(.36,16,10),14264655,0,.78,0,{s:[1,.55,1]},"metal");for(let At=0;At<9;At++)it.put(Vt(.17,.17,.87,14),At%2?15985368:12866108,-3.48+At*.87,.36,0,{r:[0,0,Math.PI/2],ao:.1},"soft");for(const At of[-1,1])it.put(oe(.21,14,10),14264655,At*3.95,.36,0,{},"metal");it.build(Y,n.shadows),tt.add(Y),m.push({i:A,m:Y})}});const b=sn(t.length*77+9),L=o[o.length-1];for(let M=0;M>L.z-20;M-=26)for(const A of[-1,1]){const P=o.reduce((J,Y)=>Math.abs(Y.z-M)<Math.abs(J.z-M)?Y:J),tt=$n[P.th],nt=b(4,9),gt=$i(l,nt,nt*1.3,Math.round(-M)+A+40,tt.top,tt.side);gt.position.set(A*b(24,46),P.y+b(-13,5),M+b(-8,8));const ct=[];for(let J=0;J<nt*.9;J++){const Y=b(0,6.28),it=Math.sqrt(b())*nt*.78;ct.push({k:tt.tree[J%tt.tree.length],x:Math.sin(Y)*it,y:0,z:Math.cos(Y)*it,s:b(.8,1.5)})}Mi(gt,ct,!1)}for(let M=0;M<16;M++)l.add(zr((M%2?1:-1)*b(30,110),b(-26,-8),-M*(-L.z/15),b(1.4,3),M+5));const T=new re(ke(new Le(900,1400)),Cr(5212838,11129052,1,.05));T.position.set(0,-34,L.z/2),l.add(T);const C=i.stars.map(M=>{const A=new ye,P=new Ee,tt=new Us;for(let nt=0;nt<10;nt++){const gt=nt/10*6.283+Math.PI/2,ct=nt%2?.17:.38;nt?tt.lineTo(Math.cos(gt)*ct,Math.sin(gt)*ct):tt.moveTo(Math.cos(gt)*ct,Math.sin(gt)*ct)}return P.put(new qi(tt,{depth:.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2}),16762954,0,0,-.05,{ao:.2},"metal"),P.build(A,!1),A.add(Rr(16762726,1.7,.4)),A.position.set(...M),l.add(A),A}),I=o.length-1,y=o[I],w=new ye,X=new Ee;X.put(Vt(.75,.95,.5,28),15721679,0,.25,0).put(Vt(.2,.42,.5,20),14921802,0,.72,0,{},"metal").put(Vt(.68,.26,.95,28),14921802,0,1.4,0,{},"metal").put(Ge(.68,.06,8,30),16176266,0,1.88,0,{r:[Math.PI/2,0,0]},"metal");for(const M of[-1,1])X.put(Ge(.28,.06,8,20),14921802,M*.72,1.45,0,{},"metal");X.build(w,n.shadows);const F=Rr(16762726,6,.4);F.position.y=1.5,w.add(F),w.position.set(y.x,y.y,y.z-3.4),l.add(w);const K=new re(new gn(1.5,32),df(14264655,16773324,.5));K.rotation.x=-Math.PI/2,K.position.set(y.x,y.y+.05,y.z),l.add(K);const U=new vi(e.avatar,e.display);l.add(U.root);const O=new ea(U),q=new na(62);O.face=Math.PI,O.pos.set(0,0,2.5),q.pitch=.36,q.dist=7.6;const mt=e.ghosts[t];let ft=null;mt&&mt.length>12&&(ft=new vi(e.avatar,"",!0),ft.root.visible=!1,l.add(ft.root));let _t=[],ht=0,vt=0,Tt=!1,at=!1,St=0,Rt=0,zt=new z(0,.3,2.5),Ot=new Set,Wt=0,Yt=0,Xt=-1,Nt=0;const N=[],Et=(M,A,P,tt,nt,gt=5,ct=.14)=>{const J=new Float32Array(tt*3),Y=new Float32Array(tt*3),it=new Float32Array(tt*3);for(let Mt=0;Mt<tt;Mt++){J.set([M,A,P],Mt*3);const H=Math.random()*6.28;Y.set([Math.cos(H)*Math.random()*gt,(.4+Math.random())*gt,Math.sin(H)*Math.random()*gt],Mt*3),new $t(nt[Mt%nt.length]).toArray(it,Mt*3)}const At=new Te;At.setAttribute("position",new Ce(J,3)),At.setAttribute("color",new Ce(it,3));const It=new Ou(At,new Pl({size:ct,vertexColors:!0,transparent:!0}));It.frustumCulled=!1,l.add(It),N.push({p:It,v:Y,l:1.6})},lt=document.createElement("div");lt.className="layer",lt.style.pointerEvents="none",lt.innerHTML=`<div class="obt"><div class="glass obs"><small>SKYBOUND OBBY / ${t.toUpperCase()}</small><div class="obn">${_e("clock",17)}<b id="ot">0:00.0</b>${_e("star",17,"#ffcf6a",!0)}<b id="os"></b>${_e("flag",17)}<b id="oc"></b></div><div class="obp"><i id="op"></i></div></div><div class="obr"><button class="btn sm" id="ora">${_e("flag",15)} Start race</button><button class="btn ghost sm glass" id="orr">Restart</button><button class="btn ghost sm glass" id="om">${_e("home",15)} Hub</button></div></div><div class="glass obl" id="obl"></div><div class="big" id="big"></div>`,s.ui.appendChild(lt);const pt=M=>lt.querySelector("#"+M);let dt=null;pt("om").onclick=()=>s.go("hub"),pt("orr").onclick=()=>E(!0);const Ht=M=>Math.floor(M/60)+":"+(M%60).toFixed(1).padStart(4,"0"),Ft=[],R=()=>{const M=s.net.status==="online",A=s.net.remotes.size+1;pt("ora").style.display=M?"":"none",pt("obl").innerHTML=`<small>${M?A+(A===1?" player here":" players here"):s.net.status==="connecting"?"Connecting":"Solo run"}</small>`+(Ft.length?Ft.slice(0,5).map((P,tt)=>`<div><span>${tt+1}. ${P.n}</span><b>${Ht(P.ms/1e3)}</b></div>`).join(""):`<div style="opacity:.75">${M?"No finishes yet in this room":"Best "+(e.obby.best[t]?Ht(e.obby.best[t]):"none yet")}</div>`)};function E(M){dt?.remove(),dt=null,at=!1,Tt=!1,vt=0,St=0,Rt=0,Ot=new Set,C.forEach(A=>{A.visible=!0}),x.forEach(A=>{o[A.i].k==="check"&&A.m.color.setHex(11051930)}),zt.set(0,.3,2.5),O.teleport(zt),O.face=Math.PI,O.locked=!1,q.yaw=0,q.snap(),_t=[],ht=0,r.fallT.fill(-1),M&&(Wt=0,pt("big").textContent="")}s.net.on={change:R,race:(M,A)=>{E(!1),Wt=M,O.locked=!0,Xt=-1,s.toast(A+" started a race")},fin:(M,A,P)=>{const tt=Ft.find(nt=>nt.n===A);tt?P<tt.ms&&(tt.ms=P):Ft.push({n:A,ms:P}),Ft.sort((nt,gt)=>nt.ms-gt.ms),R(),s.toast(`${A} finished in ${Ht(P/1e3)}`)}},pt("ora").onclick=()=>{s.net.race(),ge.click()},R();const j=()=>{St++,O.teleport(zt),q.snap(),ge.fall()};function xt(){var Y;at=!0,O.locked=!0,O.emote="cheer",ge.win(),s.net.fin();const M=e.obby.best[t],A=!M||vt<M;A&&(e.obby.best[t]=vt,_t.length<9e3&&(e.ghosts[t]=_t));const P=(Y=e.obby.runs)[t]||(Y[t]=[]);P.push(vt),P.sort((it,At)=>it-At),e.obby.runs[t]=P.slice(0,5),e.obby.done++,e.missions.done++;const tt=Ot.size,nt=a.xp+tt*5,gt=a.cr+tt*2,ct=Os(nt,gt);St===0&&Vi("Flawless "+t),Vi("Finished "+t),je();for(let it=0;it<4;it++)setTimeout(()=>Et(y.x+(it-1.5)*2,y.y+1,y.z,90,[14264655,12866108,5212786,15985368,5210015],8,.17),it*260);const J=dt=document.createElement("div");J.className="layer result",J.innerHTML=`<div class="glass"><small>COURSE COMPLETE</small><h1>${Ht(vt)}</h1><p class="${A?"pb1":""}">${A?"New personal best":"Best "+Ht(e.obby.best[t])}</p><div class="rs"><span>${_e("star",17,"#ffcf6a",!0)} ${tt}/${i.stars.length}</span><span>Falls ${St}</span><span>+${nt} XP</span><span>+${gt} ${_e("coin",15,"#ffcf6a")}</span></div>${ct?'<p class="pb1">Level up</p>':""}<div class="tt"><small>YOUR TOP TIMES ON THIS DEVICE</small>${e.obby.runs[t].map((it,At)=>`<div><span>${At+1}</span><b>${Ht(it)}</b></div>`).join("")}</div><div class="rb"><button class="btn ghost" id="ra">Play again</button><button class="btn" id="rh">Back to hub</button></div></div>`,setTimeout(()=>{dt===J&&s.ui.appendChild(J)},1500),J.querySelector("#ra").onclick=()=>{E(!0),e.ghosts[t]&&!ft&&(ft=new vi(e.avatar,"",!0),l.add(ft.root))},J.querySelector("#rh").onclick=()=>s.go("hub")}const wt=new $t,k=new $t,$=new $t;let Q=0;function st(M){Nt+=M,Or(Nt),u.u.uT.value=Nt,T.material.uniforms.uT.value=Nt,K.material.uniforms.uT.value=Nt;const A=s.net.now()/1e3%86400;if(r.tick(A,M),o.forEach((Y,it)=>{const At=v[it];if((Y.k==="mx"||Y.k==="my")&&At.position.copy(r.pos[it]),Y.k==="crumble"){const It=r.fallT[it];if(It>=0&&It<=a.hold)At.position.set(Y.x+Math.sin(Nt*60)*.03,Y.y,Y.z+Math.cos(Nt*53)*.03),At.visible=!0;else if(It>a.hold){const Mt=It-a.hold;At.position.set(Y.x,Y.y-Mt*Mt*9,Y.z),At.visible=Mt<1.4}else At.position.set(Y.x,Y.y,Y.z),At.visible=!0}}),m.forEach(Y=>{Y.m.rotation.y=r.ang[Y.i]}),Wt){const Y=Wt-Date.now(),it=Math.ceil(Y/1e3);Y>0?it!==Xt&&(Xt=it,pt("big").textContent=String(Math.min(5,it)),vn.count()):(pt("big").textContent="GO",vn.go(),O.locked=!1,Tt=!0,Yt=performance.now(),Wt=0,setTimeout(()=>{Wt||(pt("big").textContent="")},800))}const P=s.input.axis();!Tt&&!at&&!Wt&&(P.x||P.z)&&(Tt=!0,Yt=performance.now(),s.net.go()),Tt&&!at&&(vt=(performance.now()-Yt)/1e3),O.step(M,P.x,P.z,q.yaw,s.input.takeJump(),c),at&&O.grounded&&(O.emote="cheer");const tt=r.touch(O);tt==="bounce"&&(vn.bounce(),Et(O.pos.x,O.pos.y,O.pos.z,14,[16769704,16181968],3,.1)),tt==="crumble"&&vn.crumble(),tt==="hit"&&vn.hit();let nt=0,gt=1e9;for(let Y=0;Y<o.length;Y++){const it=Math.abs(o[Y].z-O.pos.z);it<gt&&(gt=it,nt=Y)}Q=Math.min(o[nt].y,o[Math.max(0,nt-1)].y,o[Math.min(I,nt+1)].y)-9,O.pos.y<Q&&!at&&j();const ct=$n[o[nt].th],J=1-Math.exp(-M*.9);u.u.top.value.lerp(wt.setHex(ct.sky[0]),J),u.u.mid.value.lerp(k.setHex(ct.sky[1]),J),u.u.bot.value.lerp($.setHex(ct.sky[2]),J),d.color.copy(u.u.mid.value),i.stars.forEach((Y,it)=>{const At=C[it];Ot.has(it)||(At.rotation.y=Nt*2+it,At.position.y=Y[1]+Math.sin(Nt*2.6+it)*.1,Math.abs(O.pos.x-Y[0])<.95&&Math.abs(O.pos.z-Y[2])<.95&&Math.abs(O.pos.y+.9-Y[1])<1.35&&(Ot.add(it),At.visible=!1,e.obby.stars++,e.missions.stars++,ge.star(),Et(Y[0],Y[1],Y[2],16,[16764778,16774095],3,.11)))});for(let Y=Rt+1;Y<i.cks.length;Y++){const it=o[i.cks[Y]];Y===Rt+1&&Math.abs(O.pos.x-it.x)<3&&Math.abs(O.pos.z-it.z)<3&&Math.abs(O.pos.y-it.y)<1.5&&(Rt=Y,zt=new z(it.x,it.y+.3,it.z),ge.check(),x.find(It=>It.i===i.cks[Y]).m.color.setHex(5212786),Et(it.x,it.y+2.6,it.z,40,[5212786,14264655,15985368],5),s.toast(`Checkpoint ${Y} of ${i.cks.length-1}`))}if(!at&&Tt&&Rt===i.cks.length-1&&Math.abs(O.pos.x-y.x)<5&&O.pos.z<y.z+2.4&&O.pos.z>y.z-5.4&&O.grounded&&O.pos.y>y.y-.5&&xt(),Tt&&!at&&(ht+=M,ht>=.1&&(ht-=.1,_t.push(+O.pos.x.toFixed(1),+O.pos.y.toFixed(1),+O.pos.z.toFixed(1),+O.face.toFixed(1)))),ft){const Y=e.ghosts[t],it=Math.floor(vt*10),At=Y.length/4-1,It=Tt&&!at&&it<At;if(ft.root.visible=It,It){const Mt=vt*10-it,H=it*4,Ut=H+4,kt=Y[H]+(Y[Ut]-Y[H])*Mt,Qt=Y[H+1]+(Y[Ut+1]-Y[H+1])*Mt,Jt=Y[H+2]+(Y[Ut+2]-Y[H+2])*Mt,de=Y[Ut+1]-Y[H+1],Zt=Math.hypot(Y[Ut]-Y[H],Y[Ut+2]-Y[H+2])*10;ft.root.position.set(kt,Qt,Jt),ft.root.rotation.y=Y[Ut+3],ft.update(M,de>.35?"jump":de<-.45?"fall":Zt>4.6?"run":Zt>.6?"walk":"idle",Zt)}}w.rotation.y=Nt*.7,x.forEach((Y,it)=>{const At=Y.cloth.geometry.attributes.position;for(let It=0;It<At.count;It++){const Mt=At.getY(It);At.setZ(It,Math.sin(At.getX(It)*2.2+Nt*3.4+it)*.1*(.6-Mt))}At.needsUpdate=!0});for(let Y=N.length-1;Y>=0;Y--){const it=N[Y],At=it.p.geometry.attributes.position;it.l-=M;for(let It=0;It<At.count;It++)it.v[It*3+1]-=11*M,At.setXYZ(It,At.getX(It)+it.v[It*3]*M,At.getY(It)+it.v[It*3+1]*M,At.getZ(It)+it.v[It*3+2]*M);At.needsUpdate=!0,it.p.material.opacity=Math.min(1,it.l),it.l<=0&&(it.p.removeFromParent(),it.p.geometry.dispose(),N.splice(Y,1))}pt("ot").textContent=Ht(vt),pt("os").textContent=Ot.size+"/"+i.stars.length,pt("oc").textContent=Rt+"/"+(i.cks.length-1),pt("op").style.width=Math.max(0,Math.min(100,O.pos.z/y.z*100))+"%",s.input.takeUse(),q.update(M,s.input,O.pos.x,Math.max(Q+3,O.pos.y)+1.3,O.pos.z,[],4,14),p.position.copy(g).add(O.pos),p.target.position.copy(O.pos)}return{scene:l,camera:q.cam,room:"obby-"+t,avatar:U,update:st,dbg:{player:O,course:i,sim:r,rig:q,get stage(){return Rt},get done(){return at},get time(){return vt}},self(){const M=O.teleported;return O.teleported=!1,{x:O.pos.x,y:O.pos.y,z:O.pos.z,f:O.face,a:O.state,v:0,tp:M}},exit(){lt.remove(),dt?.remove(),dt=null,s.net.on={},je()}}}const ml=[12077114,4161423,14262858,6258510,15327956,3095378,9067130,13204042];function Xa(s,t=!0,e=!1){const n=new ye,i=new Ee,r=ml[s%ml.length],o=2303533,a="soft",l="metal";i.put(ot(1.78,.5,4,.2,4),r,0,.55,0,{ao:.3},a).put(ot(1.66,.2,1.25,.1,3),r,0,.8,1.28,{r:[.07,0,0]},a).put(ot(1.66,.22,.85,.1,3),r,0,.82,-1.5,{},a).put(ot(1.84,.16,3.7,.07,2),o,0,.32,0,{},a);for(const h of[-1,1]){i.put(ot(.16,.34,1.9,.08,3),r,h*.8,.88,-.15,{},a).put(ot(.05,.05,1.7,.02),14211806,h*.9,.62,-.1,{},l).put(ot(.1,.1,.16,.04),r,h*1.02,1.12,.62,{},a);for(const u of[-1.28,1.28])i.put(Ge(.4,.07,8,18,Math.PI),r,h*.87,.36,u,{r:[0,Math.PI/2,0]},a);i.put(oe(.15,14,10),16773839,h*.6,.66,1.94,{s:[1,.85,.5],glow:!0,ao:0}).put(ot(.32,.11,.06,.03),13778990,h*.6,.7,-1.98,{glow:!0,ao:0})}if(i.put(ot(.8,.14,.05,.03),o,0,.55,2,{},a).put(ot(1.7,.12,.14,.05),14211806,0,.36,2.02,{},l).put(ot(1.7,.12,.14,.05),14211806,0,.36,-2.02,{},l),e)i.put(ot(1.5,.56,2,.22,4),3359310,0,1.16,-.25,{top:5599359},l).put(ot(1.42,.1,1.6,.05,3),r,0,1.45,-.25,{},a);else{i.put(ot(1.42,.1,1.9,.04),5914674,0,.72,-.2,{},a);for(const h of[-.38,.38])i.put(ot(.6,.16,.6,.07,3),10120008,h,.72,-.3,{},a).put(ot(.58,.62,.17,.08,3),10120008,h,1,-.64,{r:[-.18,0,0]},a);i.put(ot(1.5,.2,.3,.08,3),o,0,.94,.62,{},a).put(Ge(.17,.025,8,20),o,.38,1.02,.4,{r:[-.45,0,0]},a).put(ot(1.46,.05,.06,.02),14211806,0,1.42,.62,{},l);for(const h of[-1,1])i.put(ot(.05,.5,.06,.02),14211806,h*.72,1.18,.7,{r:[-.3,0,0]},l)}if(i.build(n,t),!e){const h=new re(new Le(1.42,.46),new Ke({color:13625070,transparent:!0,opacity:.3,roughness:.05,side:nn}));h.position.set(0,1.18,.7),h.rotation.x=-.3,n.add(h)}const c=[];for(const[h,u]of[[-.8,1.28],[.8,1.28],[-.8,-1.28],[.8,-1.28]]){const d=new ye,p=new Ee;p.put(Vt(.35,.35,.24,22),1908516,0,0,0,{r:[0,0,Math.PI/2],ao:0},a).put(Vt(.2,.2,.26,16),14211806,0,0,0,{r:[0,0,Math.PI/2],ao:0},l);for(let v=0;v<5;v++)p.put(Ne(.27,.05,.3),9080728,0,0,0,{r:[v*1.257,0,0],ao:0},l);const g=new ye;p.build(g,t),d.add(g),d.position.set(h,.35,u),n.add(d),c.push(d)}return n.userData.wheels=c,n}function Yh(s,t,e,n=0){s.userData.wheels.forEach((i,r)=>{i.children[0].rotation.x+=t*e/.35,r<2&&(i.rotation.y=n*.5)})}const So=[-80,-40,0,40,80],Mn=[-60,-20,20,60],_s=15.2,or=104;function qa(s){const t=sn(s.length*101),e=[...Array(16)].map(()=>t()<.5),n=i=>r=>{const o=sn(s.length*13+1);if(r.fillStyle=i?"#000":s==="glass"?"#c8d2d6":s==="brick"?"#dcc9bb":"#f1ebdf",r.fillRect(0,0,512,512),!i&&s==="brick")for(let a=0;a<512;a+=12)for(let l=a/12%2*-13;l<512;l+=26){const c=o(.86,1.04);r.fillStyle=`rgb(${212*c},${182*c},${164*c})`,r.fillRect(l+1,a+1,24,10)}for(let a=0;a<4;a++)for(let l=0;l<4;l++){const c=a*4+l,h=l*128,u=a*128;if(s==="glass")if(i)e[c]&&(r.fillStyle="#d8b67c",r.fillRect(h+6,u+10,116,100));else{const d=r.createLinearGradient(h,u,h+60,u+110);d.addColorStop(0,"#9fbccb"),d.addColorStop(.5,"#6d8c9e"),d.addColorStop(1,"#88a8b8"),r.fillStyle=d,r.fillRect(h+5,u+9,118,102),r.fillStyle="rgba(255,255,255,.18)",r.beginPath(),r.moveTo(h+20,u+111),r.lineTo(h+66,u+9),r.lineTo(h+88,u+9),r.lineTo(h+42,u+111),r.fill(),r.fillStyle="#d9e0e2",r.fillRect(h+62,u+9,4,102)}else{const g=h+34,v=u+22;if(i)e[c]&&(r.fillStyle="#e8bd78",r.fillRect(g,v,60,82));else{r.fillStyle="#fbf6ea",r.fillRect(g-7,v-7,74,96);const m=r.createLinearGradient(0,v,0,v+82);m.addColorStop(0,"#7f9dab"),m.addColorStop(1,"#4f6c7b"),r.fillStyle=m,r.fillRect(g,v,60,82),r.fillStyle="#fbf6ea",r.fillRect(g+60/2-2,v,4,82),r.fillRect(g,v+82*.45,60,4),r.fillStyle="rgba(60,40,30,.25)",r.fillRect(g-10,v+82+7,80,7),r.fillStyle="#e4dac6",r.fillRect(g-11,v+82+3,82,7)}}}};return new Ke({map:ks(512,512,n(!1),[1,1]),emissiveMap:ks(512,512,n(!0),[1,1]),emissive:16777215,emissiveIntensity:0,vertexColors:!0,roughness:s==="glass"?.25:.85,metalness:s==="glass"?.25:0})}function Xv(s){const t=he,e=s.gfx(),n=new Wi,i={top:4159669,mid:12900834,bot:10469580,sun:[.5,.5,.5],sunCol:16770751,cloud:.7,star:0},r=new si(i);n.add(r.mesh),n.environment=Ir(s.renderer,i,9079424);const o=n.fog=new Ji(12900834,80,330),a=new Is(14478325,9076840,.6);n.add(a);const l=Nr(n,[.5,.7,.4],16771528,3,e.shadows,36),c=new Ee,h=sn(4107),u=[],d=[],p=[],g=[],v=[],m=[],f=.15,_=(D,B,G,W,yt,bt=0)=>{const Pt=Ss(D,bt,B,G,W,yt);u.push(Pt),W>.5&&d.push(Pt)},x=new Le(196,196);x.translate(0,0,0),pn(n,ke(x),"asphalt",7172472,0,.12);const b=ke(new Le(196,24));b.translate(0,0,97.5),pn(n,b,"sand",15324846,.04,.14);for(const[D,B,G,W]of[[196,11,0,-92],[11,172,-91.5,0],[11,172,91.5,0]]){const yt=ke(new Le(D,B));yt.translate(G,0,W),pn(n,yt,"grass",8825682,.05)}const L=new Ee,T=(D,B,G,W,yt=15855074)=>L.put(Ne(1,.012,1),yt,D,.012,B,{s:[G,1,W],ao:0});for(const D of So)for(let B=-78;B<80;B+=4)So.some(G=>Math.abs(B+1-G)<7.5)||(T(D,B+1,.14,2,15254106),T(B+1,D,2,.14,15254106));for(const D of So)for(const B of So)for(const[G,W,yt]of[[0,6.2,1],[0,-6.2,1],[6.2,0,0],[-6.2,0,0]])if(!(Math.abs(D+G)>82||Math.abs(B+W)>82))for(let bt=-4;bt<=4;bt++)yt?T(D+bt*1,B+W,.5,1.7):T(D+G,B+bt*1,1.7,.5);L.build(n,!1);const C=[];Mn.forEach(D=>Mn.forEach(B=>{const G=ke(new Le(_s*2,_s*2));G.translate(D,0,B),C.push(G),c.put(ot(_s*2+.36,.17,_s*2+.36,.05,1),12169892,D,.06,B)}));const I=Fs(C);pn(n,I,"pave",14274750,f+.002,.16);const y={glass:[],brick:[],stucco:[]},w=new $t,X={glass:qa("glass"),brick:qa("brick"),stucco:qa("stucco")},F=(D,B,G,W,yt,bt,Pt,Lt)=>{const jt=new On(bt,Pt,Lt).toNonIndexed(),ie=jt.attributes.position,me=jt.attributes.normal,ut=jt.attributes.uv,S=new Float32Array(ie.count*3);w.setHex(B);const V=Math.max(1,Math.round(bt/3))/4,Z=Math.max(1,Math.round(Lt/3))/4,rt=Math.max(1,Math.round(Pt/3.4))/4,et=Math.floor(h(0,4))/4,Dt=Math.floor(h(0,4))/4;for(let Gt=0;Gt<ie.count;Gt++){Math.abs(me.getY(Gt))>.5?ut.setXY(Gt,.02,.02):ut.setXY(Gt,ut.getX(Gt)*(Math.abs(me.getX(Gt))>.5?Z:V)+et,ut.getY(Gt)*rt+Dt);const qt=.82+.18*Math.min(1,(ie.getY(Gt)/Pt+.5)*2);S.set([w.r*qt,w.g*qt,w.b*qt],Gt*3)}jt.setAttribute("color",new Ce(S,3)),jt.translate(G,W+Pt/2,yt),y[D].push(jt)},K=(D,B,G,W,yt,bt)=>{const Pt=sn(bt+3);if(c.put(ot(G+.5,.5,W+.5,.12),15129800,D,yt+.2,B),Pt()<.5){c.put(Vt(1.1,1.1,1.7,14),9069122,D+G*.22,yt+1.9,B-W*.2).put(Ze(1.25,.8,14),5917252,D+G*.22,yt+3.1,B-W*.2);for(const Lt of[-.7,.7])for(const jt of[-.7,.7])c.put(Ne(.12,1.1,.12),4868688,D+G*.22+Lt,yt+.9,B-W*.2+jt)}else c.put(ot(2,1,1.5,.12),12172738,D-G*.2,yt+.9,B,{},"metal").put(Vt(.45,.45,.12,14),4869717,D-G*.2,yt+1.45,B);c.put(Ne(.06,3,.06),8027781,D+G*.35,yt+1.8,B+W*.35,{},"metal")},U=["BAKERY","BOOKS","FLOWERS","RECORDS","NOODLES","TOYS","OPTICS","TAILOR","BIKES","TEA HOUSE","HARDWARE","GALLERY"];let O=0;const q=(D,B,G,W,yt,bt,Pt,Lt)=>{F(Pt,Lt,D,f+3.6,B,G,yt-3.6,W);const jt=bt*Math.PI/2,ie=new fe().makeRotationY(jt).setPosition(D,f,B),me=bt%2?W:G,ut=bt%2?G:W,S=[9192243,5008180,3103846,9069602,7162474][Math.floor(h(0,4.99))],V=(qt,Kt,te,ee,ne,be={},qe="std")=>c.put(qt,Kt,te,ee,ne,{...be,m:ie},qe);V(ot(me+.14,3.7,ut+.14,.08),new $t(Lt).multiplyScalar(.62).getHex(),0,1.82,0),V(ot(me+.36,.3,ut+.36,.08),15722196,0,3.72,0);const Z=Math.max(1,Math.floor(me/3.4));for(let qt=0;qt<Z;qt++){const Kt=-me/2+(qt+.5)*me/Z,te=qt===Math.floor(Z/2),ee=me/Z-.7;te?(V(ot(1.5,2.6,.2,.06),15722196,Kt,1.3,ut/2+.06),V(ot(1.2,2.4,.22,.05),4864560,Kt,1.2,ut/2+.08),V(Ne(.8,1.4,.24),10470607,Kt,1.45,ut/2+.08,{ao:0},"metal")):(V(ot(ee+.2,2.2,.14,.05),15722196,Kt,1.55,ut/2+.06),V(Ne(ee,2,.16),8825269,Kt,1.55,ut/2+.07,{top:14478574,ao:0},"metal"))}const rt=Math.round(me/.6);for(let qt=0;qt<rt;qt++)V(ot(me/rt,.06,1.3,.02),qt%2?16183266:S,-me/2+(qt+.5)*me/rt,2.95,ut/2+.65,{r:[.34,0,0]});const et=U[O++%U.length],Dt=Co(et,"#"+S.toString(16).padStart(6,"0"),Math.min(4.4,me*.6),.66,"#fff6e2");Dt.position.set(0,3.38,ut/2+.22),Dt.applyMatrix4(ie),n.add(Dt),K(D,B,G,W,f+yt,O*7),_(D,B,G+.1,yt,W+.1);const Gt=new z(0,0,ut/2+1.8).applyMatrix4(ie);v.push({x:Gt.x,z:Gt.z,n:et[0]+et.slice(1).toLowerCase()})},mt=(D,B,G,W,yt,bt,Pt,Lt)=>{F(bt,Pt,D,f+4,B,G,yt*.68,W),F(bt,Pt,D,f+4+yt*.68,B,G*.72,yt*.32,W*.72),c.put(ot(G+.6,4.1,W+.6,.15),11773068,D,f+2.05,B).put(ot(G+1,.4,W+1,.1),15722196,D,f+4.1,B).put(ot(G+.4,.5,W+.4,.1),15722196,D,f+4+yt*.68,B);for(let jt=0;jt<4;jt++){const ie=jt*Math.PI/2,me=new fe().makeRotationY(ie).setPosition(D,f,B),ut=(jt%2?G:W)/2+.32;for(const S of[-1,0,1])c.put(ot(S?2:2.6,2.9,.16,.05),S?8825269:3819088,S*3.4,1.6,ut,{m:me,top:S?14478574:7178132,ao:0},"metal");c.put(ot(3.4,.18,1.6,.06),3817544,0,3.3,ut+.8,{m:me},"metal")}K(D,B,G*.72,W*.72,f+4+yt,Lt),_(D,B,G+.6,yt+4,W+.6)},ft=(()=>{const D=new Us;D.moveTo(-.5,0),D.lineTo(.5,0),D.lineTo(0,.5),D.closePath();const B=new qi(D,{depth:1,bevelEnabled:!1});return B.translate(0,0,-.5),B})(),_t=(D,B,G,W,yt,bt)=>{const Pt=new fe().makeRotationY(G).setPosition(D,f,B),Lt=(S,V,Z,rt,et,Dt={},Gt="std")=>c.put(S,V,Z,rt,et,{...Dt,m:Pt},Gt),jt=16183266;Lt(ot(7.4,.4,6.4,.08),10984586,0,.2,0),Lt(ot(7,5.2,6,.1),W,0,2.9,0),Lt(ft,W,0,5.4,0,{s:[7,5,6]});for(const S of[-1,1])Lt(ot(.22,5.4,6.9,.06),yt,S*1.86,6.68,0,{r:[0,0,S*Math.PI/4]});Lt(ot(.8,1.9,.8,.06),11039834,1.9,7.6,-1.2),Lt(ot(7.14,.16,6.14,.04),jt,0,3,0);const ie=(S,V,Z,rt,et)=>{Lt(ot(rt+.26,et+.26,.12,.04),jt,S,V,Z),Lt(Ne(rt,et,.14),8825269,S,V,Z+.01,{top:14478574,ao:0},"metal"),Lt(Ne(.06,et,.17),jt,S,V,Z),Lt(Ne(rt,.06,.17),jt,S,V,Z);for(const Dt of[-1,1])Lt(ot(.32,et+.1,.07,.03),yt,S+Dt*(rt/2+.34),V,Z+.03)};for(const S of[-2.2,2.2])ie(S,1.75,3,1.2,1.3),ie(S,4.2,3,1.1,1.2);ie(0,6.6,3,.8,.9),Lt(ot(1.5,2.5,.16,.05),jt,0,1.6,3.02),Lt(ot(1.15,2.25,.2,.05),[9192243,3493995,5008180,9069602][bt%4],0,1.52,3.04),Lt(oe(.06,8,6),14264655,.4,1.4,3.18,{},"metal"),Lt(ot(3.4,.36,1.9,.06),13221026,0,.18,3.9),Lt(ot(3.6,.16,2.1,.05),yt,0,3,3.95,{r:[.12,0,0]});for(const S of[-1.5,1.5])Lt(Vt(.09,.09,2.6,10),jt,S,1.65,4.7);Lt(ot(1.4,.18,.5,.04),13221026,0,.1,5.05);const me=Math.abs(Math.cos(G))>.5;_(D,B,me?7.2:6.2,7.5,me?6.2:7.2);const ut=new z(0,0,6.2).applyMatrix4(Pt);v.push({x:ut.x,z:ut.z,n:"House "+bt});for(const S of[-1,1]){const V=new z(S*2.8,0,3.7).applyMatrix4(Pt);p.push({k:"bush",x:V.x,y:f,z:V.z,s:.8}),Wo(c,V.x+h(-.3,.3),f,V.z+.5,.5,9,bt*3+S+2)}},ht=(D,B,G,W)=>{const yt=ke(new Le(G,W));yt.translate(D,0,B),pn(n,yt,"grass",8825682,f+.02)},vt=[15785152,14924182,14276296,15257512,13621460,14395786,15722198];let Tt=1,at=0;const St=["T","T","O","T","S","P","S","T","H","D","S","H","H","S","H","W"],Rt=[];St.forEach((D,B)=>{const G=Mn[B%4],W=Mn[Math.floor(B/4)];if(D==="T"&&(mt(G-5,W-4.5,13,13,24+at*13%26,["glass","brick","glass","stucco"][at%4],[15134448,15255726,14082780,15721164][at%4],B),at++,q(G+8.6,W-6,8.4,11,11+h(0,5),1,"brick",vt[B%7]),q(G-6,W+9,13,7.6,8.5+h(0,5),0,"stucco",vt[(B+2)%7]),p.push({k:"oak",x:G+7,y:f,z:W+7,s:.9}),Ro(c,G+9.4,f,W+9.6,0),m.push({x:G+9.4,z:W+9.6,ry:0})),D==="S"&&(q(G-8,W-8.2,11,9,9+h(0,6),2,"brick",vt[B%7]),q(G+5.4,W-8.2,13,9,9+h(0,6),2,"stucco",vt[(B+3)%7]),q(G-7,W+8.2,13,9,9+h(0,6),0,"stucco",vt[(B+1)%7]),q(G+6.6,W+8.2,11.4,9,9+h(0,6),0,"brick",vt[(B+5)%7])),D==="H"){ht(G,W,28.4,28.4);for(const[yt,bt,Pt]of[[-7.4,-6.6,Math.PI],[7.4,-6.6,Math.PI],[-7.4,6.6,0],[7.4,6.6,0]])_t(G+yt,W+bt,Pt,[15786696,13227724,15123364,14275552,15985368][Tt%5],[9194040,5201770,6967608,8017480][Tt%4],Tt++);p.push({k:"blossom",x:G,y:f,z:W-11,s:.85},{k:"oak",x:G,y:f,z:W+11,s:.8},{k:"oak",x:G-13,y:f,z:W,s:.75},{k:"blossom",x:G+13,y:f,z:W,s:.75}),_(G,W-11,.5,3,.5),_(G,W+11,.5,3,.5),_(G-13,W,.5,3,.5),_(G+13,W,.5,3,.5)}if(D==="O"){ht(G,W,28,28),c.put(ot(18,1,14,.1),14208438,G,f+.5,W-2).put(ot(16,7,11,.12),15327178,G,f+4.4,W-3).put(ot(18.4,.8,14.4,.12),15985368,G,f+8.2,W-2).put(ft,14208438,G,f+8.6,W-2,{s:[18,6,14]});for(let bt=0;bt<6;bt++)c.put(Vt(.42,.5,6.8,18),16183264,G-7.5+bt*3,f+4.4,W+4);for(let bt=0;bt<3;bt++)c.put(ot(10,.3,.7,.05),13616042,G,f+.85-bt*.3,W+5.3+bt*.6);c.put(ot(2,3.6,.3,.06),5914674,G,f+2.8,W+2.6),_(G,W-3,16,9,11),_(G,W-2,18,1,14);for(let bt=0;bt<3;bt++)_(G,W+5.3+bt*.6,10,.98-bt*.3,.7);for(let bt=0;bt<6;bt++)_(G-7.5+bt*3,W+4,.8,7,.8);const yt=Co("NOVA LIBRARY","#6a5138",7,.8,"#fff0d2");yt.position.set(G,f+8.2,W+5.24),n.add(yt),Rt.push({n:"Nova Library",x:G+6.6,z:W+9});for(const bt of[-11,11])p.push({k:"oak",x:G+bt,y:f,z:W+9,s:1}),_(G+bt,W+9,.5,3,.5)}if(D==="P"){ht(G,W,29,29);for(const Pt of[0,1]){const Lt=ke(Pt?new Le(2.6,29):new Le(29,2.6));Lt.translate(G,0,W),pn(n,Lt,"pave",14733486,f+.03+Pt*.004,.16)}const yt=ke(new gn(5.4,40));yt.translate(G,0,W),pn(n,yt,"pave",14733486,f+.04,.16),c.put(Vt(3.1,3.3,.7,8),14207144,G,f+.35,W);for(let Pt=0;Pt<8;Pt++){const Lt=Pt/8*6.283+.39;c.put(Vt(.1,.12,3,10),16183266,G+Math.cos(Lt)*2.8,f+2.2,W+Math.sin(Lt)*2.8)}c.put(Ze(3.7,1.7,8),5209990,G,f+4.5,W,{r:[0,.39,0],ao:.3}).put(oe(.2,12,8),14264655,G,f+5.45,W,{},"metal"),_(G,W,5,.7,5),_(G,W+3,2,.35,1.1),c.put(ot(2,.35,1.1,.05),13219988,G,f+.17,W+3.2),Rt.push({n:"Park bandstand",x:G+4.4,z:W+4.4});const bt=new re(ke(new gn(4,36)),Cr(2976376,8830904,.95,.9));bt.position.set(G+9,f+.06,W-9),n.add(bt),ar.push(bt.material);for(let Pt=0;Pt<20;Pt++){const Lt=Pt/20*6.283,jt=h(.25,.5);c.put(new _i(1,1),10853e3,G+9+Math.cos(Lt)*4.15,f+.06,W-9+Math.sin(Lt)*4.15,{s:[jt,jt*.6,jt],r:[Pt,Pt,0]},"rock")}for(let Pt=0;Pt<15;Pt++){const Lt=G+h(-13,13),jt=W+h(-13,13);Math.abs(Lt-G)<3||Math.abs(jt-W)<3||Math.hypot(Lt-G,jt-W)<7||Math.hypot(Lt-G-9,jt-W+9)<5.6||(p.push({k:["oak","blossom","pine"][Pt%3],x:Lt,y:f,z:jt,s:h(.8,1.2)}),_(Lt,jt,.5,3,.5))}for(const Pt of[-1,1])for(const Lt of[-1,1])Ro(c,G+Pt*7,f,W+Lt*2,Lt>0?Math.PI:0),m.push({x:G+Pt*7,z:W+Lt*2,ry:Lt>0?Math.PI:0}),Wo(c,G+Pt*10,f,W+Lt*2.3,1,22,qv++)}if(D==="D"){F("brick",14725258,G-5,f+4.2,W-5,17,4.4,14),c.put(ot(17.3,4.3,14.3,.1),10116932,G-5,f+2.15,W-5).put(ot(17.8,.4,14.8,.1),15722196,G-5,f+8.7,W-5);for(let bt=0;bt<3;bt++){c.put(ot(3.7,3.3,.3,.08),15722196,G-10.4+bt*5.4,f+1.75,W+2.1);for(let Pt=0;Pt<7;Pt++)c.put(ot(3.3,.4,.12,.04),5209990,G-10.4+bt*5.4,f+.35+Pt*.43,W+2.26)}_(G-5,W-5,17.4,9,14.4);const yt=Co("NOVA PARCEL","#2f5c66",9,1.1,"#fff0d2");yt.position.set(G-5,f+4.9,W+2.35),n.add(yt);for(let bt=0;bt<7;bt++){const Pt=G+5.6+bt%3*1.1,Lt=W-1+Math.floor(bt/3)*1.1,jt=.5+bt*37%5*.09;c.put(ot(.85,jt,.85,.04),12687976,Pt,f+jt/2,Lt,{r:[0,bt*.3,0]}).put(ot(.87,.02,.16,.005,1),15325616,Pt,f+jt,Lt,{r:[0,bt*.3,0]}),_(Pt,Lt,.8,jt,.8)}c.put(ot(2.4,1.2,2.4,.1),14208438,G+10,f+.6,W+9).put(ot(1.7,9,1.7,.1),12088405,G+10,f+5.5,W+9).put(ot(2.3,2.4,2.3,.12),15722196,G+10,f+11,W+9).put(Ze(1.9,2.4,4),5209990,G+10,f+13.4,W+9,{r:[0,Math.PI/4,0]}),_(G+10,W+9,2.3,12,2.3);for(let bt=0;bt<4;bt++){const Pt=$v();Pt.position.set(G+10+Math.sin(bt*Math.PI/2)*1.17,f+11,W+9+Math.cos(bt*Math.PI/2)*1.17),Pt.rotation.y=bt*Math.PI/2,n.add(Pt),$a.push(Pt)}Rt.push({n:"Old clock tower",x:G+7.6,z:W+11})}if(D==="W"){ht(G,W,29,29);for(let yt=0;yt<6;yt++)c.put(Vt(1.75-(yt+1)*.17,1.75-yt*.17,2.5,26),yt%2?12077114:16183266,G,f+1.25+yt*2.5,W,{ao:.08});c.put(Vt(1.35,1.1,.4,26),3817544,G,f+15.2,W).put(Vt(.7,.7,1.5,18),16771512,G,f+16.1,W,{glow:!0,ao:0}).put(Ze(1.05,1.1,20),12077114,G,f+17.4,W).put(ot(1.3,2.2,.4,.08),5201770,G,f+1.2,W+1.62),_(G,W,3.2,16,3.2),Rt.push({n:"Lighthouse",x:G+3.4,z:W+3});for(let yt=0;yt<9;yt++){const bt=yt*.7,Pt=G+Math.cos(bt)*11,Lt=W+Math.sin(bt)*11;p.push({k:yt%2?"pine":"oak",x:Pt,y:f,z:Lt,s:.9}),_(Pt,Lt,.5,3,.5)}for(const yt of[-1,1])Ro(c,G+yt*5,f,W+7,0),m.push({x:G+yt*5,z:W+7,ry:0})}}),Mn.forEach(D=>Mn.forEach(B=>{for(const[G,W]of[[-14.4,-14.4],[14.4,-14.4],[-14.4,14.4],[14.4,14.4],[0,-14.6],[0,14.6]])Vo(c,D+G,f,B+W,4),g.push([D+G,B+W]),_(D+G,B+W,.25,4,.25);for(const G of[-1,1]){const W=D+G*7,yt=B+14.4;(B>0||G>0)&&(p.push({k:"oak",x:W,y:f,z:yt,s:.62}),c.put(ot(1.3,.1,1.3,.03),8019006,W,f+.02,yt),_(W,yt,.35,3,.35))}c.put(Vt(.16,.2,.6,12),12077114,D-11,f+.3,B-14.6,{},"soft").put(Ar(.17,12,6),12077114,D-11,f+.6,B-14.6,{},"soft").put(Vt(.3,.26,.8,14),5008180,D+11,f+.4,B+14.6)}));for(let D=0;D<15;D++){const B=-88+D*12.4+h(-2,2);Math.abs(B+20)<6||p.push({k:"palm",x:B,y:0,z:h(88.5,96),s:h(.95,1.35)})}for(let D=0;D<12;D++){const B=h(-80,84),G=h(96,101);if(Math.abs(B+20)<7)continue;const W=[12077114,5209990,14262858][D%3];c.put(Vt(.04,.04,2.3,8),16183266,B,1.1,G).put(Ze(1.4,.6,10),W,B,2.3,G,{ao:.25}).put(ot(.9,.05,1.9,.02),D%2?15985368:W,B+1.4,.08,G)}c.put(ot(7,.3,46,.05),11043674,-20,.5,112).put(ot(26,.3,24,.05),11043674,-20,.5,146);for(let D=92;D<135;D+=6)for(const B of[-3,3])c.put(Vt(.22,.26,5,10),6967608,-20+B,-2,D);for(let D=0;D<9;D++)for(const[B,G]of[[-32+D*3,135],[-32+D*3,157]])c.put(Vt(.22,.26,5,10),6967608,B,-2,G);for(let D=90;D<134;D+=2.2)for(const B of[-3.4,3.4])c.put(ot(.12,1,.12,.03),16183266,-20+B,1.1,D).put(ot(.09,.09,2.2,.02),16183266,-20+B,1.55,D+1.1);u.push(Ss(-20,.3,112,7,.35,46),Ss(-20,.3,146,26,.35,24),Ss(-20,0,89.2,7,.33,.9)),c.put(ot(7,.33,.9,.04),9071176,-20,.16,89.2);for(let D=95;D<134;D+=9)for(const B of[-3.1,3.1])Vo(c,-20+B,.65,D,2.6),g.push([-20+B,D]);const zt=new ye,Ot=new Ee,Wt=11,Yt=13.5;for(const D of[-1.1,1.1]){Ot.put(Ge(Wt,.16,8,72),16183266,0,0,D,{},"metal").put(Ge(Wt*.62,.09,6,48),16183266,0,0,D,{},"metal");for(let B=0;B<12;B++)Ot.put(Vt(.06,.06,Wt,6),14211806,Math.cos(B/12*6.283)*Wt/2,Math.sin(B/12*6.283)*Wt/2,D,{r:[0,0,B/12*6.283+Math.PI/2]},"metal");for(let B=0;B<36;B++)Ot.put(oe(.13,8,6),B%3?16769708:16757370,Math.cos(B/36*6.283)*Wt,Math.sin(B/36*6.283)*Wt,D*1.17,{glow:!0,ao:0})}Ot.put(Vt(.7,.7,3.2,20),12077114,0,0,0,{r:[Math.PI/2,0,0]},"soft"),Ot.build(zt,e.shadows),zt.position.set(-20,Yt+.65,146),n.add(zt);for(const D of[-1.9,1.9])for(const B of[-1,1])c.put(Vt(.18,.24,15.2,10),5209990,-20+B*3.3,7.3,146+D,{r:[0,0,B*.45]},"soft");const Xt=[];for(let D=0;D<12;D++){const B=new ye,G=new Ee,W=[12077114,5209990,14262858][D%3];G.put(ot(1.7,.8,1.6,.18,3),W,0,-1.6,0,{},"soft").put(ot(1.8,.12,1.7,.06),W,0,-.05,0,{},"soft").put(Vt(.05,.05,1.5,6),16183266,0,-.7,0),G.build(B,!1),n.add(B),Xt.push(B)}_(-20,146,3,1.2,4.4,.6),Rt.push({n:"Harbor wheel",x:-11,z:138},{n:"Marina view",x:80,z:92},{n:"North garden",x:0,z:-91},{n:"West lookout",x:-91,z:20});for(const D of Rt)c.put(ot(.9,.2,.9,.05),13221026,D.x,(D.z>100?.65:f)+.1,D.z).put(ot(.5,1.1,.5,.08),15129800,D.x,(D.z>100?.65:f)+.7,D.z).put(oe(.24,16,12),14264655,D.x,(D.z>100?.65:f)+1.45,D.z,{},"metal"),_(D.x,D.z,.8,1.4,.8,D.z>100?.65:0);for(let D=0;D<70;D++){const B=D%3,G=B===0?h(-90,90):B===1?h(-95,-88.5):h(88.5,95),W=B===0?h(-96,-88.5):h(-85,82);if(Rt.some(bt=>Math.hypot(bt.x-G,bt.z-W)<3))continue;const yt=h();p.push({k:yt<.4?"pine":yt<.75?"oak":"bush",x:G,y:.04,z:W,s:h(.8,1.35)})}Mi(n,p,e.shadows),Xl(n,Math.floor(e.grass*.7),D=>{const B=D(-94,94),G=D(-96,88);if(Math.abs(B)>87||G<-87.5)return[B,.05,G];const W=-20,yt=-20;if(D()<.3){const bt=W+D(-14,14),Pt=yt+D(-14,14);return Math.abs(bt-W)<1.5||Math.abs(Pt-yt)<1.5||Math.hypot(bt-W,Pt-yt)<5.6||Math.hypot(bt-W-9,Pt-yt+9)<4.6?null:[bt,f,Pt]}return null}),c.build(n,e.shadows);for(const D of Object.keys(y))if(y[D].length){const B=new re(Fs(y[D]),X[D]);B.castShadow=B.receiveShadow=e.shadows,n.add(B)}const Nt=Cr(2778756,8370372,1,.16);{const D=ke(new wr(0,520,64,6)),B=new re(D,Nt);B.position.y=-.45,n.add(B),ar.push(Nt),c.put(Ne(196,3,3),10129278,0,-1.6,-96.5).put(Ne(3,3,206),10129278,-96.5,-1.6,5).put(Ne(3,3,206),10129278,96.5,-1.6,5).build(n,!1);const G=ke(new Le(196,14,1,6)),W=G.attributes.position;for(let yt=0;yt<W.count;yt++)W.setY(yt,.04-Math.max(0,W.getZ(yt)+7)*.12);G.translate(0,0,116),G.computeVertexNormals(),pn(n,G,"sand",14732192,0,.14)}const N=[];for(let D=0;D<5;D++){const B=new ye,G=new Ee;G.put(ot(1.8,.8,5,.35,3),16183266,0,.1,0,{},"soft").put(ot(1.5,.1,4.2,.04),11043674,0,.5,0).put(Vt(.07,.09,6.4,8),9071176,0,3.6,.3);const W=new Us;W.moveTo(0,0),W.lineTo(2.3,0),W.quadraticCurveTo(1.4,2.6,0,5.2);const yt=new qi(W,{depth:.04,bevelEnabled:!1});G.put(yt,[15985368,13204042,8827060][D%3],0,1.1,.2,{r:[0,Math.PI/2,0],ao:0}),G.build(B,!1),n.add(B),N.push(B)}const Et=[...Array(8)].map((D,B)=>{const G=zr(h(-200,200),h(55,85),h(-200,200),h(2,4),B+3);return n.add(G),G}),lt=[[-7,34.5,0,0],[4.4,24,0,1],[24,4.4,Math.PI/2,2],[-44.4,-30,Math.PI,3],[64,35.6,Math.PI/2,4],[-62,75.6,Math.PI/2,5],[35.6,-62,0,6],[-10,84.6,Math.PI/2,7]].map(([D,B,G,W])=>{const yt=Xa(W,e.shadows);return yt.position.set(D,0,B),yt.rotation.y=G,n.add(yt),{m:yt,x:D,z:B,a:G,v:0,st:0,i:W}});let pt=null;lt[0].z=38.2,lt[0].a=Math.PI/2;const dt=[...Array(e.shadows?9:6)].map((D,B)=>{const G=Xa(B*3+1,e.shadows,!0);return n.add(G),{m:G,cx:Mn[(B*5+1)%4],cz:Mn[B*3%4],s:h(0,120),v:8,V:h(7,10)}}),Ht=D=>{const yt=4*Math.PI/2,bt=27+yt;D=(D%(4*bt)+4*bt)%(4*bt);const Pt=Math.floor(D/bt),Lt=D-Pt*bt;let jt,ie,me;if(Lt<27)jt=-17.5,ie=17.5-4-Lt,me=Math.PI;else{const V=(Lt-27)/yt*Math.PI/2;jt=-17.5+4-Math.cos(V)*4,ie=-17.5+4-Math.sin(V)*4,me=Math.PI-V}const ut=Math.round(Math.cos(Pt*Math.PI/2)),S=Math.round(Math.sin(Pt*Math.PI/2));return[jt*ut-ie*S,jt*S+ie*ut,me-Pt*Math.PI/2]};s.net.makeVehicle=D=>Xa(D-1,e.shadows);const Ft=[...Array(e.shadows?4:0)].map(()=>{const D=new iv(16767392,0,15,1.6);return n.add(D),D}),R=g.map(([D,B])=>{const G=Rr(16767392,2.6,.5);return G.position.set(D,B>90?3.5:4.4,B),n.add(G),G}),E=new Set;n.traverse(D=>{const B=D.material;B&&B.isMeshStandardMaterial&&E.add(B)});const j=[{t:0,top:989754,mid:2438495,bot:1582143,sun:9414880,i:.55,h:.35,n:1},{t:.2,top:1845845,mid:5921408,bot:3818592,sun:10465504,i:.5,h:.4,n:.95},{t:.27,top:5929134,mid:15777688,bot:12101796,sun:16761994,i:1.7,h:.5,n:.35},{t:.36,top:4161470,mid:13229541,bot:10469580,sun:16772299,i:3,h:.6,n:0},{t:.66,top:4159669,mid:13294560,bot:10469580,sun:16770751,i:3,h:.6,n:0},{t:.75,top:4872852,mid:15969916,bot:11569792,sun:16755558,i:2.1,h:.5,n:.4},{t:.82,top:2042968,mid:6969980,bot:3818592,sun:10465504,i:.5,h:.42,n:.95},{t:1,top:989754,mid:2438495,bot:1582143,sun:9414880,i:.55,h:.35,n:1}],xt=new $t,wt=new $t,k=new z;let $=-1;const Q=()=>{const D=s.net.now()/72e4%1;return D<.76?.27+D/.76*.5:(.77+(D-.76)/.24*.5)%1};function st(D){let B=0;for(;j[B+1].t<D;)B++;const G=j[B],W=j[B+1],yt=(D-G.t)/(W.t-G.t),bt=(ie,me,ut)=>ie.copy(xt.setHex(me)).lerp(wt.setHex(ut),yt);bt(r.u.top.value,G.top,W.top),bt(r.u.mid.value,G.mid,W.mid),bt(r.u.bot.value,G.bot,W.bot),bt(r.u.sc.value,G.sun,W.sun),o.color.copy(r.u.mid.value),l.color.copy(r.u.sc.value),l.intensity=G.i+(W.i-G.i)*yt,a.intensity=G.h+(W.h-G.h)*yt;const Pt=G.n+(W.n-G.n)*yt;r.u.st.value=Pt;const Lt=D>.24&&D<.79,jt=Lt?(D-.24)/.55*Math.PI:1.1;if(k.set(Math.cos(jt),Math.max(.24,Math.sin(jt)),.45).normalize(),r.u.sd.value.copy(k),Math.abs(Pt-$)>.02){$=Pt;for(const ie of E)ie.envMapIntensity=1-Pt*.85;for(const ie of Object.values(X))ie.emissiveIntensity=Pt*.9;R.forEach(ie=>{ie.material.opacity=Pt*.55,ie.visible=Pt>.05}),ar.forEach(ie=>{ie.uniforms.day.value=1-Pt*.72})}}const M=new vi(t.avatar,t.display);n.add(M.root);const A=new ea(M),P=new na(60);A.pos.set(-20,f,38),A.face=Math.PI,P.yaw=0,P.pitch=.2,P.dist=7;const tt={x:-22,z:25.6};let nt=null,gt=!1,ct=-1,J=0,Y=0;const it=new re(new Zi(1.5,1.5,14,28,1,!0),new Ve({transparent:!0,depthWrite:!1,side:nn,vertexShader:"varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;void main(){gl_FragColor=vec4(1.,.8,.42,pow(1.-h,2.2)*.62);}"}));it.position.y=7,n.add(it);const At=new ye;{const D=new Ee;D.put(ot(.46,.36,.36,.03),12687976,0,0,0).put(ot(.47,.37,.09,.01,1),15325616,0,0,0),D.build(At)}At.position.set(0,1.72,-.02),At.visible=!1,M.root.add(At);const It=document.createElement("div");It.className="layer",It.style.pointerEvents="none",It.innerHTML=`<style>.ci{position:absolute;top:10px;left:10px;padding:10px 16px;max-width:290px}.ci b{font-size:15px}.ci p{margin:5px 0 0;font-size:13.5px;line-height:1.4;opacity:.92}.mm{position:absolute;right:10px;top:60px;padding:5px;border-radius:16px}.mm canvas{display:block;width:150px;height:150px;border-radius:12px}.sp{position:absolute;right:18px;bottom:20px;padding:10px 18px;font-weight:800;font-size:24px;font-variant-numeric:tabular-nums;display:none}.sp small{display:block;text-align:right}@media(max-width:640px),(max-height:480px){.mm canvas{width:96px;height:96px}.ci{max-width:200px;padding:8px 12px}.ci p{font-size:12.5px}.sp{bottom:auto;top:170px;right:12px;font-size:18px}}</style><div class="glass ci"><b id="ck"></b><p id="jb"></p></div><div class="obt" style="left:auto"><div class="obr"><button class="btn ghost sm glass" id="cs">Stop job</button><button class="btn ghost sm glass" id="om">${_e("home",15)} Hub</button></div></div><div class="glass mm"><canvas id="mc" width="300" height="300"></canvas></div><div class="glass sp" id="sp"></div>`,s.ui.appendChild(It);const Mt=D=>It.querySelector("#"+D);Mt("om").onclick=()=>s.go("hub"),Mt("cs").onclick=()=>{nt=null,At.visible=!1};const H=document.createElement("button");H.className="glass prompt",H.style.display="none",s.ui.appendChild(H);let Ut=null;H.onclick=()=>Ut?.();const kt=document.createElement("canvas");kt.width=kt.height=300;{const D=kt.getContext("2d"),B=W=>(W+98)/204*300,G=W=>(W+98)/204*300;D.fillStyle="#4f7f96",D.fillRect(0,0,300,300),D.fillStyle="#86a860",D.fillRect(B(-96),G(-96),B(96)-B(-96),300),D.fillStyle="#e4d3aa",D.fillRect(B(-96),G(86),B(96)-B(-96),40),D.fillStyle="#5b6069",D.fillRect(B(-85),G(-85),B(85)-B(-85),B(85)-B(-85)),Mn.forEach((W,yt)=>Mn.forEach((bt,Pt)=>{const Lt=St[Pt*4+yt];D.fillStyle=Lt==="P"||Lt==="W"?"#7ea35a":Lt==="H"?"#a9b77e":"#cfc6b4",D.beginPath(),D.roundRect(B(W-15),G(bt-15),B(30)-B(0),B(30)-B(0),4),D.fill()})),D.fillStyle="#8f8574",d.forEach(W=>{W.max.x-W.min.x>4&&D.fillRect(B(W.min.x),G(W.min.z),B(W.max.x)-B(W.min.x),B(W.max.z)-B(W.min.z))}),D.fillStyle="#a8835a",D.fillRect(B(-23.5),G(89),B(7)-B(0),60)}const Qt=()=>{const D=Mt("mc").getContext("2d"),B=Lt=>(Lt+98)/204*300;D.drawImage(kt,0,0);const G=(Lt,jt,ie,me)=>{D.fillStyle=ie,D.strokeStyle="#fff",D.lineWidth=2,D.beginPath(),D.arc(B(Math.max(-92,Math.min(100,Lt))),B(Math.max(-92,Math.min(100,jt))),me,0,7),D.fill(),D.stroke()};Rt.forEach(Lt=>{t.city.found.includes(Lt.n)&&G(Lt.x,Lt.z,"#d9a94f",5)}),lt.forEach(Lt=>G(Lt.x,Lt.z,"#"+ml[Lt.i].toString(16).padStart(6,"0"),4)),s.net.remotes.forEach(Lt=>{!Lt.hidden&&Lt.av.root.visible&&G(Lt.av.root.position.x,Lt.av.root.position.z,"#5fdc9c",6)});const W=nt??tt;G(W.x,W.z,"#ffb347",9);const yt=B(Math.max(-94,Math.min(102,A.pos.x))),bt=B(Math.max(-94,Math.min(102,A.pos.z))),Pt=pt?pt.a:A.face;D.save(),D.translate(yt,bt),D.rotate(-Pt+Math.PI),D.fillStyle="#2f7bff",D.strokeStyle="#fff",D.lineWidth=3,D.beginPath(),D.moveTo(0,-13),D.lineTo(9,9),D.lineTo(0,4),D.lineTo(-9,9),D.closePath(),D.fill(),D.stroke(),D.restore()},Jt=()=>{const D=v.filter(W=>Math.hypot(W.x-tt.x,W.z-tt.z)>42),B=D[Math.floor(Math.random()*D.length)],G=Math.abs(B.x-tt.x)+Math.abs(B.z-tt.z);nt={...B,end:J+G/7+22,pay:Math.round(14+G*.12)},At.visible=!0,ge.check(),s.toast("Parcel for "+B.n+". Follow the golden light.")},de=()=>{const D=nt,B=J<D.end,G=D.pay+(B?12:0);nt=null,At.visible=!1,t.city.jobs++,t.missions.jobs++;const W=Os(18,G);t.city.jobs===1&&Vi("First delivery"),t.city.jobs===25&&Vi("Parcel pro"),vn.cash(),s.toast(`Delivered${B?" on time":""}! +${G} credits`+(W?". Level up!":"")),A.emote="cheer"};function Zt(){const D=A.pos;if(ct>=0)return["Leave the wheel",()=>{ct=-1,A.locked=!1,A.teleport(new z(-20,.7,138)),P.snap()}];if(pt)return Math.abs(pt.v)<3?["Get out",()=>{const B=pt;pt=null,ir(!1),B.v=0;for(const G of[1.7,-1.7]){const W=B.x+Math.cos(B.a)*G,yt=B.z-Math.sin(B.a)*G;if(!d.some(bt=>W>bt.min.x-.4&&W<bt.max.x+.4&&yt>bt.min.z-.4&&yt<bt.max.z+.4)){A.pos.set(W,pe(W,yt),yt);break}}A.vel.set(0,0,0),A.face=B.a}]:null;if(gt)return["Stand up",()=>{gt=!1,A.locked=!1,A.emote=null}];if(!nt&&Math.hypot(tt.x-D.x,tt.z-D.z)<3)return["Take a parcel",Jt];for(const B of lt)if(Math.hypot(B.x-D.x,B.z-D.z)<2.9)return["Drive",()=>{pt=B,vn.door(),ir(!0,0),gt=!1}];if(Math.hypot(-20-D.x,139-D.z)<4&&D.z>130)return["Ride the harbor wheel",()=>{let B=0,G=1e9;Xt.forEach((W,yt)=>{W.position.y<G&&(G=W.position.y,B=yt)}),ct=B,A.locked=!0,ge.check()}];for(const B of m)if(Math.hypot(B.x-D.x,B.z-D.z)<1.6)return["Sit down",()=>{gt=!0,A.locked=!0,A.vel.set(0,0,0),A.pos.set(B.x,f+.12,B.z),A.face=B.ry}];return null}const pe=(D,B)=>{for(const G of Mn)if(Math.abs(D-G)<_s+.15){for(const W of Mn)if(Math.abs(B-W)<_s+.15)return f}return B>or+5?-.12*(B-or-5)+.04:.02},Me=(D,B,G,W)=>{for(const yt of d){if(yt.min.y>1)continue;const bt=Math.max(yt.min.x,Math.min(D,yt.max.x)),Pt=Math.max(yt.min.z,Math.min(B,yt.max.z)),Lt=D-bt,jt=B-Pt,ie=Math.hypot(Lt,jt);if(ie<W)return ie<.001?[0,W]:[Lt/ie*(W-ie),jt/ie*(W-ie)]}for(const yt of[...lt.filter(bt=>bt!==G),...dt.map(bt=>({x:bt.m.position.x,z:bt.m.position.z,a:bt.m.rotation.y}))])for(const bt of[-1,1]){const Pt=D-yt.x-Math.sin(yt.a)*bt,Lt=B-yt.z-Math.cos(yt.a)*bt,jt=Math.hypot(Pt,Lt);if(jt<W+.9&&jt>.001)return[Pt/jt*(W+.9-jt),Lt/jt*(W+.9-jt)]}return null};function ue(D){J+=D,Or(J),r.u.uT.value=J,ar.forEach(ut=>{ut.uniforms.uT.value=J});const B=window.__day??Q();st(B);const G=s.net.now()/1e3*.105%6.28318;zt.rotation.z=G,Xt.forEach((ut,S)=>{const V=G+S/12*6.28318;ut.position.set(-20+Math.cos(V)*Wt,Yt+.65+Math.sin(V)*Wt,146)}),$a.forEach(ut=>{const S=B*24;ut.children[0].rotation.z=-(S%1)*6.283,ut.children[1].rotation.z=-(S/12)*6.283}),N.forEach((ut,S)=>{const V=J*.02+S*1.3;ut.position.set(Math.sin(V)*(125+S*16)+30,-.5+Math.sin(J+S)*.12,150+Math.cos(V)*28+S*9),S===0&&(ut.position.z+=30),ut.rotation.set(Math.sin(J*.8+S)*.04,V+Math.PI/2,Math.sin(J*.6+S)*.06)}),Et.forEach((ut,S)=>{ut.position.x+=D*(1+S*.1),ut.position.x>240&&(ut.position.x=-240)});for(const ut of dt){const[S,V,Z]=Ht(ut.s),rt=ut.cx+S,et=ut.cz+V,Dt=Math.sin(Z),Gt=Math.cos(Z);let qt=!1;const Kt=(te,ee,ne)=>{const be=te-rt,qe=ee-et,Oe=be*Dt+qe*Gt,En=Math.abs(be*Gt-qe*Dt);Oe>0&&Oe<7.5&&En<ne&&(qt=!0)};pt||Kt(A.pos.x,A.pos.z,1.6);for(const te of lt)Kt(te.x,te.z,1.9);for(const te of dt)te!==ut&&Kt(te.m.position.x,te.m.position.z,1.7);s.net.remotes.forEach(te=>Kt(te.av.root.position.x,te.av.root.position.z,1.6)),ut.v+=((qt?0:ut.V)-ut.v)*Math.min(1,D*(qt?7:1.5)),ut.s+=ut.v*D,ut.m.position.set(rt,0,et),ut.m.rotation.y=Z,Yh(ut.m,ut.v,D)}const W=s.input.axis(),yt=s.input.takeJump();if(ct>=0){const ut=Xt[ct].position;A.pos.set(ut.x,ut.y-1.75,ut.z),A.state="sit",M.root.position.copy(A.pos),M.root.rotation.y=A.face=Math.PI,M.update(D,"sit")}else if(pt){const ut=pt,S=Math.abs(ut.x)>86||ut.z>86||ut.z<-86,V=S?11:23,Z=-W.z;ut.v+=(Z>0?Z*13*(1-Math.max(0,ut.v)/V):Z*(ut.v>.5?26:9))*D,Z||(ut.v-=ut.v*D*.9),(yt||s.input.holdJump)&&(ut.v-=ut.v*D*3.5),ut.v=Math.max(-7,Math.min(V,ut.v)),ut.st+=(-W.x-ut.st)*Math.min(1,D*7),ut.a+=ut.st*Math.min(1,Math.abs(ut.v)/5)*Math.sign(ut.v||1)*D*(2.3-Math.min(1.1,Math.abs(ut.v)/20)),ut.x+=Math.sin(ut.a)*ut.v*D,ut.z+=Math.cos(ut.a)*ut.v*D;for(const et of[1.15,-1.15]){const Dt=Me(ut.x+Math.sin(ut.a)*et,ut.z+Math.cos(ut.a)*et,ut,.95);Dt&&(ut.x+=Dt[0],ut.z+=Dt[1],Math.abs(ut.v)>6&&vn.hit(),ut.v*=-.22)}ut.x=Math.max(-93,Math.min(93,ut.x)),ut.z=Math.max(-93,Math.min(or,ut.z));const rt=pe(ut.x,ut.z);if(ut.m.position.set(ut.x,ut.m.position.y+(rt-ut.m.position.y)*Math.min(1,D*12),ut.z),ut.m.rotation.set(-ut.v*.0012*Z,ut.a,ut.st*ut.v*.0028),Yh(ut.m,ut.v,D,ut.st),ir(!0,Math.min(1,Math.abs(ut.v)/23)),A.pos.set(ut.x,ut.m.position.y,ut.z),A.face=ut.a,A.state="drive",M.root.position.copy(A.pos),M.root.rotation.copy(ut.m.rotation),M.update(D,"drive"),!(!P.idle||P.idle<1.2)){if(Math.abs(ut.v)>1.5){let et=ut.a+Math.PI-P.yaw;et=Math.atan2(Math.sin(et),Math.cos(et)),P.yaw+=et*Math.min(1,D*2.6)}}}else if(gt)W.x||W.z||yt?(gt=!1,A.locked=!1):(A.state="sit",M.root.position.copy(A.pos),M.root.rotation.y=A.face,M.update(D,"sit"));else{A.step(D,W.x,W.z,P.yaw,yt,u,(S,V)=>V>86&&Math.abs(S+20)<13.2&&A.pos.y>.45&&(Math.abs(S+20)<3.6||V>134)?null:pe(S,V));for(const S of lt){const V=Z=>{const rt=A.pos.x-S.x-Math.sin(S.a)*Z,et=A.pos.z-S.z-Math.cos(S.a)*Z,Dt=Math.hypot(rt,et);Dt<1.2&&Dt>.001&&A.pos.y<1.2&&(A.pos.x+=rt/Dt*(1.2-Dt),A.pos.z+=et/Dt*(1.2-Dt))};V(-1.1),V(0),V(1.1)}const ut=Math.abs(A.pos.x+20)<3.5||A.pos.z>133.5&&Math.abs(A.pos.x+20)<12.8;A.pos.x=Math.max(-94,Math.min(94,A.pos.x)),A.pos.z=Math.max(-94,Math.min(ut?157.6:or+9,A.pos.z)),A.pos.z>or+9&&A.pos.y>.4&&(A.pos.x=A.pos.z<134?Math.max(-23.2,Math.min(-16.8,A.pos.x)):Math.max(-32.6,Math.min(-7.4,A.pos.x)))}pt||ir(!1),At.position.y=pt?1.3:1.98;for(const ut of Rt)!t.city.found.includes(ut.n)&&Math.hypot(ut.x-A.pos.x,ut.z-A.pos.z)<3.6&&(t.city.found.push(ut.n),Os(25,20),t.city.found.length===Rt.length&&Vi("City explorer"),je(),ge.star(),s.toast(`Landmark found: ${ut.n} (${t.city.found.length} of ${Rt.length}). +20 credits`));const bt=nt??tt;if(it.position.x=bt.x,it.position.z=bt.z,it.visible=!!nt||Math.hypot(tt.x-A.pos.x,tt.z-A.pos.z)>2,nt&&Math.hypot(nt.x-A.pos.x,nt.z-A.pos.z)<(pt?4.6:2.4)&&de(),Ft.length&&$>.05&&(Y-=D,Y<0)){Y=.4;const ut=g.map((S,V)=>[Math.hypot(S[0]-A.pos.x,S[1]-A.pos.z),V]).sort((S,V)=>S[0]-V[0]);Ft.forEach((S,V)=>{const Z=g[ut[V][1]];S.position.set(Z[0],4.2,Z[1])})}Ft.forEach(ut=>{ut.intensity=$*26});const Pt=Zt();if(Ut=Pt?Pt[1]:null,H.style.display=Pt?"":"none",Pt){const ut=(s.input.touch?"":"E  ")+Pt[0];H.textContent!==ut&&(H.textContent=ut)}s.input.setUseVisible(!!Pt),s.input.takeUse()&&Ut&&Ut();const Lt=B*24,jt=Math.floor(Lt),ie=`${jt%12||12}:${String(Math.floor(Lt%1*60/10)*10).padStart(2,"0")} ${jt<12?"AM":"PM"}`,me=s.net.status==="online"?`, ${s.net.remotes.size+1} here`:"";Mt("ck").textContent=`Nova City, ${ie}${me}`,Mt("jb").textContent=nt?`Parcel for ${nt.n}: ${Math.round(Math.hypot(nt.x-A.pos.x,nt.z-A.pos.z))} m away. ${J<nt.end?Math.ceil(nt.end-J)+" s left for the bonus":"The bonus time is over, but you still get paid"}`:`Take a parcel at Nova Parcel, or explore. Landmarks ${t.city.found.length} of ${Rt.length}`,Mt("cs").style.display=nt?"":"none",Mt("sp").style.display=pt?"block":"none",pt&&(Mt("sp").innerHTML=Math.round(Math.abs(pt.v)*2.24)+"<small>MPH</small>"),Math.floor(J*8)!==Math.floor((J-D)*8)&&Qt(),P.update(D,s.input,A.pos.x,A.pos.y+(pt?1.5:1.35),A.pos.z,ct>=0?[]:d,pt?6:3,pt?16:13),M.body.visible=!P.near,l.position.copy(k).multiplyScalar(80).add(A.pos),l.target.position.copy(A.pos)}return{scene:n,camera:P.cam,room:"city",avatar:M,update:ue,dbg:{light:st,player:A,cars:lt,rig:P,depot:tt,start:Jt,get job(){return nt},get drive(){return pt},lm:Rt},self(){const D=A.teleported;return A.teleported=!1,{x:A.pos.x,y:A.pos.y,z:A.pos.z,f:A.face,a:A.state,v:pt?pt.i+1:0,tp:D}},exit(){ir(!1),s.net.makeVehicle=null;for(const D of[...Object.values(Wl),...E])D.isMeshStandardMaterial&&(D.envMapIntensity=1);It.remove(),H.remove(),s.input.setUseVisible(!1),ar.length=0,$a.length=0,je()}}}const ar=[],$a=[];let qv=900;function $v(){const s=new re(new gn(.95,32),new Ke({map:ks(256,256,e=>{e.fillStyle="#fbf5e6",e.fillRect(0,0,256,256),e.strokeStyle="#3a3a40",e.lineWidth=10,e.beginPath(),e.arc(128,128,118,0,7),e.stroke();for(let n=0;n<12;n++){const i=n/12*6.283;e.lineWidth=n%3?6:12,e.beginPath(),e.moveTo(128+Math.cos(i)*92,128+Math.sin(i)*92),e.lineTo(128+Math.cos(i)*108,128+Math.sin(i)*108),e.stroke()}}),roughness:.6})),t=(e,n)=>{const i=new Le(e,n);return i.translate(0,n/2-.08,.02),new re(i,new zn({color:2763312}))};return s.add(t(.05,.78),t(.08,.52)),s}const Ie=32,jn=16,lr=2600,cr=[15985368,14272419,13209438,10120008,5914674,12077114,14262858,8825682,5008180,8827060,4161423,3493995,13204102,9071242,10133672,3817544],Ya=(s=1)=>()=>[[0,0,0,1,s,1]],jh=s=>[0,1,2].map(t=>{const e=1-t/3,n=t/6,[i,r]=[[0,-n],[-n,0],[0,n],[n,0]][s];return[i,t/3,r,s%2?e:1,1/3,s%2?1:e]}),Yv=()=>[],jv=()=>{const s=new Us;s.moveTo(-.5,0),s.lineTo(.5,0),s.lineTo(-.5,1),s.closePath();const t=new qi(s,{depth:1,bevelEnabled:!1});return t.translate(0,0,-.5),t.rotateY(-Math.PI/2),t},ui=[{n:"Block",parts:()=>[[ot(1,1,1,.035,1),null,0,.5,0]],sol:Ya()},{n:"Half block",parts:()=>[[ot(1,.5,1,.035,1),null,0,.25,0]],sol:Ya(.5)},{n:"Stairs",parts:()=>[0,1,2].map(s=>[Ne(1,1/3,1-s/3),null,0,1/6+s/3,-s/6]),sol:jh},{n:"Roof",parts:()=>[[jv(),null,0,0,0]],sol:jh},{n:"Pillar",parts:()=>[[Vt(.2,.2,1,14),null,0,.5,0],[ot(.54,.13,.54,.03,1),null,0,.065,0],[ot(.54,.13,.54,.03,1),null,0,.935,0]],sol:()=>[[0,0,0,.5,1,.5]]},{n:"Window",parts:()=>[[ot(1,.14,.24,.03,1),null,0,.07,0],[ot(1,.14,.24,.03,1),null,0,.93,0],[ot(.12,.8,.22,.03,1),null,-.44,.5,0],[ot(.12,.8,.22,.03,1),null,.44,.5,0],[Ne(.05,.74,.09),null,0,.5,0],[Ne(.78,.74,.04),12180708,0,.5,0]],sol:s=>[[0,0,0,s%2?.24:1,1,s%2?1:.24]]},{n:"Fence",parts:()=>[[ot(1,.1,.06,.02,1),null,0,.3,0],[ot(1,.1,.06,.02,1),null,0,.62,0],...[-.375,-.125,.125,.375].map(s=>[ot(.13,.86,.08,.03,1),null,s,.43,0])],sol:s=>[[0,0,0,s%2?.16:1,.95,s%2?1:.16]]},{n:"Lamp",parts:()=>[[Vt(.13,.17,.12,10),3817544,0,.06,0],[Vt(.035,.045,.62,8),3817544,0,.4,0],[Ze(.19,.13,10),null,0,.94,0]],sol:()=>[[0,0,0,.3,1,.3]],glow:!0},{n:"Tree",parts:()=>[[Vt(.08,.12,.5,7),8018494,0,.25,0],[new _i(.44,2),null,0,.8,0],[new _i(.28,2),null,.2,1.16,.05]],sol:()=>[[0,0,0,.35,1,.35]]},{n:"Flowers",parts:()=>[[ot(.92,.16,.92,.04,1),8018494,0,.08,0],...[...Array(9)].flatMap((s,t)=>{const e=-.28+t%3*.28,n=-.28+Math.floor(t/3)*.28,i=.2+t*7%4*.05;return[[Vt(.012,.014,i,4),5933626,e,.16+i/2,n],[oe(.085,7,5),t%4===3?16183266:null,e,.16+i,n]]})],sol:Yv},{n:"Table",parts:()=>[[ot(.98,.1,.98,.03,1),null,0,.7,0],...[[-.38,-.38],[.38,-.38],[-.38,.38],[.38,.38]].map(([s,t])=>[Ne(.09,.66,.09),null,s,.33,t])],sol:Ya(.75)},{n:"Chair",parts:()=>[[ot(.6,.1,.6,.03,1),null,0,.42,0],[ot(.6,.6,.09,.03,1),null,0,.74,-.26],...[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].map(([s,t])=>[Ne(.07,.4,.07),null,s,.2,t])],sol:()=>[[0,0,0,.6,.45,.6]]},{n:"Barrel",parts:()=>[[Vt(.36,.33,.44,16),null,0,.68,0],[Vt(.33,.36,.44,16),null,0,.24,0],[Ge(.355,.03,6,20),4869717,0,.3,0,[Math.PI/2,0,0]],[Ge(.355,.03,6,20),4869717,0,.64,0,[Math.PI/2,0,0]]],sol:()=>[[0,0,0,.7,.9,.7]]}];function wo(s,t){const e=s.filter(n=>n[1]===null===t).map(([n,i,r,o,a,l])=>{const c=n.index?n.toNonIndexed():n.clone();for(const p of Object.keys(c.attributes))p!=="position"&&p!=="normal"&&c.deleteAttribute(p);l&&c.rotateX(l[0]),c.translate(r,o,a);const h=new $t(i??16777215),u=c.attributes.position.count,d=new Float32Array(u*3);for(let p=0;p<u;p++){const g=.86+.14*Math.min(1,c.attributes.position.getY(p)*2);d.set([h.r*g,h.g*g,h.b*g],p*3)}return c.setAttribute("color",new Ce(d,3)),c});return e.length?Fs(e):null}const hr=(s,t,e)=>s+t*Ie+e*Ie*jn;function Jh(){const s=[],t=(o,a,l,c,h,u=0)=>s.push([o,a,l,{t:c,c:h,r:u}]);for(let o=0;o<9;o++)for(let a=0;a<7;a++){const l=o===0||a===0||o===8||a===6;for(let c=0;c<3;c++){if(!l)continue;const h=(o===0||o===8)&&(a===0||a===6),u=a===6&&o===4&&c<2,d=c===1&&!h&&(a===0||a===6?o%3===1&&o!==4:a%2===1&&a!==0);u||(d?t(11+o,c,11+a,5,0,o===0||o===8?1:0):t(11+o,c,11+a,0,h?3:1))}}for(let o=0;o<4;o++)for(let a=-1;a<=9;a++)if(o<3){if(t(11+a,3+o,11+o,3,5,2),t(11+a,3+o,17-o,3,5,0),a===0||a===8)for(let l=o+1;l<6-o;l++)t(11+a,3+o,11+l,0,1)}else t(11+a,6,14,1,5);for(let o=0;o<15;o++)o>5&&o<9||t(8+o,0,23,6,0);for(let o=9;o<23;o++)t(8,0,o,6,0,1),t(22,0,o,6,0,1);for(const o of[12,13,17,18])t(o,0,18,9,o%2?12:6);return t(14,0,19,7,6),t(16,0,19,7,6),t(10,0,20,8,7),t(20,0,20,8,7),t(13,0,13,10,3),t(13,0,14,11,3,2),t(17,0,13,12,3),s.filter(o=>o[0]>=0&&o[0]<Ie)}function Jv(s){const t=he,e=s.gfx(),n=new Wi,i={top:4884159,mid:13229541,bot:14674150,sun:[.55,.5,.5],sunCol:16770751,cloud:.7},r=new si(i);n.add(r.mesh),n.environment=Ir(s.renderer,i),n.fog=new Ji(13229541,70,300),n.add(new Is(14872310,8028256,.6)),Nr(n,[.5,.75,.55],16772296,3,e.shadows,28);const o=$i(n,29,20,8,9417564);o.position.y=-.03;const a=sn(55),l=[];for(let M=0;M<46;M++){const A=a(0,6.283),P=a(23.6,27.6);l.push({k:["oak","pine","blossom","bush"][M%4],x:Math.sin(A)*P,y:0,z:Math.cos(A)*P,s:a(.8,1.3)})}Mi(n,l,e.shadows);for(let M=0;M<10;M++){const A=a(0,6.28),P=a(50,130);n.add(zr(Math.sin(A)*P,a(-24,-8),Math.cos(A)*P,a(1.5,3),M+1))}for(let M=0;M<5;M++){const A=M*1.3+.4,P=$i(n,a(5,9),9,M+31);P.position.set(Math.sin(A)*a(60,90),a(-12,6),Math.cos(A)*a(60,90)),Mi(P,[...Array(6)].map((tt,nt)=>({k:nt%2?"pine":"oak",x:a(-4,4),y:0,z:a(-4,4),s:a(.9,1.4)})),!1)}const c=new av(Ie,Ie,16777215,16777215);c.material.transparent=!0,c.material.opacity=.2,c.position.y=.012,n.add(c);const h=lf("stone").clone();h.needsUpdate=!0;const u=new Ke({vertexColors:!0,roughness:.78}),d=new zn({color:16770222,toneMapped:!1}),p=ui.map(M=>{const A=M.parts(),P=ct=>{if(!ct)return null;const J=new yr(ct,u,lr);return J.count=0,J.castShadow=J.receiveShadow=e.shadows,J.frustumCulled=!1,n.add(J),J},tt=P(wo(A,!0)),nt=P(wo(A,!1));let gt=null;if(M.glow){const ct=oe(.13,12,9).clone();ct.translate(0,.8,0),gt=new yr(ct,d,lr),gt.count=0,gt.frustumCulled=!1,n.add(gt)}return{a:tt,b:nt,l:gt}}),g=new Map,v=M=>M-Ie/2+.5,m=new fe,f=new $t,_=(M,A,P)=>g.get(hr(M,A,P));let x=!0;function b(){x=!1;const M=ui.map(()=>0);g.forEach((A,P)=>{const tt=P%Ie,nt=Math.floor(P/Ie)%jn,gt=Math.floor(P/(Ie*jn)),ct=p[A.t],J=M[A.t]++;m.makeRotationY(A.r*Math.PI/2).setPosition(v(tt),nt,v(gt)),ct.a&&(ct.a.setMatrixAt(J,m),ct.a.setColorAt(J,f.setHex(cr[A.c]))),ct.b?.setMatrixAt(J,m),ct.b?.setColorAt(J,f.setHex(16777215)),ct.l?.setMatrixAt(J,m)}),p.forEach((A,P)=>{for(const tt of[A.a,A.b,A.l])tt&&(tt.count=M[P],tt.instanceMatrix.needsUpdate=!0,tt.instanceColor&&(tt.instanceColor.needsUpdate=!0))}),vt("cn").textContent=`${g.size} pieces`}const L=[],T=[],C=M=>{M.length&&(M.forEach(([A,,P])=>P?g.set(A,P):g.delete(A)),L.push(M),L.length>200&&L.shift(),T.length=0,x=!0,O=!1)},I=(M,A,P)=>{const tt=M.pop();tt&&(tt.forEach(([nt,gt,ct])=>{const J=P?gt:ct;J?g.set(nt,J):g.delete(nt)}),A.push(tt),x=!0,O=!1,vn.erase())};let y="place",w=0,X=1,F=0,K=0,U=!1,O=!0,q=0;const mt=()=>JSON.stringify([...g].map(([M,A])=>[M,A.t,A.c,A.r])),ft=M=>{if(g.clear(),L.length=T.length=0,M)try{for(const[A,P,tt,nt]of JSON.parse(M))A>=0&&A<Ie*Ie*jn&&ui[P]&&cr[tt]!==void 0&&g.size<lr&&g.set(A,{t:P,c:tt,r:nt&3})}catch{s.toast("That save could not be read")}x=!0,O=!0},_t=()=>{t.builds[K]=mt(),je(),O=!0,g.size>=25&&Vi("Builder")},ht=document.createElement("div");ht.className="layer",ht.style.pointerEvents="none",ht.innerHTML=`<style>.bt{position:absolute;top:10px;left:10px;right:10px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;pointer-events:none}.bt>div{pointer-events:auto;display:flex;gap:5px;padding:6px;align-items:center;border-radius:15px}.bt button{padding:9px 13px;border-radius:10px;background:transparent;font-weight:700;font-size:13.5px;display:flex;gap:7px;align-items:center}.bt button:hover{background:rgba(95,150,255,.24)}.bt button.on{background:linear-gradient(135deg,var(--blue),var(--violet))}.bb{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);max-width:97vw;padding:9px;pointer-events:auto}.bp{display:flex;gap:5px;overflow-x:auto;padding-bottom:7px;scrollbar-width:thin}.bp button{flex:0 0 auto;width:68px;padding:4px 2px 6px;border-radius:12px;background:rgba(255,255,255,.07);border:2px solid transparent;font-size:11.5px;font-weight:700}.bp button.on{border-color:var(--cyan);background:rgba(95,232,255,.16)}.bp img{width:46px;height:46px;display:block;margin:0 auto}.bc{display:flex;gap:5px;overflow-x:auto;padding:3px 2px}.bc i{flex:0 0 auto;width:27px;height:27px;border-radius:8px;border:2px solid rgba(255,255,255,.25);cursor:pointer}.bc i.on{border-color:#fff;box-shadow:0 0 0 2px var(--blue)}.wk .bb,.wk .ed1{display:none!important}@media(max-width:760px){.bt button span{display:none}.bt button{padding:9px}.bp button{width:58px}.bp img{width:38px;height:38px}}</style>
  <div class="bt"><div class="glass ed1"><button data-t="place">${_e("cube",18)}<span>Place</span></button><button data-t="erase">${_e("erase",18)}<span>Erase</span></button><button data-t="paint">${_e("paint",18)}<span>Paint</span></button><button id="ro">${_e("rotate",18)}<span>Rotate</span></button><button id="ud" aria-label="Undo">${_e("undo",18)}</button><button id="rd" aria-label="Redo">${_e("redo",18)}</button></div><div class="glass"><span id="cn" style="font-size:13px;opacity:.8;padding:0 6px"></span><button class="ed1" id="sl">${_e("save",18)}<span>Saves</span></button><button id="wk">${_e("walk",18)}<span id="wt">Walk inside</span></button><button id="om">${_e("home",18)}<span>Hub</span></button></div></div><div class="glass bb"><div class="bp" id="bp"></div><div class="bc" id="bc"></div></div><div id="dl"></div>`,s.ui.appendChild(ht);const vt=M=>ht.querySelector("#"+M),Tt=(()=>{const M=document.createElement("canvas");M.width=M.height=92;const A=new Al({canvas:M,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),P=new Wi,tt=new cn(30,1,.1,20);tt.position.set(1.9,1.8,2.5),tt.lookAt(0,.48,0),P.add(new Is(16777215,10132112,2));const nt=new qu(16777215,2.4);nt.position.set(2,4,3),P.add(nt);const gt=ui.map((ct,J)=>{const Y=new ye,it=ct.parts();for(const At of[!0,!1]){const It=wo(it,At);It&&Y.add(new re(It,new Ke({vertexColors:!0,color:At?cr[[1,1,2,5,0,0,0,6,7,12,3,3,3][J]]:16777215})))}if(ct.glow){const At=new re(oe(.13,12,9),new zn({color:16770222}));At.position.y=.8,Y.add(At)}return J===8&&Y.scale.setScalar(.8),P.add(Y),A.render(P,tt),P.remove(Y),M.toDataURL()});return A.dispose(),A.forceContextLoss(),gt})(),at=()=>{ht.querySelectorAll("[data-t]").forEach(M=>M.classList.toggle("on",M.dataset.t===y)),ht.querySelectorAll(".bp button").forEach((M,A)=>M.classList.toggle("on",A===w&&y==="place")),ht.querySelectorAll(".bc i").forEach((M,A)=>M.classList.toggle("on",A===X))};vt("bp").innerHTML=ui.map((M,A)=>`<button data-p="${A}"><img src="${Tt[A]}" alt="">${M.n}</button>`).join(""),vt("bc").innerHTML=cr.map(M=>`<i style="background:#${M.toString(16).padStart(6,"0")}"></i>`).join(""),ht.querySelectorAll("[data-t]").forEach(M=>M.onclick=()=>{y=M.dataset.t,at(),ge.click()}),ht.querySelectorAll("[data-p]").forEach(M=>M.onclick=()=>{w=+M.dataset.p,y="place",at(),ge.click()}),ht.querySelectorAll(".bc i").forEach((M,A)=>M.onclick=()=>{X=A,at()}),vt("ro").onclick=()=>{F=F+1&3,ge.click()},vt("ud").onclick=()=>I(L,T,!0),vt("rd").onclick=()=>I(T,L,!1),vt("om").onclick=()=>{O||_t(),s.go("hub")},at();function St(){const M=vt("dl");M.innerHTML='<div class="layer result" style="pointer-events:auto"><div class="glass"><h2 style="font-size:21px;margin-bottom:14px">Your builds</h2><div id="ls"></div><div class="rb" style="margin-top:14px"><button class="btn ghost" id="em">Clear island</button><button class="btn ghost" id="ct">Load cottage</button><button class="btn" id="cx">Close</button></div><p style="margin-top:12px;font-size:12.5px">Builds are saved in this browser. Sharing builds with other players will come only together with a review step.</p></div></div>';const A=M.querySelector("#ls");for(let P=0;P<3;P++){const tt=t.builds[P],nt=tt?JSON.parse(tt).length:0,gt=document.createElement("div");gt.style.cssText="display:flex;gap:7px;align-items:center;margin-bottom:8px;text-align:left",gt.innerHTML=`<b style="flex:1">Slot ${P+1}<br><span style="font-weight:500;font-size:13px;opacity:.75">${tt?nt+" pieces":"Empty"}${P===K?", open now":""}</span></b><button class="btn ghost sm">Save here</button><button class="btn sm" ${tt?"":"disabled"}>Open</button>`;const[ct,J]=gt.querySelectorAll("button");ct.onclick=()=>{K=P,_t(),s.toast("Saved to slot "+(P+1)),ge.check(),St()},J.onclick=()=>{K=P,ft(t.builds[P]),M.innerHTML=""},A.appendChild(gt)}M.querySelector("#cx").onclick=()=>{M.innerHTML=""},M.querySelector("#em").onclick=()=>{C([...g].map(([P,tt])=>[P,tt,void 0])),M.innerHTML="",s.toast("Island cleared. Undo brings it back.")},M.querySelector("#ct").onclick=()=>{const P=new Map;g.forEach((tt,nt)=>P.set(nt,[nt,tt,void 0])),Jh().forEach(([tt,nt,gt,ct])=>{const J=hr(tt,nt,gt);P.set(J,[J,g.get(J),ct])}),C([...P.values()]),M.innerHTML=""}}vt("sl").onclick=St;const Rt=new ov,zt=new Ct(9,9);let Ot=!1;function Wt(){Rt.setFromCamera(zt,xt.cam);const M=Rt.ray.origin,A=Rt.ray.direction;let P=null;for(let tt=0;tt<90;tt+=.04){const nt=Math.floor(M.x+A.x*tt+Ie/2),gt=M.y+A.y*tt,ct=Math.floor(gt),J=Math.floor(M.z+A.z*tt+Ie/2);if(gt<0)return nt<0||J<0||nt>=Ie||J>=Ie?null:{c:[nt,0,J],p:P&&P[1]===0&&!_(...P)&&Math.abs(P[0]-nt)+Math.abs(P[2]-J)<2?P:[nt,0,J],g:!0};if(nt<0||J<0||ct<0||nt>=Ie||J>=Ie||ct>=jn)continue;const Y=_(nt,ct,J);if(Y&&(ui[Y.t].sol(Y.r).some(it=>{const At=M.x+A.x*tt-v(nt),It=gt-ct,Mt=M.z+A.z*tt-v(J);return Math.abs(At-it[0])<it[3]/2+.03&&It<it[1]+it[4]+.03&&It>=it[1]-.03&&Math.abs(Mt-it[2])<it[5]/2+.03})||Y.t===9&&gt-ct<.45))return{c:[nt,ct,J],p:P??[nt,ct+1,J],g:!1};P=[nt,ct,J]}return null}const Yt=new re(new On(1,1,1),new zn({transparent:!0,opacity:.55,depthWrite:!1}));Yt.visible=!1,n.add(Yt);let Xt=-1;const Nt=new zu(new N1(new On(1.03,1.03,1.03)),new Rl({color:16777215}));Nt.visible=!1,n.add(Nt);const N=()=>{const M=Wt();if(M){if(y==="place"){const[A,P,tt]=M.p;if(A<0||tt<0||P<0||A>=Ie||P>=jn||tt>=Ie||_(A,P,tt))return;if(g.size>=lr){s.toast("This island is full ("+lr+" pieces)");return}C([[hr(A,P,tt),void 0,{t:w,c:X,r:F}]]),t.missions.blocks++,vn.place()}else if(!M.g){const A=hr(...M.c),P=g.get(A);y==="erase"?(C([[A,P,void 0]]),vn.erase()):P.c!==X&&(C([[A,P,{...P,c:X}]]),ge.click())}}},Et=s.renderer.domElement;let lt=null;const pt=M=>{lt={x:M.clientX,y:M.clientY,t:performance.now()}},dt=M=>{zt.set(M.clientX/innerWidth*2-1,-(M.clientY/innerHeight)*2+1)},Ht=M=>{M.pointerType!=="touch"&&(dt(M),Ot=M.target===Et)},Ft=M=>{!U&&lt&&M.target===Et&&Math.hypot(M.clientX-lt.x,M.clientY-lt.y)<8&&performance.now()-lt.t<420&&(dt(M),N()),lt=null},R=M=>{U||M.target instanceof HTMLInputElement||(M.code==="KeyR"&&(F=F+1&3),M.code==="KeyZ"&&I(L,T,!0),M.code==="KeyY"&&I(T,L,!1),M.code==="Digit1"&&(y="place",at()),M.code==="Digit2"&&(y="erase",at()),M.code==="Digit3"&&(y="paint",at()))};Et.addEventListener("pointerdown",pt),addEventListener("pointermove",Ht),addEventListener("pointerup",Ft),addEventListener("keydown",R);const E=new vi(t.avatar,t.display);n.add(E.root),E.root.visible=!1;const j=new ea(E),xt=new na(55),wt=new z(0,1.5,0);let k=[];xt.yaw=.6,xt.pitch=.55,xt.dist=22;const $=M=>{if(U=M,s.input.noJump=!M,ht.classList.toggle("wk",M),vt("wt").textContent=M?"Back to building":"Walk inside",c.visible=!M,E.root.visible=M,M){k=[],g.forEach((P,tt)=>{const nt=v(tt%Ie),gt=Math.floor(tt/Ie)%jn,ct=v(Math.floor(tt/(Ie*jn)));ui[P.t].sol(P.r).forEach(J=>k.push(Ss(nt+J[0],gt+J[1],ct+J[2],J[3],J[4],J[5])))});let A=13;for(;A<22&&k.some(P=>Math.abs((P.min.x+P.max.x)/2)<1&&Math.abs((P.min.z+P.max.z)/2-A)<1);A++);j.teleport(new z(-.5,.1,A)),j.face=Math.PI,xt.yaw=0,xt.pitch=.25,xt.dist=5.5}else wt.set(0,1.5,0),xt.pitch=.55,xt.dist=22,xt.yaw=.6;xt.snap(),ge.click()};vt("wk").onclick=()=>$(!U),s.input.noJump=!0;const Q=t.builds.findIndex(M=>M);Q>=0?(K=Q,ft(t.builds[Q])):(Jh().forEach(([M,A,P,tt])=>g.set(hr(M,A,P),tt)),x=!0,s.toast("Here is a starter cottage. Change it, or clear it from Saves."));function st(M){q+=M,Or(q),r.u.uT.value=q,x&&b();const A=s.input.axis();if(s.input.takeUse(),U){j.step(M,A.x,A.z,xt.yaw,s.input.takeJump(),k,(ct,J)=>Math.hypot(ct,J)<29?0:null),j.pos.y<-15&&(j.teleport(new z(0,.3,15)),xt.snap(),ge.fall()),xt.update(M,s.input,j.pos.x,j.pos.y+1.35,j.pos.z,k,2.5,12),E.body.visible=!xt.near,Yt.visible=Nt.visible=!1;return}s.input.takeJump();const P=M*(6+xt.dist*.5),tt=Math.cos(xt.yaw),nt=Math.sin(xt.yaw);wt.x=Math.max(-16,Math.min(16,wt.x+(tt*A.x+nt*A.z)*P)),wt.z=Math.max(-16,Math.min(16,wt.z+(-nt*A.x+tt*A.z)*P)),xt.update(M,s.input,wt.x,wt.y,wt.z,[],6,42),xt.pitch=Math.max(.05,xt.pitch);const gt=Ot&&!lt?Wt():null;if(Yt.visible=Nt.visible=!1,gt)if(y==="place"){const[ct,J,Y]=gt.p;if(J<jn&&!_(ct,J,Y)){if(Xt!==w){Xt=w;const it=wo(ui[w].parts().map(At=>[At[0],null,At[2],At[3],At[4],At[5]]),!0);Yt.geometry.dispose(),Yt.geometry=it}Yt.material.color.setHex(cr[X]),Yt.visible=!0,Yt.position.set(v(ct),J,v(Y)),Yt.rotation.y=F*Math.PI/2,Nt.visible=!0,Nt.position.set(v(ct),J+.5,v(Y)),Nt.material.color.setHex(16777215)}}else gt.g||(Nt.visible=!0,Nt.position.set(v(gt.c[0]),gt.c[1]+.5,v(gt.c[2])),Nt.material.color.setHex(y==="erase"?16738906:16767370))}return{scene:n,camera:xt.cam,avatar:E,update:st,dbg:{cells:g,player:j,setWalk:$,rig:xt,pick:Wt,ptr:zt,get solids(){return k}},exit(){O||_t(),Et.removeEventListener("pointerdown",pt),removeEventListener("pointermove",Ht),removeEventListener("pointerup",Ft),removeEventListener("keydown",R),p.forEach(M=>[M.a,M.b,M.l].forEach(A=>A?.dispose())),ht.remove()}}}const mf=document.getElementById("cv"),xi=document.getElementById("ui"),qo=new URLSearchParams(location.search),Un=new Al({canvas:mf,antialias:!0,powerPreference:"high-performance"});Un.toneMapping=yl;Un.toneMappingExposure=.92;Un.shadowMap.type=tu;let zi=1;const As=()=>{const s=Be.gfx;return{shadows:s!=="low",pr:Math.min(devicePixelRatio,s==="low"?1:s==="medium"?1.5:2)*zi,grass:s==="low"?0:s==="medium"?7e3:18e3,bloom:s==="high"}};let Zn=null;function Bs(){Un.setPixelRatio(As().pr),Un.setSize(innerWidth,innerHeight,!1),Zn?.setPixelRatio(As().pr),Zn?.setSize(innerWidth,innerHeight)}addEventListener("resize",Bs);Bs();const Zh=location.hostname,gl=qo.get("ws")&&/^(localhost|127\.0\.0\.1)$/.test(Zh)?qo.get("ws"):/^(localhost|127\.0\.0\.1)$/.test(Zh)?"":(location.protocol==="https:"?"wss://":"ws://")+location.host+"/api/mvx/",$l=new xv(mf,xi),ws=new Pv(gl);let Ye=null,vl=performance.now(),Eo=!1,Kh=0;function Zv(s){xi.querySelectorAll(".toast").forEach(e=>e.remove());const t=document.createElement("div");t.className="toast",t.setAttribute("role","status"),t.textContent=s,xi.appendChild(t),clearTimeout(Kh),Kh=window.setTimeout(()=>t.remove(),3e3)}const ur={renderer:Un,input:$l,ui:xi,net:ws,toast:Zv,gfx:As,go(s,t){gf(s,t)}},Kv={hub:"MIVOXERA Hub",obby:"Skybound Obby",city:"Nova City",build:"Buildverse"};function Qv(s){s.traverse(t=>{const e=t;(e.isMesh||t.isPoints)&&(e.geometry?.dispose(),t.isInstancedMesh&&t.dispose())}),s.environment?.dispose(),s.children.filter(t=>t.isDirectionalLight).forEach(t=>t.shadow.map?.dispose())}async function gf(s,t){if(Eo)return;Eo=!0;const e=document.createElement("div");e.className="layer",e.style.cssText="background:#101a48;z-index:80;display:grid;place-items:center;font-weight:800;font-size:22px;opacity:0;transition:opacity .25s",e.innerHTML=`<div style="text-align:center">${Kv[s]}<div style="width:190px;height:6px;border-radius:5px;background:rgba(255,255,255,.16);margin:16px auto 0;overflow:hidden"><i style="display:block;height:100%;width:40%;border-radius:5px;background:linear-gradient(90deg,#2f7bff,#5fe8ff);animation:ldm 1s linear infinite"></i></div></div><style>@keyframes ldm{from{transform:translateX(-100%)}to{transform:translateX(260%)}}</style>`,xi.appendChild(e),e.offsetWidth,e.style.opacity="1",await new Promise(n=>setTimeout(n,280));try{const n=Ye;Ye=null,n?.exit(),ws.on={},$l.noJump=!1,n&&Qv(n.scene),Bs(),Un.shadowMap.enabled=As().shadows,si.hdr=As().bloom,Ye=s==="hub"?Bv(ur):s==="city"?Xv(ur):s==="build"?Jv(ur):Wv(ur,t||"easy"),Zn=null,As().bloom&&(Zn=new dv(Un,new wn(innerWidth,innerHeight,{type:Nn,samples:4})),Zn.addPass(new pv(Ye.scene,Ye.camera)),Zn.addPass(new Ns(new Ct(innerWidth/2,innerHeight/2),.28,.6,.95)),Zn.addPass(new vv),Bs()),Ye.room?ws.enter(Ye.room,Ye.scene):ws.leave(),Ye.update(.016),Mv(s==="hub"?"hub":s),window.__mvx={ctx:ur,net:ws,get world(){return Ye},S:yv,renderer:Un}}catch(n){console.error(n),e.innerHTML='<div style="text-align:center;padding:20px">This world could not be opened on your device.<br><button class="btn" style="margin-top:16px" onclick="location.reload()">Reload</button></div>',Eo=!1;return}vl=performance.now(),e.style.opacity="0",setTimeout(()=>e.remove(),320),Eo=!1,Po=0,xl=0,vf=performance.now()}addEventListener("mvx-avatar",()=>{Ye?.avatar?.setCfg(he.avatar)});let Po=0,xl=0,vf=0;function xf(){if(requestAnimationFrame(xf),document.hidden)return;const s=performance.now(),t=(s-vl)/1e3,e=Math.min(.1,t);if(vl=s,!!Ye&&(Ye.update(e),$l.frame(),ws.tick(e,Ye.self?Ye.self():null),Ye&&(Zn?Zn.render(e):Un.render(Ye.scene,Ye.camera)),s-vf>3e3&&t<.5&&(Po+=t,++xl===90))){const n=90/Po;n<33&&zi>.55?(zi=Math.max(.55,zi-.15),Bs()):n>57&&zi<1&&(zi=Math.min(1,zi+.08),Bs()),Po=xl=0}}async function tx(){qo.has("nointro")||await Dv(xi);const s=Uv(xi,Un),t=n=>new Promise(i=>setTimeout(i,qo.has("fast")?30:n));s.step("Starting engine",12,"checking"),await t(300),s.step("Loading your profile",30),rf(),await t(250),s.step("Checking the game server",48);let e="solo mode";if(gl)try{const n=new AbortController,i=setTimeout(()=>n.abort(),3500),r=await fetch(gl.replace(/^ws/,"http").replace(/^http:\/\/localhost/,"http://localhost"),{signal:n.signal});clearTimeout(i),r.ok&&(await r.json()).ok&&(e="online")}catch{}s.step("Checking the game server",66,e),await t(250),s.step("Preparing worlds",84),await Promise.all(["obby","city","build"].map(n=>new Promise(i=>{const r=new Image;r.onload=r.onerror=()=>i(),r.src=`./thumbs/${n}.jpg`}))),s.step("Ready",100),await s.done(),he||await Iv(xi),je(),s.stop(),await gf("hub"),requestAnimationFrame(xf)}tx();
