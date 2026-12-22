(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _o="160",wc=0,Ho=1,bc=2,wl=1,bl=2,Cn=3,qn=0,Xe=1,_n=2,Hn=0,Ci=1,Vo=2,Wo=3,Xo=4,Tc=5,ei=100,Ac=101,Rc=102,qo=103,Yo=104,Cc=200,Lc=201,Pc=202,Dc=203,io=204,so=205,Uc=206,Ic=207,Nc=208,Fc=209,Oc=210,zc=211,Bc=212,kc=213,Gc=214,Hc=0,Vc=1,Wc=2,Ws=3,Xc=4,qc=5,Yc=6,$c=7,Tl=0,Kc=1,jc=2,Vn=0,Jc=1,Zc=2,Qc=3,Al=4,th=5,eh=6,Rl=300,Pi=301,Di=302,ro=303,oo=304,er=306,Xs=1e3,fn=1001,ao=1002,We=1003,$o=1004,vr=1005,an=1006,nh=1007,ts=1008,Wn=1009,ih=1010,sh=1011,xo=1012,Cl=1013,kn=1014,Gn=1015,es=1016,Ll=1017,Pl=1018,ri=1020,rh=1021,pn=1023,oh=1024,ah=1025,oi=1026,Ui=1027,lh=1028,Dl=1029,ch=1030,Ul=1031,Il=1033,_r=33776,xr=33777,Mr=33778,yr=33779,Ko=35840,jo=35841,Jo=35842,Zo=35843,Nl=36196,Qo=37492,ta=37496,ea=37808,na=37809,ia=37810,sa=37811,ra=37812,oa=37813,aa=37814,la=37815,ca=37816,ha=37817,ua=37818,da=37819,fa=37820,pa=37821,Sr=36492,ma=36494,ga=36495,hh=36283,va=36284,_a=36285,xa=36286,Fl=3e3,ai=3001,uh=3200,dh=3201,Ol=0,fh=1,ln="",we="srgb",Dn="srgb-linear",Mo="display-p3",nr="display-p3-linear",qs="linear",ve="srgb",Ys="rec709",$s="p3",hi=7680,Ma=519,ph=512,mh=513,gh=514,zl=515,vh=516,_h=517,xh=518,Mh=519,ya=35044,Sa="300 es",lo=1035,Ln=2e3,Ks=2001;class Fi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Er=Math.PI/180,js=180/Math.PI;function rs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function yh(i,t){return(i%t+t)%t}function wr(i,t,e){return(1-e)*i+e*t}function Ea(i){return(i&i-1)===0&&i!==0}function co(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Dt{constructor(t=0,e=0){Dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class te{constructor(t,e,n,s,r,a,o,l,c){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],v=s[0],p=s[3],f=s[6],y=s[1],_=s[4],T=s[7],D=s[2],A=s[5],R=s[8];return r[0]=a*v+o*y+l*D,r[3]=a*p+o*_+l*A,r[6]=a*f+o*T+l*R,r[1]=c*v+h*y+u*D,r[4]=c*p+h*_+u*A,r[7]=c*f+h*T+u*R,r[2]=d*v+m*y+g*D,r[5]=d*p+m*_+g*A,r[8]=d*f+m*T+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,g=e*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(br.makeScale(t,e)),this}rotate(t){return this.premultiply(br.makeRotation(-t)),this}translate(t,e){return this.premultiply(br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const br=new te;function Bl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){const i=ns("canvas");return i.style.display="block",i}const wa={};function Ji(i){i in wa||(wa[i]=!0,console.warn(i))}const ba=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ta=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),cs={[Dn]:{transfer:qs,primaries:Ys,toReference:i=>i,fromReference:i=>i},[we]:{transfer:ve,primaries:Ys,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[nr]:{transfer:qs,primaries:$s,toReference:i=>i.applyMatrix3(Ta),fromReference:i=>i.applyMatrix3(ba)},[Mo]:{transfer:ve,primaries:$s,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ta),fromReference:i=>i.applyMatrix3(ba).convertLinearToSRGB()}},Eh=new Set([Dn,nr]),he={enabled:!0,_workingColorSpace:Dn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Eh.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=cs[t].toReference,s=cs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return cs[i].primaries},getTransfer:function(i){return i===ln?qs:cs[i].transfer}};function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ui;class kl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ui===void 0&&(ui=ns("canvas")),ui.width=t.width,ui.height=t.height;const n=ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ns("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wh=0;class Gl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=rs(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ar(s[a].image)):r.push(Ar(s[a]))}else r=Ar(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ar(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bh=0;class qe extends Fi{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=fn,s=fn,r=an,a=ts,o=pn,l=Wn,c=qe.DEFAULT_ANISOTROPY,h=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=rs(),this.name="",this.source=new Gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ji("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ai?we:ln),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ji("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===we?ai:Fl}set encoding(t){Ji("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ai?we:ln}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Rl;qe.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],v=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,T=(m+1)/2,D=(f+1)/2,A=(h+d)/4,R=(u+v)/4,k=(g+p)/4;return _>T&&_>D?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=R/n):T>D?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=A/s,r=k/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=k/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+m+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Th extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:1};n.encoding!==void 0&&(Ji("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ai?we:ln),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Gl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends Th{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Hl extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ah extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class os{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==m||h!==g){let p=1-o;const f=l*d+c*m+h*g+u*v,y=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const D=Math.sqrt(_),A=Math.atan2(D,f*y);p=Math.sin(p*A)/D,o=Math.sin(o*A)/D}const T=o*y;if(l=l*p+d*T,c=c*p+m*T,h=h*p+g*T,u=u*p+v*T,p===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*m-c*d,t[e+1]=l*g+h*d+c*u-o*m,t[e+2]=c*g+h*m+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){const m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){const m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Aa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Aa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rr.copy(this).projectOnVector(t),this.sub(Rr)}reflect(t){return this.sub(Rr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rr=new P,Aa=new os;class Oi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hs.copy(n.boundingBox)),hs.applyMatrix4(t.matrixWorld),this.union(hs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),us.subVectors(this.max,Wi),di.subVectors(t.a,Wi),fi.subVectors(t.b,Wi),pi.subVectors(t.c,Wi),In.subVectors(fi,di),Nn.subVectors(pi,fi),Kn.subVectors(di,pi);let e=[0,-In.z,In.y,0,-Nn.z,Nn.y,0,-Kn.z,Kn.y,In.z,0,-In.x,Nn.z,0,-Nn.x,Kn.z,0,-Kn.x,-In.y,In.x,0,-Nn.y,Nn.x,0,-Kn.y,Kn.x,0];return!Cr(e,di,fi,pi,us)||(e=[1,0,0,0,1,0,0,0,1],!Cr(e,di,fi,pi,us))?!1:(ds.crossVectors(In,Nn),e=[ds.x,ds.y,ds.z],Cr(e,di,fi,pi,us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const En=[new P,new P,new P,new P,new P,new P,new P,new P],cn=new P,hs=new Oi,di=new P,fi=new P,pi=new P,In=new P,Nn=new P,Kn=new P,Wi=new P,us=new P,ds=new P,jn=new P;function Cr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){jn.fromArray(i,r);const o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Rh=new Oi,Xi=new P,Lr=new P;class ir{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Rh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);const e=Xi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(Lr)),this.expandByPoint(Xi.copy(t.center).sub(Lr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new P,Pr=new P,fs=new P,Fn=new P,Dr=new P,ps=new P,Ur=new P;class yo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pr.copy(t).add(e).multiplyScalar(.5),fs.copy(e).sub(t).normalize(),Fn.copy(this.origin).sub(Pr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(fs),o=Fn.dot(this.direction),l=-Fn.dot(fs),c=Fn.lengthSq(),h=Math.abs(1-a*a);let u,d,m,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pr).addScaledVector(fs,d),m}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){Dr.subVectors(e,t),ps.subVectors(n,t),Ur.crossVectors(Dr,ps);let a=this.direction.dot(Ur),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fn.subVectors(this.origin,t);const l=o*this.direction.dot(ps.crossVectors(Fn,ps));if(l<0)return null;const c=o*this.direction.dot(Dr.cross(Fn));if(c<0||l+c>a)return null;const h=-o*Fn.dot(Ur);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class be{constructor(t,e,n,s,r,a,o,l,c,h,u,d,m,g,v,p){be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,m,g,v,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,m,g,v,p){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new be().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/mi.setFromMatrixColumn(t,0).length(),r=1/mi.setFromMatrixColumn(t,1).length(),a=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,m=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,m=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,m=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,m=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ch,t,Lh)}lookAt(t,e,n){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),On.crossVectors(n,Ze),On.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),On.crossVectors(n,Ze)),On.normalize(),ms.crossVectors(Ze,On),s[0]=On.x,s[4]=ms.x,s[8]=Ze.x,s[1]=On.y,s[5]=ms.y,s[9]=Ze.y,s[2]=On.z,s[6]=ms.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],v=n[6],p=n[10],f=n[14],y=n[3],_=n[7],T=n[11],D=n[15],A=s[0],R=s[4],k=s[8],x=s[12],w=s[1],F=s[5],z=s[9],Y=s[13],U=s[2],H=s[6],J=s[10],it=s[14],j=s[3],tt=s[7],ot=s[11],ht=s[15];return r[0]=a*A+o*w+l*U+c*j,r[4]=a*R+o*F+l*H+c*tt,r[8]=a*k+o*z+l*J+c*ot,r[12]=a*x+o*Y+l*it+c*ht,r[1]=h*A+u*w+d*U+m*j,r[5]=h*R+u*F+d*H+m*tt,r[9]=h*k+u*z+d*J+m*ot,r[13]=h*x+u*Y+d*it+m*ht,r[2]=g*A+v*w+p*U+f*j,r[6]=g*R+v*F+p*H+f*tt,r[10]=g*k+v*z+p*J+f*ot,r[14]=g*x+v*Y+p*it+f*ht,r[3]=y*A+_*w+T*U+D*j,r[7]=y*R+_*F+T*H+D*tt,r[11]=y*k+_*z+T*J+D*ot,r[15]=y*x+_*Y+T*it+D*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],v=t[7],p=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*m-n*l*m)+v*(+e*l*m-e*c*d+r*a*d-s*a*m+s*c*h-r*l*h)+p*(+e*c*u-e*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],v=t[13],p=t[14],f=t[15],y=u*p*c-v*d*c+v*l*m-o*p*m-u*l*f+o*d*f,_=g*d*c-h*p*c-g*l*m+a*p*m+h*l*f-a*d*f,T=h*v*c-g*u*c+g*o*m-a*v*m-h*o*f+a*u*f,D=g*u*l-h*v*l-g*o*d+a*v*d+h*o*p-a*u*p,A=e*y+n*_+s*T+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=y*R,t[1]=(v*d*r-u*p*r-v*s*m+n*p*m+u*s*f-n*d*f)*R,t[2]=(o*p*r-v*l*r+v*s*c-n*p*c-o*s*f+n*l*f)*R,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*m-n*l*m)*R,t[4]=_*R,t[5]=(h*p*r-g*d*r+g*s*m-e*p*m-h*s*f+e*d*f)*R,t[6]=(g*l*r-a*p*r-g*s*c+e*p*c+a*s*f-e*l*f)*R,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*m+e*l*m)*R,t[8]=T*R,t[9]=(g*u*r-h*v*r-g*n*m+e*v*m+h*n*f-e*u*f)*R,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*f+e*o*f)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*m-e*o*m)*R,t[12]=D*R,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*p+e*u*p)*R,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*p-e*o*p)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,g=r*u,v=a*h,p=a*u,f=o*u,y=l*c,_=l*h,T=l*u,D=n.x,A=n.y,R=n.z;return s[0]=(1-(v+f))*D,s[1]=(m+T)*D,s[2]=(g-_)*D,s[3]=0,s[4]=(m-T)*A,s[5]=(1-(d+f))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(g+_)*R,s[9]=(p-y)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=mi.set(s[0],s[1],s[2]).length();const a=mi.set(s[4],s[5],s[6]).length(),o=mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);const c=1/r,h=1/a,u=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ln){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let m,g;if(o===Ln)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ks)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,m=(n+s)*h;let g,v;if(o===Ln)g=(a+r)*u,v=-2*u;else if(o===Ks)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const mi=new P,hn=new be,Ch=new P(0,0,0),Lh=new P(1,1,1),On=new P,ms=new P,Ze=new P,Ra=new be,Ca=new os;class sr{constructor(t=0,e=0,n=0,s=sr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ra.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ra,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ca.setFromEuler(this),this.setFromQuaternion(Ca,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sr.DEFAULT_ORDER="XYZ";class So{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ph=0;const La=new P,gi=new os,bn=new be,gs=new P,qi=new P,Dh=new P,Uh=new os,Pa=new P(1,0,0),Da=new P(0,1,0),Ua=new P(0,0,1),Ih={type:"added"},Nh={type:"removed"};class Ae extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new P,e=new sr,n=new os,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new te}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(Pa,t)}rotateY(t){return this.rotateOnAxis(Da,t)}rotateZ(t){return this.rotateOnAxis(Ua,t)}translateOnAxis(t,e){return La.copy(t).applyQuaternion(this.quaternion),this.position.add(La.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pa,t)}translateY(t){return this.translateOnAxis(Da,t)}translateZ(t){return this.translateOnAxis(Ua,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gs.copy(t):gs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(qi,gs,this.up):bn.lookAt(gs,qi,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),gi.setFromRotationMatrix(bn),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Ih)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nh)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,t,Dh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,Uh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ae.DEFAULT_UP=new P(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new P,Tn=new P,Ir=new P,An=new P,vi=new P,_i=new P,Ia=new P,Nr=new P,Fr=new P,Or=new P;let vs=!1;class dn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Tn.subVectors(n,e),Ir.subVectors(t,e);const a=un.dot(un),o=un.dot(Tn),l=un.dot(Ir),c=Tn.dot(Tn),h=Tn.dot(Ir),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getUV(t,e,n,s,r,a,o,l){return vs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),vs=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Tn.subVectors(t,e),un.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),un.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return vs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),vs=!0),dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;vi.subVectors(s,n),_i.subVectors(r,n),Nr.subVectors(t,n);const l=vi.dot(Nr),c=_i.dot(Nr);if(l<=0&&c<=0)return e.copy(n);Fr.subVectors(t,s);const h=vi.dot(Fr),u=_i.dot(Fr);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(vi,a);Or.subVectors(t,r);const m=vi.dot(Or),g=_i.dot(Or);if(g>=0&&m<=g)return e.copy(r);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(_i,o);const p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Ia.subVectors(r,s),o=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Ia,o);const f=1/(p+v+d);return a=v*f,o=d*f,e.copy(n).addScaledVector(vi,a).addScaledVector(_i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},_s={h:0,s:0,l:0};function zr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=yh(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zr(a,r,t+1/3),this.g=zr(a,r,t),this.b=zr(a,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=we){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=Vl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return he.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Ue(Fe.r*255,0,255))*65536+Math.round(Ue(Fe.g*255,0,255))*256+Math.round(Ue(Fe.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=we){he.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(_s);const n=wr(zn.h,_s.h,e),s=wr(zn.s,_s.s,e),r=wr(zn.l,_s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new ne;ne.NAMES=Vl;let Fh=0;class zi extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Ci,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ma,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==io&&(n.blendSrc=this.blendSrc),this.blendDst!==so&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ma&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class me extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new P,xs=new Dt;class Ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ya,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xs.fromBufferAttribute(this,e),xs.applyMatrix3(t),this.setXY(e,xs.x,xs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ya&&(t.usage=this.usage),t}}class Wl extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xl extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class _e extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Oh=0;const nn=new be,Br=new Ae,xi=new P,Qe=new Oi,Yi=new Oi,De=new P;class $e extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bl(t)?Xl:Wl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return Br.lookAt(t),Br.updateMatrix(),this.applyMatrix4(Br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new _e(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(Qe.min,Yi.min),Qe.expandByPoint(De),De.addVectors(Qe.max,Yi.max),Qe.expandByPoint(De)):(Qe.expandByPoint(Yi.min),Qe.expandByPoint(Yi.max))}Qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(xi.fromBufferAttribute(t,c),De.add(xi)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<o;w++)c[w]=new P,h[w]=new P;const u=new P,d=new P,m=new P,g=new Dt,v=new Dt,p=new Dt,f=new P,y=new P;function _(w,F,z){u.fromArray(s,w*3),d.fromArray(s,F*3),m.fromArray(s,z*3),g.fromArray(a,w*2),v.fromArray(a,F*2),p.fromArray(a,z*2),d.sub(u),m.sub(u),v.sub(g),p.sub(g);const Y=1/(v.x*p.y-p.x*v.y);isFinite(Y)&&(f.copy(d).multiplyScalar(p.y).addScaledVector(m,-v.y).multiplyScalar(Y),y.copy(m).multiplyScalar(v.x).addScaledVector(d,-p.x).multiplyScalar(Y),c[w].add(f),c[F].add(f),c[z].add(f),h[w].add(y),h[F].add(y),h[z].add(y))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let w=0,F=T.length;w<F;++w){const z=T[w],Y=z.start,U=z.count;for(let H=Y,J=Y+U;H<J;H+=3)_(n[H+0],n[H+1],n[H+2])}const D=new P,A=new P,R=new P,k=new P;function x(w){R.fromArray(r,w*3),k.copy(R);const F=c[w];D.copy(F),D.sub(R.multiplyScalar(R.dot(F))).normalize(),A.crossVectors(k,F);const Y=A.dot(h[w])<0?-1:1;l[w*4]=D.x,l[w*4+1]=D.y,l[w*4+2]=D.z,l[w*4+3]=Y}for(let w=0,F=T.length;w<F;++w){const z=T[w],Y=z.start,U=z.count;for(let H=Y,J=Y+U;H<J;H+=3)x(n[H+0]),x(n[H+1]),x(n[H+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,m=t.count;d<m;d+=3){const g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[m++]}return new Ye(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new $e,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Na=new be,Jn=new yo,Ms=new ir,Fa=new P,Mi=new P,yi=new P,Si=new P,kr=new P,ys=new P,Ss=new Dt,Es=new Dt,ws=new Dt,Oa=new P,za=new P,Ba=new P,bs=new P,Ts=new P;class Rt extends Ae{constructor(t=new $e,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ys.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(kr.fromBufferAttribute(u,t),a?ys.addScaledVector(kr,h):ys.addScaledVector(kr.sub(e),h))}e.add(ys)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ms.copy(n.boundingSphere),Ms.applyMatrix4(r),Jn.copy(t.ray).recast(t.near),!(Ms.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Ms,Fa)===null||Jn.origin.distanceToSquared(Fa)>(t.far-t.near)**2))&&(Na.copy(r).invert(),Jn.copy(t.ray).applyMatrix4(Na),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],f=a[p.materialIndex],y=Math.max(p.start,m.start),_=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let T=y,D=_;T<D;T+=3){const A=o.getX(T),R=o.getX(T+1),k=o.getX(T+2);s=As(this,f,t,n,c,h,u,A,R,k),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const y=o.getX(p),_=o.getX(p+1),T=o.getX(p+2);s=As(this,a,t,n,c,h,u,y,_,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],f=a[p.materialIndex],y=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let T=y,D=_;T<D;T+=3){const A=T,R=T+1,k=T+2;s=As(this,f,t,n,c,h,u,A,R,k),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const y=p,_=p+1,T=p+2;s=As(this,a,t,n,c,h,u,y,_,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function zh(i,t,e,n,s,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qn,o),l===null)return null;Ts.copy(o),Ts.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ts);return c<e.near||c>e.far?null:{distance:c,point:Ts.clone(),object:i}}function As(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Mi),i.getVertexPosition(l,yi),i.getVertexPosition(c,Si);const h=zh(i,t,e,n,Mi,yi,Si,bs);if(h){s&&(Ss.fromBufferAttribute(s,o),Es.fromBufferAttribute(s,l),ws.fromBufferAttribute(s,c),h.uv=dn.getInterpolation(bs,Mi,yi,Si,Ss,Es,ws,new Dt)),r&&(Ss.fromBufferAttribute(r,o),Es.fromBufferAttribute(r,l),ws.fromBufferAttribute(r,c),h.uv1=dn.getInterpolation(bs,Mi,yi,Si,Ss,Es,ws,new Dt),h.uv2=h.uv1),a&&(Oa.fromBufferAttribute(a,o),za.fromBufferAttribute(a,l),Ba.fromBufferAttribute(a,c),h.normal=dn.getInterpolation(bs,Mi,yi,Si,Oa,za,Ba,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new P,materialIndex:0};dn.getNormal(Mi,yi,Si,u.normal),h.face=u}return h}class wt extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function g(v,p,f,y,_,T,D,A,R,k,x){const w=T/R,F=D/k,z=T/2,Y=D/2,U=A/2,H=R+1,J=k+1;let it=0,j=0;const tt=new P;for(let ot=0;ot<J;ot++){const ht=ot*F-Y;for(let yt=0;yt<H;yt++){const L=yt*w-z;tt[v]=L*y,tt[p]=ht*_,tt[f]=U,c.push(tt.x,tt.y,tt.z),tt[v]=0,tt[p]=0,tt[f]=A>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(yt/R),u.push(1-ot/k),it+=1}}for(let ot=0;ot<k;ot++)for(let ht=0;ht<R;ht++){const yt=d+ht+H*ot,L=d+ht+H*(ot+1),O=d+(ht+1)+H*(ot+1),Z=d+(ht+1)+H*ot;l.push(yt,L,Z),l.push(L,O,Z),j+=6}o.addGroup(m,j,x),m+=j,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ii(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=Ii(i[e]);for(const s in n)t[s]=n[s]}return t}function Bh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ql(i){return i.getRenderTarget()===null?i.outputColorSpace:he.workingColorSpace}const kh={clone:Ii,merge:Be};var Gh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gh,this.fragmentShader=Hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=Bh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Yl extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Oe extends Yl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ei=-90,wi=1;class Vh extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Oe(Ei,wi,t,e);s.layers=this.layers,this.add(s);const r=new Oe(Ei,wi,t,e);r.layers=this.layers,this.add(r);const a=new Oe(Ei,wi,t,e);a.layers=this.layers,this.add(a);const o=new Oe(Ei,wi,t,e);o.layers=this.layers,this.add(o);const l=new Oe(Ei,wi,t,e);l.layers=this.layers,this.add(l);const c=new Oe(Ei,wi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $l extends qe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Pi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wh extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Ji("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ai?we:ln),this.texture=new $l(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wt(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Hn});r.uniforms.tEquirect.value=e;const a=new Rt(s,r),o=e.minFilter;return e.minFilter===ts&&(e.minFilter=an),new Vh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Gr=new P,Xh=new P,qh=new te;class Qn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Gr.subVectors(n,e).cross(Xh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Gr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qh.getNormalMatrix(t),s=this.coplanarPoint(Gr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zn=new ir,Rs=new P;class Eo{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],v=s[10],p=s[11],f=s[12],y=s[13],_=s[14],T=s[15];if(n[0].setComponents(l-r,d-c,p-m,T-f).normalize(),n[1].setComponents(l+r,d+c,p+m,T+f).normalize(),n[2].setComponents(l+a,d+h,p+g,T+y).normalize(),n[3].setComponents(l-a,d-h,p-g,T-y).normalize(),n[4].setComponents(l-o,d-u,p-v,T-_).normalize(),e===Ln)n[5].setComponents(l+o,d+u,p+v,T+_).normalize();else if(e===Ks)n[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){return Zn.center.set(0,0,0),Zn.radius=.7071067811865476,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Rs.x=s.normal.x>0?t.max.x:t.min.x,Rs.y=s.normal.y>0?t.max.y:t.min.y,Rs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Kl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yh(i,t){const e=t.isWebGL2,n=new WeakMap;function s(c,h){const u=c.array,d=c.usage,m=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),c.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,u){const d=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),m.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let v=0,p=g.length;v<p;v++){const f=g[v];e?i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):i.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}class Pn extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,m=[],g=[],v=[],p=[];for(let f=0;f<h;f++){const y=f*d-a;for(let _=0;_<c;_++){const T=_*u-r;g.push(T,-y,0),v.push(0,0,1),p.push(_/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const _=y+c*f,T=y+c*(f+1),D=y+1+c*(f+1),A=y+1+c*f;m.push(_,T,A),m.push(T,D,A)}this.setIndex(m),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.widthSegments,t.heightSegments)}}var $h=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kh=`#ifdef USE_ALPHAHASH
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
#endif`,jh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zh=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Qh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tu=`#ifdef USE_AOMAP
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
#endif`,eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nu=`#ifdef USE_BATCHING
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
#endif`,iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,su=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ru=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,au=`#ifdef USE_IRIDESCENCE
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
#endif`,lu=`#ifdef USE_BUMPMAP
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
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,gu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,vu=`#define PI 3.141592653589793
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
} // validated`,_u=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xu=`vec3 transformedNormal = objectNormal;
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
#endif`,Mu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Su=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wu="gl_FragColor = linearToOutputTexel( gl_FragColor );",bu=`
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
}`,Tu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ru=`#ifdef USE_ENVMAP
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
#endif`,Cu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lu=`#ifdef USE_ENVMAP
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
#endif`,Pu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Du=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nu=`#ifdef USE_GRADIENTMAP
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
}`,Fu=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Ou=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ku=`uniform bool receiveShadow;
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
#endif`,Gu=`#ifdef USE_ENVMAP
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
#endif`,Hu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qu=`PhysicalMaterial material;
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
#endif`,Yu=`struct PhysicalMaterial {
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
}`,$u=`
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
#endif`,Ku=`#if defined( RE_IndirectDiffuse )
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
#endif`,ju=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ju=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,td=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sd=`#if defined( USE_POINTS_UV )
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
#endif`,rd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,od=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ad=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ld=`#ifdef USE_MORPHNORMALS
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
#endif`,cd=`#ifdef USE_MORPHTARGETS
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
#endif`,hd=`#ifdef USE_MORPHTARGETS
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
#endif`,ud=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,md=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gd=`#ifdef USE_NORMALMAP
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
#endif`,vd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Md=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ed=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Td=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ad=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ld=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dd=`float getShadowMask() {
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
}`,Ud=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Id=`#ifdef USE_SKINNING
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
#endif`,Nd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fd=`#ifdef USE_SKINNING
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
#endif`,Od=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gd=`#ifdef USE_TRANSMISSION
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
#endif`,Hd=`#ifdef USE_TRANSMISSION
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$d=`uniform sampler2D t2D;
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qd=`#include <common>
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
}`,tf=`#if DEPTH_PACKING == 3200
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
}`,ef=`#define DISTANCE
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
}`,nf=`#define DISTANCE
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
}`,sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,of=`uniform float scale;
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
}`,af=`uniform vec3 diffuse;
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
}`,lf=`#include <common>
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
}`,cf=`uniform vec3 diffuse;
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
}`,hf=`#define LAMBERT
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
}`,uf=`#define LAMBERT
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
}`,df=`#define MATCAP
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
}`,ff=`#define MATCAP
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
}`,pf=`#define NORMAL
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
}`,mf=`#define NORMAL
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
}`,gf=`#define PHONG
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
}`,vf=`#define PHONG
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
}`,_f=`#define STANDARD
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
}`,xf=`#define STANDARD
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
}`,Mf=`#define TOON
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
}`,yf=`#define TOON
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
}`,Sf=`uniform float size;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,wf=`#include <common>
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
}`,bf=`uniform vec3 color;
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
}`,Tf=`uniform float rotation;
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
}`,Af=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:$h,alphahash_pars_fragment:Kh,alphamap_fragment:jh,alphamap_pars_fragment:Jh,alphatest_fragment:Zh,alphatest_pars_fragment:Qh,aomap_fragment:tu,aomap_pars_fragment:eu,batching_pars_vertex:nu,batching_vertex:iu,begin_vertex:su,beginnormal_vertex:ru,bsdfs:ou,iridescence_fragment:au,bumpmap_pars_fragment:lu,clipping_planes_fragment:cu,clipping_planes_pars_fragment:hu,clipping_planes_pars_vertex:uu,clipping_planes_vertex:du,color_fragment:fu,color_pars_fragment:pu,color_pars_vertex:mu,color_vertex:gu,common:vu,cube_uv_reflection_fragment:_u,defaultnormal_vertex:xu,displacementmap_pars_vertex:Mu,displacementmap_vertex:yu,emissivemap_fragment:Su,emissivemap_pars_fragment:Eu,colorspace_fragment:wu,colorspace_pars_fragment:bu,envmap_fragment:Tu,envmap_common_pars_fragment:Au,envmap_pars_fragment:Ru,envmap_pars_vertex:Cu,envmap_physical_pars_fragment:Gu,envmap_vertex:Lu,fog_vertex:Pu,fog_pars_vertex:Du,fog_fragment:Uu,fog_pars_fragment:Iu,gradientmap_pars_fragment:Nu,lightmap_fragment:Fu,lightmap_pars_fragment:Ou,lights_lambert_fragment:zu,lights_lambert_pars_fragment:Bu,lights_pars_begin:ku,lights_toon_fragment:Hu,lights_toon_pars_fragment:Vu,lights_phong_fragment:Wu,lights_phong_pars_fragment:Xu,lights_physical_fragment:qu,lights_physical_pars_fragment:Yu,lights_fragment_begin:$u,lights_fragment_maps:Ku,lights_fragment_end:ju,logdepthbuf_fragment:Ju,logdepthbuf_pars_fragment:Zu,logdepthbuf_pars_vertex:Qu,logdepthbuf_vertex:td,map_fragment:ed,map_pars_fragment:nd,map_particle_fragment:id,map_particle_pars_fragment:sd,metalnessmap_fragment:rd,metalnessmap_pars_fragment:od,morphcolor_vertex:ad,morphnormal_vertex:ld,morphtarget_pars_vertex:cd,morphtarget_vertex:hd,normal_fragment_begin:ud,normal_fragment_maps:dd,normal_pars_fragment:fd,normal_pars_vertex:pd,normal_vertex:md,normalmap_pars_fragment:gd,clearcoat_normal_fragment_begin:vd,clearcoat_normal_fragment_maps:_d,clearcoat_pars_fragment:xd,iridescence_pars_fragment:Md,opaque_fragment:yd,packing:Sd,premultiplied_alpha_fragment:Ed,project_vertex:wd,dithering_fragment:bd,dithering_pars_fragment:Td,roughnessmap_fragment:Ad,roughnessmap_pars_fragment:Rd,shadowmap_pars_fragment:Cd,shadowmap_pars_vertex:Ld,shadowmap_vertex:Pd,shadowmask_pars_fragment:Dd,skinbase_vertex:Ud,skinning_pars_vertex:Id,skinning_vertex:Nd,skinnormal_vertex:Fd,specularmap_fragment:Od,specularmap_pars_fragment:zd,tonemapping_fragment:Bd,tonemapping_pars_fragment:kd,transmission_fragment:Gd,transmission_pars_fragment:Hd,uv_pars_fragment:Vd,uv_pars_vertex:Wd,uv_vertex:Xd,worldpos_vertex:qd,background_vert:Yd,background_frag:$d,backgroundCube_vert:Kd,backgroundCube_frag:jd,cube_vert:Jd,cube_frag:Zd,depth_vert:Qd,depth_frag:tf,distanceRGBA_vert:ef,distanceRGBA_frag:nf,equirect_vert:sf,equirect_frag:rf,linedashed_vert:of,linedashed_frag:af,meshbasic_vert:lf,meshbasic_frag:cf,meshlambert_vert:hf,meshlambert_frag:uf,meshmatcap_vert:df,meshmatcap_frag:ff,meshnormal_vert:pf,meshnormal_frag:mf,meshphong_vert:gf,meshphong_frag:vf,meshphysical_vert:_f,meshphysical_frag:xf,meshtoon_vert:Mf,meshtoon_frag:yf,points_vert:Sf,points_frag:Ef,shadow_vert:wf,shadow_frag:bf,sprite_vert:Tf,sprite_frag:Af},vt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},gn={basic:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Be([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Be([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Be([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Be([vt.points,vt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Be([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Be([vt.common,vt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Be([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Be([vt.sprite,vt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Be([vt.common,vt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Be([vt.lights,vt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};gn.physical={uniforms:Be([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Cs={r:0,b:0,g:0};function Rf(i,t,e,n,s,r,a){const o=new ne(0);let l=r===!0?0:1,c,h,u=null,d=0,m=null;function g(p,f){let y=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?e:t).get(_)),_===null?v(o,l):_&&_.isColor&&(v(_,1),y=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===er)?(h===void 0&&(h=new Rt(new wt(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Ii(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=he.getTransfer(_.colorSpace)!==ve,(u!==_||d!==_.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Rt(new Pn(2,2),new ci({name:"BackgroundMaterial",uniforms:Ii(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=he.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,m=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function v(p,f){p.getRGB(Cs,ql(i)),n.buffers.color.setClear(Cs.r,Cs.g,Cs.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(p,f=1){o.set(p),l=f,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,v(o,l)},render:g}}function Cf(i,t,e,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null);let c=l,h=!1;function u(U,H,J,it,j){let tt=!1;if(a){const ot=v(it,J,H);c!==ot&&(c=ot,m(c.object)),tt=f(U,it,J,j),tt&&y(U,it,J,j)}else{const ot=H.wireframe===!0;(c.geometry!==it.id||c.program!==J.id||c.wireframe!==ot)&&(c.geometry=it.id,c.program=J.id,c.wireframe=ot,tt=!0)}j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(tt||h)&&(h=!1,k(U,H,J,it),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function v(U,H,J){const it=J.wireframe===!0;let j=o[U.id];j===void 0&&(j={},o[U.id]=j);let tt=j[H.id];tt===void 0&&(tt={},j[H.id]=tt);let ot=tt[it];return ot===void 0&&(ot=p(d()),tt[it]=ot),ot}function p(U){const H=[],J=[],it=[];for(let j=0;j<s;j++)H[j]=0,J[j]=0,it[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:J,attributeDivisors:it,object:U,attributes:{},index:null}}function f(U,H,J,it){const j=c.attributes,tt=H.attributes;let ot=0;const ht=J.getAttributes();for(const yt in ht)if(ht[yt].location>=0){const O=j[yt];let Z=tt[yt];if(Z===void 0&&(yt==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),yt==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),O===void 0||O.attribute!==Z||Z&&O.data!==Z.data)return!0;ot++}return c.attributesNum!==ot||c.index!==it}function y(U,H,J,it){const j={},tt=H.attributes;let ot=0;const ht=J.getAttributes();for(const yt in ht)if(ht[yt].location>=0){let O=tt[yt];O===void 0&&(yt==="instanceMatrix"&&U.instanceMatrix&&(O=U.instanceMatrix),yt==="instanceColor"&&U.instanceColor&&(O=U.instanceColor));const Z={};Z.attribute=O,O&&O.data&&(Z.data=O.data),j[yt]=Z,ot++}c.attributes=j,c.attributesNum=ot,c.index=it}function _(){const U=c.newAttributes;for(let H=0,J=U.length;H<J;H++)U[H]=0}function T(U){D(U,0)}function D(U,H){const J=c.newAttributes,it=c.enabledAttributes,j=c.attributeDivisors;J[U]=1,it[U]===0&&(i.enableVertexAttribArray(U),it[U]=1),j[U]!==H&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,H),j[U]=H)}function A(){const U=c.newAttributes,H=c.enabledAttributes;for(let J=0,it=H.length;J<it;J++)H[J]!==U[J]&&(i.disableVertexAttribArray(J),H[J]=0)}function R(U,H,J,it,j,tt,ot){ot===!0?i.vertexAttribIPointer(U,H,J,j,tt):i.vertexAttribPointer(U,H,J,it,j,tt)}function k(U,H,J,it){if(n.isWebGL2===!1&&(U.isInstancedMesh||it.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();const j=it.attributes,tt=J.getAttributes(),ot=H.defaultAttributeValues;for(const ht in tt){const yt=tt[ht];if(yt.location>=0){let L=j[ht];if(L===void 0&&(ht==="instanceMatrix"&&U.instanceMatrix&&(L=U.instanceMatrix),ht==="instanceColor"&&U.instanceColor&&(L=U.instanceColor)),L!==void 0){const O=L.normalized,Z=L.itemSize,st=e.get(L);if(st===void 0)continue;const at=st.buffer,bt=st.type,gt=st.bytesPerElement,Tt=n.isWebGL2===!0&&(bt===i.INT||bt===i.UNSIGNED_INT||L.gpuType===Cl);if(L.isInterleavedBufferAttribute){const Ht=L.data,G=Ht.stride,xe=L.offset;if(Ht.isInstancedInterleavedBuffer){for(let Ft=0;Ft<yt.locationSize;Ft++)D(yt.location+Ft,Ht.meshPerAttribute);U.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let Ft=0;Ft<yt.locationSize;Ft++)T(yt.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Ft=0;Ft<yt.locationSize;Ft++)R(yt.location+Ft,Z/yt.locationSize,bt,O,G*gt,(xe+Z/yt.locationSize*Ft)*gt,Tt)}else{if(L.isInstancedBufferAttribute){for(let Ht=0;Ht<yt.locationSize;Ht++)D(yt.location+Ht,L.meshPerAttribute);U.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let Ht=0;Ht<yt.locationSize;Ht++)T(yt.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Ht=0;Ht<yt.locationSize;Ht++)R(yt.location+Ht,Z/yt.locationSize,bt,O,Z*gt,Z/yt.locationSize*Ht*gt,Tt)}}else if(ot!==void 0){const O=ot[ht];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(yt.location,O);break;case 3:i.vertexAttrib3fv(yt.location,O);break;case 4:i.vertexAttrib4fv(yt.location,O);break;default:i.vertexAttrib1fv(yt.location,O)}}}}A()}function x(){z();for(const U in o){const H=o[U];for(const J in H){const it=H[J];for(const j in it)g(it[j].object),delete it[j];delete H[J]}delete o[U]}}function w(U){if(o[U.id]===void 0)return;const H=o[U.id];for(const J in H){const it=H[J];for(const j in it)g(it[j].object),delete it[j];delete H[J]}delete o[U.id]}function F(U){for(const H in o){const J=o[H];if(J[U.id]===void 0)continue;const it=J[U.id];for(const j in it)g(it[j].object),delete it[j];delete J[U.id]}}function z(){Y(),h=!0,c!==l&&(c=l,m(c.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:z,resetDefaultState:Y,dispose:x,releaseStatesOfGeometry:w,releaseStatesOfProgram:F,initAttributes:_,enableAttribute:T,disableUnusedAttributes:A}}function Lf(i,t,e,n){const s=n.isWebGL2;let r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Pf(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,T=a||t.has("OES_texture_float"),D=_&&T,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:T,floatVertexTextures:D,maxSamples:A}}function Df(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Qn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const y=r?0:n,_=y*4;let T=f.clippingState||null;l.value=T,T=h(g,d,_,m);for(let D=0;D!==_;++D)T[D]=e[D];f.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const f=m+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let _=0,T=m;_!==v;++_,T+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Uf(i){let t=new WeakMap;function e(a,o){return o===ro?a.mapping=Pi:o===oo&&(a.mapping=Di),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ro||o===oo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Wh(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class jl extends Yl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ai=4,ka=[.125,.215,.35,.446,.526,.582],ni=20,Hr=new jl,Ga=new ne;let Vr=null,Wr=0,Xr=0;const ti=(1+Math.sqrt(5))/2,bi=1/ti,Ha=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,ti,bi),new P(0,ti,-bi),new P(bi,0,ti),new P(-bi,0,ti),new P(ti,bi,0),new P(-ti,bi,0)];class Va{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vr,Wr,Xr),t.scissorTest=!1,Ls(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pi||t.mapping===Di?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:es,format:pn,colorSpace:Dn,depthBuffer:!1},s=Wa(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wa(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=If(r)),this._blurMaterial=Nf(r,t,e)}return s}_compileMaterial(t){const e=new Rt(this._lodPlanes[0],t);this._renderer.compile(e,Hr)}_sceneToCubeUV(t,e,n,s){const o=new Oe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ga),h.toneMapping=Vn,h.autoClear=!1;const m=new me({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new Rt(new wt,m);let v=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(Ga),v=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):y===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const _=this._cubeSize;Ls(s,y*_,f>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Pi||t.mapping===Di;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xa());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Rt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ls(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Hr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ha[(s-1)%Ha.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Rt(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ni-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):ni;p>ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ni}`);const f=[];let y=0;for(let R=0;R<ni;++R){const k=R/v,x=Math.exp(-k*k/2);f.push(x),R===0?y+=x:R<p&&(y+=2*x)}for(let R=0;R<f.length;R++)f[R]=f[R]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const T=this._sizeLods[s],D=3*T*(s>_-Ai?s-_+Ai:0),A=4*(this._cubeSize-T);Ls(e,D,A,3*T,2*T),l.setRenderTarget(e),l.render(u,Hr)}}function If(i){const t=[],e=[],n=[];let s=i;const r=i-Ai+1+ka.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ai?l=ka[a-i+Ai-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,v=3,p=2,f=1,y=new Float32Array(v*g*m),_=new Float32Array(p*g*m),T=new Float32Array(f*g*m);for(let A=0;A<m;A++){const R=A%3*2/3-1,k=A>2?0:-1,x=[R,k,0,R+2/3,k,0,R+2/3,k+1,0,R,k,0,R+2/3,k+1,0,R,k+1,0];y.set(x,v*g*A),_.set(d,p*g*A);const w=[A,A,A,A,A,A];T.set(w,f*g*A)}const D=new $e;D.setAttribute("position",new Ye(y,v)),D.setAttribute("uv",new Ye(_,p)),D.setAttribute("faceIndex",new Ye(T,f)),t.push(D),s>Ai&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wa(i,t,e){const n=new li(i,t,e);return n.texture.mapping=er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ls(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Nf(i,t,e){const n=new Float32Array(ni),s=new P(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Xa(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function qa(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function wo(){return`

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
	`}function Ff(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ro||l===oo,h=l===Pi||l===Di;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Va(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{const u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Va(i));const d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Of(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zf(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let p=0,f=v.length;p<f;p++)t.remove(v[p])}d.removeEventListener("dispose",a),delete s[d.id];const m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const m=u.morphAttributes;for(const g in m){const v=m[g];for(let p=0,f=v.length;p<f;p++)t.update(v[p],i.ARRAY_BUFFER)}}function c(u){const d=[],m=u.index,g=u.attributes.position;let v=0;if(m!==null){const y=m.array;v=m.version;for(let _=0,T=y.length;_<T;_+=3){const D=y[_+0],A=y[_+1],R=y[_+2];d.push(D,A,A,R,R,D)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,T=y.length/3-1;_<T;_+=3){const D=_+0,A=_+1,R=_+2;d.push(D,A,A,R,R,D)}}else return;const p=new(Bl(d)?Xl:Wl)(d,1);p.version=v;const f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){const d=r.get(u);if(d){const m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Bf(i,t,e,n){const s=n.isWebGL2;let r;function a(m){r=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function h(m,g){i.drawElements(r,g,o,m*l),e.update(g,r,1)}function u(m,g,v){if(v===0)return;let p,f;if(s)p=i,f="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,g,o,m*l,v),e.update(g,r,v)}function d(m,g,v){if(v===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<v;f++)this.render(m[f]/l,g[f]);else{p.multiDrawElementsWEBGL(r,g,0,o,m,0,v);let f=0;for(let y=0;y<v;y++)f+=g[y];e.update(f,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function kf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gf(i,t){return i[0]-t[0]}function Hf(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Vf(i,t,e){const n={},s=new Float32Array(8),r=new WeakMap,a=new ye,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){const d=c.morphTargetInfluences;if(t.isWebGL2===!0){const m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0;let v=r.get(h);if(v===void 0||v.count!==g){let U=function(){z.dispose(),r.delete(h),h.removeEventListener("dispose",U)};v!==void 0&&v.texture.dispose();const y=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,D=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],R=h.morphAttributes.color||[];let k=0;y===!0&&(k=1),_===!0&&(k=2),T===!0&&(k=3);let x=h.attributes.position.count*k,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const F=new Float32Array(x*w*4*g),z=new Hl(F,x,w,g);z.type=Gn,z.needsUpdate=!0;const Y=k*4;for(let H=0;H<g;H++){const J=D[H],it=A[H],j=R[H],tt=x*w*4*H;for(let ot=0;ot<J.count;ot++){const ht=ot*Y;y===!0&&(a.fromBufferAttribute(J,ot),F[tt+ht+0]=a.x,F[tt+ht+1]=a.y,F[tt+ht+2]=a.z,F[tt+ht+3]=0),_===!0&&(a.fromBufferAttribute(it,ot),F[tt+ht+4]=a.x,F[tt+ht+5]=a.y,F[tt+ht+6]=a.z,F[tt+ht+7]=0),T===!0&&(a.fromBufferAttribute(j,ot),F[tt+ht+8]=a.x,F[tt+ht+9]=a.y,F[tt+ht+10]=a.z,F[tt+ht+11]=j.itemSize===4?a.w:1)}}v={count:g,texture:z,size:new Dt(x,w)},r.set(h,v),h.addEventListener("dispose",U)}let p=0;for(let y=0;y<d.length;y++)p+=d[y];const f=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{const m=d===void 0?0:d.length;let g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let _=0;_<m;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<m;_++){const T=g[_];T[0]=_,T[1]=d[_]}g.sort(Hf);for(let _=0;_<8;_++)_<m&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(Gf);const v=h.morphAttributes.position,p=h.morphAttributes.normal;let f=0;for(let _=0;_<8;_++){const T=o[_],D=T[0],A=T[1];D!==Number.MAX_SAFE_INTEGER&&A?(v&&h.getAttribute("morphTarget"+_)!==v[D]&&h.setAttribute("morphTarget"+_,v[D]),p&&h.getAttribute("morphNormal"+_)!==p[D]&&h.setAttribute("morphNormal"+_,p[D]),s[_]=A,f+=A):(v&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),p&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}const y=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Wf(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Jl extends qe{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:oi,h!==oi&&h!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===oi&&(n=kn),n===void 0&&h===Ui&&(n=ri),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:We,this.minFilter=l!==void 0?l:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Zl=new qe,Ql=new Jl(1,1);Ql.compareFunction=zl;const tc=new Hl,ec=new Ah,nc=new $l,Ya=[],$a=[],Ka=new Float32Array(16),ja=new Float32Array(9),Ja=new Float32Array(4);function Bi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Ya[s];if(r===void 0&&(r=new Float32Array(s),Ya[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rr(i,t){let e=$a[t];e===void 0&&(e=new Int32Array(t),$a[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function Yf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function $f(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Kf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ce(e,n))return;Ja.set(n),i.uniformMatrix2fv(this.addr,!1,Ja),Le(e,n)}}function jf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ce(e,n))return;ja.set(n),i.uniformMatrix3fv(this.addr,!1,ja),Le(e,n)}}function Jf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ce(e,n))return;Ka.set(n),i.uniformMatrix4fv(this.addr,!1,Ka),Le(e,n)}}function Zf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function tp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function ep(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function np(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ip(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function sp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function op(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const r=this.type===i.SAMPLER_2D_SHADOW?Ql:Zl;e.setTexture2D(t||r,s)}function ap(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ec,s)}function lp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nc,s)}function cp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tc,s)}function hp(i){switch(i){case 5126:return Xf;case 35664:return qf;case 35665:return Yf;case 35666:return $f;case 35674:return Kf;case 35675:return jf;case 35676:return Jf;case 5124:case 35670:return Zf;case 35667:case 35671:return Qf;case 35668:case 35672:return tp;case 35669:case 35673:return ep;case 5125:return np;case 36294:return ip;case 36295:return sp;case 36296:return rp;case 35678:case 36198:case 36298:case 36306:case 35682:return op;case 35679:case 36299:case 36307:return ap;case 35680:case 36300:case 36308:case 36293:return lp;case 36289:case 36303:case 36311:case 36292:return cp}}function up(i,t){i.uniform1fv(this.addr,t)}function dp(i,t){const e=Bi(t,this.size,2);i.uniform2fv(this.addr,e)}function fp(i,t){const e=Bi(t,this.size,3);i.uniform3fv(this.addr,e)}function pp(i,t){const e=Bi(t,this.size,4);i.uniform4fv(this.addr,e)}function mp(i,t){const e=Bi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gp(i,t){const e=Bi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vp(i,t){const e=Bi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _p(i,t){i.uniform1iv(this.addr,t)}function xp(i,t){i.uniform2iv(this.addr,t)}function Mp(i,t){i.uniform3iv(this.addr,t)}function yp(i,t){i.uniform4iv(this.addr,t)}function Sp(i,t){i.uniform1uiv(this.addr,t)}function Ep(i,t){i.uniform2uiv(this.addr,t)}function wp(i,t){i.uniform3uiv(this.addr,t)}function bp(i,t){i.uniform4uiv(this.addr,t)}function Tp(i,t,e){const n=this.cache,s=t.length,r=rr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Zl,r[a])}function Ap(i,t,e){const n=this.cache,s=t.length,r=rr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ec,r[a])}function Rp(i,t,e){const n=this.cache,s=t.length,r=rr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||nc,r[a])}function Cp(i,t,e){const n=this.cache,s=t.length,r=rr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tc,r[a])}function Lp(i){switch(i){case 5126:return up;case 35664:return dp;case 35665:return fp;case 35666:return pp;case 35674:return mp;case 35675:return gp;case 35676:return vp;case 5124:case 35670:return _p;case 35667:case 35671:return xp;case 35668:case 35672:return Mp;case 35669:case 35673:return yp;case 5125:return Sp;case 36294:return Ep;case 36295:return wp;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Tp;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return Rp;case 36289:case 36303:case 36311:case 36292:return Cp}}class Pp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hp(e.type)}}class Dp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lp(e.type)}}class Up{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const qr=/(\w+)(\])?(\[|\.)?/g;function Za(i,t){i.seq.push(t),i.map[t.id]=t}function Ip(i,t,e){const n=i.name,s=n.length;for(qr.lastIndex=0;;){const r=qr.exec(n),a=qr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Za(e,c===void 0?new Pp(o,i,t):new Dp(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Up(o),Za(e,u)),e=u}}}class zs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ip(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Qa(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Np=37297;let Fp=0;function Op(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function zp(i){const t=he.getPrimaries(he.workingColorSpace),e=he.getPrimaries(i);let n;switch(t===e?n="":t===$s&&e===Ys?n="LinearDisplayP3ToLinearSRGB":t===Ys&&e===$s&&(n="LinearSRGBToLinearDisplayP3"),i){case Dn:case nr:return[n,"LinearTransferOETF"];case we:case Mo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function tl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Op(i.getShaderSource(t),a)}else return s}function Bp(i,t){const e=zp(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function kp(i,t){let e;switch(t){case Jc:e="Linear";break;case Zc:e="Reinhard";break;case Qc:e="OptimizedCineon";break;case Al:e="ACESFilmic";break;case eh:e="AgX";break;case th:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Gp(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ri).join(`
`)}function Hp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ri).join(`
`)}function Vp(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ri(i){return i!==""}function el(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ho(i){return i.replace(Xp,Yp)}const qp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Yp(i,t){let e=Zt[t];if(e===void 0){const n=qp.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ho(e)}const $p=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function il(i){return i.replace($p,Kp)}function Kp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sl(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function jp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function Jp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pi:case Di:t="ENVMAP_TYPE_CUBE";break;case er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Di:t="ENVMAP_MODE_REFRACTION";break}return t}function Qp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tl:t="ENVMAP_BLENDING_MULTIPLY";break;case Kc:t="ENVMAP_BLENDING_MIX";break;case jc:t="ENVMAP_BLENDING_ADD";break}return t}function tm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function em(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=jp(e),c=Jp(e),h=Zp(e),u=Qp(e),d=tm(e),m=e.isWebGL2?"":Gp(e),g=Hp(e),v=Vp(r),p=s.createProgram();let f,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ri).join(`
`),f.length>0&&(f+=`
`),y=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ri).join(`
`),y.length>0&&(y+=`
`)):(f=[sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ri).join(`
`),y=[m,sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?kp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Bp("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ri).join(`
`)),a=ho(a),a=el(a,e),a=nl(a,e),o=ho(o),o=el(o,e),o=nl(o,e),a=il(a),o=il(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const T=_+f+a,D=_+y+o,A=Qa(s,s.VERTEX_SHADER,T),R=Qa(s,s.FRAGMENT_SHADER,D);s.attachShader(p,A),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function k(z){if(i.debug.checkShaderErrors){const Y=s.getProgramInfoLog(p).trim(),U=s.getShaderInfoLog(A).trim(),H=s.getShaderInfoLog(R).trim();let J=!0,it=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,A,R);else{const j=tl(s,A,"vertex"),tt=tl(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+j+`
`+tt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(U===""||H==="")&&(it=!1);it&&(z.diagnostics={runnable:J,programLog:Y,vertexShader:{log:U,prefix:f},fragmentShader:{log:H,prefix:y}})}s.deleteShader(A),s.deleteShader(R),x=new zs(s,p),w=Wp(s,p)}let x;this.getUniforms=function(){return x===void 0&&k(this),x};let w;this.getAttributes=function(){return w===void 0&&k(this),w};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,Np)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fp++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=R,this}let nm=0;class im{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new sm(t),e.set(t,n)),n}}class sm{constructor(t){this.id=nm++,this.code=t,this.usedTimes=0}}function rm(i,t,e,n,s,r,a){const o=new So,l=new im,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return x===0?"uv":`uv${x}`}function p(x,w,F,z,Y){const U=z.fog,H=Y.geometry,J=x.isMeshStandardMaterial?z.environment:null,it=(x.isMeshStandardMaterial?e:t).get(x.envMap||J),j=it&&it.mapping===er?it.image.height:null,tt=g[x.type];x.precision!==null&&(m=s.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));const ot=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ht=ot!==void 0?ot.length:0;let yt=0;H.morphAttributes.position!==void 0&&(yt=1),H.morphAttributes.normal!==void 0&&(yt=2),H.morphAttributes.color!==void 0&&(yt=3);let L,O,Z,st;if(tt){const _t=gn[tt];L=_t.vertexShader,O=_t.fragmentShader}else L=x.vertexShader,O=x.fragmentShader,l.update(x),Z=l.getVertexShaderID(x),st=l.getFragmentShaderID(x);const at=i.getRenderTarget(),bt=Y.isInstancedMesh===!0,gt=Y.isBatchedMesh===!0,Tt=!!x.map,Ht=!!x.matcap,G=!!it,xe=!!x.aoMap,Ft=!!x.lightMap,zt=!!x.bumpMap,Ct=!!x.normalMap,Xt=!!x.displacementMap,Ut=!!x.emissiveMap,S=!!x.metalnessMap,M=!!x.roughnessMap,V=x.anisotropy>0,ct=x.clearcoat>0,lt=x.iridescence>0,dt=x.sheen>0,Nt=x.transmission>0,St=V&&!!x.anisotropyMap,At=ct&&!!x.clearcoatMap,Ot=ct&&!!x.clearcoatNormalMap,Yt=ct&&!!x.clearcoatRoughnessMap,N=lt&&!!x.iridescenceMap,et=lt&&!!x.iridescenceThicknessMap,Q=dt&&!!x.sheenColorMap,ut=dt&&!!x.sheenRoughnessMap,mt=!!x.specularMap,q=!!x.specularColorMap,Et=!!x.specularIntensityMap,Vt=Nt&&!!x.transmissionMap,ae=Nt&&!!x.thicknessMap,qt=!!x.gradientMap,pt=!!x.alphaMap,I=x.alphaTest>0,xt=!!x.alphaHash,Mt=!!x.extensions,b=!!H.attributes.uv1,C=!!H.attributes.uv2,W=!!H.attributes.uv3;let nt=Vn;return x.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(nt=i.toneMapping),{isWebGL2:h,shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:L,fragmentShader:O,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:st,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:gt,instancing:bt,instancingColor:bt&&Y.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Dn,map:Tt,matcap:Ht,envMap:G,envMapMode:G&&it.mapping,envMapCubeUVHeight:j,aoMap:xe,lightMap:Ft,bumpMap:zt,normalMap:Ct,displacementMap:d&&Xt,emissiveMap:Ut,normalMapObjectSpace:Ct&&x.normalMapType===fh,normalMapTangentSpace:Ct&&x.normalMapType===Ol,metalnessMap:S,roughnessMap:M,anisotropy:V,anisotropyMap:St,clearcoat:ct,clearcoatMap:At,clearcoatNormalMap:Ot,clearcoatRoughnessMap:Yt,iridescence:lt,iridescenceMap:N,iridescenceThicknessMap:et,sheen:dt,sheenColorMap:Q,sheenRoughnessMap:ut,specularMap:mt,specularColorMap:q,specularIntensityMap:Et,transmission:Nt,transmissionMap:Vt,thicknessMap:ae,gradientMap:qt,opaque:x.transparent===!1&&x.blending===Ci,alphaMap:pt,alphaTest:I,alphaHash:xt,combine:x.combine,mapUv:Tt&&v(x.map.channel),aoMapUv:xe&&v(x.aoMap.channel),lightMapUv:Ft&&v(x.lightMap.channel),bumpMapUv:zt&&v(x.bumpMap.channel),normalMapUv:Ct&&v(x.normalMap.channel),displacementMapUv:Xt&&v(x.displacementMap.channel),emissiveMapUv:Ut&&v(x.emissiveMap.channel),metalnessMapUv:S&&v(x.metalnessMap.channel),roughnessMapUv:M&&v(x.roughnessMap.channel),anisotropyMapUv:St&&v(x.anisotropyMap.channel),clearcoatMapUv:At&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Yt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:N&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:et&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ut&&v(x.sheenRoughnessMap.channel),specularMapUv:mt&&v(x.specularMap.channel),specularColorMapUv:q&&v(x.specularColorMap.channel),specularIntensityMapUv:Et&&v(x.specularIntensityMap.channel),transmissionMapUv:Vt&&v(x.transmissionMap.channel),thicknessMapUv:ae&&v(x.thicknessMap.channel),alphaMapUv:pt&&v(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ct||V),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:b,vertexUv2s:C,vertexUv3s:W,pointsUvs:Y.isPoints===!0&&!!H.attributes.uv&&(Tt||pt),fog:!!U,useFog:x.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Y.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:yt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Tt&&x.map.isVideoTexture===!0&&he.getTransfer(x.map.colorSpace)===ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===Xe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:Mt&&x.extensions.derivatives===!0,extensionFragDepth:Mt&&x.extensions.fragDepth===!0,extensionDrawBuffers:Mt&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:Mt&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Mt&&x.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function f(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const F in x.defines)w.push(F),w.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(y(w,x),_(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function y(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function _(x,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),x.push(o.mask)}function T(x){const w=g[x.type];let F;if(w){const z=gn[w];F=kh.clone(z.uniforms)}else F=x.uniforms;return F}function D(x,w){let F;for(let z=0,Y=c.length;z<Y;z++){const U=c[z];if(U.cacheKey===w){F=U,++F.usedTimes;break}}return F===void 0&&(F=new em(i,w,x,r),c.push(F)),F}function A(x){if(--x.usedTimes===0){const w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),x.destroy()}}function R(x){l.remove(x)}function k(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:T,acquireProgram:D,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:k}}function om(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function am(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ol(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,m,g,v,p){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=p),t++,f}function o(u,d,m,g,v,p){const f=a(u,d,m,g,v,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(u,d,m,g,v,p){const f=a(u,d,m,g,v,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||am),n.length>1&&n.sort(d||rl),s.length>1&&s.sort(d||rl)}function h(){for(let u=t,d=i.length;u<d;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function lm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new ol,i.set(n,[a])):s>=r.length?(a=new ol,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function cm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new ne};break;case"SpotLight":e={position:new P,direction:new P,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function hm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let um=0;function dm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fm(i,t){const e=new cm,n=hm(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);const r=new P,a=new be,o=new be;function l(h,u){let d=0,m=0,g=0;for(let z=0;z<9;z++)s.probe[z].set(0,0,0);let v=0,p=0,f=0,y=0,_=0,T=0,D=0,A=0,R=0,k=0,x=0;h.sort(dm);const w=u===!0?Math.PI:1;for(let z=0,Y=h.length;z<Y;z++){const U=h[z],H=U.color,J=U.intensity,it=U.distance,j=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=H.r*J*w,m+=H.g*J*w,g+=H.b*J*w;else if(U.isLightProbe){for(let tt=0;tt<9;tt++)s.probe[tt].addScaledVector(U.sh.coefficients[tt],J);x++}else if(U.isDirectionalLight){const tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity*w),U.castShadow){const ot=U.shadow,ht=n.get(U);ht.shadowBias=ot.bias,ht.shadowNormalBias=ot.normalBias,ht.shadowRadius=ot.radius,ht.shadowMapSize=ot.mapSize,s.directionalShadow[v]=ht,s.directionalShadowMap[v]=j,s.directionalShadowMatrix[v]=U.shadow.matrix,T++}s.directional[v]=tt,v++}else if(U.isSpotLight){const tt=e.get(U);tt.position.setFromMatrixPosition(U.matrixWorld),tt.color.copy(H).multiplyScalar(J*w),tt.distance=it,tt.coneCos=Math.cos(U.angle),tt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),tt.decay=U.decay,s.spot[f]=tt;const ot=U.shadow;if(U.map&&(s.spotLightMap[R]=U.map,R++,ot.updateMatrices(U),U.castShadow&&k++),s.spotLightMatrix[f]=ot.matrix,U.castShadow){const ht=n.get(U);ht.shadowBias=ot.bias,ht.shadowNormalBias=ot.normalBias,ht.shadowRadius=ot.radius,ht.shadowMapSize=ot.mapSize,s.spotShadow[f]=ht,s.spotShadowMap[f]=j,A++}f++}else if(U.isRectAreaLight){const tt=e.get(U);tt.color.copy(H).multiplyScalar(J),tt.halfWidth.set(U.width*.5,0,0),tt.halfHeight.set(0,U.height*.5,0),s.rectArea[y]=tt,y++}else if(U.isPointLight){const tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity*w),tt.distance=U.distance,tt.decay=U.decay,U.castShadow){const ot=U.shadow,ht=n.get(U);ht.shadowBias=ot.bias,ht.shadowNormalBias=ot.normalBias,ht.shadowRadius=ot.radius,ht.shadowMapSize=ot.mapSize,ht.shadowCameraNear=ot.camera.near,ht.shadowCameraFar=ot.camera.far,s.pointShadow[p]=ht,s.pointShadowMap[p]=j,s.pointShadowMatrix[p]=U.shadow.matrix,D++}s.point[p]=tt,p++}else if(U.isHemisphereLight){const tt=e.get(U);tt.skyColor.copy(U.color).multiplyScalar(J*w),tt.groundColor.copy(U.groundColor).multiplyScalar(J*w),s.hemi[_]=tt,_++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_FLOAT_1,s.rectAreaLTC2=vt.LTC_FLOAT_2):(s.rectAreaLTC1=vt.LTC_HALF_1,s.rectAreaLTC2=vt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_FLOAT_1,s.rectAreaLTC2=vt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_HALF_1,s.rectAreaLTC2=vt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=m,s.ambient[2]=g;const F=s.hash;(F.directionalLength!==v||F.pointLength!==p||F.spotLength!==f||F.rectAreaLength!==y||F.hemiLength!==_||F.numDirectionalShadows!==T||F.numPointShadows!==D||F.numSpotShadows!==A||F.numSpotMaps!==R||F.numLightProbes!==x)&&(s.directional.length=v,s.spot.length=f,s.rectArea.length=y,s.point.length=p,s.hemi.length=_,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=D,s.pointShadowMap.length=D,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=D,s.spotLightMatrix.length=A+R-k,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=x,F.directionalLength=v,F.pointLength=p,F.spotLength=f,F.rectAreaLength=y,F.hemiLength=_,F.numDirectionalShadows=T,F.numPointShadows=D,F.numSpotShadows=A,F.numSpotMaps=R,F.numLightProbes=x,s.version=um++)}function c(h,u){let d=0,m=0,g=0,v=0,p=0;const f=u.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){const T=h[y];if(T.isDirectionalLight){const D=s.directional[d];D.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(f),d++}else if(T.isSpotLight){const D=s.spot[g];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(f),D.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(f),g++}else if(T.isRectAreaLight){const D=s.rectArea[v];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(f),o.identity(),a.copy(T.matrixWorld),a.premultiply(f),o.extractRotation(a),D.halfWidth.set(T.width*.5,0,0),D.halfHeight.set(0,T.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),v++}else if(T.isPointLight){const D=s.point[m];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(f),m++}else if(T.isHemisphereLight){const D=s.hemi[p];D.direction.setFromMatrixPosition(T.matrixWorld),D.direction.transformDirection(f),p++}}}return{setup:l,setupView:c,state:s}}function al(i,t){const e=new fm(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function pm(i,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new al(i,t),e.set(r,[l])):a>=o.length?(l=new al(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}class mm extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gm extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_m=`uniform sampler2D shadow_pass;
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
}`;function xm(i,t,e){let n=new Eo;const s=new Dt,r=new Dt,a=new ye,o=new mm({depthPacking:dh}),l=new gm,c={},h=e.maxTextureSize,u={[qn]:Xe,[Xe]:qn,[_n]:_n},d=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:vm,fragmentShader:_m}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new $e;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Rt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let f=this.type;this.render=function(A,R,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const x=i.getRenderTarget(),w=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Hn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const Y=f!==Cn&&this.type===Cn,U=f===Cn&&this.type!==Cn;for(let H=0,J=A.length;H<J;H++){const it=A[H],j=it.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const tt=j.getFrameExtents();if(s.multiply(tt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,j.mapSize.y=r.y)),j.map===null||Y===!0||U===!0){const ht=this.type!==Cn?{minFilter:We,magFilter:We}:{};j.map!==null&&j.map.dispose(),j.map=new li(s.x,s.y,ht),j.map.texture.name=it.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();const ot=j.getViewportCount();for(let ht=0;ht<ot;ht++){const yt=j.getViewport(ht);a.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),z.viewport(a),j.updateMatrices(it,ht),n=j.getFrustum(),T(R,k,j.camera,it,this.type)}j.isPointLightShadow!==!0&&this.type===Cn&&y(j,k),j.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(x,w,F)};function y(A,R){const k=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new li(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,k,d,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,k,m,v,null)}function _(A,R,k,x){let w=null;const F=k.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)w=F;else if(w=k.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const z=w.uuid,Y=R.uuid;let U=c[z];U===void 0&&(U={},c[z]=U);let H=U[Y];H===void 0&&(H=w.clone(),U[Y]=H,R.addEventListener("dispose",D)),w=H}if(w.visible=R.visible,w.wireframe=R.wireframe,x===Cn?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,k.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const z=i.properties.get(w);z.light=k}return w}function T(A,R,k,x,w){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Cn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld);const Y=t.update(A),U=A.material;if(Array.isArray(U)){const H=Y.groups;for(let J=0,it=H.length;J<it;J++){const j=H[J],tt=U[j.materialIndex];if(tt&&tt.visible){const ot=_(A,tt,x,w);A.onBeforeShadow(i,A,R,k,Y,ot,j),i.renderBufferDirect(k,null,Y,ot,A,j),A.onAfterShadow(i,A,R,k,Y,ot,j)}}}else if(U.visible){const H=_(A,U,x,w);A.onBeforeShadow(i,A,R,k,Y,H,null),i.renderBufferDirect(k,null,Y,H,A,null),A.onAfterShadow(i,A,R,k,Y,H,null)}}const z=A.children;for(let Y=0,U=z.length;Y<U;Y++)T(z[Y],R,k,x,w)}function D(A){A.target.removeEventListener("dispose",D);for(const k in c){const x=c[k],w=A.target.uuid;w in x&&(x[w].dispose(),delete x[w])}}}function Mm(i,t,e){const n=e.isWebGL2;function s(){let I=!1;const xt=new ye;let Mt=null;const b=new ye(0,0,0,0);return{setMask:function(C){Mt!==C&&!I&&(i.colorMask(C,C,C,C),Mt=C)},setLocked:function(C){I=C},setClear:function(C,W,nt,ft,_t){_t===!0&&(C*=ft,W*=ft,nt*=ft),xt.set(C,W,nt,ft),b.equals(xt)===!1&&(i.clearColor(C,W,nt,ft),b.copy(xt))},reset:function(){I=!1,Mt=null,b.set(-1,0,0,0)}}}function r(){let I=!1,xt=null,Mt=null,b=null;return{setTest:function(C){C?gt(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(C){xt!==C&&!I&&(i.depthMask(C),xt=C)},setFunc:function(C){if(Mt!==C){switch(C){case Hc:i.depthFunc(i.NEVER);break;case Vc:i.depthFunc(i.ALWAYS);break;case Wc:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case Xc:i.depthFunc(i.EQUAL);break;case qc:i.depthFunc(i.GEQUAL);break;case Yc:i.depthFunc(i.GREATER);break;case $c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=C}},setLocked:function(C){I=C},setClear:function(C){b!==C&&(i.clearDepth(C),b=C)},reset:function(){I=!1,xt=null,Mt=null,b=null}}}function a(){let I=!1,xt=null,Mt=null,b=null,C=null,W=null,nt=null,ft=null,_t=null;return{setTest:function(rt){I||(rt?gt(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(rt){xt!==rt&&!I&&(i.stencilMask(rt),xt=rt)},setFunc:function(rt,Pt,It){(Mt!==rt||b!==Pt||C!==It)&&(i.stencilFunc(rt,Pt,It),Mt=rt,b=Pt,C=It)},setOp:function(rt,Pt,It){(W!==rt||nt!==Pt||ft!==It)&&(i.stencilOp(rt,Pt,It),W=rt,nt=Pt,ft=It)},setLocked:function(rt){I=rt},setClear:function(rt){_t!==rt&&(i.clearStencil(rt),_t=rt)},reset:function(){I=!1,xt=null,Mt=null,b=null,C=null,W=null,nt=null,ft=null,_t=null}}}const o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap;let d={},m={},g=new WeakMap,v=[],p=null,f=!1,y=null,_=null,T=null,D=null,A=null,R=null,k=null,x=new ne(0,0,0),w=0,F=!1,z=null,Y=null,U=null,H=null,J=null;const it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,tt=0;const ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(ot)[1]),j=tt>=1):ot.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),j=tt>=2);let ht=null,yt={};const L=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),Z=new ye().fromArray(L),st=new ye().fromArray(O);function at(I,xt,Mt,b){const C=new Uint8Array(4),W=i.createTexture();i.bindTexture(I,W),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<Mt;nt++)n&&(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)?i.texImage3D(xt,0,i.RGBA,1,1,b,0,i.RGBA,i.UNSIGNED_BYTE,C):i.texImage2D(xt+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,C);return W}const bt={};bt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(bt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),gt(i.DEPTH_TEST),l.setFunc(Ws),Ut(!1),S(Ho),gt(i.CULL_FACE),Ct(Hn);function gt(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function Tt(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function Ht(I,xt){return m[I]!==xt?(i.bindFramebuffer(I,xt),m[I]=xt,n&&(I===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=xt),I===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=xt)),!0):!1}function G(I,xt){let Mt=v,b=!1;if(I)if(Mt=g.get(xt),Mt===void 0&&(Mt=[],g.set(xt,Mt)),I.isWebGLMultipleRenderTargets){const C=I.texture;if(Mt.length!==C.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let W=0,nt=C.length;W<nt;W++)Mt[W]=i.COLOR_ATTACHMENT0+W;Mt.length=C.length,b=!0}}else Mt[0]!==i.COLOR_ATTACHMENT0&&(Mt[0]=i.COLOR_ATTACHMENT0,b=!0);else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,b=!0);b&&(e.isWebGL2?i.drawBuffers(Mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Mt))}function xe(I){return p!==I?(i.useProgram(I),p=I,!0):!1}const Ft={[ei]:i.FUNC_ADD,[Ac]:i.FUNC_SUBTRACT,[Rc]:i.FUNC_REVERSE_SUBTRACT};if(n)Ft[qo]=i.MIN,Ft[Yo]=i.MAX;else{const I=t.get("EXT_blend_minmax");I!==null&&(Ft[qo]=I.MIN_EXT,Ft[Yo]=I.MAX_EXT)}const zt={[Cc]:i.ZERO,[Lc]:i.ONE,[Pc]:i.SRC_COLOR,[io]:i.SRC_ALPHA,[Oc]:i.SRC_ALPHA_SATURATE,[Nc]:i.DST_COLOR,[Uc]:i.DST_ALPHA,[Dc]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[Fc]:i.ONE_MINUS_DST_COLOR,[Ic]:i.ONE_MINUS_DST_ALPHA,[zc]:i.CONSTANT_COLOR,[Bc]:i.ONE_MINUS_CONSTANT_COLOR,[kc]:i.CONSTANT_ALPHA,[Gc]:i.ONE_MINUS_CONSTANT_ALPHA};function Ct(I,xt,Mt,b,C,W,nt,ft,_t,rt){if(I===Hn){f===!0&&(Tt(i.BLEND),f=!1);return}if(f===!1&&(gt(i.BLEND),f=!0),I!==Tc){if(I!==y||rt!==F){if((_!==ei||A!==ei)&&(i.blendEquation(i.FUNC_ADD),_=ei,A=ei),rt)switch(I){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vo:i.blendFunc(i.ONE,i.ONE);break;case Wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}T=null,D=null,R=null,k=null,x.set(0,0,0),w=0,y=I,F=rt}return}C=C||xt,W=W||Mt,nt=nt||b,(xt!==_||C!==A)&&(i.blendEquationSeparate(Ft[xt],Ft[C]),_=xt,A=C),(Mt!==T||b!==D||W!==R||nt!==k)&&(i.blendFuncSeparate(zt[Mt],zt[b],zt[W],zt[nt]),T=Mt,D=b,R=W,k=nt),(ft.equals(x)===!1||_t!==w)&&(i.blendColor(ft.r,ft.g,ft.b,_t),x.copy(ft),w=_t),y=I,F=!1}function Xt(I,xt){I.side===_n?Tt(i.CULL_FACE):gt(i.CULL_FACE);let Mt=I.side===Xe;xt&&(Mt=!Mt),Ut(Mt),I.blending===Ci&&I.transparent===!1?Ct(Hn):Ct(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),o.setMask(I.colorWrite);const b=I.stencilWrite;c.setTest(b),b&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),V(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(I){z!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),z=I)}function S(I){I!==wc?(gt(i.CULL_FACE),I!==Y&&(I===Ho?i.cullFace(i.BACK):I===bc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),Y=I}function M(I){I!==U&&(j&&i.lineWidth(I),U=I)}function V(I,xt,Mt){I?(gt(i.POLYGON_OFFSET_FILL),(H!==xt||J!==Mt)&&(i.polygonOffset(xt,Mt),H=xt,J=Mt)):Tt(i.POLYGON_OFFSET_FILL)}function ct(I){I?gt(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function lt(I){I===void 0&&(I=i.TEXTURE0+it-1),ht!==I&&(i.activeTexture(I),ht=I)}function dt(I,xt,Mt){Mt===void 0&&(ht===null?Mt=i.TEXTURE0+it-1:Mt=ht);let b=yt[Mt];b===void 0&&(b={type:void 0,texture:void 0},yt[Mt]=b),(b.type!==I||b.texture!==xt)&&(ht!==Mt&&(i.activeTexture(Mt),ht=Mt),i.bindTexture(I,xt||bt[I]),b.type=I,b.texture=xt)}function Nt(){const I=yt[ht];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function St(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ot(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Yt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function N(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(I){Z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function Vt(I){st.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),st.copy(I))}function ae(I,xt){let Mt=u.get(xt);Mt===void 0&&(Mt=new WeakMap,u.set(xt,Mt));let b=Mt.get(I);b===void 0&&(b=i.getUniformBlockIndex(xt,I.name),Mt.set(I,b))}function qt(I,xt){const b=u.get(xt).get(I);h.get(xt)!==b&&(i.uniformBlockBinding(xt,b,I.__bindingPointIndex),h.set(xt,b))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ht=null,yt={},m={},g=new WeakMap,v=[],p=null,f=!1,y=null,_=null,T=null,D=null,A=null,R=null,k=null,x=new ne(0,0,0),w=0,F=!1,z=null,Y=null,U=null,H=null,J=null,Z.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:gt,disable:Tt,bindFramebuffer:Ht,drawBuffers:G,useProgram:xe,setBlending:Ct,setMaterial:Xt,setFlipSided:Ut,setCullFace:S,setLineWidth:M,setPolygonOffset:V,setScissorTest:ct,activeTexture:lt,bindTexture:dt,unbindTexture:Nt,compressedTexImage2D:St,compressedTexImage3D:At,texImage2D:mt,texImage3D:q,updateUBOMapping:ae,uniformBlockBinding:qt,texStorage2D:Q,texStorage3D:ut,texSubImage2D:Ot,texSubImage3D:Yt,compressedTexSubImage2D:N,compressedTexSubImage3D:et,scissor:Et,viewport:Vt,reset:pt}}function ym(i,t,e,n,s,r,a){const o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,M){return m?new OffscreenCanvas(S,M):ns("canvas")}function v(S,M,V,ct){let lt=1;if((S.width>ct||S.height>ct)&&(lt=ct/Math.max(S.width,S.height)),lt<1||M===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){const dt=M?co:Math.floor,Nt=dt(lt*S.width),St=dt(lt*S.height);u===void 0&&(u=g(Nt,St));const At=V?g(Nt,St):u;return At.width=Nt,At.height=St,At.getContext("2d").drawImage(S,0,0,Nt,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+Nt+"x"+St+")."),At}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function p(S){return Ea(S.width)&&Ea(S.height)}function f(S){return o?!1:S.wrapS!==fn||S.wrapT!==fn||S.minFilter!==We&&S.minFilter!==an}function y(S,M){return S.generateMipmaps&&M&&S.minFilter!==We&&S.minFilter!==an}function _(S){i.generateMipmap(S)}function T(S,M,V,ct,lt=!1){if(o===!1)return M;if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let dt=M;if(M===i.RED&&(V===i.FLOAT&&(dt=i.R32F),V===i.HALF_FLOAT&&(dt=i.R16F),V===i.UNSIGNED_BYTE&&(dt=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(dt=i.R8UI),V===i.UNSIGNED_SHORT&&(dt=i.R16UI),V===i.UNSIGNED_INT&&(dt=i.R32UI),V===i.BYTE&&(dt=i.R8I),V===i.SHORT&&(dt=i.R16I),V===i.INT&&(dt=i.R32I)),M===i.RG&&(V===i.FLOAT&&(dt=i.RG32F),V===i.HALF_FLOAT&&(dt=i.RG16F),V===i.UNSIGNED_BYTE&&(dt=i.RG8)),M===i.RGBA){const Nt=lt?qs:he.getTransfer(ct);V===i.FLOAT&&(dt=i.RGBA32F),V===i.HALF_FLOAT&&(dt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(dt=Nt===ve?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function D(S,M,V){return y(S,V)===!0||S.isFramebufferTexture&&S.minFilter!==We&&S.minFilter!==an?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function A(S){return S===We||S===$o||S===vr?i.NEAREST:i.LINEAR}function R(S){const M=S.target;M.removeEventListener("dispose",R),x(M),M.isVideoTexture&&h.delete(M)}function k(S){const M=S.target;M.removeEventListener("dispose",k),F(M)}function x(S){const M=n.get(S);if(M.__webglInit===void 0)return;const V=S.source,ct=d.get(V);if(ct){const lt=ct[M.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&w(S),Object.keys(ct).length===0&&d.delete(V)}n.remove(S)}function w(S){const M=n.get(S);i.deleteTexture(M.__webglTexture);const V=S.source,ct=d.get(V);delete ct[M.__cacheKey],a.memory.textures--}function F(S){const M=S.texture,V=n.get(S),ct=n.get(M);if(ct.__webglTexture!==void 0&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(V.__webglFramebuffer[lt]))for(let dt=0;dt<V.__webglFramebuffer[lt].length;dt++)i.deleteFramebuffer(V.__webglFramebuffer[lt][dt]);else i.deleteFramebuffer(V.__webglFramebuffer[lt]);V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer[lt])}else{if(Array.isArray(V.__webglFramebuffer))for(let lt=0;lt<V.__webglFramebuffer.length;lt++)i.deleteFramebuffer(V.__webglFramebuffer[lt]);else i.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&i.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let lt=0;lt<V.__webglColorRenderbuffer.length;lt++)V.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(V.__webglColorRenderbuffer[lt]);V.__webglDepthRenderbuffer&&i.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let lt=0,dt=M.length;lt<dt;lt++){const Nt=n.get(M[lt]);Nt.__webglTexture&&(i.deleteTexture(Nt.__webglTexture),a.memory.textures--),n.remove(M[lt])}n.remove(M),n.remove(S)}let z=0;function Y(){z=0}function U(){const S=z;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),z+=1,S}function H(S){const M=[];return M.push(S.wrapS),M.push(S.wrapT),M.push(S.wrapR||0),M.push(S.magFilter),M.push(S.minFilter),M.push(S.anisotropy),M.push(S.internalFormat),M.push(S.format),M.push(S.type),M.push(S.generateMipmaps),M.push(S.premultiplyAlpha),M.push(S.flipY),M.push(S.unpackAlignment),M.push(S.colorSpace),M.join()}function J(S,M){const V=n.get(S);if(S.isVideoTexture&&Xt(S),S.isRenderTargetTexture===!1&&S.version>0&&V.__version!==S.version){const ct=S.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,S,M);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function it(S,M){const V=n.get(S);if(S.version>0&&V.__version!==S.version){Z(V,S,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function j(S,M){const V=n.get(S);if(S.version>0&&V.__version!==S.version){Z(V,S,M);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function tt(S,M){const V=n.get(S);if(S.version>0&&V.__version!==S.version){st(V,S,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}const ot={[Xs]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},ht={[We]:i.NEAREST,[$o]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[nh]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},yt={[ph]:i.NEVER,[Mh]:i.ALWAYS,[mh]:i.LESS,[zl]:i.LEQUAL,[gh]:i.EQUAL,[xh]:i.GEQUAL,[vh]:i.GREATER,[_h]:i.NOTEQUAL};function L(S,M,V){if(V?(i.texParameteri(S,i.TEXTURE_WRAP_S,ot[M.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,ot[M.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,ot[M.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ht[M.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ht[M.minFilter])):(i.texParameteri(S,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(S,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==fn||M.wrapT!==fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(S,i.TEXTURE_MAG_FILTER,A(M.magFilter)),i.texParameteri(S,i.TEXTURE_MIN_FILTER,A(M.minFilter)),M.minFilter!==We&&M.minFilter!==an&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,yt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const ct=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===We||M.minFilter!==vr&&M.minFilter!==ts||M.type===Gn&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===es&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(S,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function O(S,M){let V=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",R));const ct=M.source;let lt=d.get(ct);lt===void 0&&(lt={},d.set(ct,lt));const dt=H(M);if(dt!==S.__cacheKey){lt[dt]===void 0&&(lt[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),lt[dt].usedTimes++;const Nt=lt[S.__cacheKey];Nt!==void 0&&(lt[S.__cacheKey].usedTimes--,Nt.usedTimes===0&&w(M)),S.__cacheKey=dt,S.__webglTexture=lt[dt].texture}return V}function Z(S,M,V){let ct=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ct=i.TEXTURE_3D);const lt=O(S,M),dt=M.source;e.bindTexture(ct,S.__webglTexture,i.TEXTURE0+V);const Nt=n.get(dt);if(dt.version!==Nt.__version||lt===!0){e.activeTexture(i.TEXTURE0+V);const St=he.getPrimaries(he.workingColorSpace),At=M.colorSpace===ln?null:he.getPrimaries(M.colorSpace),Ot=M.colorSpace===ln||St===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const Yt=f(M)&&p(M.image)===!1;let N=v(M.image,Yt,!1,s.maxTextureSize);N=Ut(M,N);const et=p(N)||o,Q=r.convert(M.format,M.colorSpace);let ut=r.convert(M.type),mt=T(M.internalFormat,Q,ut,M.colorSpace,M.isVideoTexture);L(ct,M,et);let q;const Et=M.mipmaps,Vt=o&&M.isVideoTexture!==!0&&mt!==Nl,ae=Nt.__version===void 0||lt===!0,qt=D(M,N,et);if(M.isDepthTexture)mt=i.DEPTH_COMPONENT,o?M.type===Gn?mt=i.DEPTH_COMPONENT32F:M.type===kn?mt=i.DEPTH_COMPONENT24:M.type===ri?mt=i.DEPTH24_STENCIL8:mt=i.DEPTH_COMPONENT16:M.type===Gn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===oi&&mt===i.DEPTH_COMPONENT&&M.type!==xo&&M.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=kn,ut=r.convert(M.type)),M.format===Ui&&mt===i.DEPTH_COMPONENT&&(mt=i.DEPTH_STENCIL,M.type!==ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=ri,ut=r.convert(M.type))),ae&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,mt,N.width,N.height):e.texImage2D(i.TEXTURE_2D,0,mt,N.width,N.height,0,Q,ut,null));else if(M.isDataTexture)if(Et.length>0&&et){Vt&&ae&&e.texStorage2D(i.TEXTURE_2D,qt,mt,Et[0].width,Et[0].height);for(let pt=0,I=Et.length;pt<I;pt++)q=Et[pt],Vt?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,q.width,q.height,Q,ut,q.data):e.texImage2D(i.TEXTURE_2D,pt,mt,q.width,q.height,0,Q,ut,q.data);M.generateMipmaps=!1}else Vt?(ae&&e.texStorage2D(i.TEXTURE_2D,qt,mt,N.width,N.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,Q,ut,N.data)):e.texImage2D(i.TEXTURE_2D,0,mt,N.width,N.height,0,Q,ut,N.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Vt&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,mt,Et[0].width,Et[0].height,N.depth);for(let pt=0,I=Et.length;pt<I;pt++)q=Et[pt],M.format!==pn?Q!==null?Vt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,q.width,q.height,N.depth,Q,q.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,mt,q.width,q.height,N.depth,0,q.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,q.width,q.height,N.depth,Q,ut,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,mt,q.width,q.height,N.depth,0,Q,ut,q.data)}else{Vt&&ae&&e.texStorage2D(i.TEXTURE_2D,qt,mt,Et[0].width,Et[0].height);for(let pt=0,I=Et.length;pt<I;pt++)q=Et[pt],M.format!==pn?Q!==null?Vt?e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,q.width,q.height,Q,q.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,mt,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,q.width,q.height,Q,ut,q.data):e.texImage2D(i.TEXTURE_2D,pt,mt,q.width,q.height,0,Q,ut,q.data)}else if(M.isDataArrayTexture)Vt?(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,mt,N.width,N.height,N.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,Q,ut,N.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,N.width,N.height,N.depth,0,Q,ut,N.data);else if(M.isData3DTexture)Vt?(ae&&e.texStorage3D(i.TEXTURE_3D,qt,mt,N.width,N.height,N.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,Q,ut,N.data)):e.texImage3D(i.TEXTURE_3D,0,mt,N.width,N.height,N.depth,0,Q,ut,N.data);else if(M.isFramebufferTexture){if(ae)if(Vt)e.texStorage2D(i.TEXTURE_2D,qt,mt,N.width,N.height);else{let pt=N.width,I=N.height;for(let xt=0;xt<qt;xt++)e.texImage2D(i.TEXTURE_2D,xt,mt,pt,I,0,Q,ut,null),pt>>=1,I>>=1}}else if(Et.length>0&&et){Vt&&ae&&e.texStorage2D(i.TEXTURE_2D,qt,mt,Et[0].width,Et[0].height);for(let pt=0,I=Et.length;pt<I;pt++)q=Et[pt],Vt?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Q,ut,q):e.texImage2D(i.TEXTURE_2D,pt,mt,Q,ut,q);M.generateMipmaps=!1}else Vt?(ae&&e.texStorage2D(i.TEXTURE_2D,qt,mt,N.width,N.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,ut,N)):e.texImage2D(i.TEXTURE_2D,0,mt,Q,ut,N);y(M,et)&&_(ct),Nt.__version=dt.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function st(S,M,V){if(M.image.length!==6)return;const ct=O(S,M),lt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+V);const dt=n.get(lt);if(lt.version!==dt.__version||ct===!0){e.activeTexture(i.TEXTURE0+V);const Nt=he.getPrimaries(he.workingColorSpace),St=M.colorSpace===ln?null:he.getPrimaries(M.colorSpace),At=M.colorSpace===ln||Nt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Ot=M.isCompressedTexture||M.image[0].isCompressedTexture,Yt=M.image[0]&&M.image[0].isDataTexture,N=[];for(let pt=0;pt<6;pt++)!Ot&&!Yt?N[pt]=v(M.image[pt],!1,!0,s.maxCubemapSize):N[pt]=Yt?M.image[pt].image:M.image[pt],N[pt]=Ut(M,N[pt]);const et=N[0],Q=p(et)||o,ut=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),q=T(M.internalFormat,ut,mt,M.colorSpace),Et=o&&M.isVideoTexture!==!0,Vt=dt.__version===void 0||ct===!0;let ae=D(M,et,Q);L(i.TEXTURE_CUBE_MAP,M,Q);let qt;if(Ot){Et&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,q,et.width,et.height);for(let pt=0;pt<6;pt++){qt=N[pt].mipmaps;for(let I=0;I<qt.length;I++){const xt=qt[I];M.format!==pn?ut!==null?Et?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I,0,0,xt.width,xt.height,ut,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I,q,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I,0,0,xt.width,xt.height,ut,mt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I,q,xt.width,xt.height,0,ut,mt,xt.data)}}}else{qt=M.mipmaps,Et&&Vt&&(qt.length>0&&ae++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,q,N[0].width,N[0].height));for(let pt=0;pt<6;pt++)if(Yt){Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,N[pt].width,N[pt].height,ut,mt,N[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,q,N[pt].width,N[pt].height,0,ut,mt,N[pt].data);for(let I=0;I<qt.length;I++){const Mt=qt[I].image[pt].image;Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I+1,0,0,Mt.width,Mt.height,ut,mt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I+1,q,Mt.width,Mt.height,0,ut,mt,Mt.data)}}else{Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,ut,mt,N[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,q,ut,mt,N[pt]);for(let I=0;I<qt.length;I++){const xt=qt[I];Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I+1,0,0,ut,mt,xt.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I+1,q,ut,mt,xt.image[pt])}}}y(M,Q)&&_(i.TEXTURE_CUBE_MAP),dt.__version=lt.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function at(S,M,V,ct,lt,dt){const Nt=r.convert(V.format,V.colorSpace),St=r.convert(V.type),At=T(V.internalFormat,Nt,St,V.colorSpace);if(!n.get(M).__hasExternalTextures){const Yt=Math.max(1,M.width>>dt),N=Math.max(1,M.height>>dt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,dt,At,Yt,N,M.depth,0,Nt,St,null):e.texImage2D(lt,dt,At,Yt,N,0,Nt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),Ct(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,lt,n.get(V).__webglTexture,0,zt(M)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,lt,n.get(V).__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(S,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,S),M.depthBuffer&&!M.stencilBuffer){let ct=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(V||Ct(M)){const lt=M.depthTexture;lt&&lt.isDepthTexture&&(lt.type===Gn?ct=i.DEPTH_COMPONENT32F:lt.type===kn&&(ct=i.DEPTH_COMPONENT24));const dt=zt(M);Ct(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,ct,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,ct,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,ct,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,S)}else if(M.depthBuffer&&M.stencilBuffer){const ct=zt(M);V&&Ct(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,M.width,M.height):Ct(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,S)}else{const ct=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let lt=0;lt<ct.length;lt++){const dt=ct[lt],Nt=r.convert(dt.format,dt.colorSpace),St=r.convert(dt.type),At=T(dt.internalFormat,Nt,St,dt.colorSpace),Ot=zt(M);V&&Ct(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,At,M.width,M.height):Ct(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,At,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,At,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(S,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);const ct=n.get(M.depthTexture).__webglTexture,lt=zt(M);if(M.depthTexture.format===oi)Ct(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(M.depthTexture.format===Ui)Ct(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Tt(S){const M=n.get(S),V=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");gt(M.__webglFramebuffer,S)}else if(V){M.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ct]),M.__webglDepthbuffer[ct]=i.createRenderbuffer(),bt(M.__webglDepthbuffer[ct],S,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),bt(M.__webglDepthbuffer,S,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(S,M,V){const ct=n.get(S);M!==void 0&&at(ct.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Tt(S)}function G(S){const M=S.texture,V=n.get(S),ct=n.get(M);S.addEventListener("dispose",k),S.isWebGLMultipleRenderTargets!==!0&&(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=M.version,a.memory.textures++);const lt=S.isWebGLCubeRenderTarget===!0,dt=S.isWebGLMultipleRenderTargets===!0,Nt=p(S)||o;if(lt){V.__webglFramebuffer=[];for(let St=0;St<6;St++)if(o&&M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[St]=[];for(let At=0;At<M.mipmaps.length;At++)V.__webglFramebuffer[St][At]=i.createFramebuffer()}else V.__webglFramebuffer[St]=i.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let St=0;St<M.mipmaps.length;St++)V.__webglFramebuffer[St]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(dt)if(s.drawBuffers){const St=S.texture;for(let At=0,Ot=St.length;At<Ot;At++){const Yt=n.get(St[At]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&S.samples>0&&Ct(S)===!1){const St=dt?M:[M];V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let At=0;At<St.length;At++){const Ot=St[At];V.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[At]);const Yt=r.convert(Ot.format,Ot.colorSpace),N=r.convert(Ot.type),et=T(Ot.internalFormat,Yt,N,Ot.colorSpace,S.isXRRenderTarget===!0),Q=zt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,et,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,V.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(V.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),L(i.TEXTURE_CUBE_MAP,M,Nt);for(let St=0;St<6;St++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)at(V.__webglFramebuffer[St][At],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,At);else at(V.__webglFramebuffer[St],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);y(M,Nt)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){const St=S.texture;for(let At=0,Ot=St.length;At<Ot;At++){const Yt=St[At],N=n.get(Yt);e.bindTexture(i.TEXTURE_2D,N.__webglTexture),L(i.TEXTURE_2D,Yt,Nt),at(V.__webglFramebuffer,S,Yt,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),y(Yt,Nt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(o?St=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(St,ct.__webglTexture),L(St,M,Nt),o&&M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)at(V.__webglFramebuffer[At],S,M,i.COLOR_ATTACHMENT0,St,At);else at(V.__webglFramebuffer,S,M,i.COLOR_ATTACHMENT0,St,0);y(M,Nt)&&_(St),e.unbindTexture()}S.depthBuffer&&Tt(S)}function xe(S){const M=p(S)||o,V=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ct=0,lt=V.length;ct<lt;ct++){const dt=V[ct];if(y(dt,M)){const Nt=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,St=n.get(dt).__webglTexture;e.bindTexture(Nt,St),_(Nt),e.unbindTexture()}}}function Ft(S){if(o&&S.samples>0&&Ct(S)===!1){const M=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],V=S.width,ct=S.height;let lt=i.COLOR_BUFFER_BIT;const dt=[],Nt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(S),At=S.isWebGLMultipleRenderTargets===!0;if(At)for(let Ot=0;Ot<M.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ot=0;Ot<M.length;Ot++){dt.push(i.COLOR_ATTACHMENT0+Ot),S.depthBuffer&&dt.push(Nt);const Yt=St.__ignoreDepthValues!==void 0?St.__ignoreDepthValues:!1;if(Yt===!1&&(S.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),At&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ot]),Yt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Nt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Nt])),At){const N=n.get(M[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,V,ct,0,0,V,ct,lt,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Ot=0;Ot<M.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ot]);const Yt=n.get(M[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}}function zt(S){return Math.min(s.maxSamples,S.samples)}function Ct(S){const M=n.get(S);return o&&S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Xt(S){const M=a.render.frame;h.get(S)!==M&&(h.set(S,M),S.update())}function Ut(S,M){const V=S.colorSpace,ct=S.format,lt=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===lo||V!==Dn&&V!==ln&&(he.getTransfer(V)===ve?o===!1?t.has("EXT_sRGB")===!0&&ct===pn?(S.format=lo,S.minFilter=an,S.generateMipmaps=!1):M=kl.sRGBToLinear(M):(ct!==pn||lt!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}this.allocateTextureUnit=U,this.resetTextureUnits=Y,this.setTexture2D=J,this.setTexture2DArray=it,this.setTexture3D=j,this.setTextureCube=tt,this.rebindTextures=Ht,this.setupRenderTarget=G,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Ct}function Sm(i,t,e){const n=e.isWebGL2;function s(r,a=ln){let o;const l=he.getTransfer(a);if(r===Wn)return i.UNSIGNED_BYTE;if(r===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ih)return i.BYTE;if(r===sh)return i.SHORT;if(r===xo)return i.UNSIGNED_SHORT;if(r===Cl)return i.INT;if(r===kn)return i.UNSIGNED_INT;if(r===Gn)return i.FLOAT;if(r===es)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===rh)return i.ALPHA;if(r===pn)return i.RGBA;if(r===oh)return i.LUMINANCE;if(r===ah)return i.LUMINANCE_ALPHA;if(r===oi)return i.DEPTH_COMPONENT;if(r===Ui)return i.DEPTH_STENCIL;if(r===lo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===lh)return i.RED;if(r===Dl)return i.RED_INTEGER;if(r===ch)return i.RG;if(r===Ul)return i.RG_INTEGER;if(r===Il)return i.RGBA_INTEGER;if(r===_r||r===xr||r===Mr||r===yr)if(l===ve)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===_r)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Mr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===_r)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Mr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===yr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ko||r===jo||r===Jo||r===Zo)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ko)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===jo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Jo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Zo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Nl)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Qo||r===ta)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Qo)return l===ve?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ta)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ea||r===na||r===ia||r===sa||r===ra||r===oa||r===aa||r===la||r===ca||r===ha||r===ua||r===da||r===fa||r===pa)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===ea)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===na)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ia)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===sa)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ra)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===oa)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===aa)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===la)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ca)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ha)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ua)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===da)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===fa)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===pa)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Sr||r===ma||r===ga)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Sr)return l===ve?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ma)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ga)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===hh||r===va||r===_a||r===xa)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Sr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===va)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_a)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===xa)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ri?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class Em extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class se extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wm={type:"move"};class Yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),f=this._getHandJoint(c,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class bm extends Fi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null;const v=e.getContextAttributes();let p=null,f=null;const y=[],_=[],T=new Dt;let D=null;const A=new Oe;A.layers.enable(1),A.viewport=new ye;const R=new Oe;R.layers.enable(2),R.viewport=new ye;const k=[A,R],x=new Em;x.layers.enable(1),x.layers.enable(2);let w=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let O=y[L];return O===void 0&&(O=new Yr,y[L]=O),O.getTargetRaySpace()},this.getControllerGrip=function(L){let O=y[L];return O===void 0&&(O=new Yr,y[L]=O),O.getGripSpace()},this.getHand=function(L){let O=y[L];return O===void 0&&(O=new Yr,y[L]=O),O.getHandSpace()};function z(L){const O=_.indexOf(L.inputSource);if(O===-1)return;const Z=y[O];Z!==void 0&&(Z.update(L.inputSource,L.frame,c||a),Z.dispatchEvent({type:L.type,data:L.inputSource}))}function Y(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",U);for(let L=0;L<y.length;L++){const O=_[L];O!==null&&(_[L]=null,y[L].disconnect(O))}w=null,F=null,t.setRenderTarget(p),m=null,d=null,u=null,s=null,f=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const O={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),f=new li(m.framebufferWidth,m.framebufferHeight,{format:pn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let O=null,Z=null,st=null;v.depth&&(st=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=v.stencil?Ui:oi,Z=v.stencil?ri:kn);const at={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(at),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new li(d.textureWidth,d.textureHeight,{format:pn,type:Wn,depthTexture:new Jl(d.textureWidth,d.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});const bt=t.properties.get(f);bt.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(L){for(let O=0;O<L.removed.length;O++){const Z=L.removed[O],st=_.indexOf(Z);st>=0&&(_[st]=null,y[st].disconnect(Z))}for(let O=0;O<L.added.length;O++){const Z=L.added[O];let st=_.indexOf(Z);if(st===-1){for(let bt=0;bt<y.length;bt++)if(bt>=_.length){_.push(Z),st=bt;break}else if(_[bt]===null){_[bt]=Z,st=bt;break}if(st===-1)break}const at=y[st];at&&at.connect(Z)}}const H=new P,J=new P;function it(L,O,Z){H.setFromMatrixPosition(O.matrixWorld),J.setFromMatrixPosition(Z.matrixWorld);const st=H.distanceTo(J),at=O.projectionMatrix.elements,bt=Z.projectionMatrix.elements,gt=at[14]/(at[10]-1),Tt=at[14]/(at[10]+1),Ht=(at[9]+1)/at[5],G=(at[9]-1)/at[5],xe=(at[8]-1)/at[0],Ft=(bt[8]+1)/bt[0],zt=gt*xe,Ct=gt*Ft,Xt=st/(-xe+Ft),Ut=Xt*-xe;O.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Ut),L.translateZ(Xt),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert();const S=gt+Xt,M=Tt+Xt,V=zt-Ut,ct=Ct+(st-Ut),lt=Ht*Tt/M*S,dt=G*Tt/M*S;L.projectionMatrix.makePerspective(V,ct,lt,dt,S,M),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}function j(L,O){O===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(O.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;x.near=R.near=A.near=L.near,x.far=R.far=A.far=L.far,(w!==x.near||F!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,F=x.far);const O=L.parent,Z=x.cameras;j(x,O);for(let st=0;st<Z.length;st++)j(Z[st],O);Z.length===2?it(x,A,R):x.projectionMatrix.copy(A.projectionMatrix),tt(L,x,O)};function tt(L,O,Z){Z===null?L.matrix.copy(O.matrixWorld):(L.matrix.copy(Z.matrixWorld),L.matrix.invert(),L.matrix.multiply(O.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(O.projectionMatrix),L.projectionMatrixInverse.copy(O.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=js*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(L){l=L,d!==null&&(d.fixedFoveation=L),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=L)};let ot=null;function ht(L,O){if(h=O.getViewerPose(c||a),g=O,h!==null){const Z=h.views;m!==null&&(t.setRenderTargetFramebuffer(f,m.framebuffer),t.setRenderTarget(f));let st=!1;Z.length!==x.cameras.length&&(x.cameras.length=0,st=!0);for(let at=0;at<Z.length;at++){const bt=Z[at];let gt=null;if(m!==null)gt=m.getViewport(bt);else{const Ht=u.getViewSubImage(d,bt);gt=Ht.viewport,at===0&&(t.setRenderTargetTextures(f,Ht.colorTexture,d.ignoreDepthValues?void 0:Ht.depthStencilTexture),t.setRenderTarget(f))}let Tt=k[at];Tt===void 0&&(Tt=new Oe,Tt.layers.enable(at),Tt.viewport=new ye,k[at]=Tt),Tt.matrix.fromArray(bt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(bt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(gt.x,gt.y,gt.width,gt.height),at===0&&(x.matrix.copy(Tt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),st===!0&&x.cameras.push(Tt)}}for(let Z=0;Z<y.length;Z++){const st=_[Z],at=y[Z];st!==null&&at!==void 0&&at.update(st,O,c||a)}ot&&ot(L,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}const yt=new Kl;yt.setAnimationLoop(ht),this.setAnimationLoop=function(L){ot=L},this.dispose=function(){}}}function Tm(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,ql(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,_,T){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,T)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,y,_):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Xe&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Xe&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const y=t.get(f).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;const _=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*_,e(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=_*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),t.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xe&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){const y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Am(i,t,e,n){let s={},r={},a=[];const o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,_){const T=_.program;n.uniformBlockBinding(y,T)}function c(y,_){let T=s[y.id];T===void 0&&(g(y),T=h(y),s[y.id]=T,y.addEventListener("dispose",p));const D=_.program;n.updateUBOMapping(y,D);const A=t.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){const _=u();y.__bindingPointIndex=_;const T=i.createBuffer(),D=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,T),T}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const _=s[y.id],T=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,R=T.length;A<R;A++){const k=Array.isArray(T[A])?T[A]:[T[A]];for(let x=0,w=k.length;x<w;x++){const F=k[x];if(m(F,A,x,D)===!0){const z=F.__offset,Y=Array.isArray(F.value)?F.value:[F.value];let U=0;for(let H=0;H<Y.length;H++){const J=Y[H],it=v(J);typeof J=="number"||typeof J=="boolean"?(F.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,z+U,F.__data)):J.isMatrix3?(F.__data[0]=J.elements[0],F.__data[1]=J.elements[1],F.__data[2]=J.elements[2],F.__data[3]=0,F.__data[4]=J.elements[3],F.__data[5]=J.elements[4],F.__data[6]=J.elements[5],F.__data[7]=0,F.__data[8]=J.elements[6],F.__data[9]=J.elements[7],F.__data[10]=J.elements[8],F.__data[11]=0):(J.toArray(F.__data,U),U+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,_,T,D){const A=y.value,R=_+"_"+T;if(D[R]===void 0)return typeof A=="number"||typeof A=="boolean"?D[R]=A:D[R]=A.clone(),!0;{const k=D[R];if(typeof A=="number"||typeof A=="boolean"){if(k!==A)return D[R]=A,!0}else if(k.equals(A)===!1)return k.copy(A),!0}return!1}function g(y){const _=y.uniforms;let T=0;const D=16;for(let R=0,k=_.length;R<k;R++){const x=Array.isArray(_[R])?_[R]:[_[R]];for(let w=0,F=x.length;w<F;w++){const z=x[w],Y=Array.isArray(z.value)?z.value:[z.value];for(let U=0,H=Y.length;U<H;U++){const J=Y[U],it=v(J),j=T%D;j!==0&&D-j<it.boundary&&(T+=D-j),z.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=T,T+=it.storage}}}const A=T%D;return A>0&&(T+=D-A),y.__size=T,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){const _=y.target;_.removeEventListener("dispose",p);const T=a.indexOf(_.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class ic{constructor(t={}){const{canvas:e=Sh(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;const m=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const f=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this._useLegacyLights=!1,this.toneMapping=Vn,this.toneMappingExposure=1;const _=this;let T=!1,D=0,A=0,R=null,k=-1,x=null;const w=new ye,F=new ye;let z=null;const Y=new ne(0);let U=0,H=e.width,J=e.height,it=1,j=null,tt=null;const ot=new ye(0,0,H,J),ht=new ye(0,0,H,J);let yt=!1;const L=new Eo;let O=!1,Z=!1,st=null;const at=new be,bt=new Dt,gt=new P,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ht(){return R===null?it:1}let G=n;function xe(E,B){for(let X=0;X<E.length;X++){const K=E[X],$=e.getContext(K,B);if($!==null)return $}return null}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_o}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",xt,!1),G===null){const B=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&B.shift(),G=xe(B,E),G===null)throw xe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ft,zt,Ct,Xt,Ut,S,M,V,ct,lt,dt,Nt,St,At,Ot,Yt,N,et,Q,ut,mt,q,Et,Vt;function ae(){Ft=new Of(G),zt=new Pf(G,Ft,t),Ft.init(zt),q=new Sm(G,Ft,zt),Ct=new Mm(G,Ft,zt),Xt=new kf(G),Ut=new om,S=new ym(G,Ft,Ct,Ut,zt,q,Xt),M=new Uf(_),V=new Ff(_),ct=new Yh(G,zt),Et=new Cf(G,Ft,ct,zt),lt=new zf(G,ct,Xt,Et),dt=new Wf(G,lt,ct,Xt),Q=new Vf(G,zt,S),Yt=new Df(Ut),Nt=new rm(_,M,V,Ft,zt,Et,Yt),St=new Tm(_,Ut),At=new lm,Ot=new pm(Ft,zt),et=new Rf(_,M,V,Ct,dt,d,l),N=new xm(_,dt,zt),Vt=new Am(G,Xt,zt,Ct),ut=new Lf(G,Ft,Xt,zt),mt=new Bf(G,Ft,Xt,zt),Xt.programs=Nt.programs,_.capabilities=zt,_.extensions=Ft,_.properties=Ut,_.renderLists=At,_.shadowMap=N,_.state=Ct,_.info=Xt}ae();const qt=new bm(_,G);this.xr=qt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const E=Ft.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ft.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(E){E!==void 0&&(it=E,this.setSize(H,J,!1))},this.getSize=function(E){return E.set(H,J)},this.setSize=function(E,B,X=!0){if(qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,J=B,e.width=Math.floor(E*it),e.height=Math.floor(B*it),X===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(H*it,J*it).floor()},this.setDrawingBufferSize=function(E,B,X){H=E,J=B,it=X,e.width=Math.floor(E*X),e.height=Math.floor(B*X),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(ot)},this.setViewport=function(E,B,X,K){E.isVector4?ot.set(E.x,E.y,E.z,E.w):ot.set(E,B,X,K),Ct.viewport(w.copy(ot).multiplyScalar(it).floor())},this.getScissor=function(E){return E.copy(ht)},this.setScissor=function(E,B,X,K){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,B,X,K),Ct.scissor(F.copy(ht).multiplyScalar(it).floor())},this.getScissorTest=function(){return yt},this.setScissorTest=function(E){Ct.setScissorTest(yt=E)},this.setOpaqueSort=function(E){j=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor.apply(et,arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha.apply(et,arguments)},this.clear=function(E=!0,B=!0,X=!0){let K=0;if(E){let $=!1;if(R!==null){const Lt=R.texture.format;$=Lt===Il||Lt===Ul||Lt===Dl}if($){const Lt=R.texture.type,Bt=Lt===Wn||Lt===kn||Lt===xo||Lt===ri||Lt===Ll||Lt===Pl,Wt=et.getClearColor(),$t=et.getClearAlpha(),Qt=Wt.r,jt=Wt.g,Jt=Wt.b;Bt?(m[0]=Qt,m[1]=jt,m[2]=Jt,m[3]=$t,G.clearBufferuiv(G.COLOR,0,m)):(g[0]=Qt,g[1]=jt,g[2]=Jt,g[3]=$t,G.clearBufferiv(G.COLOR,0,g))}else K|=G.COLOR_BUFFER_BIT}B&&(K|=G.DEPTH_BUFFER_BIT),X&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),At.dispose(),Ot.dispose(),Ut.dispose(),M.dispose(),V.dispose(),dt.dispose(),Et.dispose(),Vt.dispose(),Nt.dispose(),qt.dispose(),qt.removeEventListener("sessionstart",_t),qt.removeEventListener("sessionend",rt),st&&(st.dispose(),st=null),Pt.stop()};function pt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=Xt.autoReset,B=N.enabled,X=N.autoUpdate,K=N.needsUpdate,$=N.type;ae(),Xt.autoReset=E,N.enabled=B,N.autoUpdate=X,N.needsUpdate=K,N.type=$}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Mt(E){const B=E.target;B.removeEventListener("dispose",Mt),b(B)}function b(E){C(E),Ut.remove(E)}function C(E){const B=Ut.get(E).programs;B!==void 0&&(B.forEach(function(X){Nt.releaseProgram(X)}),E.isShaderMaterial&&Nt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,X,K,$,Lt){B===null&&(B=Tt);const Bt=$.isMesh&&$.matrixWorld.determinant()<0,Wt=Gi(E,B,X,K,$);Ct.setMaterial(K,Bt);let $t=X.index,Qt=1;if(K.wireframe===!0){if($t=lt.getWireframeAttribute(X),$t===void 0)return;Qt=2}const jt=X.drawRange,Jt=X.attributes.position;let Te=jt.start*Qt,Je=(jt.start+jt.count)*Qt;Lt!==null&&(Te=Math.max(Te,Lt.start*Qt),Je=Math.min(Je,(Lt.start+Lt.count)*Qt)),$t!==null?(Te=Math.max(Te,0),Je=Math.min(Je,$t.count)):Jt!=null&&(Te=Math.max(Te,0),Je=Math.min(Je,Jt.count));const Pe=Je-Te;if(Pe<0||Pe===1/0)return;Et.setup($,K,Wt,X,$t);let Sn,Se=ut;if($t!==null&&(Sn=ct.get($t),Se=mt,Se.setIndex(Sn)),$.isMesh)K.wireframe===!0?(Ct.setLineWidth(K.wireframeLinewidth*Ht()),Se.setMode(G.LINES)):Se.setMode(G.TRIANGLES);else if($.isLine){let ie=K.linewidth;ie===void 0&&(ie=1),Ct.setLineWidth(ie*Ht()),$.isLineSegments?Se.setMode(G.LINES):$.isLineLoop?Se.setMode(G.LINE_LOOP):Se.setMode(G.LINE_STRIP)}else $.isPoints?Se.setMode(G.POINTS):$.isSprite&&Se.setMode(G.TRIANGLES);if($.isBatchedMesh)Se.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else if($.isInstancedMesh)Se.renderInstances(Te,Pe,$.count);else if(X.isInstancedBufferGeometry){const ie=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,fr=Math.min(X.instanceCount,ie);Se.renderInstances(Te,Pe,fr)}else Se.render(Te,Pe)};function W(E,B,X){E.transparent===!0&&E.side===_n&&E.forceSinglePass===!1?(E.side=Xe,E.needsUpdate=!0,Me(E,B,X),E.side=qn,E.needsUpdate=!0,Me(E,B,X),E.side=_n):Me(E,B,X)}this.compile=function(E,B,X=null){X===null&&(X=E),p=Ot.get(X),p.init(),y.push(p),X.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),E!==X&&E.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights(_._useLegacyLights);const K=new Set;return E.traverse(function($){const Lt=$.material;if(Lt)if(Array.isArray(Lt))for(let Bt=0;Bt<Lt.length;Bt++){const Wt=Lt[Bt];W(Wt,X,$),K.add(Wt)}else W(Lt,X,$),K.add(Lt)}),y.pop(),p=null,K},this.compileAsync=function(E,B,X=null){const K=this.compile(E,B,X);return new Promise($=>{function Lt(){if(K.forEach(function(Bt){Ut.get(Bt).currentProgram.isReady()&&K.delete(Bt)}),K.size===0){$(E);return}setTimeout(Lt,10)}Ft.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let nt=null;function ft(E){nt&&nt(E)}function _t(){Pt.stop()}function rt(){Pt.start()}const Pt=new Kl;Pt.setAnimationLoop(ft),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(E){nt=E,qt.setAnimationLoop(E),E===null?Pt.stop():Pt.start()},qt.addEventListener("sessionstart",_t),qt.addEventListener("sessionend",rt),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),qt.enabled===!0&&qt.isPresenting===!0&&(qt.cameraAutoUpdate===!0&&qt.updateCamera(B),B=qt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,B,R),p=Ot.get(E,y.length),p.init(),y.push(p),at.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),L.setFromProjectionMatrix(at),Z=this.localClippingEnabled,O=Yt.init(this.clippingPlanes,Z),v=At.get(E,f.length),v.init(),f.push(v),It(E,B,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(j,tt),this.info.render.frame++,O===!0&&Yt.beginShadows();const X=p.state.shadowsArray;if(N.render(X,E,B),O===!0&&Yt.endShadows(),this.info.autoReset===!0&&this.info.reset(),et.render(v,E),p.setupLights(_._useLegacyLights),B.isArrayCamera){const K=B.cameras;for(let $=0,Lt=K.length;$<Lt;$++){const Bt=K[$];Kt(v,E,Bt,Bt.viewport)}}else Kt(v,E,B);R!==null&&(S.updateMultisampleRenderTarget(R),S.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,B),Et.resetDefaultState(),k=-1,x=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function It(E,B,X,K){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||L.intersectsSprite(E)){K&&gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(at);const Bt=dt.update(E),Wt=E.material;Wt.visible&&v.push(E,Bt,Wt,X,gt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||L.intersectsObject(E))){const Bt=dt.update(E),Wt=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),gt.copy(E.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),gt.copy(Bt.boundingSphere.center)),gt.applyMatrix4(E.matrixWorld).applyMatrix4(at)),Array.isArray(Wt)){const $t=Bt.groups;for(let Qt=0,jt=$t.length;Qt<jt;Qt++){const Jt=$t[Qt],Te=Wt[Jt.materialIndex];Te&&Te.visible&&v.push(E,Bt,Te,X,gt.z,Jt)}}else Wt.visible&&v.push(E,Bt,Wt,X,gt.z,null)}}const Lt=E.children;for(let Bt=0,Wt=Lt.length;Bt<Wt;Bt++)It(Lt[Bt],B,X,K)}function Kt(E,B,X,K){const $=E.opaque,Lt=E.transmissive,Bt=E.transparent;p.setupLightsView(X),O===!0&&Yt.setGlobalState(_.clippingPlanes,X),Lt.length>0&&le($,Lt,B,X),K&&Ct.viewport(w.copy(K)),$.length>0&&ue($,B,X),Lt.length>0&&ue(Lt,B,X),Bt.length>0&&ue(Bt,B,X),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function le(E,B,X,K){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;const Lt=zt.isWebGL2;st===null&&(st=new li(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")?es:Wn,minFilter:ts,samples:Lt?4:0})),_.getDrawingBufferSize(bt),Lt?st.setSize(bt.x,bt.y):st.setSize(co(bt.x),co(bt.y));const Bt=_.getRenderTarget();_.setRenderTarget(st),_.getClearColor(Y),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();const Wt=_.toneMapping;_.toneMapping=Vn,ue(E,X,K),S.updateMultisampleRenderTarget(st),S.updateRenderTargetMipmap(st);let $t=!1;for(let Qt=0,jt=B.length;Qt<jt;Qt++){const Jt=B[Qt],Te=Jt.object,Je=Jt.geometry,Pe=Jt.material,Sn=Jt.group;if(Pe.side===_n&&Te.layers.test(K.layers)){const Se=Pe.side;Pe.side=Xe,Pe.needsUpdate=!0,de(Te,X,K,Je,Pe,Sn),Pe.side=Se,Pe.needsUpdate=!0,$t=!0}}$t===!0&&(S.updateMultisampleRenderTarget(st),S.updateRenderTargetMipmap(st)),_.setRenderTarget(Bt),_.setClearColor(Y,U),_.toneMapping=Wt}function ue(E,B,X){const K=B.isScene===!0?B.overrideMaterial:null;for(let $=0,Lt=E.length;$<Lt;$++){const Bt=E[$],Wt=Bt.object,$t=Bt.geometry,Qt=K===null?Bt.material:K,jt=Bt.group;Wt.layers.test(X.layers)&&de(Wt,B,X,$t,Qt,jt)}}function de(E,B,X,K,$,Lt){E.onBeforeRender(_,B,X,K,$,Lt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(_,B,X,K,E,Lt),$.transparent===!0&&$.side===_n&&$.forceSinglePass===!1?($.side=Xe,$.needsUpdate=!0,_.renderBufferDirect(X,B,K,$,E,Lt),$.side=qn,$.needsUpdate=!0,_.renderBufferDirect(X,B,K,$,E,Lt),$.side=_n):_.renderBufferDirect(X,B,K,$,E,Lt),E.onAfterRender(_,B,X,K,$,Lt)}function Me(E,B,X){B.isScene!==!0&&(B=Tt);const K=Ut.get(E),$=p.state.lights,Lt=p.state.shadowsArray,Bt=$.state.version,Wt=Nt.getParameters(E,$.state,Lt,B,X),$t=Nt.getProgramCacheKey(Wt);let Qt=K.programs;K.environment=E.isMeshStandardMaterial?B.environment:null,K.fog=B.fog,K.envMap=(E.isMeshStandardMaterial?V:M).get(E.envMap||K.environment),Qt===void 0&&(E.addEventListener("dispose",Mt),Qt=new Map,K.programs=Qt);let jt=Qt.get($t);if(jt!==void 0){if(K.currentProgram===jt&&K.lightsStateVersion===Bt)return Un(E,Wt),jt}else Wt.uniforms=Nt.getUniforms(E),E.onBuild(X,Wt,_),E.onBeforeCompile(Wt,_),jt=Nt.acquireProgram(Wt,$t),Qt.set($t,jt),K.uniforms=Wt.uniforms;const Jt=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Jt.clippingPlanes=Yt.uniform),Un(E,Wt),K.needsLights=dr(E),K.lightsStateVersion=Bt,K.needsLights&&(Jt.ambientLightColor.value=$.state.ambient,Jt.lightProbe.value=$.state.probe,Jt.directionalLights.value=$.state.directional,Jt.directionalLightShadows.value=$.state.directionalShadow,Jt.spotLights.value=$.state.spot,Jt.spotLightShadows.value=$.state.spotShadow,Jt.rectAreaLights.value=$.state.rectArea,Jt.ltc_1.value=$.state.rectAreaLTC1,Jt.ltc_2.value=$.state.rectAreaLTC2,Jt.pointLights.value=$.state.point,Jt.pointLightShadows.value=$.state.pointShadow,Jt.hemisphereLights.value=$.state.hemi,Jt.directionalShadowMap.value=$.state.directionalShadowMap,Jt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Jt.spotShadowMap.value=$.state.spotShadowMap,Jt.spotLightMatrix.value=$.state.spotLightMatrix,Jt.spotLightMap.value=$.state.spotLightMap,Jt.pointShadowMap.value=$.state.pointShadowMap,Jt.pointShadowMatrix.value=$.state.pointShadowMatrix),K.currentProgram=jt,K.uniformsList=null,jt}function yn(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=zs.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Un(E,B){const X=Ut.get(E);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Gi(E,B,X,K,$){B.isScene!==!0&&(B=Tt),S.resetTextureUnits();const Lt=B.fog,Bt=K.isMeshStandardMaterial?B.environment:null,Wt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Dn,$t=(K.isMeshStandardMaterial?V:M).get(K.envMap||Bt),Qt=K.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,jt=!!X.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Jt=!!X.morphAttributes.position,Te=!!X.morphAttributes.normal,Je=!!X.morphAttributes.color;let Pe=Vn;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Pe=_.toneMapping);const Sn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Se=Sn!==void 0?Sn.length:0,ie=Ut.get(K),fr=p.state.lights;if(O===!0&&(Z===!0||E!==x)){const en=E===x&&K.id===k;Yt.setState(K,E,en)}let Ee=!1;K.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==fr.state.version||ie.outputColorSpace!==Wt||$.isBatchedMesh&&ie.batching===!1||!$.isBatchedMesh&&ie.batching===!0||$.isInstancedMesh&&ie.instancing===!1||!$.isInstancedMesh&&ie.instancing===!0||$.isSkinnedMesh&&ie.skinning===!1||!$.isSkinnedMesh&&ie.skinning===!0||$.isInstancedMesh&&ie.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ie.instancingColor===!1&&$.instanceColor!==null||ie.envMap!==$t||K.fog===!0&&ie.fog!==Lt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Yt.numPlanes||ie.numIntersection!==Yt.numIntersection)||ie.vertexAlphas!==Qt||ie.vertexTangents!==jt||ie.morphTargets!==Jt||ie.morphNormals!==Te||ie.morphColors!==Je||ie.toneMapping!==Pe||zt.isWebGL2===!0&&ie.morphTargetsCount!==Se)&&(Ee=!0):(Ee=!0,ie.__version=K.version);let Yn=ie.currentProgram;Ee===!0&&(Yn=Me(K,B,$));let ko=!1,Hi=!1,pr=!1;const Ie=Yn.getUniforms(),$n=ie.uniforms;if(Ct.useProgram(Yn.program)&&(ko=!0,Hi=!0,pr=!0),K.id!==k&&(k=K.id,Hi=!0),ko||x!==E){Ie.setValue(G,"projectionMatrix",E.projectionMatrix),Ie.setValue(G,"viewMatrix",E.matrixWorldInverse);const en=Ie.map.cameraPosition;en!==void 0&&en.setValue(G,gt.setFromMatrixPosition(E.matrixWorld)),zt.logarithmicDepthBuffer&&Ie.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ie.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Hi=!0,pr=!0)}if($.isSkinnedMesh){Ie.setOptional(G,$,"bindMatrix"),Ie.setOptional(G,$,"bindMatrixInverse");const en=$.skeleton;en&&(zt.floatVertexTextures?(en.boneTexture===null&&en.computeBoneTexture(),Ie.setValue(G,"boneTexture",en.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}$.isBatchedMesh&&(Ie.setOptional(G,$,"batchingTexture"),Ie.setValue(G,"batchingTexture",$._matricesTexture,S));const mr=X.morphAttributes;if((mr.position!==void 0||mr.normal!==void 0||mr.color!==void 0&&zt.isWebGL2===!0)&&Q.update($,X,Yn),(Hi||ie.receiveShadow!==$.receiveShadow)&&(ie.receiveShadow=$.receiveShadow,Ie.setValue(G,"receiveShadow",$.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&($n.envMap.value=$t,$n.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),Hi&&(Ie.setValue(G,"toneMappingExposure",_.toneMappingExposure),ie.needsLights&&ls($n,pr),Lt&&K.fog===!0&&St.refreshFogUniforms($n,Lt),St.refreshMaterialUniforms($n,K,it,J,st),zs.upload(G,yn(ie),$n,S)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(zs.upload(G,yn(ie),$n,S),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ie.setValue(G,"center",$.center),Ie.setValue(G,"modelViewMatrix",$.modelViewMatrix),Ie.setValue(G,"normalMatrix",$.normalMatrix),Ie.setValue(G,"modelMatrix",$.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const en=K.uniformsGroups;for(let gr=0,Ec=en.length;gr<Ec;gr++)if(zt.isWebGL2){const Go=en[gr];Vt.update(Go,Yn),Vt.bind(Go,Yn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yn}function ls(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function dr(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,B,X){Ut.get(E.texture).__webglTexture=B,Ut.get(E.depthTexture).__webglTexture=X;const K=Ut.get(E);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=X===void 0,K.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,B){const X=Ut.get(E);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,X=0){R=E,D=B,A=X;let K=!0,$=null,Lt=!1,Bt=!1;if(E){const $t=Ut.get(E);$t.__useDefaultFramebuffer!==void 0?(Ct.bindFramebuffer(G.FRAMEBUFFER,null),K=!1):$t.__webglFramebuffer===void 0?S.setupRenderTarget(E):$t.__hasExternalTextures&&S.rebindTextures(E,Ut.get(E.texture).__webglTexture,Ut.get(E.depthTexture).__webglTexture);const Qt=E.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Bt=!0);const jt=Ut.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(jt[B])?$=jt[B][X]:$=jt[B],Lt=!0):zt.isWebGL2&&E.samples>0&&S.useMultisampledRTT(E)===!1?$=Ut.get(E).__webglMultisampledFramebuffer:Array.isArray(jt)?$=jt[X]:$=jt,w.copy(E.viewport),F.copy(E.scissor),z=E.scissorTest}else w.copy(ot).multiplyScalar(it).floor(),F.copy(ht).multiplyScalar(it).floor(),z=yt;if(Ct.bindFramebuffer(G.FRAMEBUFFER,$)&&zt.drawBuffers&&K&&Ct.drawBuffers(E,$),Ct.viewport(w),Ct.scissor(F),Ct.setScissorTest(z),Lt){const $t=Ut.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,$t.__webglTexture,X)}else if(Bt){const $t=Ut.get(E.texture),Qt=B||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,$t.__webglTexture,X||0,Qt)}k=-1},this.readRenderTargetPixels=function(E,B,X,K,$,Lt,Bt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt){Ct.bindFramebuffer(G.FRAMEBUFFER,Wt);try{const $t=E.texture,Qt=$t.format,jt=$t.type;if(Qt!==pn&&q.convert(Qt)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Jt=jt===es&&(Ft.has("EXT_color_buffer_half_float")||zt.isWebGL2&&Ft.has("EXT_color_buffer_float"));if(jt!==Wn&&q.convert(jt)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(jt===Gn&&(zt.isWebGL2||Ft.has("OES_texture_float")||Ft.has("WEBGL_color_buffer_float")))&&!Jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-K&&X>=0&&X<=E.height-$&&G.readPixels(B,X,K,$,q.convert(Qt),q.convert(jt),Lt)}finally{const $t=R!==null?Ut.get(R).__webglFramebuffer:null;Ct.bindFramebuffer(G.FRAMEBUFFER,$t)}}},this.copyFramebufferToTexture=function(E,B,X=0){const K=Math.pow(2,-X),$=Math.floor(B.image.width*K),Lt=Math.floor(B.image.height*K);S.setTexture2D(B,0),G.copyTexSubImage2D(G.TEXTURE_2D,X,0,0,E.x,E.y,$,Lt),Ct.unbindTexture()},this.copyTextureToTexture=function(E,B,X,K=0){const $=B.image.width,Lt=B.image.height,Bt=q.convert(X.format),Wt=q.convert(X.type);S.setTexture2D(X,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment),B.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,K,E.x,E.y,$,Lt,Bt,Wt,B.image.data):B.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,K,E.x,E.y,B.mipmaps[0].width,B.mipmaps[0].height,Bt,B.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,K,E.x,E.y,Bt,Wt,B.image),K===0&&X.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),Ct.unbindTexture()},this.copyTextureToTexture3D=function(E,B,X,K,$=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Lt=E.max.x-E.min.x+1,Bt=E.max.y-E.min.y+1,Wt=E.max.z-E.min.z+1,$t=q.convert(K.format),Qt=q.convert(K.type);let jt;if(K.isData3DTexture)S.setTexture3D(K,0),jt=G.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)S.setTexture2DArray(K,0),jt=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);const Jt=G.getParameter(G.UNPACK_ROW_LENGTH),Te=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Je=G.getParameter(G.UNPACK_SKIP_PIXELS),Pe=G.getParameter(G.UNPACK_SKIP_ROWS),Sn=G.getParameter(G.UNPACK_SKIP_IMAGES),Se=X.isCompressedTexture?X.mipmaps[$]:X.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Se.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Se.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,E.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,E.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,E.min.z),X.isDataTexture||X.isData3DTexture?G.texSubImage3D(jt,$,B.x,B.y,B.z,Lt,Bt,Wt,$t,Qt,Se.data):X.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),G.compressedTexSubImage3D(jt,$,B.x,B.y,B.z,Lt,Bt,Wt,$t,Se.data)):G.texSubImage3D(jt,$,B.x,B.y,B.z,Lt,Bt,Wt,$t,Qt,Se),G.pixelStorei(G.UNPACK_ROW_LENGTH,Jt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Te),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Je),G.pixelStorei(G.UNPACK_SKIP_ROWS,Pe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Sn),$===0&&K.generateMipmaps&&G.generateMipmap(jt),Ct.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?S.setTextureCube(E,0):E.isData3DTexture?S.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?S.setTexture2DArray(E,0):S.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){D=0,A=0,R=null,Ct.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Mo?"display-p3":"srgb",e.unpackColorSpace=he.workingColorSpace===nr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===we?ai:Fl}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ai?we:Dn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class Rm extends ic{}Rm.prototype.isWebGL1Renderer=!0;class or{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=n}clone(){return new or(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bo extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class sc extends zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ll=new be,uo=new yo,Ps=new ir,Ds=new P;class Cm extends Ae{constructor(t=new $e,e=new sc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ps.copy(n.boundingSphere),Ps.applyMatrix4(s),Ps.radius+=r,t.ray.intersectsSphere(Ps)===!1)return;ll.copy(s).invert(),uo.copy(t.ray).applyMatrix4(ll);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=d,v=m;g<v;g++){const p=c.getX(g);Ds.fromBufferAttribute(u,p),cl(Ds,p,l,s,t,e,this)}}else{const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=d,v=m;g<v;g++)Ds.fromBufferAttribute(u,g),cl(Ds,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function cl(i,t,e,n,s,r,a){const o=uo.distanceSqToPoint(i);if(o<e){const l=new P;uo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}class To extends qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,m=(a-h)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Dt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,s=[],r=[],a=[],o=new P,l=new be;for(let m=0;m<=t;m++){const g=m/t;s[m]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ue(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ue(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ao extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){const n=e||new Dt,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Lm extends Ao{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ro(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,s(a,o,d,m)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Us=new P,$r=new Ro,Kr=new Ro,jr=new Ro;class Pm extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Us.subVectors(s[0],s[1]).add(s[0]),c=Us);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Us.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Us),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),m),v=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),$r.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,p),Kr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,p),jr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&($r.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Kr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),jr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set($r.calc(l),Kr.calc(l),jr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function hl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Dm(i,t){const e=1-i;return e*e*t}function Um(i,t){return 2*(1-i)*i*t}function Im(i,t){return i*i*t}function Zi(i,t,e,n){return Dm(i,t)+Um(i,e)+Im(i,n)}function Nm(i,t){const e=1-i;return e*e*e*t}function Fm(i,t){const e=1-i;return 3*e*e*i*t}function Om(i,t){return 3*(1-i)*i*i*t}function zm(i,t){return i*i*i*t}function Qi(i,t,e,n,s){return Nm(i,t)+Fm(i,e)+Om(i,n)+zm(i,s)}class rc extends Mn{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(t,s.x,r.x,a.x,o.x),Qi(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bm extends Mn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(t,s.x,r.x,a.x,o.x),Qi(t,s.y,r.y,a.y,o.y),Qi(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class oc extends Mn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class km extends Mn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ac extends Mn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Zi(t,s.x,r.x,a.x),Zi(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gm extends Mn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Zi(t,s.x,r.x,a.x),Zi(t,s.y,r.y,a.y),Zi(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lc extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(hl(o,l.x,c.x,h.x,u.x),hl(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}}var ul=Object.freeze({__proto__:null,ArcCurve:Lm,CatmullRomCurve3:Pm,CubicBezierCurve:rc,CubicBezierCurve3:Bm,EllipseCurve:Ao,LineCurve:oc,LineCurve3:km,QuadraticBezierCurve:ac,QuadraticBezierCurve3:Gm,SplineCurve:lc});class Hm extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ul[s.type]().fromJSON(s))}return this}}class Vm extends Hm{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new oc(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ac(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new rc(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new lc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Ao(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Co extends $e{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ue(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,d=new Dt,m=new P,g=new P,v=new P;let p=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,m.x=f*1,m.y=-p,m.z=f*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,m.x=f*1,m.y=-p,m.z=f*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(g)}for(let y=0;y<=e;y++){const _=n+y*h*s,T=Math.sin(_),D=Math.cos(_);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*T,u.y=t[A].y,u.z=t[A].x*D,a.push(u.x,u.y,u.z),d.x=y/e,d.y=A/(t.length-1),o.push(d.x,d.y);const R=l[3*A+0]*T,k=l[3*A+1],x=l[3*A+0]*D;c.push(R,k,x)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const T=_+y*t.length,D=T,A=T+t.length,R=T+t.length+1,k=T+1;r.push(D,A,k),r.push(R,k,A)}this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("uv",new _e(o,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.points,t.segments,t.phiStart,t.phiLength)}}class ke extends Co{constructor(t=1,e=1,n=4,s=8){const r=new Vm;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new ke(t.radius,t.length,t.capSegments,t.radialSegments)}}class Js extends $e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new P,h=new Dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pe extends $e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],m=[];let g=0;const v=[],p=n/2;let f=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(m,2));function y(){const T=new P,D=new P;let A=0;const R=(e-t)/n;for(let k=0;k<=r;k++){const x=[],w=k/r,F=w*(e-t)+t;for(let z=0;z<=s;z++){const Y=z/s,U=Y*l+o,H=Math.sin(U),J=Math.cos(U);D.x=F*H,D.y=-w*n+p,D.z=F*J,u.push(D.x,D.y,D.z),T.set(H,R,J).normalize(),d.push(T.x,T.y,T.z),m.push(Y,1-w),x.push(g++)}v.push(x)}for(let k=0;k<s;k++)for(let x=0;x<r;x++){const w=v[x][k],F=v[x+1][k],z=v[x+1][k+1],Y=v[x][k+1];h.push(w,F,Y),h.push(F,z,Y),A+=6}c.addGroup(f,A,0),f+=A}function _(T){const D=g,A=new Dt,R=new P;let k=0;const x=T===!0?t:e,w=T===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,p*w,0),d.push(0,w,0),m.push(.5,.5),g++;const F=g;for(let z=0;z<=s;z++){const U=z/s*l+o,H=Math.cos(U),J=Math.sin(U);R.x=x*J,R.y=p*w,R.z=x*H,u.push(R.x,R.y,R.z),d.push(0,w,0),A.x=H*.5+.5,A.y=J*.5*w+.5,m.push(A.x,A.y),g++}for(let z=0;z<s;z++){const Y=D+z,U=F+z;T===!0?h.push(U,U+1,Y):h.push(U+1,U,Y),k+=3}c.addGroup(f,k,T===!0?1:2),f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class is extends pe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new is(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ar extends $e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new P,T=new P,D=new P;for(let A=0;A<e.length;A+=3)m(e[A+0],_),m(e[A+1],T),m(e[A+2],D),l(_,T,D,y)}function l(y,_,T,D){const A=D+1,R=[];for(let k=0;k<=A;k++){R[k]=[];const x=y.clone().lerp(T,k/A),w=_.clone().lerp(T,k/A),F=A-k;for(let z=0;z<=F;z++)z===0&&k===A?R[k][z]=x:R[k][z]=x.clone().lerp(w,z/F)}for(let k=0;k<A;k++)for(let x=0;x<2*(A-k)-1;x++){const w=Math.floor(x/2);x%2===0?(d(R[k][w+1]),d(R[k+1][w]),d(R[k][w])):(d(R[k][w+1]),d(R[k+1][w+1]),d(R[k+1][w]))}}function c(y){const _=new P;for(let T=0;T<r.length;T+=3)_.x=r[T+0],_.y=r[T+1],_.z=r[T+2],_.normalize().multiplyScalar(y),r[T+0]=_.x,r[T+1]=_.y,r[T+2]=_.z}function h(){const y=new P;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const T=p(y)/2/Math.PI+.5,D=f(y)/Math.PI+.5;a.push(T,1-D)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const _=a[y+0],T=a[y+2],D=a[y+4],A=Math.max(_,T,D),R=Math.min(_,T,D);A>.9&&R<.1&&(_<.2&&(a[y+0]+=1),T<.2&&(a[y+2]+=1),D<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,_){const T=y*3;_.x=t[T+0],_.y=t[T+1],_.z=t[T+2]}function g(){const y=new P,_=new P,T=new P,D=new P,A=new Dt,R=new Dt,k=new Dt;for(let x=0,w=0;x<r.length;x+=9,w+=6){y.set(r[x+0],r[x+1],r[x+2]),_.set(r[x+3],r[x+4],r[x+5]),T.set(r[x+6],r[x+7],r[x+8]),A.set(a[w+0],a[w+1]),R.set(a[w+2],a[w+3]),k.set(a[w+4],a[w+5]),D.copy(y).add(_).add(T).divideScalar(3);const F=p(D);v(A,w+0,y,F),v(R,w+2,_,F),v(k,w+4,T,F)}}function v(y,_,T,D){D<0&&y.x===1&&(a[_]=y.x-1),T.x===0&&T.z===0&&(a[_]=D/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ar(t.vertices,t.indices,t.radius,t.details)}}class Zs extends ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zs(t.radius,t.detail)}}class Lo extends ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lo(t.radius,t.detail)}}class fe extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new P,d=new P,m=[],g=[],v=[],p=[];for(let f=0;f<=n;f++){const y=[],_=f/n;let T=0;f===0&&a===0?T=.5/e:f===n&&l===Math.PI&&(T=-.5/e);for(let D=0;D<=e;D++){const A=D/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(A+T,1-_),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){const _=h[f][y+1],T=h[f][y],D=h[f+1][y],A=h[f+1][y+1];(f!==0||a>0)&&m.push(_,T,A),(f!==n-1||l<Math.PI)&&m.push(T,D,A)}this.setIndex(m),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xn extends $e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new P,u=new P,d=new P;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const v=g/s*r,p=m/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const v=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,f=(s+1)*(m-1)+g,y=(s+1)*m+g;a.push(v,p,y),a.push(p,f,y)}this.setIndex(a),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ee extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const dl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Wm{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}}const Xm=new Wm;class Po{constructor(t){this.manager=t!==void 0?t:Xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Po.DEFAULT_MATERIAL_NAME="__DEFAULT";class qm extends Po{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=dl.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=ns("img");function l(){h(),dl.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Ym extends Po{constructor(t){super(t)}load(t,e,n,s){const r=new qe,a=new qm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class lr extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class Do extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Jr=new be,fl=new P,pl=new P;class Uo{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fl.setFromMatrixPosition(t.matrixWorld),e.position.copy(fl),pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pl),e.updateMatrixWorld(),Jr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class $m extends Uo{constructor(){super(new Oe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=js*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Km extends lr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new $m}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ml=new be,$i=new P,Zr=new P;class jm extends Uo{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$i.setFromMatrixPosition(t.matrixWorld),n.position.copy($i),Zr.copy(n.position),Zr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Zr),n.updateMatrixWorld(),s.makeTranslation(-$i.x,-$i.y,-$i.z),ml.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml)}}class Bs extends lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Jm extends Uo{constructor(){super(new jl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cc extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Jm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class hc{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=gl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function gl(){return(typeof performance>"u"?Date:performance).now()}class Zm{constructor(t,e,n=0,s=1/0){this.ray=new yo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new So,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return fo(t,this,n,e),n.sort(vl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fo(t[s],this,n,e);return n.sort(vl),n}}function vl(i,t){return i.distance-t.distance}function fo(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)fo(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_o}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_o);const Gt=i=>document.getElementById(i);function He(i){const t=document.createElement("div");return t.innerHTML=i.trim(),t.firstElementChild}const as=()=>Gt("app");function cr(i){i.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.add("show")))}function ss(i,t=600){return i.classList.remove("show"),new Promise(e=>setTimeout(()=>{i.classList.remove("on"),e()},t))}let _l=0;function ii(i){let t=document.querySelector(".toast");t||(t=He('<div class="toast"></div>'),document.body.appendChild(t)),t.textContent=i,t.classList.add("on"),clearTimeout(_l),_l=window.setTimeout(()=>t.classList.remove("on"),2600)}const xl=i=>new Promise(t=>setTimeout(t,i)),Ki={char:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4" fill="#22e4ff"/><path d="M4 21c0-5 3.5-8 8-8s8 3 8 8z" fill="#2a8aff"/></svg>',inv:'<svg width="22" height="22" viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="14" rx="3" fill="#ffb02e"/><path d="M8 7V5a4 4 0 018 0v2" stroke="#fff" stroke-width="2" fill="none"/></svg>',col:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L2 9.4l7-.8z" fill="#ffd23a"/></svg>',mis:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff4a5a"/><circle cx="12" cy="12" r="6" fill="#fff"/><circle cx="12" cy="12" r="3" fill="#ff4a5a"/></svg>',evt:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M13 1L4 14h6l-1 9 10-14h-6z" fill="#ffe23a"/></svg>',fr:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="8" cy="8" r="3.5" fill="#22e4ff"/><circle cx="16.5" cy="9" r="3" fill="#8aff4a"/><path d="M1 20c0-4 3-6 7-6s7 2 7 6zM13 20c0-3 2-5 5-5s5 2 5 5z" fill="#2a8aff"/></svg>',set:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4 4l3 3M17 17l3 3M20 4l-3 3M7 17l-3 3" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',bell:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2a6 6 0 00-6 6v5l-2 3h16l-2-3V8a6 6 0 00-6-6z" fill="#ffb02e"/><circle cx="12" cy="20" r="2.4" fill="#ffb02e"/></svg>',coin:'<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:-3px"><circle cx="12" cy="12" r="10" fill="#b8740a"/><circle cx="12" cy="12" r="8.2" fill="#ffd23a"/><circle cx="12" cy="12" r="5.4" fill="none" stroke="#e29a10" stroke-width="1.6"/></svg>'},po=["#22e4ff","#ffb02e","#ff4a8a","#8aff4a","#b08aff","#ff6a3a"],Qm=(i,t)=>`<div class="pav" style="border-color:${po[i%6]};background:linear-gradient(#10285a,#07102a);color:${po[i%6]}">${t.slice(0,1).toUpperCase()}</div>`;class t0{constructor(){this.ctx=null,this.vol={master:.8,music:.5,sfx:.8},this.musicTimer=0,this.musicStep=0,this.musicNext=0,this.musicOn=!1,this.musicKind="none"}init(){if(this.ctx){this.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.musicG=e.createGain(),this.sfxG=e.createGain();const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.musicG.connect(this.master),this.sfxG.connect(this.master),this.master.connect(n),n.connect(e.destination);const s=e.sampleRate;this.noiseB=e.createBuffer(1,s,e.sampleRate);const r=this.noiseB.getChannelData(0);for(let a=0;a<s;a++)r[a]=Math.random()*2-1;this.applyVol()}resume(){try{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}catch{}}get ready(){return!!this.ctx&&this.ctx.state==="running"}setVol(t,e){this.vol[t]=e,this.applyVol()}applyVol(){this.ctx&&(this.master.gain.value=this.vol.master,this.musicG.gain.value=this.vol.music,this.sfxG.gain.value=this.vol.sfx)}osc(t,e,n,s,r,a,o,l){const c=this.ctx,h=c.createOscillator(),u=c.createGain();h.type=t,h.frequency.setValueAtTime(e,n),o&&h.frequency.exponentialRampToValueAtTime(o,n+s*.85);let d=h;if(l){const m=c.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(l,n),m.frequency.exponentialRampToValueAtTime(Math.max(180,l*.15),n+s),h.connect(m),d=m}d.connect(u),u.gain.setValueAtTime(1e-4,n),u.gain.linearRampToValueAtTime(r,n+.01),u.gain.exponentialRampToValueAtTime(8e-4,n+s),u.connect(a),h.start(n),h.stop(n+s+.05)}noise(t,e,n,s,r,a,o=.7){const l=this.ctx,c=l.createBufferSource(),h=l.createGain(),u=l.createBiquadFilter();c.buffer=this.noiseB,u.type=s,u.frequency.value=r,u.Q.value=o,c.connect(u),u.connect(h),h.gain.setValueAtTime(n,t),h.gain.exponentialRampToValueAtTime(8e-4,t+e),h.connect(a),c.start(t,Math.random()*.4),c.stop(t+e+.05)}now(){return this.ctx?this.ctx.currentTime:0}sting(){if(!this.ready)return;const t=this.ctx,e=t.currentTime+.05,n=this.sfxG;this.osc("sine",55,e,3.6,.5,n,48),this.osc("sine",110,e+.1,3.4,.25,n),[220,330,440,660,880].forEach((s,r)=>this.osc("triangle",s,e+.9+r*.07,2.6,.09,n)),this.noise(e+1.9,1.4,.12,"highpass",6e3,n),this.osc("sawtooth",880,e+1.9,.9,.05,n,1760,4e3)}click(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("square",880,t,.06,.07,this.sfxG,1200)}hover(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("sine",1400,t,.04,.03,this.sfxG)}confirm(){if(!this.ready)return;const t=this.ctx.currentTime;[0,4,7].forEach((e,n)=>this.osc("triangle",523*Math.pow(2,e/12),t+n*.07,.3,.12,this.sfxG))}deny(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("square",200,t,.18,.1,this.sfxG,120)}pickup(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("triangle",660,t,.12,.12,this.sfxG),this.osc("triangle",990,t+.07,.2,.12,this.sfxG)}hit(t){if(!this.ready)return;const e=this.ctx.currentTime;this.osc("square",t?1800:1100,e,.07,.09,this.sfxG),t&&this.osc("square",2400,e+.04,.09,.07,this.sfxG)}step(t){if(!this.ready)return;const e=this.ctx.currentTime;this.noise(e,.07,.07+t*.02,"lowpass",500+t*120,this.sfxG)}jump(){if(!this.ready)return;const t=this.ctx.currentTime;this.noise(t,.12,.1,"bandpass",600,this.sfxG)}land(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("sine",110,t,.18,.25,this.sfxG,50),this.noise(t,.1,.12,"lowpass",400,this.sfxG)}reload(t){if(!this.ready)return;const e=this.ctx.currentTime;t===0?(this.noise(e,.05,.2,"highpass",3e3,this.sfxG),this.osc("square",300,e,.05,.08,this.sfxG)):(this.noise(e,.04,.25,"highpass",2500,this.sfxG),this.osc("square",500,e,.06,.1,this.sfxG,250))}empty(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("square",700,t,.03,.08,this.sfxG)}shot(t){if(!this.ready)return;const e=this.ctx.currentTime,n=this.sfxG,s={rifle:[3200,120,.3,.22],smg:[4200,150,.2,.16],pistol:[2600,170,.24,.18],shotgun:[1800,80,.5,.35],sniper:[2400,70,.7,.55]},[r,a,o,l]=s[t]||s.rifle;this.noise(e,o,l,"lowpass",r,n),this.osc("sine",a*1.6,e,o*.7,l*1.2,n,a*.35),this.noise(e,.03,l*.6,"highpass",5e3,n)}explode(){if(!this.ready)return;const t=this.ctx.currentTime;this.noise(t,.9,.5,"lowpass",900,this.sfxG),this.osc("sine",90,t,.8,.6,this.sfxG,30)}playMusic(t){this.musicKind=t,this.ctx&&(clearInterval(this.musicTimer),this.musicOn=t!=="none",this.musicOn&&(this.musicStep=0,this.musicNext=this.ctx.currentTime+.1,this.musicTimer=window.setInterval(()=>this.schedule(),40)))}schedule(){if(!this.ctx||!this.musicOn||this.ctx.state!=="running")return;const t=this.ctx,e=this.musicG,n=this.musicKind==="victory"?112:88,s=60/n/4;for(;this.musicNext<t.currentTime+.25;){const r=this.musicStep,a=this.musicNext,o=Math.floor(r/16)%8,l=r%16,c=[45,41,48,43,45,41,52,47][o],h=u=>440*Math.pow(2,(u-69)/12);l===0&&([0,7,12,15].forEach(u=>this.osc("triangle",h(c+12+u),a,s*15,.05,e)),this.osc("sine",h(c),a,s*14,.2,e)),l%4===0&&this.osc("sine",120,a,.22,.2,e,40),(l===4||l===12)&&this.noise(a,.12,.06,"bandpass",1800,e),l%2===0&&o>=2&&this.osc("sawtooth",h(c+24+[0,3,7,10,12,10,7,3][l/2%8]),a,s*1.5,.04,e,0,2600),l%4===2&&this.noise(a,.04,.04,"highpass",8e3,e),this.musicStep++,this.musicNext+=s}}}const kt=new t0,e0=`<svg id="emb" viewBox="-70 -76 140 152"><defs>
<linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#9aa6b8"/><stop offset=".5" stop-color="#f4f8ff"/><stop offset=".7" stop-color="#7a8698"/><stop offset="1" stop-color="#dfe8f6"/></linearGradient>
<linearGradient id="sw" gradientUnits="userSpaceOnUse" x1="-90" y1="-90" x2="-40" y2="-40"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="0 0;190 190" dur="1.6s" begin="2.2s" fill="freeze"/></linearGradient>
<clipPath id="ec"><path id="ep" d="M0-70L58-8 38 6 0-34-38 6-58-8Z M-52 14L-30 24 0 56 30 24 52 14 0 72Z"/></clipPath></defs>
<g fill="url(#mg)"><path d="M0-70L60-6 40 8 0-32-40 8-60-6Z"/><path d="M-54 16L-30 28 0 62 30 28 54 16 0 74Z" opacity=".96"/><path d="M-18 6L0-10 18 6 0 22Z"/></g>
<g clip-path="url(#ec)"><rect x="-80" y="-80" width="160" height="160" fill="url(#sw)"/></g>
<path d="M0-70L60-6 40 8 0-32" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".8"/></svg>`;async function n0(){const i=He(`<div class="scr" id="intro">${e0}<div class="nm hd" id="inm">DUSKWAY</div></div>`);as().appendChild(i),i.classList.add("on","show"),i.style.opacity="1";let t=!1;const e=()=>{t=!0};addEventListener("keydown",e),i.addEventListener("pointerdown",()=>{kt.init(),kt.resume()}),kt.init();const n=async s=>{const r=performance.now();for(;performance.now()-r<s&&!t;)await xl(40)};await n(900),Gt("emb").classList.add("on"),kt.sting(),await n(2300),Gt("inm").classList.add("on"),await n(2600),i.style.transition="opacity 1s",i.style.opacity="0",await xl(t?100:1100),removeEventListener("keydown",e),i.remove()}async function i0(i,t){const e=i.reduce((r,a)=>r+a.weight,0);let n=0;const s={};for(const r of i){t({pct:Math.round(n/e*100),label:r.label,group:r.group,statuses:s}),await new Promise(a=>requestAnimationFrame(()=>a(null)));try{const a=await r.run();s[r.group]=a==="offline"||s[r.group]==="offline"?"offline":"ok"}catch(a){console.error("load task failed",r.label,a),s[r.group]="error"}n+=r.weight}t({pct:100,label:"Ready",group:"battlefield",statuses:s})}async function s0(i){const t=He(`<div class="scr" id="load"><canvas id="lc"></canvas>
  <div class="logoFS hd"><span class="o a">Free</span><span class="o b" style="top:calc(100% - 1em)">Strike</span><span class="a">Free</span><span class="b">Strike</span><span class="tag">DROP IN. FIGHT HARD. OWN THE ZONE.</span></div>
  <div class="lbox"><div class="llab" id="llab">Starting</div><div class="lpct" id="lpct">0%</div><div class="lbar"><i id="lfill"></i></div>
  <div class="lst"><span id="s_assets"><b></b>Game assets</span><span id="s_server"><b></b>Servers</span><span id="s_battlefield"><b></b>Battlefield</span></div></div></div>`);as().appendChild(t),cr(t);const e=Gt("lc"),n=e.getContext("2d");let s=0,r=0,a=!0,o=0;const l=()=>{s=e.width=innerWidth,r=e.height=innerHeight};l(),addEventListener("resize",l);const c=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),s:.3+Math.random()*.9,r:1+Math.random()*2.2}));function h(){if(!a)return;o+=.016;const d=n.createLinearGradient(0,0,0,r);d.addColorStop(0,"#050a1e"),d.addColorStop(.55,"#142a58"),d.addColorStop(.78,"#c8692a"),d.addColorStop(1,"#2a1208"),n.fillStyle=d,n.fillRect(0,0,s,r),n.save(),n.translate(s*.7,r*.32);for(let p=0;p<7;p++){n.rotate(o*.12+p*.9);const f=n.createRadialGradient(0,0,10,0,0,r*.5);f.addColorStop(0,"rgba(34,228,255,.0)"),f.addColorStop(.5,"rgba(34,228,255,.08)"),f.addColorStop(1,"rgba(34,228,255,0)"),n.fillStyle=f,n.beginPath(),n.ellipse(0,0,r*.55,r*.12,0,0,6.3),n.fill()}n.restore();const m=n.createRadialGradient(s*.25,r*.66,5,s*.25,r*.66,r*.38);m.addColorStop(0,"rgba(255,200,100,.95)"),m.addColorStop(.3,"rgba(255,140,50,.5)"),m.addColorStop(1,"rgba(255,100,40,0)"),n.fillStyle=m,n.fillRect(0,0,s,r);const g=(p,f,y,_,T)=>{n.fillStyle=y,n.beginPath(),n.moveTo(0,r);for(let D=0;D<=s;D+=12){const A=D/s;n.lineTo(D,r*p-Math.abs(Math.sin(A*T+_))*f-Math.sin(A*T*2.3+_*2)*f*.35)}n.lineTo(s,r),n.fill()};g(.7,r*.16,"#1a2a4a",.5,5),g(.78,r*.12,"#0e1a34",2,7),g(.86,r*.1,"#070e20",4,9),n.fillStyle="#050a18";for(let p=0;p<9;p++){const f=s*(.08+p*.105),y=r*(.05+p*37%7*.012);n.fillRect(f,r*.86-y,s*.04,y+r*.2),p%2&&(n.fillStyle="#22e4ff",n.fillRect(f+6,r*.86-y+6,6,3),n.fillStyle="#050a18")}c.forEach(p=>{p.y-=7e-4*p.s,p.x+=Math.sin(o+p.r)*2e-4,p.y<-.02&&(p.y=1.02,p.x=Math.random()),n.fillStyle=`rgba(255,${150+p.s*80|0},60,${.3+p.s*.5})`,n.beginPath(),n.arc(p.x*s,p.y*r,p.r,0,6.3),n.fill()});for(let p=0;p<4;p++){const f=((o*.012+p*.27)%1.2-.1)*s,y=r*(.2+p*.06)+Math.sin(o+p)*6;n.fillStyle=p%2?"#22e4ff":"#ffb02e",n.beginPath(),n.arc(f,y,14,Math.PI,0),n.fill(),n.strokeStyle="#fff8",n.lineWidth=1,n.beginPath(),n.moveTo(f-14,y),n.lineTo(f,y+24),n.lineTo(f+14,y),n.stroke(),n.fillStyle="#0a1430",n.fillRect(f-2,y+22,4,7)}const v=n.createRadialGradient(s/2,r/2,r*.3,s/2,r/2,r*.9);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(1,"rgba(0,0,0,.65)"),n.fillStyle=v,n.fillRect(0,0,s,r),requestAnimationFrame(h)}h();const u=(d,m)=>{const g=Gt("s_"+d);g&&(g.className=m)};u("assets",""),u("server",""),u("battlefield",""),await i0(i,d=>{Gt("lpct").textContent=d.pct+"%",Gt("lfill").style.width=d.pct+"%",Gt("llab").textContent=d.label.toUpperCase(),u(d.group,"warn");for(const m in d.statuses)m!==d.group&&u(m,d.statuses[m]==="ok"?"ok":d.statuses[m]==="offline"?"warn":"err")}),await new Promise(d=>setTimeout(d,450)),await ss(t,700),a=!1,t.remove()}const uc="fs_profiles_v1",Io="fs_current_v1",dc="fs_settings_v1";function No(i,t){try{const e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function Fo(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}const Xn=()=>new Date().toISOString().slice(0,10),Qs=i=>100+i*60,r0={gfx:"medium",master:.8,music:.5,sfx:.8,mouse:1,touch:1,layout:"right",lang:"English"},re=Object.assign({},r0,No(dc,{}));function si(){Fo(dc,re)}const ks=[{id:"kills10",title:"Destroy 10 targets",goal:10,reward:60},{id:"head3",title:"Land 3 headshots",goal:3,reward:80},{id:"loot3",title:"Collect 3 items",goal:3,reward:50},{id:"explore2",title:"Visit 2 training zones",goal:2,reward:70}];function fc(i,t,e){return{id:"FS-"+Array.from(crypto.getRandomValues(new Uint8Array(4))).map(s=>s.toString(16).padStart(2,"0")).join("").toUpperCase(),name:i,avatar:e,created:Date.now(),guest:t,level:1,xp:0,credits:500,kills:0,wins:0,matches:0,shots:0,hits:0,headshots:0,history:[],loadout:{outfit:5,helmet:0,back:0,gloves:0,boots:0,accent:0},unlocked:["outfit5","outfit6","outfit7","outfit8","outfit0","helmet0","back0","gloves0","boots0","accent0"],missions:{},missionDay:Xn(),claimedDay:"",claimedMissions:[],visited:[]}}let Ni=No(uc,[]),oe=null;function mo(){Fo(uc,Ni)}function ki(){(oe&&!oe.guest||oe&&oe.guest)&&mo()}function o0(){const i=No(Io,"");return Ni.find(t=>t.id===i)||null}function hr(i){for(const t of["outfit6","outfit7","outfit8"])i.unlocked.includes(t)||i.unlocked.push(t);i.unlocked.includes("outfit5")||(i.unlocked.push("outfit5"),i.loadout.outfit=5),oe=i,Fo(Io,i.id),pc(),mo()}function a0(){oe=null;try{localStorage.removeItem(Io)}catch{}}function pc(){oe&&oe.missionDay!==Xn()&&(oe.missionDay=Xn(),oe.missions={},oe.claimedMissions=[],oe.visited=[])}function l0(){const i=fc("Guest"+Math.floor(1e3+Math.random()*9e3),!0,Math.floor(Math.random()*6));return Ni.push(i),hr(i),i}async function mc(i,t){const e=new TextEncoder,n=await crypto.subtle.importKey("raw",e.encode(i),"PBKDF2",!1,["deriveBits"]),s=await crypto.subtle.deriveBits({name:"PBKDF2",salt:e.encode(t),iterations:12e4,hash:"SHA-256"},n,256);return Array.from(new Uint8Array(s)).map(r=>r.toString(16).padStart(2,"0")).join("")}async function c0(i,t,e){if(i=i.trim(),!/^[A-Za-z0-9_]{3,16}$/.test(i))return{ok:!1,err:"Username: 3-16 letters, numbers or _"};if(t.length<6)return{ok:!1,err:"Password needs at least 6 characters"};if(Ni.some(s=>s.name.toLowerCase()===i.toLowerCase()))return{ok:!1,err:"That username is already used on this device"};const n=fc(i,!1,e);return n.salt=Array.from(crypto.getRandomValues(new Uint8Array(12))).map(s=>s.toString(16).padStart(2,"0")).join(""),n.pwHash=await mc(t,n.salt),Ni.push(n),hr(n),{ok:!0,p:n}}async function h0(i,t){const e=Ni.find(n=>!n.guest&&n.name.toLowerCase()===i.trim().toLowerCase());return!e||!e.salt||!e.pwHash?{ok:!1,err:"No account with that username on this device"}:await mc(t,e.salt)!==e.pwHash?{ok:!1,err:"Wrong password"}:(hr(e),{ok:!0,p:e})}function Oo(i){if(!oe)return 0;oe.xp+=i;let t=0;for(;oe.xp>=Qs(oe.level);)oe.xp-=Qs(oe.level),oe.level++,oe.credits+=100,t++;return ki(),t}function Is(i,t=1){oe&&(pc(),oe.missions[i]=(oe.missions[i]||0)+t,ki())}function u0(i){if(!oe)return 0;const t=ks.find(e=>e.id===i);return!t||oe.claimedMissions.includes(i)||(oe.missions[i]||0)<t.goal?0:(oe.claimedMissions.push(i),oe.credits+=t.reward,Oo(40),ki(),t.reward)}function d0(){return!oe||oe.claimedDay===Xn()?0:(oe.claimedDay=Xn(),oe.credits+=150,Oo(30),ki(),150)}function f0(){return new Promise(i=>{const t=o0();let e=t?"login":"guest",n=0;const s=He(`<div class="scr" id="auth"><div class="acard panel"><h2 class="hd" style="color:#22e4ff">Free Strike</h2><div style="text-align:center;font-size:11px;letter-spacing:.3em;color:#ffb02e;margin-bottom:14px">DUSKWAY</div>
    <div class="tabs"><button data-m="guest">Guest</button><button data-m="new">Create</button><button data-m="login">Login</button></div><div id="afrm"></div><div class="err" id="aerr"></div>
    <div class="note">Profiles are stored on this device for now. Online cloud accounts arrive with the multiplayer server stage, so there is no password recovery yet.</div></div></div>`);as().appendChild(s),cr(s);function r(){s.querySelectorAll(".tabs button").forEach(h=>h.classList.toggle("sel",h.dataset.m===e)),Gt("aerr").textContent="";const l=Gt("afrm");e==="guest"&&(l.innerHTML='<span class="lbl">PLAY INSTANTLY</span><div class="note" style="margin:0 0 14px">A guest profile gets a random name and a unique player ID. You can still earn XP and credits on this device.</div><button class="btn am" id="go" style="width:100%;font-size:26px">Play as guest</button>'),e==="new"&&(l.innerHTML=`<span class="lbl">USERNAME</span><input id="u" maxlength="16" autocomplete="off" placeholder="3-16 letters or numbers"><span class="lbl">PASSWORD</span><input id="p" type="password" placeholder="at least 6 characters"><span class="lbl">AVATAR</span><div class="avs">${po.map((h,u)=>`<div class="av ${u===n?"sel":""}" data-a="${u}" style="background:#0a1430;color:${h};border-color:${u===n?"#fff":h+"66"}">${"FSTRIKE"[u]}</div>`).join("")}</div><button class="btn" id="go" style="width:100%;margin-top:16px;font-size:24px">Create profile</button>`),e==="login"&&(l.innerHTML=`<span class="lbl">USERNAME</span><input id="u" value="${t&&!t.guest?t.name:""}" autocomplete="off"><span class="lbl">PASSWORD</span><input id="p" type="password"><button class="btn" id="go" style="width:100%;margin-top:16px;font-size:24px">Login</button>${t&&t.guest?`<button class="btn gh" id="rg" style="width:100%;margin-top:10px">Continue as ${t.name}</button>`:""}`),l.querySelectorAll(".av").forEach(h=>h.addEventListener("click",()=>{n=+h.dataset.a,kt.click(),r()}));const c=document.getElementById("rg");c&&c.addEventListener("click",()=>{hr(t),o()}),Gt("go").addEventListener("click",a)}async function a(){kt.init(),kt.click();const l=Gt("aerr");if(e==="guest")return l0(),o();const c=Gt("u").value,h=Gt("p").value;l.textContent="Working...";const u=e==="new"?await c0(c,h,n):await h0(c,h);if(!u.ok){l.textContent=u.err||"Error",kt.deny();return}o()}s.querySelectorAll(".tabs button").forEach(l=>l.addEventListener("click",()=>{e=l.dataset.m,kt.click(),r()}));async function o(){kt.confirm(),await ss(s,500),s.remove(),i()}r()})}const Gs=document.getElementById("gl");let mn;function p0(){mn=new ic({canvas:Gs,antialias:re.gfx!=="low",powerPreference:"high-performance"}),mn.outputColorSpace=we,mn.toneMapping=Al,mn.toneMappingExposure=1.05,go(),addEventListener("resize",go)}const vn=()=>({low:{pr:.75,shadow:0,mapSize:0,far:90,props:.5},medium:{pr:1,shadow:1,mapSize:1024,far:150,props:.8},high:{pr:Math.min(2,devicePixelRatio||1),shadow:2,mapSize:2048,far:240,props:1}})[re.gfx];function go(){const i=vn();mn.setPixelRatio(Math.min(i.pr,devicePixelRatio||1)),mn.setSize(innerWidth,innerHeight,!1),mn.shadowMap.enabled=i.shadow>0,mn.shadowMap.type=bl}function m0(i,t,e){const n=document.createElement("canvas");n.width=8,n.height=256;const s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,256);r.addColorStop(0,i),r.addColorStop(.55,t),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,8,256);const a=new To(n);return a.colorSpace=we,a}function gc(i,t,e,n=900){const s=new Rt(new fe(n,24,16),new me({map:m0(i,t,e),side:Xe,fog:!1,depthWrite:!1}));return s.renderOrder=-10,s}function Ns(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function g0(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Ns(e,n)*(1-a)+Ns(e+1,n)*a)*(1-o)+(Ns(e,n+1)*(1-a)+Ns(e+1,n+1)*a)*o}function zo(i,t,e=4){let n=.5,s=1,r=0;for(let a=0;a<e;a++)r+=n*g0(i*s,t*s),s*=2,n*=.5;return r}const Qr={};function sn(i){const t=document.createElement("canvas");return t.width=t.height=i,t}let Hs=1;function ce(){return Hs=Hs*1664525+1013904223>>>0,Hs/4294967296}function rn(i,t=1,e=!0){const n=new To(i);return n.wrapS=n.wrapT=Xs,n.repeat.set(t,t),n.anisotropy=4,e&&(n.colorSpace=we),n}function Rn(i,t,e,n,s){for(let r=0;r<e;r++){i.fillStyle=n[Math.floor(ce()*n.length)];const a=1+ce()*s;i.fillRect(ce()*t,ce()*t,a,a)}}const vc={concrete(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#8a8f98",e.fillRect(0,0,256,256),Rn(e,256,5e3,["#7a7f88","#9a9fa8","#6a6f78","#a8adb6"],3),e.strokeStyle="rgba(30,34,44,.5)",e.lineWidth=2,e.strokeRect(1,1,254,254),e.strokeStyle="rgba(30,34,44,.25)",e.lineWidth=1;for(let n=0;n<6;n++){e.beginPath();let s=ce()*256,r=ce()*256;e.moveTo(s,r);for(let a=0;a<6;a++)s+=(ce()-.5)*30,r+=(ce()-.5)*30,e.lineTo(s,r);e.stroke()}return rn(t)},asphalt(){const t=sn(256),e=t.getContext("2d");return e.fillStyle="#34383f",e.fillRect(0,0,256,256),Rn(e,256,7e3,["#2a2e35","#444850","#3c4048","#50545c"],2.5),rn(t)},grass(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#3d6b3a",e.fillRect(0,0,256,256),Rn(e,256,6e3,["#35602f","#4a7d44","#2e5428","#5a8f50","#6a9a55"],3);for(let n=0;n<1400;n++){e.strokeStyle=["#4f8a46","#3a6f35","#6aa05a"][Math.floor(ce()*3)],e.lineWidth=1;const s=ce()*256,r=ce()*256;e.beginPath(),e.moveTo(s,r),e.lineTo(s+(ce()-.5)*4,r-3-ce()*5),e.stroke()}return rn(t)},sand(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#c9a96e",e.fillRect(0,0,256,256),Rn(e,256,6e3,["#b8975a","#d8ba80","#c0a064","#e0c68e"],2);for(let n=0;n<12;n++)e.strokeStyle="rgba(150,115,60,.18)",e.lineWidth=3,e.beginPath(),e.moveTo(0,ce()*256),e.bezierCurveTo(256*.3,ce()*256,256*.7,ce()*256,256,ce()*256),e.stroke();return rn(t)},metal(){const t=sn(256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#59616e"),n.addColorStop(1,"#3e4550"),e.fillStyle=n,e.fillRect(0,0,256,256),e.strokeStyle="rgba(0,0,0,.45)",e.lineWidth=2,e.strokeRect(2,2,252,252),e.strokeRect(256/2,2,0,252);for(const[s,r]of[[10,10],[246,10],[10,246],[246,246]])e.fillStyle="#2a2f38",e.beginPath(),e.arc(s,r,4,0,6.3),e.fill(),e.fillStyle="#7a8494",e.beginPath(),e.arc(s-1,r-1,1.6,0,6.3),e.fill();Rn(e,256,2500,["rgba(255,255,255,.07)","rgba(0,0,0,.1)"],2),e.fillStyle="rgba(255,255,255,.05)";for(let s=0;s<256;s+=6)e.fillRect(0,s,256,1);return rn(t)},container(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#b8601e",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)e.fillStyle=n%32?"rgba(0,0,0,.18)":"rgba(255,255,255,.08)",e.fillRect(n,0,8,256);return e.strokeStyle="rgba(0,0,0,.5)",e.lineWidth=6,e.strokeRect(3,3,250,250),Rn(e,256,1600,["rgba(80,30,0,.35)","rgba(255,200,140,.15)"],3),rn(t)},crate(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#8a6a3c",e.fillRect(0,0,256,256);for(let n=0;n<8;n++)e.fillStyle=n%2?"#7a5c32":"#957545",e.fillRect(0,n*32,256,30),e.fillStyle="rgba(0,0,0,.25)",e.fillRect(0,n*32+30,256,2);return e.strokeStyle="#4a361c",e.lineWidth=12,e.strokeRect(6,6,244,244),e.beginPath(),e.moveTo(6,6),e.lineTo(250,250),e.stroke(),Rn(e,256,1500,["rgba(0,0,0,.2)","rgba(255,230,180,.12)"],2),rn(t)},rock(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#6e6a66",e.fillRect(0,0,256,256),Rn(e,256,6e3,["#5e5a56","#7e7a76","#4e4a46","#8e8a86"],5);for(let n=0;n<24;n++){e.strokeStyle="rgba(20,18,16,.3)",e.lineWidth=1.5,e.beginPath();let s=ce()*256,r=ce()*256;e.moveTo(s,r);for(let a=0;a<5;a++)s+=(ce()-.5)*40,r+=(ce()-.5)*40,e.lineTo(s,r);e.stroke()}return rn(t)},hexfloor(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#0c1428",e.fillRect(0,0,256,256);const n=32,s=n*Math.sqrt(3);for(let r=-1;r<6;r++)for(let a=-1;a<6;a++){const o=a*n*1.5,l=r*s+(a%2?s/2:0);e.beginPath();for(let c=0;c<6;c++){const h=Math.PI/3*c;e[c?"lineTo":"moveTo"](o+(n-2)*Math.cos(h),l+(n-2)*Math.sin(h))}e.closePath(),e.fillStyle="#121d38",e.fill(),e.strokeStyle="rgba(34,228,255,.35)",e.lineWidth=1.5,e.stroke()}return rn(t)},water(){const t=sn(256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#0e4a6e"),n.addColorStop(1,"#0a3552"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let s=0;s<90;s++){e.strokeStyle=`rgba(160,230,255,${.06+ce()*.12})`,e.lineWidth=1+ce()*1.5,e.beginPath();const r=ce()*256,a=ce()*256;e.moveTo(r,a),e.bezierCurveTo(r+10,a-4,r+24,a+4,r+36,a),e.stroke()}return rn(t)},fabric(){const t=sn(128),e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=3)e.fillStyle="rgba(0,0,0,.09)",e.fillRect(n,0,1,128),e.fillRect(0,n,128,1);return Rn(e,128,1200,["rgba(0,0,0,.08)","rgba(255,255,255,.1)"],2),rn(t)},camo(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#4a5240",e.fillRect(0,0,256,256);for(const n of["#3a4232","#5e6650","#2e3428"]){e.fillStyle=n;for(let s=0;s<18;s++){e.beginPath();const r=ce()*256,a=ce()*256;e.ellipse(r,a,14+ce()*26,8+ce()*16,ce()*3,0,6.3),e.fill()}}return rn(t)}},v0=Object.keys(vc);function _c(i){return Qr[i]||(Hs=7+i.length*31,Qr[i]=vc[i]()),Qr[i]}function tn(i,t=1,e=t){const n=_c(i).clone();return n.needsUpdate=!0,n.repeat.set(t,e),n}const _0=""+new URL("op_front-Cq_7WknU.jpg",import.meta.url).href,x0=""+new URL("op_back-mNc0y2aY.jpg",import.meta.url).href,M0=""+new URL("en_front-VbpwDmVv.jpg",import.meta.url).href,y0=""+new URL("en_back-3CTdMb3n.jpg",import.meta.url).href,S0=""+new URL("bl_front-bLQ3e9G6.jpg",import.meta.url).href,E0=""+new URL("bl_back-oJnM-M8T.jpg",import.meta.url).href,w0=""+new URL("sd_front-DEjW_2lN.jpg",import.meta.url).href,b0=""+new URL("sd_back-C8zkYFIU.jpg",import.meta.url).href,Ml={opF:[492,1364],opB:[511,1366],enF:[537,1369],enB:[594,1368],blF:[753,1333],blB:[783,1303],sdF:[613,1371],sdB:[589,1366]},to={};function yl(i){if(!to[i]){const t=new Ym().load(i);t.colorSpace=we,t.anisotropy=4,to[i]=t}return to[i]}const Vs=[{name:"Midnight Ops",main:3099266,sec:1780300,accent:2286847},{name:"Desert Fox",main:9071676,sec:5916196,accent:16756782},{name:"Forest Ranger",main:3824182,sec:2504991,accent:12124010},{name:"Crimson Edge",main:4856354,sec:1837582,accent:16730714},{name:"Arctic Wolf",main:13621476,sec:9082536,accent:5943551},{name:"Vortex Operative",main:11545130,sec:1711138,accent:3866490},{name:"Shadow Enforcer",main:2830656,sec:1316379,accent:10509055},{name:"Blue Striker",main:2775760,sec:1316379,accent:3856639},{name:"Iron Warden",main:4870712,sec:1711128,accent:16754746}],Fs={5:"op",6:"en",7:"bl",8:"sd"},eo={op:{F:_0,B:x0,rz:-.1},en:{F:M0,B:y0,rz:-.17},bl:{F:S0,B:E0,rz:-.2},sd:{F:w0,B:b0,rz:-.22}},T0=["Tactical Visor","Headset Beanie","Field Cap","Hooded Mask"],A0=["Assault Pack","Radio Pack","Jet Frame","None"],xc=[1711656,16756782,2286847,15265269],Mc=[1316381,5915168,2767402,12634324],ji=[2286847,16756782,16730762,9109322,11569919],Sl=new ee({color:14264190,roughness:.7});class Bo{constructor(t){this.lo=t,this.root=new se,this.hips=new se,this.torso=new se,this.head=new se,this.shL=new se,this.shR=new se,this.elL=new se,this.elR=new se,this.hipL=new se,this.hipR=new se,this.knL=new se,this.knR=new se,this.hand=new se,this.gear=new se,this.weapon=null,this.accentMats=[],this.time=0,this.recoil=0,this.aiming=!1,this.moveSpeed=0,this.drone=new se,this.rz=.08,this.glow=[],this.root.add(this.hips),this.build(t)}mat(t,e="fabric",n=.78,s=1){return new ee({color:t,roughness:n,map:tn(e,s)})}add(t,e,n,s=0,r=0,a=0){const o=new Rt(e,n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,t.add(o),o}setLoadout(t){this.lo=t,this.build(t)}build(t){const e=this.weapon;for(e&&e.parent?.remove(e);this.hips.children.length;)this.hips.remove(this.hips.children[0]);if(this.accentMats=[],this.rz=Fs[t.outfit]?eo[Fs[t.outfit]].rz:.08,Fs[t.outfit]){this.buildPhoto(Fs[t.outfit]),e&&this.hand.add(e);return}const n=Vs[t.outfit%Vs.length],s=ji[t.accent%ji.length],r=this.mat(n.main),a=this.mat(n.sec),o=this.mat(xc[t.gloves%4],"fabric",.6),l=this.mat(Mc[t.boots%4],"fabric",.55),c=new ee({color:s,emissive:s,emissiveIntensity:1.1,roughness:.35});this.accentMats.push(c);const h=new ee({color:new ne(n.sec).multiplyScalar(1.15),roughness:.6,metalness:.15,map:tn("camo",1)});this.hips.position.y=.96,this.hips.rotation.set(0,0,0),this.add(this.hips,new ke(.17,.12,6,14),a,0,0,0).scale.set(1.15,.9,.85),this.torso=new se,this.torso.position.y=.1,this.hips.add(this.torso),this.add(this.torso,new ke(.19,.3,8,18),r,0,.3,0).scale.set(1.15,1,.78),this.add(this.torso,new wt(.46,.4,.27),h,0,.36,0),this.add(this.torso,new wt(.3,.3,.05),a,0,.4,.15),this.add(this.torso,new wt(.28,.02,.06),c,0,.5,.17);for(const g of[-1,1])this.add(this.torso,new wt(.1,.12,.07),a,g*.12,.2,.15);this.add(this.torso,new wt(.5,.06,.3),a,0,.1,0),this.add(this.torso,new wt(.06,.06,.06),c,0,.1,.17),this.add(this.torso,new pe(.06,.07,.1,10),Sl,0,.62,0),this.head=new se,this.head.position.set(0,.76,0),this.torso.add(this.head),this.add(this.head,new fe(.115,20,16),Sl,0,0,0).scale.set(.95,1.08,1);for(const g of[-1,1])this.add(this.head,new fe(.014,8,6),new me({color:1118481}),g*.04,.015,.108);this.add(this.head,new wt(.05,.012,.01),new me({color:8010282}),0,-.05,.108),this.buildHelmet(t.helmet%4,r,a,c);const u=g=>{const v=g<0?this.shL:this.shR,p=g<0?this.elL:this.elR;for(;v.children.length;)v.remove(v.children[0]);for(;p.children.length;)p.remove(p.children[0]);return v.position.set(g*.27,.5,0),this.torso.add(v),this.add(v,new fe(.075,12,10),h,0,0,0),this.add(v,new ke(.052,.2,6,10),r,0,-.14,0),p.position.set(0,-.29,0),v.add(p),this.add(p,new ke(.046,.2,6,10),r,0,-.13,0),this.add(p,new wt(.1,.02,.1),c,0,-.04,0),this.add(p,new fe(.058,10,8),o,0,-.29,0),p};u(-1);const d=u(1);this.hand=new se,this.hand.position.set(0,-.3,0),d.add(this.hand);const m=g=>{const v=g<0?this.hipL:this.hipR,p=g<0?this.knL:this.knR;for(;v.children.length;)v.remove(v.children[0]);for(;p.children.length;)p.remove(p.children[0]);v.position.set(g*.1,-.05,0),this.hips.add(v),this.add(v,new ke(.075,.3,6,12),a,0,-.2,0),this.add(v,new wt(.17,.12,.17),r,0,-.14,0),p.position.set(0,-.44,0),v.add(p),this.add(p,new ke(.062,.3,6,12),a,0,-.2,0),this.add(p,new fe(.07,10,8),h,0,.01,.025),this.add(p,new wt(.15,.1,.2),l,0,-.43,.04),this.add(p,new wt(.14,.17,.14),l,0,-.35,-.01),this.add(p,new wt(.152,.015,.2),c,0,-.395,.04)};m(-1),m(1),this.buildBack(t.back%4,a,r,c),this.root.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),e&&this.hand.add(e)}buildPhoto(t){const e=Ml[t+"F"],n=Ml[t+"B"],s=t==="op",r=t==="en",a=t==="bl",o=t==="sd",l=yl(eo[t].F),c=yl(eo[t].B),h={tF:{value:l},tB:{value:c},uMinY:{value:0},uH:{value:1},uKF:{value:1},uKB:{value:1}},u=new ee({color:16777215,roughness:.62,metalness:.04});u.onBeforeCompile=F=>{Object.assign(F.uniforms,h),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 rp; attribute vec3 rn; varying vec3 vRp; varying vec3 vRn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRp = rp; vRn = rn;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tF; uniform sampler2D tB; uniform float uMinY; uniform float uH; uniform float uKF; uniform float uKB; varying vec3 vRp; varying vec3 vRn;`).replace("#include <map_fragment>","float vy = (vRp.y - uMinY) / uH; vec3 cf = texture2D(tF, vec2(0.5 + vRp.x * uKF, vy)).rgb; vec3 cb = texture2D(tB, vec2(0.5 - vRp.x * uKB, vy)).rgb; diffuseColor.rgb *= mix(cb, cf, smoothstep(-0.25, 0.25, vRn.z));")};const d=(F,z,Y,U,H)=>this.add(z,F,u,Y,U,H),m=o?1.38:r?1.3:1.2,g=o?.9:r?.8:.77,v=o?.27:r?.245:a?.235:.225,p=o?.075:r?.06:.056,f=o?.068:r?.054:.05;this.hips.position.y=.96,this.hips.rotation.set(0,0,0),d(new ke(.165,.1,6,14),this.hips,0,0,0).scale.set(o?1.3:1.2,.9,.9),this.torso=new se,this.torso.position.y=.1,this.hips.add(this.torso),d(new ke(.18,.2,8,18),this.torso,0,.27,0).scale.set(m,1,g),d(new pe(.055,.065,.12,10),this.torso,0,.58,0),this.head=new se,this.head.position.set(0,.67,.01),this.torso.add(this.head),d(new fe(.105,24,18),this.head,0,0,0).scale.set(.95,1.18,1.05),s&&(d(new fe(.11,12,10),this.torso,0,.55,-.09).scale.set(1.1,.8,.9),d(new wt(.3,.38,.13),this.torso,0,.33,-.2)),r&&(d(new pe(.075,.095,.15,14),this.torso,0,.6,0),d(new wt(.32,.36,.06),this.torso,0,.34,-.17)),a&&(d(new pe(.075,.095,.12,14),this.torso,0,.6,0),d(new wt(.3,.34,.05),this.torso,0,.34,-.15)),o&&(d(new wt(.34,.4,.17),this.torso,0,.34,-.22),d(new wt(.3,.32,.06),this.torso,0,.36,.16),d(new wt(.4,.07,.3),this.torso,0,.02,0));const y=F=>{const z=F<0?this.shL:this.shR,Y=F<0?this.elL:this.elR;for(;z.children.length;)z.remove(z.children[0]);for(;Y.children.length;)Y.remove(Y.children[0]);return z.position.set(F*v,.47,0),this.torso.add(z),d(new fe(o?.085:r?.07:.055,12,10),z,0,-.01,0),d(new ke(p,.2,6,10),z,0,-.14,0),Y.position.set(0,-.29,0),z.add(Y),d(new ke(f,.2,6,10),Y,0,-.13,0),o&&d(new pe(.082,.075,.22,10),Y,0,-.14,0),d(new fe(o?.066:.058,10,8),Y,0,-.3,0).scale.set(1,1.15,1),Y};y(-1);const _=y(1);this.hand=new se,this.hand.position.set(0,-.31,0),_.add(this.hand);const T=F=>{const z=F<0?this.hipL:this.hipR,Y=F<0?this.knL:this.knR;for(;z.children.length;)z.remove(z.children[0]);for(;Y.children.length;)Y.remove(Y.children[0]);z.position.set(F*.095,-.05,0),this.hips.add(z),z.rotation.z=F*(a?.18:r?.15:o?.1:0),d(new ke(o?.092:.085,.25,6,12),z,0,-.2,0),Y.position.set(0,-.4,0),z.add(Y),d(new ke(o?.07:.066,.34,6,12),Y,0,-.24,0),d(new wt(.14,.13,.06),Y,0,0,.07),d(new wt(.14,.1,.24),Y,0,-.47,.05),d(new wt(.14,.14,.14),Y,0,-.41,-.01)};T(-1),T(1),s?(d(new fe(.112,14,10),this.head,0,.035,-.012).scale.set(1,.8,1.04),d(new xn(.1,.05,10,20),this.torso,0,.56,-.01).rotation.x=Math.PI/2-.3,d(new wt(.075,.46,.03),this.torso,.02,.34,.145).rotation.z=.6,d(new wt(.16,.12,.03),this.torso,.13,.46,.125).rotation.z=-.25):r?(d(new wt(.16,.34,.04),this.torso,0,.36,.13),d(new wt(.5,.06,.28),this.torso,0,.02,0)):a?(d(new fe(.11,12,10),this.head,0,.05,-.01).scale.set(1,.75,1.05),d(new wt(.2,.06,.2),this.hips,0,.08,0).scale.set(1.2,1,.85)):d(new fe(.108,12,8,0,Math.PI*2,0,Math.PI*.5),this.head,0,.02,0).scale.set(1,.9,1.05);for(const F of[-1,1]){const z=F<0?this.knL:this.knR;d(new wt(.12,.3,.05),z,0,-.22,.062),d(new wt(.15,.07,.19),z,0,-.5,.06)}this.shL.rotation.set(0,0,this.rz),this.shR.rotation.set(0,0,-this.rz),this.root.updateMatrixWorld(!0);const D=[];this.root.traverse(F=>{F.isMesh&&F.material!==void 0&&D.push(F)});let A=1e9,R=-1e9;const k=new P,x=new P;for(const F of D){const z=F.geometry.attributes.position;for(let Y=0;Y<z.count;Y++)k.fromBufferAttribute(z,Y).applyMatrix4(F.matrixWorld),A=Math.min(A,k.y),R=Math.max(R,k.y)}for(const F of D){const z=F.geometry,Y=z.attributes.position,U=z.attributes.normal,H=new Float32Array(Y.count*3),J=new Float32Array(Y.count*3),it=new te().getNormalMatrix(F.matrixWorld);for(let j=0;j<Y.count;j++)k.fromBufferAttribute(Y,j).applyMatrix4(F.matrixWorld),x.fromBufferAttribute(U,j).applyMatrix3(it).normalize(),H.set([k.x,k.y,k.z],j*3),J.set([x.x,x.y,x.z],j*3);z.setAttribute("rp",new Ye(H,3)),z.setAttribute("rn",new Ye(J,3))}const w=R-A;if(h.uMinY.value=A,h.uH.value=w,h.uKF.value=e[1]/w/e[0],h.uKB.value=n[1]/w/n[0],this.glow=[],s){for(this.root.add(this.drone);this.drone.children.length;)this.drone.remove(this.drone.children[0]);const F=new ee({color:5858155,roughness:.4,metalness:.7}),z=new ee({color:1382172,roughness:.6}),Y=new ee({color:3866490,emissive:1493072,emissiveIntensity:.9});this.glow=[Y],this.add(this.drone,new fe(.11,14,10),F,0,0,0).scale.set(1.2,.8,1.1),this.add(this.drone,new fe(.05,12,10),Y,0,0,.1);for(const U of[-1,1]){this.add(this.drone,new pe(.03,.035,.1,10),z,U*.16,.02,0).rotation.z=Math.PI/2;const H=this.add(this.drone,new wt(.1,.01,.07),F,U*.09,.07,-.02);H.rotation.z=U*.4}this.drone.position.set(-.6,1.95,.1)}else this.drone.parent&&this.drone.parent.remove(this.drone);this.root.traverse(F=>{F.isMesh&&(F.castShadow=!0)})}buildHelmet(t,e,n,s){const r=this.head,a=new ee({color:new ne(Vs[this.lo.outfit%5].sec).multiplyScalar(1.3),roughness:.4,metalness:.3}),o=new ee({color:660516,roughness:.1,metalness:.9,emissive:ji[this.lo.accent%5],emissiveIntensity:.35});if(t===0&&(this.add(r,new fe(.142,22,14,0,Math.PI*2,0,Math.PI*.62),a,0,.02,-.005).scale.set(1,1,1.05),this.add(r,new wt(.2,.05,.05),o,0,0,.1),this.add(r,new wt(.21,.012,.052),s,0,.032,.103),this.add(r,new wt(.03,.06,.1),n,-.14,-.01,0),this.add(r,new wt(.03,.06,.1),n,.14,-.01,0),this.add(r,new wt(.02,.02,.22),s,0,.14,0)),t===1){this.add(r,new fe(.128,20,12,0,Math.PI*2,0,Math.PI*.5),e,0,.03,0),this.add(r,new xn(.12,.012,8,24,Math.PI),n,0,.04,0).rotation.set(0,0,0);for(const l of[-1,1])this.add(r,new pe(.04,.04,.045,14),n,l*.125,0,0).rotation.z=Math.PI/2,this.add(r,new fe(.014,8,6),s,l*.152,0,0);this.add(r,new pe(.004,.004,.1,6),n,-.12,-.05,.05).rotation.x=.8}if(t===2){this.add(r,new fe(.128,20,12,0,Math.PI*2,0,Math.PI*.5),a,0,.03,0),this.add(r,new wt(.2,.014,.12),a,0,.03,.12),this.add(r,new wt(.06,.02,.03),s,0,.06,.13);for(let l=0;l<14;l++)this.add(r,new fe(.04,8,6),new ee({color:3811866,roughness:1}),Math.cos(l/14*6.3)*.1,-.04+Math.random()*.03,-.09-Math.abs(Math.sin(l/14*6.3))*.02)}t===3&&(this.add(r,new fe(.14,20,14),e,0,0,-.008).scale.set(1,1.08,1.05),this.add(r,new wt(.21,.07,.04),new ee({color:330258,emissive:ji[this.lo.accent%5],emissiveIntensity:.9}),0,.01,.12),this.add(r,new is(.08,.18,10),e,0,0,-.17).rotation.x=-Math.PI/2+.5,this.add(r,new wt(.17,.09,.05),n,0,-.07,.115))}buildBack(t,e,n,s){const r=this.torso;if(t!==3){if(t===0){this.add(r,new wt(.34,.44,.18),e,0,.36,-.22),this.add(r,new wt(.3,.1,.14),n,0,.62,-.22),this.add(r,new wt(.22,.012,.19),s,0,.36,-.22);for(const a of[-1,1])this.add(r,new wt(.07,.18,.06),n,a*.2,.3,-.22)}if(t===1&&(this.add(r,new wt(.26,.36,.14),e,0,.36,-.2),this.add(r,new pe(.008,.008,.55,6),s,.1,.8,-.2),this.add(r,new fe(.02,8,6),s,.1,1.07,-.2),this.add(r,new wt(.2,.08,.02),s,0,.42,-.275)),t===2){this.add(r,new wt(.36,.4,.14),e,0,.38,-.2);for(const a of[-1,1])this.add(r,new pe(.06,.07,.5,14),n,a*.14,.3,-.3),this.add(r,new pe(.045,.05,.05,14),s,a*.14,.03,-.3),this.add(r,new is(.05,.12,12),new me({color:6737151,transparent:!0,opacity:.55}),a*.14,-.05,-.3).rotation.x=Math.PI}}}setWeapon(t){if(this.weapon&&this.weapon.parent?.remove(this.weapon),t){t.rotation.y=Math.PI;const e=new se;e.add(t),e.position.set(0,-.04,-.02),e.rotation.set(Math.PI/2,0,0),this.hand.add(e),this.weapon=e}else this.weapon=null}shoot(){this.recoil=1}update(t,e,n=1){this.time+=t*n;const s=this.time;this.drone.parent&&(this.drone.position.y=1.95+Math.sin(this.time*2.2)*.06,this.drone.rotation.y=Math.sin(this.time*.8)*.5,this.glow.forEach(A=>A.emissiveIntensity=.8+Math.sin(this.time*3)*.25)),this.recoil=Math.max(0,this.recoil-t*8);const r=Math.sin,a=this.hips,o=!!this.weapon,l=(this.aiming||e==="shoot"||e==="reload")&&o;let c=.96,h=0,u=0,d=0,m=0,g=0,v=0,p=0,f=this.rz,y=-this.rz,_=-.3,T=-.3,D=0;if(e==="idle")c+=r(s*1.6)*.006,v=r(s*1.6)*.03,p=-r(s*1.6)*.03,u=-.03,d=.03,D=r(s*.7)*.03,_=-.25,T=-.25;else if(e==="walk"||e==="run"||e==="sprint"||e==="crouchwalk"){const A=e==="walk"?7:e==="run"?10:e==="sprint"?13:6,R=e==="walk"?.55:e==="run"?.85:e==="sprint"?1.1:.5,k=s*A;u=r(k)*R,d=-r(k)*R,m=Math.max(0,-r(k+.9))*R*1.3,g=Math.max(0,r(k+.9))*R*1.3,c+=Math.abs(r(k))*.03*R-.01,v=-r(k)*R*.9,p=r(k)*R*.9,_=-.4-R*.5,T=-.4-R*.5,h=e==="sprint"?.28:e==="run"?.12:.04,D=r(k)*.12,e==="crouchwalk"&&(c-=.28,u-=.5,d-=.5,m+=.9,g+=.9,h=.2)}else e==="jump"?(u=-.7,d=.25,m=1,g=.4,v=-1,p=-1,f=.6,y=-.6,c+=0,h=.05):e==="land"?(c-=.16,u=-.6,d=-.6,m=1.1,g=1.1,h=.25):e==="crouch"?(c-=.3,u=-.95,d=-.8,m=1.7,g=1.55,h=.2,v=-.2,p=-.2):e==="victory"&&(c+=Math.abs(r(s*5))*.07,p=-2.9+r(s*8)*.15,y=-.25,T=-.25,v=-.2+r(s*5)*.25,f=.4,u=r(s*5)*.15,d=-r(s*5)*.15,D=r(s*2.5)*.35);if(e==="reload"&&(v=-.9,f=-.4,_=-1.5),a.position.y=c,a.rotation.x=h,this.torso.rotation.y=D,this.torso.rotation.x=-h*.6,this.hipL.rotation.x=u,this.hipR.rotation.x=d,this.knL.rotation.x=m,this.knR.rotation.x=g,this.shL.rotation.set(v,0,f),this.shR.rotation.set(p,0,y),this.elL.rotation.x=_,this.elR.rotation.x=T,l){const A=this.recoil*.12;this.shR.rotation.set(-1.38+A,-.22,-.1),this.elR.rotation.x=-.15,this.shL.rotation.set(-1.4+A,.55,.3),this.elL.rotation.x=-.6,this.torso.rotation.y=-.18,this.torso.rotation.x-=.02+this.recoil*.05,e==="reload"?(this.shL.rotation.set(-.9+r(s*9)*.2,.2,.55),this.elL.rotation.x=-1.4,this.weapon&&this.weapon.rotation.set(Math.PI/2+.5,0,.35)):this.weapon&&this.weapon.rotation.set(Math.PI/2,0,0)}else o&&(this.shR.rotation.set(-.7,-.15,-.1),this.elR.rotation.x=-.9,this.shL.rotation.x=Math.min(this.shL.rotation.x,-.6),this.shL.rotation.z=.35,this.elL.rotation.x=-1,this.weapon&&this.weapon.rotation.set(Math.PI/2-.35,0,0))}}const Ti={pistol:{id:"pistol",name:"Rook P-9",cat:"Pistol",dmg:26,pellets:1,rate:4.5,mag:12,reload:1.4,range:70,spread:.008,recoil:.9,auto:!1,zoom:1.15,sound:"pistol",blurb:"Reliable sidearm. Accurate and quick to draw."},smg:{id:"smg",name:"Ember-9",cat:"Submachine gun",dmg:13,pellets:1,rate:14,mag:32,reload:1.9,range:55,spread:.022,recoil:.7,auto:!0,zoom:1.2,sound:"smg",blurb:"Very high fire rate for close fights."},rifle:{id:"rifle",name:"VX-7 Vanguard",cat:"Assault rifle",dmg:21,pellets:1,rate:9,mag:30,reload:2.2,range:110,spread:.014,recoil:1,auto:!0,zoom:1.35,sound:"rifle",blurb:"All-round automatic rifle. Balanced damage and range."},shotgun:{id:"shotgun",name:"Thunder-12",cat:"Shotgun",dmg:11,pellets:9,rate:1.3,mag:6,reload:2.8,range:28,spread:.07,recoil:2.4,auto:!1,zoom:1.15,sound:"shotgun",blurb:"Devastating up close, weak at range."},sniper:{id:"sniper",name:"Longwatch X",cat:"Sniper rifle",dmg:95,pellets:1,rate:.85,mag:5,reload:3.2,range:260,spread:.002,recoil:3.2,auto:!1,zoom:3.4,sound:"sniper",blurb:"One-shot power at extreme range. Hold aim to zoom."}},tr=["pistol","smg","rifle","shotgun","sniper"],je=new ee({color:1843504,metalness:.7,roughness:.38}),on=new ee({color:3818068,metalness:.6,roughness:.45}),Os=new ee({color:16756782,metalness:.4,roughness:.35,emissive:6961664}),no=new ee({color:2286847,emissive:2286847,emissiveIntensity:1.2,roughness:.3});function ge(i,t,e,n,s=0,r=0,a=0){const o=new Rt(new wt(i,t,e),n);return o.position.set(s,r,a),o.castShadow=!0,o}function Bn(i,t,e,n=0,s=0,r=0,a=12){const o=new Rt(new pe(i,i,t,a),e);return o.rotation.x=Math.PI/2,o.position.set(n,s,r),o.castShadow=!0,o}function ur(i){const t=new se,e=new Ae;return e.name="muzzle",i==="pistol"&&(t.add(ge(.05,.07,.26,on,0,.02,-.1),ge(.045,.1,.06,je,0,-.06,0),ge(.052,.012,.2,no,0,.058,-.1),Bn(.014,.1,je,0,.02,-.28)),e.position.set(0,.02,-.34)),i==="smg"&&(t.add(ge(.06,.1,.38,je,0,.02,-.15),ge(.04,.2,.06,on,0,-.14,-.12),ge(.05,.12,.06,je,0,-.08,.04),Bn(.016,.22,on,0,.03,-.45),ge(.062,.014,.3,Os,0,.075,-.15),ge(.04,.05,.16,on,0,0,.22)),e.position.set(0,.03,-.57)),i==="rifle"&&(t.add(ge(.07,.11,.55,je,0,.02,-.2),ge(.06,.09,.3,on,0,0,-.6),Bn(.018,.34,je,0,.03,-.9),ge(.045,.2,.08,on,0,-.15,-.12),ge(.05,.14,.07,je,0,-.1,.06),ge(.07,.1,.3,on,0,-.01,.38),ge(.05,.05,.14,je,0,.1,-.22),ge(.072,.014,.4,no,0,.078,-.2),ge(.062,.012,.28,Os,0,0,-.6)),e.position.set(0,.03,-1.08)),i==="shotgun"&&(t.add(ge(.07,.1,.4,on,0,.02,-.1),Bn(.026,.8,je,0,.04,-.7),Bn(.022,.55,on,0,-.02,-.55),ge(.06,.07,.24,Os,0,-.02,-.5),ge(.05,.14,.07,je,0,-.1,.06),ge(.07,.11,.34,je,0,-.01,.34)),e.position.set(0,.04,-1.1)),i==="sniper"&&(t.add(ge(.065,.1,.6,je,0,.02,-.15),Bn(.016,.8,on,0,.03,-.95),Bn(.036,.36,je,0,.12,-.2),Bn(.045,.06,no,0,.12,-.4),ge(.05,.16,.06,je,0,-.12,.04),ge(.06,.1,.4,on,0,-.01,.42),ge(.05,.14,.05,on,0,-.12,-.3),ge(.1,.01,.1,Os,0,0,-1.3)),e.position.set(0,.03,-1.4)),t.add(e),t}const El={outfit:[0,300,300,350,400,0,0,0,0],helmet:[0,200,150,250],back:[0,150,300,0],gloves:[0,80,80,80],boots:[0,80,80,80],accent:[0,60,60,60,60]};function R0(){return new Promise(i=>{const t=oe;let e="training",n=!0,s=2;const r=new bo;r.fog=new or(1714256,24,330);const a=new Oe(36,innerWidth/innerHeight,.1,2500),o=()=>{a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix()};o(),addEventListener("resize",o),r.add(gc("#050b22","#27427e","#e8905a")),r.add(new Do(11060479,4864554,1.5));const l=new cc(16763024,2.1);l.position.set(-4,6,9),l.castShadow=vn().shadow>0,l.shadow.mapSize.set(vn().mapSize||512,vn().mapSize||512);const c=l.shadow.camera;c.left=-6,c.right=6,c.top=7,c.bottom=-3,c.far=30,l.shadow.bias=-5e-4,r.add(l);const h=new Bs(2286847,60,16);h.position.set(3.2,2.2,3),r.add(h);const u=new Bs(16756782,40,14);u.position.set(-3.2,2,-2.5),r.add(u);const d=new Km(16777215,140,16,.55,.6);d.position.set(0,7,2.5),d.target.position.set(0,.9,0),d.castShadow=!1,r.add(d,d.target);const m=tn("hexfloor",3,3),g=tn("metal",1,1),v=new Rt(new pe(2.6,2.9,.4,48),new ee({map:m,metalness:.6,roughness:.4,color:11189213}));v.position.y=-.2,v.receiveShadow=!0,r.add(v);const p=new Rt(new xn(2.45,.04,8,72),new me({color:2286847}));p.rotation.x=Math.PI/2,p.position.y=.01,r.add(p);const f=new Rt(new xn(1.5,.025,8,60),new me({color:16756782}));f.rotation.x=Math.PI/2,f.position.y=.012,r.add(f);const y=new Rt(new wt(18,.5,14),new ee({map:tn("metal",8,6),metalness:.5,roughness:.55,color:9082538}));y.position.set(0,-.65,-1),y.receiveShadow=!0,r.add(y);const _=new ee({map:g,metalness:.7,roughness:.4,color:8030884});for(const N of[-6.5,6.5])for(const et of[-5.2,3.2]){const Q=new Rt(new wt(.5,7,.5),_);Q.position.set(N,3.2,et),Q.castShadow=!0,r.add(Q);const ut=new Rt(new wt(.06,6.4,.06),new me({color:et<0?2286847:16756782}));ut.position.set(N+(N>0?-.28:.28),3.2,et),r.add(ut)}for(const N of[-5.2,3.2]){const et=new Rt(new wt(14,.4,.5),_);et.position.set(0,6.8,N),r.add(et)}for(const N of[-6.5,6.5]){const et=new Rt(new wt(.5,.4,8.7),_);et.position.set(N,6.8,-1),r.add(et)}for(let N=-3;N<=3;N++){const et=new Rt(new wt(.15,.2,8.7),_);et.position.set(N*2,6.95,-1),r.add(et)}for(let N=-8;N<=8;N++){const et=new Rt(new pe(.04,.04,1,8),_);et.position.set(N*1.05,.2,-6.6),r.add(et)}const T=new Rt(new wt(17.6,.06,.08),new me({color:2286847}));T.position.set(0,.7,-6.6),r.add(T);function D(N,et,Q,ut){const mt=new se,q=new Rt(new wt(1.8,.9,.7),_);q.position.y=.45,q.castShadow=!0,mt.add(q);const Et=new Rt(new Pn(1.5,.7),new me({map:R(ut),side:_n}));return Et.position.set(0,1.35,.1),Et.rotation.x=-.15,mt.add(Et),mt.position.set(N,0,et),mt.rotation.y=Q,r.add(mt),Et}const A=[D(-5,-3.2,.5,2286847),D(5,-3.2,-.5,16756782),D(-5.6,.2,1.2,2286847)];function R(N){const et=document.createElement("canvas");et.width=256,et.height=120;const Q=et.getContext("2d");Q.fillStyle="#04101e",Q.fillRect(0,0,256,120),Q.strokeStyle="#"+N.toString(16).padStart(6,"0"),Q.lineWidth=2,Q.strokeRect(3,3,250,114);for(let mt=0;mt<9;mt++)Q.fillStyle=Q.strokeStyle,Q.globalAlpha=.6,Q.fillRect(12,14+mt*11,20+mt*53%150,5);Q.globalAlpha=1,Q.beginPath();for(let mt=0;mt<12;mt++)Q.lineTo(150+mt*8,80-Math.sin(mt*1.3)*30);Q.stroke();const ut=new To(et);return ut.colorSpace=we,ut}const k=tn("crate",1,1);for(const[N,et,Q]of[[4.6,-.6,.9],[5.3,.4,.7],[-5.2,-1.6,.8]]){const ut=new Rt(new wt(Q,Q,Q),new ee({map:k,roughness:.8}));ut.position.set(N,Q/2,et),ut.rotation.y=N,ut.castShadow=!0,r.add(ut)}const x=new se;x.position.set(-4.2,1.3,.8),r.add(x);const w=new Rt(new pe(.5,.6,.9,20),_);w.position.set(-4.2,.45,.8),r.add(w);const F=new Rt(new Lo(.42,2),new me({color:2286847,wireframe:!0,transparent:!0,opacity:.6}));x.add(F);const z=new Rt(new xn(.55,.01,6,40),new me({color:16756782}));z.rotation.x=1.2,x.add(z);const Y=new Pn(420,420,150,150);Y.rotateX(-Math.PI/2);const U=Y.attributes.position,H=new Float32Array(U.count*3);for(let N=0;N<U.count;N++){const et=U.getX(N),Q=U.getZ(N),ut=Math.hypot(et,Q)/190,mt=zo(et*.018+5,Q*.018+5,5);let q=(1-ut*ut)*34*(.35+mt)-6+mt*8;ut>1&&(q=-6),U.setY(N,q);const Et=new ne;q<.8?Et.set(14205064):q<14?Et.set(4160064).lerp(new ne(2906672),mt):q<26?Et.set(8024940):Et.set(15397112),H[N*3]=Et.r,H[N*3+1]=Et.g,H[N*3+2]=Et.b}Y.setAttribute("color",new Ye(H,3)),Y.computeVertexNormals();const J=new Rt(Y,new ee({vertexColors:!0,roughness:.95,flatShading:!0}));J.position.set(40,-4,-300),r.add(J);const it=new Rt(new Pn(1600,1600),new ee({map:tn("water",90,90),color:6994136,roughness:.25,metalness:.4,transparent:!0,opacity:.94}));it.rotation.x=-Math.PI/2,it.position.y=-5.4,r.add(it);const j=new se;j.position.set(40,60,-300),r.add(j);for(let N=0;N<9;N++){const et=new Rt(new xn(30+N*9,3+N*.5,8,60),new me({color:N%2?2286847:2779848,transparent:!0,opacity:.12}));et.rotation.x=Math.PI/2,et.position.y=N*8-30,et.scale.set(1,1,.6),j.add(et)}const tt=new Bs(6741503,0,400);tt.position.set(40,80,-280),r.add(tt);const ot=160,ht=new $e,yt=new Float32Array(ot*3);for(let N=0;N<ot;N++)yt[N*3]=(Math.random()-.5)*14,yt[N*3+1]=Math.random()*6,yt[N*3+2]=(Math.random()-.5)*10-1;ht.setAttribute("position",new Ye(yt,3));const L=new Cm(ht,new sc({color:16769200,size:.03,transparent:!0,opacity:.6}));r.add(L);const O=new Bo(t.loadout);r.add(O.root);let Z=.25,st=.25,at=!1,bt=0,gt=0,Tt="idle";function Ht(N){s=N,O.setWeapon(t.loadout.outfit>=5?null:ur(tr[N]))}Ht(2);const G=He('<div class="scr" id="lobby"></div>');as().appendChild(G);function xe(){return Math.round(t.xp/Qs(t.level)*100)}const Ft=[["training","Training","Practice range - available now",!0],["solo","Solo","Needs online servers",!1],["duo","Duo","Needs online servers",!1],["squad","Squad","Needs online servers",!1],["ranked","Ranked","Needs online servers",!1]];function zt(){const N=ks.map(Q=>({...Q,v:Math.min(Q.goal,t.missions[Q.id]||0)})),et=N.filter(Q=>Q.v>=Q.goal&&!t.claimedMissions.includes(Q.id)).length;G.innerHTML=`<div class="top"><div class="pf" id="bProf">${Qm(t.avatar,t.name)}<div><div class="pn">${t.name}</div><div class="pid">${t.id}</div></div></div>
      <div class="xpw"><div style="font-size:12px;letter-spacing:.12em"><span style="color:#ffb02e">LV ${t.level}</span> <span style="color:#8fb0d8">${t.xp}/${Qs(t.level)} XP</span></div><div class="xpb"><i style="width:${xe()}%"></i></div></div><div class="sp"></div>
      <div class="chip">${Ki.coin} ${t.credits}</div><button class="ibtn" id="bNote">${Ki.bell}${et||!t.claimedDay||t.claimedDay!==Xn()?'<span class="dot"></span>':""}</button><button class="ibtn" id="bSet">${Ki.set}</button></div>
      <div class="left">${[["char","Character"],["inv","Inventory"],["col","Collection"],["mis","Missions"],["evt","Events"],["fr","Friends"]].map(([Q,ut])=>`<button class="nb" data-k="${Q}">${Ki[Q]}<span class="t">${ut}</span></button>`).join("")}</div>
      <div class="right">${Ft.map(Q=>`<button class="md ${Q[0]===e?"sel":""}" data-m="${Q[0]}">${Q[1]}<small>${Q[2]}</small></button>`).join("")}<button class="md" data-m="mm">Matchmaking<small>Server status</small></button></div>
      <div class="hint">DRAG TO ROTATE ${O.weapon,""}</div>
      <button class="btn am play hd" id="bPlay">Play</button>
      <div class="bottom"><div class="panel bc"><b>SEASON 1: VORTEX DAWN</b><br>Level ${t.level}<div class="pr"><i style="width:${xe()}%"></i></div></div>
      <div class="panel bc" id="bDaily" style="cursor:pointer"><b>DAILY MISSIONS</b><br>${N.map(Q=>`${Q.v>=Q.goal?"Done":Q.v+"/"+Q.goal} ${Q.title}`).slice(0,2).join("<br>")}</div>
      <div class="panel bc"><b>EVENT</b><br>No live event yet.<br>Online events need the server.</div>
      <div class="panel bc" id="bRew" style="cursor:pointer"><b>REWARDS</b><br>${t.claimedDay===Xn()?"Daily reward claimed":"Daily reward ready: tap to claim"}<br>${et?et+" mission reward(s) ready":""}</div></div>`,G.querySelectorAll(".nb").forEach(Q=>Q.addEventListener("click",()=>{kt.click(),S(Q.dataset.k)})),G.querySelectorAll(".md").forEach(Q=>Q.addEventListener("click",()=>{kt.click();const ut=Q.dataset.m;if(ut==="mm")return S("mm");e=ut,Ft.find(mt=>mt[0]===ut)[3]||S("server"),zt()})),Gt("bPlay").addEventListener("click",()=>{kt.confirm(),e==="training"?St():S("server")}),Gt("bSet").addEventListener("click",()=>{kt.click(),S("set")}),Gt("bNote").addEventListener("click",()=>{kt.click(),S("note")}),Gt("bProf").addEventListener("click",()=>{kt.click(),S("prof")}),Gt("bDaily").addEventListener("click",()=>{kt.click(),S("mis")}),Gt("bRew").addEventListener("click",()=>{kt.click(),Ct()}),G.querySelectorAll("button").forEach(Q=>Q.addEventListener("mouseenter",()=>kt.hover()))}function Ct(){const N=d0();N?(kt.confirm(),ii("+"+N+" credits: daily reward"),zt()):ii("Daily reward already claimed. Come back tomorrow.")}let Xt=null;function Ut(){Xt&&(Xt.remove(),Xt=null)}function S(N){Ut();const et=M(N);Xt=He(`<div class="modal on"><div class="mbox panel">${et}<div style="margin-top:14px;text-align:right"><button class="btn gh" id="mcl">Close</button></div></div></div>`),G.appendChild(Xt),Gt("mcl").addEventListener("click",()=>{kt.click(),Ut(),zt()}),Xt.addEventListener("pointerdown",Q=>{Q.target===Xt&&(Ut(),zt())}),ct(N)}function M(N){if(N==="server"||N==="mm")return'<h3 class="hd" style="color:#ffb02e">Online matches</h3><div style="font-weight:600;line-height:1.55">Solo, Duo, Squad and Ranked need the real multiplayer server, which is built in a later stage. It is not running yet, so matchmaking is not available and there are no online players to show. No fake players or counts are used.<br><br><b style="color:#22e4ff">Training</b> is fully playable now: a practice range with all five weapons, targets, loot and a minimap.</div><div class="row" style="margin-top:12px"><div>Server status<small>Not deployed</small></div><div style="color:#ffb02e">OFFLINE</div></div>';if(N==="set")return`<h3 class="hd">Settings</h3>
        <span class="lbl">GRAPHICS</span><div class="opts" id="gfxo">${["low","medium","high"].map(et=>`<div class="op ${re.gfx===et?"sel":""}" data-g="${et}">${et.toUpperCase()}</div>`).join("")}</div>
        <span class="lbl">MASTER VOLUME</span><input type="range" id="vm" min="0" max="1" step="0.05" value="${re.master}"><span class="lbl">MUSIC</span><input type="range" id="vmu" min="0" max="1" step="0.05" value="${re.music}"><span class="lbl">EFFECTS</span><input type="range" id="vs" min="0" max="1" step="0.05" value="${re.sfx}">
        <span class="lbl">MOUSE / CAMERA SENSITIVITY</span><input type="range" id="sm" min="0.3" max="2.5" step="0.1" value="${re.mouse}"><span class="lbl">MOBILE CONTROL SENSITIVITY</span><input type="range" id="st" min="0.3" max="2.5" step="0.1" value="${re.touch}">
        <span class="lbl">CONTROL LAYOUT</span><div class="opts" id="lay">${["right","left"].map(et=>`<div class="op ${re.layout===et?"sel":""}" data-l="${et}">${et==="right"?"Right-handed":"Left-handed"}</div>`).join("")}</div>
        <span class="lbl">LANGUAGE</span><div class="opts"><div class="op sel">English</div></div><div class="note">More languages are planned.</div>
        <span class="lbl">ACCOUNT</span><div class="row"><div>${t.name}<small>${t.id} - ${t.guest?"Guest profile":"Local account"}</small></div><button class="btn gh" id="lo">Logout</button></div>
        <span class="lbl">PRIVACY</span><div class="note">Your profile and progress are stored only in this browser on this device. Nothing is sent to any server yet.</div><button class="btn gh" id="wipe" style="margin-top:8px">Delete all local data</button>`;if(N==="note")return`<h3 class="hd">Notifications</h3>${t.claimedDay!==Xn()?'<div class="row"><div>Daily reward is ready<small>Claim 150 credits from Rewards</small></div></div>':""}${ks.filter(et=>(t.missions[et.id]||0)>=et.goal&&!t.claimedMissions.includes(et.id)).map(et=>`<div class="row"><div>Mission complete: ${et.title}<small>Open Missions to claim ${et.reward} credits</small></div></div>`).join("")}<div class="row"><div>Welcome to Free Strike<small>Training mode is open. Online modes arrive with the server stage.</small></div></div>`;if(N==="prof"){const et=t.shots?Math.round(t.hits/t.shots*100):0;return`<h3 class="hd">${t.name}</h3><div class="row"><div>Player ID</div><div>${t.id}</div></div><div class="row"><div>Level</div><div>${t.level}</div></div><div class="row"><div>Targets destroyed</div><div>${t.kills}</div></div><div class="row"><div>Headshots</div><div>${t.headshots}</div></div><div class="row"><div>Accuracy</div><div>${et}%</div></div><div class="row"><div>Training sessions</div><div>${t.matches}</div></div><div class="row"><div>Wins (online)</div><div>${t.wins}</div></div><span class="lbl">HISTORY</span>${t.history.length?t.history.slice(-6).reverse().map(Q=>`<div class="row"><div>${Q.mode}<small>${new Date(Q.t).toLocaleString()}</small></div><div>${Q.kills} kills</div></div>`).join(""):'<div class="note">No sessions yet.</div>'}`}return N==="inv"?`<h3 class="hd">Inventory</h3><div class="note" style="margin:0 0 8px">Pick your display weapon. In Training you can pick up every weapon from the lockers.</div>${tr.map((et,Q)=>{const ut=Ti[et];return`<div class="row"><div>${ut.name}<small>${ut.cat} - ${ut.blurb}</small><small>DMG ${ut.dmg}${ut.pellets>1?"x"+ut.pellets:""} - RATE ${ut.rate}/s - MAG ${ut.mag} - RELOAD ${ut.reload}s - RANGE ${ut.range}m</small></div><button class="btn ${Q===s?"am":"gh"}" data-w="${Q}">${Q===s?"Equipped":"Show"}</button></div>`}).join("")}`:N==="char"||N==="col"?V():N==="mis"?`<h3 class="hd">Missions</h3><span class="lbl">DAILY (resets every day)</span>${ks.map(et=>{const Q=Math.min(et.goal,t.missions[et.id]||0),ut=Q>=et.goal,mt=t.claimedMissions.includes(et.id);return`<div class="row"><div>${et.title}<small>${Q}/${et.goal} - reward ${et.reward} credits + 40 XP</small></div><button class="btn ${ut&&!mt?"am":"gh"}" data-c="${et.id}" ${ut&&!mt?"":"disabled"}>${mt?"Claimed":ut?"Claim":"In progress"}</button></div>`}).join("")}<span class="lbl">WEEKLY</span><div class="note">Weekly challenges will be added with online progression.</div>`:N==="evt"?'<h3 class="hd">Events</h3><div style="font-weight:600;line-height:1.55">There are no live events right now. Events will appear here once the online server and live operations are running.</div>':N==="fr"?`<h3 class="hd">Friends</h3><div class="row"><div>Your player ID<small>Share it with friends later</small></div><div style="color:#22e4ff">${t.id}</div></div><div style="font-weight:600;line-height:1.55;margin-top:10px">Friend search, requests, online status and squad invites need the multiplayer server, which is built in a later stage. They are not available yet and no fake friends are shown.</div>`:""}function V(){const N=t.loadout,et=(Q,ut,mt,q=!1)=>`<span class="lbl">${Q}</span><div class="opts">${mt.map((Et,Vt)=>{const ae=t.unlocked.includes(ut+Vt),qt=El[ut][Vt];return q?`<div class="sw ${N[ut]===Vt?"sel":""}" data-s="${ut}:${Vt}" style="background:#${Et.toString(16).padStart(6,"0")}${ae?"":";opacity:.45"}" title="${ae?"":qt+" credits"}"></div>`:`<div class="op ${N[ut]===Vt?"sel":""}" data-s="${ut}:${Vt}">${Et}${ae?"":" - "+qt}</div>`}).join("")}</div>`;return`<h3 class="hd">Character</h3><div class="note" style="margin:0 0 4px">Cosmetics only. They never change damage, speed or health. Locked items show their credit price: tap to buy.</div>${et("OUTFIT","outfit",Vs.map(Q=>Q.name))}${et("HELMET / HEAD","helmet",T0)}${et("BACK ITEM","back",A0)}${et("GLOVES","gloves",xc,!0)}${et("BOOTS","boots",Mc,!0)}${et("ACCENT LIGHTS","accent",ji,!0)}`}function ct(N){const et=Xt;et.querySelectorAll("[data-s]").forEach(q=>q.addEventListener("click",()=>{const[Et,Vt]=q.dataset.s.split(":"),ae=+Vt,qt=Et+ae;if(!t.unlocked.includes(qt)){const pt=El[Et][ae];if(t.credits<pt)return kt.deny(),ii("Not enough credits ("+pt+" needed)");t.credits-=pt,t.unlocked.push(qt),kt.confirm(),ii("Unlocked!")}t.loadout[Et]=ae,ki(),O.setLoadout(t.loadout),kt.click(),Tt="victory",setTimeout(()=>Tt="idle",900),Ut(),S(N)})),et.querySelectorAll("[data-w]").forEach(q=>q.addEventListener("click",()=>{Ht(+q.dataset.w),kt.click(),Ut(),S(N)})),et.querySelectorAll("[data-c]").forEach(q=>q.addEventListener("click",()=>{const Et=u0(q.dataset.c);Et&&(kt.confirm(),ii("+"+Et+" credits")),Ut(),S(N)})),et.querySelectorAll("#gfxo .op").forEach(q=>q.addEventListener("click",()=>{re.gfx=q.dataset.g,si(),go(),Ut(),S(N),kt.click()})),et.querySelectorAll("#lay .op").forEach(q=>q.addEventListener("click",()=>{re.layout=q.dataset.l,si(),Ut(),S(N)}));const Q=(q,Et)=>{const Vt=document.getElementById(q);Vt&&Vt.addEventListener("input",()=>{Et(+Vt.value),si()})};Q("vm",q=>{re.master=q,kt.setVol("master",q)}),Q("vmu",q=>{re.music=q,kt.setVol("music",q)}),Q("vs",q=>{re.sfx=q,kt.setVol("sfx",q),kt.click()}),Q("sm",q=>re.mouse=q),Q("st",q=>re.touch=q);const ut=document.getElementById("lo");ut&&ut.addEventListener("click",()=>{a0(),location.reload()});const mt=document.getElementById("wipe");mt&&mt.addEventListener("click",()=>{confirm("Delete all Free Strike data on this device?")&&(["fs_profiles_v1","fs_current_v1","fs_settings_v1"].forEach(q=>localStorage.removeItem(q)),location.reload())})}const lt=N=>{N.target.closest(".top,.left,.right,.bottom,.play,.modal")||(at=!0,bt=N.clientX,gt=0)},dt=N=>{at&&(st+=(N.clientX-bt)*.012,bt=N.clientX)},Nt=()=>at=!1;addEventListener("pointerdown",lt),addEventListener("pointermove",dt),addEventListener("pointerup",Nt);function St(){n=!1,removeEventListener("pointerdown",lt),removeEventListener("pointermove",dt),removeEventListener("pointerup",Nt),removeEventListener("resize",o),ss(G,500).then(()=>{G.remove(),r.traverse(N=>{const et=N;et.geometry&&et.geometry.dispose()}),i("training")})}zt(),cr(G),kt.playMusic("lobby");const At=new hc;let Ot=0;function Yt(){if(!n)return;requestAnimationFrame(Yt);const N=Math.min(.05,At.getDelta()),et=At.elapsedTime;gt+=N,!at&&gt>6&&(st+=Math.sin(et*.3)*.0015),Z+=(st-Z)*Math.min(1,N*8),O.root.rotation.y=Z,O.update(N,Tt),p.rotation.z+=N*.3,f.rotation.z-=N*.5,x.rotation.y+=N*.6,z.rotation.z+=N,j.rotation.y+=N*.05,j.children.forEach((q,Et)=>q.rotation.z=et*(.1+Et*.02)),Ot-=N,Math.random()<.004&&(Ot=.25),tt.intensity=Ot>0?8e3*Ot:0;const Q=L.geometry.attributes.position;for(let q=0;q<ot;q++){let Et=Q.getY(q)+N*.05;Et>6&&(Et=0),Q.setY(q,Et),Q.setX(q,Q.getX(q)+Math.sin(et+q)*N*.02)}Q.needsUpdate=!0,it.material.map.offset.x=et*.004,A.forEach((q,Et)=>q.scale.setScalar(1+Math.sin(et*2+Et)*.01));const ut=innerWidth/innerHeight,mt=ut<1?7.4:5.6;a.position.set(Math.sin(et*.2)*.3,1.35+Math.sin(et*.25)*.03,mt),a.lookAt(0,1.05,0),mn.render(r,a)}Yt(),window.__fsLobby={ch:O,equip:Ht,openPanel:S,scene:r,cam:a}})}const Ve=95,C0=(i,t)=>{const e=Math.hypot(i+58,t-12);return Math.max(0,1-e/30)**1.4*9},Ge=(i,t)=>C0(i,t)+(zo(i*.04,t*.04,3)-.5)*1.3*Math.min(1,Math.hypot(i,t)/18);let vo=null;function yc(){vo||(vo=L0())}function ze(i,t,e,n=16777215,s=.85,r=0){return new ee({map:tn(i,t,e),color:n,roughness:s,metalness:r})}function L0(){const i=new bo;i.fog=new or(10129318,60,vn().far*1.4),i.add(gc("#101f4a","#5a74b0","#f0a468")),i.add(new Do(12111103,5917240,1.35));const t=new cc(16767144,2.6);t.position.set(-60,70,40),t.castShadow=vn().shadow>0,t.shadow.mapSize.set(vn().mapSize||512,vn().mapSize||512);const e=t.shadow.camera;e.left=-42,e.right=42,e.top=42,e.bottom=-42,e.near=10,e.far=220,t.shadow.bias=-4e-4,i.add(t,t.target);const n=[],s=[],r=[],a=new se;i.add(a);const o=new Pn(Ve*2,Ve*2,120,120);o.rotateX(-Math.PI/2);const l=o.attributes.position,c=new Float32Array(l.count*3);for(let L=0;L<l.count;L++){const O=l.getX(L),Z=l.getZ(L),st=Ge(O,Z);l.setY(L,st);const at=zo(O*.09,Z*.09,2),bt=new ne(st>6?9077880:st>3?6982218:5012798).multiplyScalar(.75+at*.5);c[L*3]=bt.r,c[L*3+1]=bt.g,c[L*3+2]=bt.b}o.setAttribute("color",new Ye(c,3)),o.computeVertexNormals();const h=new ee({map:tn("grass",60,60),vertexColors:!0,roughness:1}),u=new Rt(o,h);u.receiveShadow=!0,i.add(u);const d=new Rt(new Pn(900,900),new ee({map:tn("water",100,100),color:5941448,roughness:.3,metalness:.3}));d.rotation.x=-Math.PI/2,d.position.y=-3,i.add(d);for(let L=0;L<70;L++){const O=L/70*6.283,Z=Ve+3+Math.random()*4,st=5+Math.random()*8,at=new Rt(new Zs(st,0),ze("rock",2,2,10130576));at.position.set(Math.cos(O)*Z,st*.35-1,Math.sin(O)*Z),at.rotation.set(Math.random()*3,Math.random()*3,0),at.castShadow=!0,i.add(at)}const m=(L,O,Z,st,at,bt)=>{const gt=new Rt(new Pn(Z,st),new ee({map:tn(at,Z/bt,st/bt),roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));gt.rotation.x=-Math.PI/2,gt.position.set(L,Ge(L,O)+.03,O),gt.receiveShadow=!0,i.add(gt)};m(0,0,24,24,"concrete",6),m(0,-36,34,44,"concrete",6),m(55,0,44,52,"asphalt",6),m(0,22,6,40,"asphalt",6),m(28,0,40,6,"asphalt",6);const g=(L,O=!0,Z=!0)=>{if(L.castShadow=Z,L.receiveShadow=!0,i.add(L),O){L.updateMatrixWorld();const st=new Oi().setFromObject(L);n.push({x0:st.min.x,x1:st.max.x,z0:st.min.z,z1:st.max.z,y0:st.min.y,y1:st.max.y})}return L},v=(L,O,Z,st,at,bt,gt,Tt=0,Ht=!0)=>{const G=new Rt(new wt(st,at,bt),gt);return G.position.set(L,O+at/2,Z),G.rotation.y=Tt,g(G,Ht)},p=ze("concrete",1,1);for(const[L,O]of[[-7,-4],[7,-4],[-8,6],[8,7]])v(L,0,O,3,1,.6,p,.2*L);for(const[L,O,Z]of[[-4,8,2286847],[4,8,16756782]]){v(L,0,O,.5,2.8,.5,ze("metal",1,1),0);const st=new Rt(new wt(.5,.15,.5),new me({color:Z}));st.position.set(L,2.9,O),i.add(st)}const f=-62;v(0,0,-24,34,1.1,.8,p);for(const L of[-12,-4,4,12])v(L,0,-22,.4,2.2,3.2,p);v(0,0,f-20,60,9,1.4,ze("concrete",8,2,6975616));for(const L of[-12,-4,4,12])for(const[O,Z]of[[-14,"pop"],[-26,"dummy"],[-38,"pop"],[-52,"dummy"]])ht(Z,L+(Math.random()-.5)*1.2,-24+O,0);const y=(L,O)=>{ht("rail",O,L,0)};y(-30,-8),y(-44,8),ze("container",1,1);const _=ze("metal",4,3,9082536),T=[12083230,2779816,3836490,11022378,13148202],D=(L,O,Z,st=0,at=0)=>{const bt=new ee({map:tn("container",2,1),color:T[at%5],roughness:.7,metalness:.2}),gt=new Rt(new wt(6.1,2.6,2.4),bt);gt.position.set(L,st*2.6+1.3,O),gt.rotation.y=Z,g(gt)};[[38,-14,0,0,0],[38,-14,0,1,1],[46,-18,1.57,0,2],[60,-16,0,0,3],[66,8,1.57,0,4],[66,8,1.57,1,0],[42,20,.3,0,1],[74,-4,0,0,2]].forEach(L=>D(L[0],L[1],L[2],L[3],L[4]));const A=54,R=24,k=22,x=14,w=6,F=(L,O,Z,st)=>v(L,0,O,Z,w,st,_);F(A,R-x/2,k,.5),F(A-k/2,R,.5,x),F(A+k/2,R,.5,x),F(A-7,R+x/2,8,.5),F(A+7,R+x/2,8,.5),v(A,4.2,R+x/2,6,1.8,.5,_),v(A,w,R,k+1,.4,x+1,ze("metal",6,4,5924472));for(const[L,O]of[[-6,0],[4,-2],[8,2]])v(A+L,0,R+O,2,1.4,2,ze("crate",1,1));const z=-58,Y=12,U=Ge(z,Y)+.2;for(const[L,O]of[[-2.5,-2.5],[2.5,-2.5],[-2.5,2.5],[2.5,2.5]])v(z+L,U,Y+O,.4,7,.4,ze("metal",1,3));v(z,U+7,Y,6.5,.3,6.5,ze("metal",2,2));for(const[L,O,Z,st]of[[0,-3.1,6.5,.2],[0,3.1,6.5,.2],[-3.1,0,.2,6.5]])v(z+L,U+7.3,Y+O,Z,1,st,ze("metal",2,1,8029848));{const L=U+7.3;for(let O=0;O<40;O++){const Z=z+3.5+O*.5,st=L-.42*(O+1),at=Ge(Z,Y);if(st<=at+.45){v(Z,at-1,Y,.5,Math.max(.2,st-at+1),1.8,ze("metal",1,1,6977162));break}v(Z,at-1,Y,.5,st-at+1,1.8,ze("metal",1,1,6977162))}}const H=ze("crate",1,1,6965802),J=new ee({map:tn("grass",2,2),color:2910772,roughness:1});let it=Math.floor(70*vn().props),j=0;for(;it>0&&j++<600;){const L=(Math.random()*2-1)*(Ve-6),O=(Math.random()*2-1)*(Ve-6);if(Math.hypot(L,O)<20||L>25&&L<90&&Math.abs(O)<40||Math.abs(L)<40&&O<-20&&O>-88||Math.hypot(L+58,O-12)<12)continue;it--;const Z=new se,st=3+Math.random()*3,at=new Rt(new pe(.2,.3,st,7),H);at.position.y=st/2,at.castShadow=!0,Z.add(at);for(let bt=0;bt<3;bt++){const gt=new Rt(new is(2.2-bt*.5,2.6,8),J);gt.position.y=st+bt*1.4-.6,gt.castShadow=!0,Z.add(gt)}Z.position.set(L,Ge(L,O),O),i.add(Z),n.push({x0:L-.4,x1:L+.4,z0:O-.4,z1:O+.4,y0:0,y1:99})}for(let L=0;L<22*vn().props;L++){const O=(Math.random()*2-1)*(Ve-8),Z=(Math.random()*2-1)*(Ve-8);if(Math.hypot(O,Z)<18)continue;const st=.8+Math.random()*1.6,at=new Rt(new Zs(st,0),ze("rock",1,1));at.position.set(O,Ge(O,Z)+st*.3,Z),at.castShadow=!0,i.add(at),n.push({x0:O-st*.8,x1:O+st*.8,z0:Z-st*.8,z1:Z+st*.8,y0:0,y1:Ge(O,Z)+st*1.1})}for(const[L,O]of[[8,14],[10,15],[-12,20],[36,-4],[34,2]]){const Z=new Rt(new pe(.5,.5,1.1,14),new ee({color:11024938,roughness:.5,metalness:.5}));Z.position.set(L,Ge(L,O)+.55,O),g(Z)}const tt=L=>{const O=new se,Z=new Rt(new pe(.5,.6,.15,16),new ee({color:1713208,metalness:.7,roughness:.4}));Z.position.y=.08,O.add(Z);const st=new Rt(new xn(.5,.03,6,24),new me({color:L}));return st.rotation.x=Math.PI/2,st.position.y=.17,O.add(st),O},ot=(L,O,Z,st)=>{const bt=tt(L==="weapon"?16756782:L==="ammo"?16769594:L==="health"?3866490:4889343),gt=new se;if(gt.name="it",L==="weapon"){const Tt=ur(st);Tt.scale.setScalar(.9),Tt.position.y=0,gt.add(Tt),gt.position.y=.9}else if(L==="ammo"){const Tt=new Rt(new wt(.5,.3,.3),new ee({color:5917226,roughness:.7})),Ht=new Rt(new wt(.52,.06,.32),new me({color:16769594}));Ht.position.y=.05,gt.add(Tt,Ht),gt.position.y=.7}else if(L==="health"){const Tt=new Rt(new wt(.5,.36,.34),new ee({color:15922682})),Ht=new Rt(new wt(.34,.1,.36),new me({color:16726602})),G=new Rt(new wt(.1,.34,.36),new me({color:16726602}));gt.add(Tt,Ht,G),gt.position.y=.75}else{const Tt=new Rt(new wt(.46,.5,.2),new ee({color:2775720,metalness:.5,roughness:.4,emissive:666218}));gt.add(Tt),gt.position.y=.8}bt.add(gt),bt.position.set(O,Ge(O,Z),Z),i.add(bt),r.push({kind:L,w:st,g:bt,x:O,z:Z,taken:0})};tr.forEach((L,O)=>{L!=="pistol"&&ot("weapon",-8+O*4.5,12,L)}),ot("weapon",0,-18,"rifle"),ot("weapon",46,10,"shotgun"),ot("weapon",z+3,Y+3,"sniper"),ot("weapon",54,24,"smg");for(const[L,O]of[[-3,4],[3,4],[30,6],[-40,14],[-10,-26],[10,-26],[50,22],[58,28]])ot("ammo",L,O);for(const[L,O]of[[-6,-2],[32,-8],[-52,8],[56,22],[0,-30]])ot("health",L,O);for(const[L,O]of[[6,-2],[35,8],[-56,16],[50,26],[0,-34]])ot("armor",L,O);for(const[L,O]of[[20,-26],[-26,-10],[70,24]])ht("turret",L,O,0);function ht(L,O,Z,st){const at=new se,bt=Ge(O,Z);at.position.set(O,bt,Z);const gt=new ee({color:14169130,roughness:.6}),Tt=new ee({color:15921906,roughness:.6}),Ht=new ee({color:2765120,metalness:.5,roughness:.5});let G=60,xe=new P(0,1.62,0),Ft=.38,zt=.2,Ct=10;if(L==="dummy"){const Xt=new Rt(new ke(.28,.7,6,12),gt);Xt.position.y=1;const Ut=new Rt(new fe(.2,14,10),Tt);Ut.position.y=1.62;const S=new Rt(new pe(.04,.04,.6,6),Ht);S.position.y=.3;const M=new Rt(new pe(.4,.45,.1,14),Ht);M.position.y=.05,[Xt,Ut,S,M].forEach(ct=>{ct.castShadow=!0,at.add(ct)});const V=new Rt(new xn(.22,.03,6,16),new me({color:16777215}));V.position.set(0,1.05,.28),at.add(V)}if(L==="pop"||L==="rail"){G=40,xe.set(0,1.45,0),Ft=.45,zt=.16;const Xt=new Rt(new wt(.9,1.5,.08),Tt);Xt.position.y=.95,Xt.castShadow=!0,at.add(Xt);for(let M=0;M<4;M++){const V=new Rt(new Js(.4-M*.1,20),M%2?Tt:gt);V.position.set(0,1,.045+M*.002),at.add(V)}const Ut=new Rt(new Js(.1,14),new me({color:16756782}));Ut.position.set(0,1.45,.06),at.add(Ut);const S=new Rt(new pe(.05,.05,.4,6),Ht);S.position.y=.2,at.add(S),Ct=L==="rail"?20:10}if(L==="turret"){G=150,xe.set(0,1.5,0),Ft=.6,zt=.25,Ct=40;const Xt=new Rt(new pe(.5,.7,.9,10),Ht);Xt.position.y=.45;const Ut=new Rt(new fe(.42,16,12),new ee({color:4872304,metalness:.7,roughness:.3}));Ut.position.y=1.25;const S=new Rt(new pe(.07,.07,.9,8),Ht);S.rotation.x=Math.PI/2,S.position.set(0,1.25,.6);const M=new Rt(new fe(.1,10,8),new me({color:16726602}));M.position.set(0,1.35,.38),[Xt,Ut,S,M].forEach(V=>{V.castShadow=!0,at.add(V)}),at.userData.pivot=Ut}i.add(at),s.push({kind:L,g:at,hp:G,max:G,head:xe,r:Ft,hr:zt,alive:!0,respawn:0,base:at.position.clone(),ph:Math.random()*6,down:0,pts:Ct,nextShot:2+Math.random()*2,lane:st})}return{scene:i,boxes:n,tg:s,picks:r,sun:t,dyn:a,zones:[{n:"Spawn Plaza",x:0,z:0,r:16},{n:"Firing Range",x:0,z:-45,r:26},{n:"Warehouse Yard",x:55,z:10,r:30},{n:"Sniper Hill",x:-58,z:12,r:20}]}}function Sc(){return new Promise(i=>{yc();const t=vo,e=oe,n=t.scene;t.tg.forEach(b=>{b.alive=!0,b.hp=b.max,b.g.visible=!0,b.g.position.copy(b.base),b.down=0}),t.picks.forEach(b=>{b.taken=0,b.g.visible=!0});const s=new Oe(62,innerWidth/innerHeight,.08,2500),r=()=>{s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix()};addEventListener("resize",r),n.add(s);const a=new Bo(e.loadout);n.add(a.root);const o={pos:new P(0,Ge(0,6),6),vel:new P,yaw:0,pitch:.12,face:Math.PI,grounded:!0,crouch:!1,hp:100,armor:0,kills:0,heads:0,shots:0,hits:0,t:0,xp:0,aim:!1,fire:!1,sprint:!1,slot:2,recoilKick:0,spread:0,reloadT:0,reloadN:0,swapT:0,fireCd:0,step:0,hurt:0,dead:0,loot:0,visited:new Set,landT:0,shootAnim:0,paused:!1,over:!1},l=[{id:null,mag:0,res:0},{id:null,mag:0,res:0},{id:"pistol",mag:12,res:36},{id:"knife",mag:0,res:0}],c={},h=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||"ontouchstart"in window&&innerWidth<1100,u=He(`<div class="scr" id="hud" style="pointer-events:none">
      <canvas id="mm" width="160" height="160" style="position:absolute;right:12px;top:12px;width:136px;height:136px;border-radius:50%;border:3px solid #22e4ff88;background:#07102acc"></canvas>
      <div id="cmp" class="hd" style="position:absolute;left:50%;top:10px;transform:translateX(-50%);font-size:15px;letter-spacing:.3em;color:#cfeaff;text-shadow:0 2px 6px #000">N</div>
      <div id="tc" style="position:absolute;left:50%;top:38px;transform:translateX(-50%);font-size:14px;letter-spacing:.14em;background:#0a1430cc;border:2px solid #ffffff2a;border-radius:16px;padding:5px 16px;white-space:nowrap"></div>
      <div id="zn" style="position:absolute;left:50%;top:78px;transform:translateX(-50%);font-size:12px;letter-spacing:.3em;color:#ffb02e;text-shadow:0 2px 6px #000"></div>
      <div id="xh" style="position:absolute;left:50%;top:50%;width:0;height:0"><i class="xl" style="left:-14px;top:-1px;width:9px;height:2px"></i><i class="xl" style="left:5px;top:-1px;width:9px;height:2px"></i><i class="xl" style="top:-14px;left:-1px;width:2px;height:9px"></i><i class="xl" style="top:5px;left:-1px;width:2px;height:9px"></i><i id="hm" style="position:absolute;left:-12px;top:-12px;width:24px;height:24px;opacity:0;border:2px solid #fff;transform:rotate(45deg)"></i></div>
      <div id="dn" class="hd" style="position:absolute;left:50%;top:44%;transform:translateX(-50%);font-size:26px;color:#fff;text-shadow:0 2px 0 #000;opacity:0"></div>
      <div id="sc" style="position:absolute;inset:0;display:none;background:radial-gradient(circle,#0000 0,#0000 24%,#000e 25%)"><div style="position:absolute;left:0;right:0;top:50%;height:1px;background:#000"></div><div style="position:absolute;top:0;bottom:0;left:50%;width:1px;background:#000"></div></div>
      <div id="pr" style="position:absolute;left:50%;top:62%;transform:translateX(-50%);font-size:14px;letter-spacing:.14em;background:#0a1430dd;border:2px solid #ffb02e;border-radius:12px;padding:7px 16px;display:none"></div>
      <div id="nf" style="position:absolute;left:12px;top:12px;font-size:13px;line-height:1.5"></div>
      <div style="position:absolute;left:14px;bottom:14px;width:min(40vw,300px)"><div style="font-size:12px;letter-spacing:.14em;margin-bottom:3px">HEALTH <b id="hpn">100</b></div><div class="hb"><i id="hpb" style="background:linear-gradient(90deg,#2aff7a,#9aff5a)"></i></div><div style="font-size:12px;letter-spacing:.14em;margin:6px 0 3px">ARMOR <b id="arn">0</b></div><div class="hb"><i id="arb" style="background:linear-gradient(90deg,#2a8aff,#22e4ff)"></i></div></div>
      <div id="wp" style="position:absolute;right:14px;bottom:14px;text-align:right"><div id="wn" class="hd" style="font-size:22px;color:#ffb02e"></div><div id="am" class="hd" style="font-size:48px;line-height:1;text-shadow:0 3px 0 #000"></div><div id="sl" style="display:flex;gap:6px;justify-content:flex-end;margin-top:6px"></div></div>
      <div id="dmg" style="position:absolute;inset:0;background:radial-gradient(circle,#0000 40%,#ff1a2acc 100%);opacity:0;transition:opacity .25s"></div>
      <div id="dead" class="hd" style="position:absolute;inset:0;display:none;align-items:center;justify-content:center;font-size:60px;color:#ff4a5a;background:#0008;text-shadow:0 4px 0 #000">Eliminated</div>
      <button id="pbtn" class="ibtn" style="position:absolute;left:50%;top:78px;margin-left:120px;pointer-events:auto;display:none">${Ki.set}</button>
      <div id="tcn" style="display:none"></div></div>`);as().appendChild(u);const d=He(`<style>.xl{position:absolute;background:#fff;box-shadow:0 0 3px #000}.hb{height:12px;border-radius:7px;background:#0009;border:2px solid #ffffff44;overflow:hidden}.hb i{display:block;height:100%;width:100%;transition:width .15s}.sk{background:#0a1430cc;border:2px solid #ffffff33;border-radius:8px;padding:3px 9px;font-size:12px;min-width:34px;text-align:center}.sk.sel{border-color:#ffb02e;color:#ffb02e}
      .tb{position:absolute;pointer-events:auto;border-radius:50%;background:#0a143099;border:3px solid #ffffff55;display:flex;align-items:center;justify-content:center;font-family:Lilita;font-size:15px;color:#fff;touch-action:none}.tb:active{background:#22e4ff88}</style>`);document.head.appendChild(d),cr(u),kt.playMusic("none");const m=He(`<div class="modal"><div class="mbox panel"><h3 class="hd">Paused</h3><span class="lbl">MOUSE / CAMERA SENSITIVITY</span><input type="range" id="psm" min="0.3" max="2.5" step="0.1" value="${re.mouse}"><span class="lbl">MOBILE CONTROL SENSITIVITY</span><input type="range" id="pst" min="0.3" max="2.5" step="0.1" value="${re.touch}"><span class="lbl">MASTER VOLUME</span><input type="range" id="pvm" min="0" max="1" step="0.05" value="${re.master}"><span class="lbl">EFFECTS</span><input type="range" id="pvs" min="0" max="1" step="0.05" value="${re.sfx}"><div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end"><button class="btn gh" id="pEx">Exit to lobby</button><button class="btn am" id="pRe">Resume</button></div></div></div>`);u.appendChild(m),m.style.pointerEvents="auto",Gt("psm").oninput=b=>{re.mouse=+b.target.value,si()},Gt("pst").oninput=b=>{re.touch=+b.target.value,si()},Gt("pvm").oninput=b=>{re.master=+b.target.value,kt.setVol("master",re.master),si()},Gt("pvs").oninput=b=>{re.sfx=+b.target.value,kt.setVol("sfx",re.sfx),si()};const g=b=>{o.over||(o.paused=b,m.classList.toggle("on",b),b&&document.pointerLockElement&&document.exitPointerLock())};Gt("pRe").onclick=()=>{g(!1),R()},Gt("pEx").onclick=()=>qt();const v=b=>{if(!o.over){if(c[b.code]=!0,b.code==="Escape"){g(!o.paused);return}o.paused||(b.code==="KeyR"&&tt(),b.code==="KeyE"&&ht(),b.code==="Digit1"&&it(0),b.code==="Digit2"&&it(1),b.code==="Digit3"&&it(2),b.code==="Digit4"&&it(3),b.code==="Space"&&ot(),(b.code==="KeyC"||b.code==="ControlLeft")&&(o.crouch=!o.crouch),b.code==="KeyM"&&kt.setVol("master",kt.vol.master>0?0:re.master))}},p=b=>{c[b.code]=!1},f=b=>{o.paused||o.over||document.pointerLockElement===Gs&&k(b.movementX*.0022*re.mouse,b.movementY*.0022*re.mouse)},y=b=>{if(!(o.paused||o.over||h)){if(document.pointerLockElement!==Gs){R();return}b.button===0&&(o.fire=!0),b.button===2&&(o.aim=!0)}},_=b=>{b.button===0&&(o.fire=!1),b.button===2&&(o.aim=!1)},T=b=>{o.paused||o.over||it((o.slot+(b.deltaY>0?1:3))%4)},D=b=>b.preventDefault(),A=()=>{!document.pointerLockElement&&!o.paused&&!o.over&&!h&&g(!0)};addEventListener("keydown",v),addEventListener("keyup",p),addEventListener("mousemove",f),addEventListener("mousedown",y),addEventListener("mouseup",_),addEventListener("wheel",T),addEventListener("contextmenu",D),document.addEventListener("pointerlockchange",A);function R(){if(!h)try{Gs.requestPointerLock()?.catch?.(()=>0)}catch{}}function k(b,C){o.yaw-=b,o.pitch=Math.max(-.9,Math.min(1.1,o.pitch+C))}let x={x:0,y:0,id:-1,ox:0,oy:0},w=-1,F=0,z=0;if(h){const b=re.layout==="left",C=(rt,Pt,It,Kt,le,ue)=>{const de=He(`<div class="tb" style="${b?"left":"right"}:${Pt}px;bottom:${It}px;width:${Kt}px;height:${Kt}px">${rt}</div>`);return de.addEventListener("pointerdown",Me=>{Me.stopPropagation(),le()}),ue&&(de.addEventListener("pointerup",ue),de.addEventListener("pointercancel",ue),de.addEventListener("pointerleave",ue)),u.appendChild(de),de};C("FIRE",24,70,86,()=>o.fire=!0,()=>o.fire=!1),C("JUMP",120,40,62,()=>ot()),C("CROUCH",120,114,58,()=>o.crouch=!o.crouch),C("RELOAD",24,170,56,()=>tt()),C("USE",90,186,50,()=>ht()),C("AIM",30,236,52,()=>o.aim=!o.aim),C("SWAP",150,180,52,()=>it(o.slot===2||o.slot+1>3?0:o.slot+1)),Gt("pbtn").style.display="flex",Gt("pbtn").onclick=()=>g(!0);const W=He(`<div style="position:absolute;left:${b?"auto":"0"};right:${b?"0":"auto"};bottom:0;width:46vw;height:56vh;pointer-events:auto;touch-action:none"></div>`),nt=He('<div style="position:absolute;width:110px;height:110px;border-radius:50%;border:3px solid #ffffff55;background:#ffffff14;display:none"><i style="position:absolute;left:35px;top:35px;width:40px;height:40px;border-radius:50%;background:#22e4ffcc"></i></div>');u.appendChild(W),W.appendChild(nt),W.addEventListener("pointerdown",rt=>{x.id=rt.pointerId;const Pt=W.getBoundingClientRect();x.ox=rt.clientX,x.oy=rt.clientY,nt.style.display="block",nt.style.left=rt.clientX-Pt.left-55+"px",nt.style.top=rt.clientY-Pt.top-55+"px",W.setPointerCapture(rt.pointerId)}),W.addEventListener("pointermove",rt=>{if(rt.pointerId!==x.id)return;let Pt=(rt.clientX-x.ox)/50,It=(rt.clientY-x.oy)/50;const Kt=Math.hypot(Pt,It);Kt>1&&(Pt/=Kt,It/=Kt),x.x=Pt,x.y=It,nt.firstElementChild.style.transform=`translate(${Pt*30}px,${It*30}px)`,o.sprint=Kt>1.25});const ft=rt=>{rt.pointerId===x.id&&(x.id=-1,x.x=x.y=0,nt.style.display="none",o.sprint=!1)};W.addEventListener("pointerup",ft),W.addEventListener("pointercancel",ft);const _t=He(`<div style="position:absolute;${b?"left":"right"}:0;top:0;width:55vw;height:70vh;pointer-events:auto;touch-action:none"></div>`);u.insertBefore(_t,u.firstChild),_t.addEventListener("pointerdown",rt=>{w=rt.pointerId,F=rt.clientX,z=rt.clientY,_t.setPointerCapture(rt.pointerId)}),_t.addEventListener("pointermove",rt=>{rt.pointerId===w&&(k((rt.clientX-F)*.0055*re.touch,(rt.clientY-z)*.0055*re.touch),F=rt.clientX,z=rt.clientY)}),_t.addEventListener("pointerup",()=>w=-1)}else{const b=He('<div style="position:absolute;left:50%;bottom:12px;transform:translateX(-50%);font-size:11px;letter-spacing:.12em;color:#9fb4d4;text-shadow:0 1px 4px #000;white-space:nowrap">WASD MOVE  -  SHIFT SPRINT  -  C CROUCH  -  SPACE JUMP  -  LMB FIRE  -  RMB AIM  -  R RELOAD  -  E USE  -  1-4 WEAPONS  -  ESC PAUSE</div>');u.appendChild(b)}const Y=()=>l[o.slot];function U(){const b=Y();return b.id&&b.id!=="knife"?Ti[b.id]:null}function H(){const b=Y();a.setWeapon(b.id==="knife"?J():b.id?ur(b.id):null)}function J(){const b=new se,C=new Rt(new wt(.03,.04,.26),new ee({color:13620962,metalness:.9,roughness:.2}));C.position.z=-.2;const W=new Rt(new wt(.04,.05,.12),new ee({color:1711656}));return b.add(C,W),b}function it(b){if(b===o.slot||!l[b].id){l[b].id||j("Slot "+(b+1)+" is empty");return}o.slot=b,o.reloadT=0,o.swapT=.35,H(),kt.reload(0),Vt()}function j(b){const C=Gt("nf"),W=document.createElement("div");for(W.textContent=b,W.style.cssText="background:#0a1430cc;border-left:4px solid #22e4ff;padding:4px 10px;margin-bottom:4px;border-radius:6px",C.appendChild(W),setTimeout(()=>W.remove(),3500);C.children.length>5;)C.firstChild.remove()}function tt(){const b=Y(),C=U();!C||o.reloadT>0||b.mag>=C.mag||b.res<=0||(o.reloadT=C.reload,o.reloadN=0,kt.reload(0))}function ot(){o.grounded&&!o.dead&&(o.vel.y=6.4,o.grounded=!1,kt.jump())}function ht(){const b=yt();b&&L(b)}function yt(){let b=null,C=2.6;for(const W of t.picks){if(W.taken>0)continue;const nt=Math.hypot(W.x-o.pos.x,W.z-o.pos.z);nt<C&&(C=nt,b=W)}return b}function L(b){if(b.kind==="weapon"){const C=b.w,W=Ti[C];let nt=l.findIndex((ft,_t)=>_t<2&&ft.id===C);nt>=0?(l[nt].res+=W.mag*2,j("Ammo: "+W.name)):(nt=l[0].id?l[1].id?o.slot<2?o.slot:0:1:0,l[nt]={id:C,mag:W.mag,res:W.mag*2},o.slot=nt,H(),j("Picked up "+W.name))}else if(b.kind==="ammo")l.forEach(C=>{C.id&&C.id!=="knife"&&(C.res+=Ti[C.id].mag)}),j("Ammo restocked");else if(b.kind==="health"){if(o.hp>=100){j("Health is full");return}o.hp=Math.min(100,o.hp+50),j("+50 health")}else{if(o.armor>=100){j("Armor is full");return}o.armor=Math.min(100,o.armor+50),j("+50 armor")}b.taken=18,b.g.visible=!1,kt.pickup(),o.loot++,Is("loot3"),Vt()}function O(b){if(o.dead||o.over)return;const C=Math.min(o.armor,b*.6);o.armor-=C,o.hp-=b-C,o.hurt=.5,Gt("dmg").style.opacity="1",setTimeout(()=>Gt("dmg").style.opacity="0",160),o.hp<=0&&(o.hp=0,o.dead=3,Gt("dead").style.display="flex",o.fire=!1),Vt()}new Zm;const Z=new P;function st(b,C,W,nt){let ft=0,_t=nt;const rt=[b.x,b.y,b.z],Pt=[C.x,C.y,C.z],It=[W.x0,W.y0,W.z0],Kt=[W.x1,W.y1,W.z1];for(let le=0;le<3;le++)if(Math.abs(Pt[le])<1e-8){if(rt[le]<It[le]||rt[le]>Kt[le])return 1/0}else{let ue=(It[le]-rt[le])/Pt[le],de=(Kt[le]-rt[le])/Pt[le];if(ue>de){const Me=ue;ue=de,de=Me}if(ft=Math.max(ft,ue),_t=Math.min(_t,de),ft>_t)return 1/0}return ft}function at(b,C,W,nt){const ft=Z.copy(b).sub(W),_t=ft.dot(C),rt=ft.dot(ft)-nt*nt,Pt=_t*_t-rt;if(Pt<0)return 1/0;const It=-_t-Math.sqrt(Pt);return It>0?It:1/0}function bt(b,C,W,nt=!1){let ft=W,_t="none",rt=null,Pt=!1;for(const It of t.boxes){const Kt=st(b,C,It,ft);Kt<ft&&(ft=Kt,_t="world")}for(let It=.5;It<ft;It+=.5){const Kt=b.x+C.x*It,le=b.y+C.y*It,ue=b.z+C.z*It;if(le<Ge(Kt,ue)){ft=It,_t="world";break}}if(!nt)for(const It of t.tg){if(!It.alive||It.down>0)continue;const Kt=It.g.position,le=new P(Kt.x,Kt.y+It.head.y,Kt.z),ue=new P(Kt.x,Kt.y+(It.kind==="turret"?1:(It.kind==="dummy",.95)),Kt.z),de=at(b,C,le,It.hr);if(de<ft){ft=de,_t="tgt",rt=It,Pt=!0;continue}for(let Me=0;Me<4;Me++){const yn=new P(ue.x,Kt.y+.45+Me*.38,ue.z),Un=at(b,C,yn,It.r);Un<ft&&(ft=Un,_t="tgt",rt=It,Pt=!1)}}return{t:ft,kind:_t,tgt:rt,head:Pt}}const gt=[],Tt=[],Ht=new me({color:16771496,transparent:!0,opacity:.9}),G=new wt(.04,.04,.04),xe=new me({color:16765040});function Ft(b,C,W=16771496,nt=.012){const ft=C.clone().sub(b),_t=ft.length(),rt=new Rt(new pe(nt,nt,_t,5),W===16771496?Ht:new me({color:W,transparent:!0,opacity:.9}));rt.position.copy(b).addScaledVector(ft,.5),rt.quaternion.setFromUnitVectors(new P(0,1,0),ft.normalize()),n.add(rt),gt.push({m:rt,l:.07})}function zt(b,C,W=16765040){for(let nt=0;nt<C;nt++){const ft=new Rt(G,W===16765040?xe:new me({color:W}));ft.position.copy(b),n.add(ft),Tt.push({m:ft,v:new P((Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4),l:.4})}}const Ct=new Bs(16762992,0,12);n.add(Ct);let Xt=0;function Ut(b){const C=a.weapon?.getObjectByName("muzzle");return C?C.getWorldPosition(b):b.copy(o.pos).add(new P(0,1.4,0)),b}function S(b,C,W){const nt=W?C*2:C;b.hp-=nt,o.hits++,M(W,nt,b.hp<=0),kt.hit(W),b.kind!=="turret"&&(b.g.rotation.x=-.15,setTimeout(()=>b.g.rotation.x=0,90)),b.hp<=0&&(b.alive=!1,b.respawn=b.kind==="turret"?14:8,o.kills++,W&&o.heads++,o.xp+=b.pts+(W?5:0),Is("kills10"),W&&Is("head3"),j((W?"Headshot! ":"Target down. ")+"+"+(b.pts+(W?5:0))+" XP"),zt(b.g.position.clone().add(new P(0,1,0)),14,b.kind==="turret"?16738858:16777215),b.kind==="turret"&&kt.explode(),b.down=1,Vt())}function M(b,C,W){const nt=Gt("hm");nt.style.opacity="1",nt.style.borderColor=W?"#ff4a5a":b?"#ffb02e":"#fff",setTimeout(()=>nt.style.opacity="0",110);const ft=Gt("dn");ft.textContent=String(Math.round(C)),ft.style.color=b?"#ffb02e":"#fff",ft.style.opacity="1",ft.style.transform="translate(-50%,0)",setTimeout(()=>{ft.style.opacity="0"},380)}const V=new P,ct=new P,lt=new P;function dt(b){const C=Y(),W=U();if(o.fireCd>0||o.reloadT>0||o.swapT>0||o.dead)return;if(C.id==="knife"){o.fireCd=.55,a.shoot(),o.shootAnim=.3,kt.jump(),ct.set(-Math.sin(o.yaw),0,-Math.cos(o.yaw));for(const _t of t.tg){if(!_t.alive||_t.down>0)continue;const rt=_t.g.position.x-o.pos.x,Pt=_t.g.position.z-o.pos.z;if(Math.hypot(rt,Pt)<2.2&&rt*ct.x+Pt*ct.z>.5){S(_t,40,!1);break}}return}if(!W)return;if(C.mag<=0){kt.empty(),o.fireCd=.25,C.res>0&&tt();return}C.mag--,o.fireCd=1/W.rate,o.shots++,o.shootAnim=.25,a.shoot(),kt.shot(W.sound),Xt=.05,o.recoilKick+=W.recoil*.006*(o.aim?.6:1),o.spread=Math.min(.06,o.spread+W.spread*.4);const nt=W.spread*(o.aim?.45:1)*(o.crouch?.7:1)*(1+Math.min(1,Math.hypot(o.vel.x,o.vel.z)/6)*1.2)+o.spread*.4;s.getWorldPosition(V);const ft=new P;s.getWorldDirection(ft),Ut(lt);for(let _t=0;_t<W.pellets;_t++){const rt=ft.clone();rt.x+=(Math.random()-.5)*2*nt,rt.y+=(Math.random()-.5)*2*nt,rt.z+=(Math.random()-.5)*2*nt,rt.normalize();const Pt=bt(V.clone().addScaledVector(rt,.6),rt,W.range),It=V.clone().addScaledVector(rt,Pt.t+.6);Ft(lt,It),Pt.kind==="tgt"&&Pt.tgt?(S(Pt.tgt,W.dmg*Math.max(.4,1-Pt.t/W.range*.5),Pt.head),zt(It,4,16743002)):Pt.kind==="world"&&zt(It,5)}C.mag===0&&C.res>0&&setTimeout(()=>tt(),250),Vt()}function Nt(b,C,W,nt){let ft=Ge(b,C);for(const _t of t.boxes)_t.y1>50||b>_t.x0-nt*.5&&b<_t.x1+nt*.5&&C>_t.z0-nt*.5&&C<_t.z1+nt*.5&&W>=_t.y1-.5&&(ft=Math.max(ft,_t.y1));return ft}function St(b,C){for(let W=0;W<2;W++)for(const nt of t.boxes){if(b.y>=nt.y1-.46||b.y+1.7<=nt.y0)continue;const ft=Math.max(nt.x0,Math.min(b.x,nt.x1)),_t=Math.max(nt.z0,Math.min(b.z,nt.z1)),rt=b.x-ft,Pt=b.z-_t,It=rt*rt+Pt*Pt;if(It<C*C)if(It>1e-8){const Kt=Math.sqrt(It),le=(C-Kt)/Kt;b.x+=rt*le,b.z+=Pt*le}else{const Kt=b.x-nt.x0,le=nt.x1-b.x,ue=b.z-nt.z0,de=nt.z1-b.z,Me=Math.min(Kt,le,ue,de);Me===Kt?b.x=nt.x0-C:Me===le?b.x=nt.x1+C:Me===ue?b.z=nt.z0-C:b.z=nt.z1+C}}b.x=Math.max(-Ve+1,Math.min(Ve-1,b.x)),b.z=Math.max(-Ve+1,Math.min(Ve-1,b.z))}let At=!1,Ot=0;const Yt=new P;function N(b){if(o.dead>0){o.dead-=b,o.dead<=0&&(o.hp=100,o.armor=0,o.pos.set(0,Ge(0,6),6),o.vel.set(0,0,0),Gt("dead").style.display="none",Vt());return}let C=0,W=0;(c.KeyW||c.ArrowUp)&&(W+=1),(c.KeyS||c.ArrowDown)&&(W-=1),(c.KeyD||c.ArrowRight)&&(C+=1),(c.KeyA||c.ArrowLeft)&&(C-=1),x.id>=0&&(C+=x.x,W-=x.y);const nt=Math.hypot(C,W);nt>1&&(C/=nt,W/=nt);const ft=(c.ShiftLeft||c.ShiftRight||o.sprint)&&W>.3&&!o.aim&&!o.crouch&&o.reloadT<=0,_t=o.crouch?2.3:ft?8.2:o.aim?3:5.4,rt=Math.sin(o.yaw),Pt=Math.cos(o.yaw);Yt.set((-rt*W+Pt*C)*_t,0,(-Pt*W-rt*C)*_t);const It=o.grounded?14:4;o.vel.x+=(Yt.x-o.vel.x)*Math.min(1,It*b),o.vel.z+=(Yt.z-o.vel.z)*Math.min(1,It*b),o.vel.y-=18*b,o.pos.x+=o.vel.x*b,o.pos.z+=o.vel.z*b,o.pos.y+=o.vel.y*b,St(o.pos,.42);const Kt=Nt(o.pos.x,o.pos.z,o.pos.y+.46,.42),le=o.grounded;o.pos.y<=Kt+.001&&o.vel.y<=0?(!le&&o.vel.y<-4&&(kt.land(),o.landT=.25),o.pos.y=Kt,o.vel.y=0,o.grounded=!0):o.pos.y>Kt+.15?o.grounded=!1:o.grounded&&o.vel.y<=0&&(o.pos.y+=(Kt-o.pos.y)*Math.min(1,14*b)),At=nt>.1,Ot=Math.hypot(o.vel.x,o.vel.z),At&&o.grounded&&(o.step+=Ot*b,o.step>(ft?2.2:1.8)&&(o.step=0,kt.step(Ot)));const ue=o.aim||o.fire||o.shootAnim>0||!At?o.yaw+Math.PI:Math.atan2(o.vel.x,o.vel.z);if(At||o.aim||o.fire){let de=ue-o.face;de=Math.atan2(Math.sin(de),Math.cos(de)),o.face+=de*Math.min(1,12*b)}o.t+=b,a.aiming=o.aim||o.fire,a._sp=ft,o.sprint=!!ft&&(c.ShiftLeft||c.ShiftRight||o.sprint)}function et(b){const C=U(),W=o.aim&&C?C.zoom:1;s.fov+=(62/W-s.fov)*Math.min(1,b*12),s.updateProjectionMatrix();const nt=o.pos.clone();nt.y+=o.crouch?1.15:1.58;const ft=o.aim?C&&C.id==="sniper"?.6:1.9:3.4,_t=o.aim?.45:.6,rt=.1,Pt=Math.cos(o.pitch),It=Math.sin(o.yaw)*Pt,Kt=Math.cos(o.yaw)*Pt,le=Math.sin(o.pitch),ue=Math.cos(o.yaw),de=-Math.sin(o.yaw);let Me=new P(nt.x+It*ft+ue*_t,nt.y+le*ft+rt,nt.z+Kt*ft+de*_t);const yn=Me.clone().sub(nt),Un=yn.length();yn.normalize();let Gi=Un;for(const B of t.boxes){const X=st(nt,yn,B,Un);X<Gi&&(Gi=Math.max(.4,X-.25))}Me=nt.clone().addScaledVector(yn,Gi);const ls=Ge(Me.x,Me.z)+.3;Me.y<ls&&(Me.y=ls),s.position.lerp(Me,Math.min(1,b*20));const dr=new P(nt.x-It*20+ue*_t,nt.y-le*20,nt.z-Kt*20+de*_t);s.lookAt(dr),Gt("sc").style.display=o.aim&&C&&C.id==="sniper"?"block":"none",Gt("xh").style.opacity=o.aim&&C&&C.id==="sniper"?"0":"1";const E=6+o.spread*220+Math.min(10,Ot*1.2);document.querySelectorAll(".xl").forEach((B,X)=>{const K=B.style;X===0&&(K.left=-(E+8)+"px"),X===1&&(K.left=E-1+"px"),X===2&&(K.top=-(E+8)+"px"),X===3&&(K.top=E-1+"px")})}function Q(b){for(const C of t.tg){if(!C.alive){C.down>0&&(C.down-=b*2,C.g.rotation.x=-Math.min(1.5,(1-C.down)*1.5*2),C.down<=0&&(C.g.visible=!1)),C.respawn-=b,C.respawn<=0&&(C.alive=!0,C.hp=C.max,C.g.visible=!0,C.g.rotation.x=0,C.g.position.copy(C.base),C.down=0);continue}if(C.ph+=b,C.kind==="rail"&&(C.g.position.x=C.base.x+Math.sin(C.ph*.9)*8),C.kind==="pop"){const W=Math.sin(C.ph*.5+C.base.x)>-.3;C.g.position.y=C.base.y+(W?0:-1.6),W||(C.g.visible=!0)}if(C.kind==="turret"){const W=o.pos.x-C.g.position.x,nt=o.pos.z-C.g.position.z,ft=Math.hypot(W,nt);if(C.g.userData.pivot,ft<38&&!o.dead&&(C.g.rotation.y=Math.atan2(W,nt),C.nextShot-=b,C.nextShot<=0)){C.nextShot=1.6;const _t=new P(C.g.position.x,C.g.position.y+1.3,C.g.position.z),rt=new P(o.pos.x,o.pos.y+1.1,o.pos.z),Pt=rt.clone().sub(_t),It=Pt.length();Pt.normalize(),bt(_t,Pt,It,!0).kind==="none"&&(Ft(_t,rt.clone().add(new P((Math.random()-.5)*1.5,Math.random()-.5,(Math.random()-.5)*1.5)),16726602,.02),kt.shot("smg"),Math.random()<.55&&O(6))}}}}function ut(b){for(let C=gt.length-1;C>=0;C--){const W=gt[C];W.l-=b,W.l<=0&&(n.remove(W.m),W.m.geometry.dispose(),gt.splice(C,1))}for(let C=Tt.length-1;C>=0;C--){const W=Tt[C];W.l-=b,W.v.y-=12*b,W.m.position.addScaledVector(W.v,b),W.l<=0&&(n.remove(W.m),Tt.splice(C,1))}Xt-=b,Ct.intensity=Xt>0?60:0,Xt>0&&(Ut(lt),Ct.position.copy(lt));for(const C of t.picks)if(C.taken>0)C.taken-=b,C.taken<=0&&(C.g.visible=!0);else{const W=C.g.getObjectByName("it");W&&(W.rotation.y+=b*1.6)}}const mt=Gt("mm"),q=mt.getContext("2d");function Et(){q.clearRect(0,0,160,160),q.save(),q.translate(80,80),q.rotate(o.yaw);const b=80/55;q.fillStyle="#16284a",q.fillRect(-80,-80,160,160),q.strokeStyle="#ffffff22",q.lineWidth=1,q.strokeRect((-Ve-o.pos.x)*b,(-Ve-o.pos.z)*b,Ve*2*b,Ve*2*b),q.fillStyle="#3a4a3a";for(const C of t.boxes)C.y1>50||q.fillRect((C.x0-o.pos.x)*b,(C.z0-o.pos.z)*b,Math.max(2,(C.x1-C.x0)*b),Math.max(2,(C.z1-C.z0)*b));for(const C of t.tg)C.alive&&(q.fillStyle=C.kind==="turret"?"#ff9a2a":"#ff4a5a",q.beginPath(),q.arc((C.g.position.x-o.pos.x)*b,(C.g.position.z-o.pos.z)*b,2.5,0,6.3),q.fill());for(const C of t.picks)C.taken<=0&&(q.fillStyle=C.kind==="health"?"#3aff7a":C.kind==="armor"?"#4a9aff":"#ffe23a",q.fillRect((C.x-o.pos.x)*b-2,(C.z-o.pos.z)*b-2,4,4));q.restore(),q.fillStyle="#fff",q.beginPath(),q.moveTo(80,72),q.lineTo(86,88),q.lineTo(80,84),q.lineTo(74,88),q.closePath(),q.fill()}function Vt(){Gt("hpn").textContent=String(Math.round(o.hp)),Gt("hpb").style.width=o.hp+"%",Gt("arn").textContent=String(Math.round(o.armor)),Gt("arb").style.width=o.armor+"%";const b=Y(),C=U();Gt("wn").textContent=b.id==="knife"?"Combat Knife":C?C.name:"",Gt("am").textContent=C?b.mag+" / "+b.res:"-",Gt("sl").innerHTML=l.map((nt,ft)=>`<div class="sk ${ft===o.slot?"sel":""}">${ft+1} ${nt.id?nt.id==="knife"?"KNIFE":Ti[nt.id].name.split(" ")[0].toUpperCase():"-"}</div>`).join("");const W=t.tg.filter(nt=>nt.alive&&nt.kind!=="turret").length;Gt("tc").innerHTML=`TARGETS DESTROYED <b style="color:#ffb02e">${o.kills}</b> &nbsp;|&nbsp; TARGETS REMAINING <b style="color:#22e4ff">${W}</b>`}function ae(){const b=(-o.yaw*180/Math.PI%360+360)%360,W=["N","NE","E","SE","S","SW","W","NW"][Math.round(b/45)%8];Gt("cmp").textContent=W+" "+Math.round(b)+"°"}function qt(){if(o.over)return;o.over=!0,pt=!1,g(!1),o.over=!0,document.exitPointerLock?.();const b=o.shots?Math.round(o.hits/o.shots*100):0,C=o.xp+10,W=20+o.kills*5,nt=Oo(C);e.credits+=W,e.kills+=o.kills,e.headshots+=o.heads,e.shots+=o.shots,e.hits+=o.hits,e.matches++,e.history.push({t:Date.now(),mode:"Training",kills:o.kills,place:0,xp:C,time:Math.round(o.t)}),ki();const ft=He(`<div class="modal on" style="z-index:50"><div class="mbox panel"><h3 class="hd" style="color:#22e4ff">Session results</h3>
        <div class="row"><div>Mode</div><div>Training</div></div><div class="row"><div>Survival time</div><div>${Math.floor(o.t/60)}:${String(Math.floor(o.t%60)).padStart(2,"0")}</div></div><div class="row"><div>Targets destroyed</div><div>${o.kills}</div></div><div class="row"><div>Headshots</div><div>${o.heads}</div></div><div class="row"><div>Shots fired / accuracy</div><div>${o.shots} / ${b}%</div></div><div class="row"><div>Items collected</div><div>${o.loot}</div></div>
        <div class="row"><div>XP earned</div><div style="color:#ffb02e">+${C}${nt?" (LEVEL UP x"+nt+")":""}</div></div><div class="row"><div>Credits earned</div><div style="color:#ffb02e">+${W}</div></div><div class="row"><div>Placement</div><div>Not ranked in Training</div></div>
        <div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap"><button class="btn gh" id="rSt">View statistics</button><button class="btn" id="rAg">Play again</button><button class="btn am" id="rLb">Return to lobby</button></div></div></div>`);u.appendChild(ft),ft.style.pointerEvents="auto",kt.confirm();const _t=()=>{removeEventListener("keydown",v),removeEventListener("keyup",p),removeEventListener("mousemove",f),removeEventListener("mousedown",y),removeEventListener("mouseup",_),removeEventListener("wheel",T),removeEventListener("contextmenu",D),removeEventListener("resize",r),document.removeEventListener("pointerlockchange",A),d.remove(),n.remove(a.root,s,Ct),gt.forEach(rt=>n.remove(rt.m)),Tt.forEach(rt=>n.remove(rt.m))};Gt("rLb").onclick=async()=>{_t(),await ss(u,400),u.remove(),i()},Gt("rAg").onclick=async()=>{_t(),await ss(u,300),u.remove(),await Sc(),i()},Gt("rSt").onclick=()=>{ii("Lifetime: "+e.kills+" targets, "+e.headshots+" headshots, "+(e.shots?Math.round(e.hits/e.shots*100):0)+"% accuracy")}}let pt=!0;const I=new hc;let xt="";l[2].id="pistol",o.slot=2,H(),Vt(),ii(h?"Left stick moves, right side looks":"Click the screen to capture the mouse"),j("Training range: shoot targets, pick up loot"),window.__fs={st:o,slots:l,W:t,hurt:O,finish:qt,cam:s,ch:a,castRay:bt,take:L,swap:it};function Mt(){if(!pt)return;requestAnimationFrame(Mt);const b=Math.min(.05,I.getDelta());if(!o.paused){if(o.fireCd=Math.max(0,o.fireCd-b),o.swapT=Math.max(0,o.swapT-b),o.shootAnim=Math.max(0,o.shootAnim-b),o.landT=Math.max(0,o.landT-b),o.spread=Math.max(0,o.spread-b*.08),o.recoilKick*=Math.pow(.001,b),o.recoilKick>5e-4&&(o.pitch+=o.recoilKick*b*18),o.reloadT>0){const rt=U();if(o.reloadT-=b,rt&&o.reloadN===0&&o.reloadT<rt.reload*.5&&(o.reloadN=1,kt.reload(1)),o.reloadT<=0){const Pt=Y();if(rt){const It=rt.mag-Pt.mag,Kt=Math.min(It,Pt.res);Pt.mag+=Kt,Pt.res-=Kt}Vt()}}N(b);const C=U();o.fire&&(C?C.auto||o.fireCd<=0:Y().id==="knife")?dt():!o.fire&&C&&C.auto,Q(b),ut(b);let W="idle";const nt=a._sp;o.grounded?o.landT>0?W="land":o.reloadT>0?W="reload":o.shootAnim>0?W="shoot":o.crouch?W=At?"crouchwalk":"crouch":At&&(W=nt?"sprint":Ot>4.8?"run":"walk"):W="jump",o.dead>0&&(W="victory"),a.root.position.copy(o.pos),a.root.rotation.y=o.face,a.update(b,W,W==="walk"||W==="run"||W==="sprint"?Math.max(.6,Ot/5.4):1);const ft=yt(),_t=Gt("pr");ft?(_t.style.display="block",_t.textContent=(h?"USE":"E")+" - "+(ft.kind==="weapon"?"Pick up "+Ti[ft.w].name:ft.kind==="ammo"?"Take ammo":ft.kind==="health"?"Use medkit":"Equip armor plate")):_t.style.display="none";for(const rt of t.zones)Math.hypot(o.pos.x-rt.x,o.pos.z-rt.z)<rt.r&&xt!==rt.n&&(xt=rt.n,Gt("zn").textContent=rt.n.toUpperCase(),o.visited.has(rt.n)||(o.visited.add(rt.n),Is("explore2"),j("Discovered: "+rt.n)));o.hurt>0&&(o.hurt-=b),t.sun.position.set(o.pos.x-60,70,o.pos.z+40),t.sun.target.position.copy(o.pos),t.sun.target.updateMatrixWorld(),et(b),Et(),ae()}mn.render(n,s)}Mt()})}async function P0(){const i=location.search,t=/[?&]fast=/.test(i);/[?&]nointro=/.test(i)||await n0(),p0();const n=[{label:"Loading game fonts",group:"assets",weight:2,run:async()=>{await Promise.all([document.fonts.load("28px Lilita"),document.fonts.load("800 16px Exo")])}},...v0.map(s=>({label:"Generating texture: "+s,group:"assets",weight:1,run:()=>{_c(s)}})),{label:"Starting audio engine",group:"assets",weight:1,run:()=>{kt.init(),kt.setVol("master",re.master),kt.setVol("music",re.music),kt.setVol("sfx",re.sfx)}},{label:"Connecting to servers",group:"server",weight:2,run:async()=>(await new Promise(s=>setTimeout(s,t?10:500)),"offline")},{label:"Building characters and weapons",group:"battlefield",weight:3,run:()=>{const s=new bo,r=new Bo({outfit:0,helmet:0,back:0,gloves:0,boots:0,accent:0});s.add(r.root),tr.forEach(a=>s.add(ur(a))),s.add(new Do(16777215,4473924,1)),mn.compile(s,new Oe)}},{label:"Preparing training battlefield",group:"battlefield",weight:5,run:()=>{yc()}}];for(await s0(n),await f0();;)await R0(),await Sc()}P0().catch(i=>{console.error(i),document.body.insertAdjacentHTML("beforeend",'<pre style="position:fixed;z-index:99;color:#f66;top:0;left:0;padding:10px">'+String(i)+"</pre>")});
