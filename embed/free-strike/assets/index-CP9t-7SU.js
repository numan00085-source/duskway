(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _o="160",bc=0,Go=1,Tc=2,Sl=1,El=2,Rn=3,qn=0,We=1,an=2,Hn=0,Ci=1,Ho=2,Vo=3,Wo=4,Ac=5,ei=100,Rc=101,Cc=102,Xo=103,qo=104,Lc=200,Pc=201,Dc=202,Uc=203,no=204,io=205,Ic=206,Nc=207,Oc=208,Fc=209,zc=210,Bc=211,kc=212,Gc=213,Hc=214,Vc=0,Wc=1,Xc=2,Ws=3,qc=4,Yc=5,$c=6,Kc=7,wl=0,jc=1,Jc=2,Vn=0,Zc=1,Qc=2,th=3,bl=4,eh=5,nh=6,Tl=300,Pi=301,Di=302,so=303,ro=304,er=306,Xs=1e3,fn=1001,oo=1002,Ve=1003,Yo=1004,vr=1005,on=1006,ih=1007,Ui=1008,Wn=1009,sh=1010,rh=1011,xo=1012,Al=1013,kn=1014,Gn=1015,es=1016,Rl=1017,Cl=1018,ri=1020,oh=1021,pn=1023,ah=1024,lh=1025,oi=1026,Ii=1027,ch=1028,Ll=1029,hh=1030,Pl=1031,Dl=1033,_r=33776,xr=33777,Mr=33778,yr=33779,$o=35840,Ko=35841,jo=35842,Jo=35843,Ul=36196,Zo=37492,Qo=37496,ta=37808,ea=37809,na=37810,ia=37811,sa=37812,ra=37813,oa=37814,aa=37815,la=37816,ca=37817,ha=37818,ua=37819,da=37820,fa=37821,Sr=36492,pa=36494,ma=36495,uh=36283,ga=36284,va=36285,_a=36286,Il=3e3,ai=3001,dh=3200,fh=3201,Nl=0,ph=1,ln="",Ee="srgb",Dn="srgb-linear",Mo="display-p3",nr="display-p3-linear",qs="linear",me="srgb",Ys="rec709",$s="p3",hi=7680,xa=519,mh=512,gh=513,vh=514,Ol=515,_h=516,xh=517,Mh=518,yh=519,Ma=35044,ya="300 es",ao=1035,Ln=2e3,Ks=2001;class Fi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Er=Math.PI/180,js=180/Math.PI;function os(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function Sh(i,t){return(i%t+t)%t}function wr(i,t,e){return(1-e)*i+e*t}function Sa(i){return(i&i-1)===0&&i!==0}function lo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ne{constructor(t,e,n,s,r,a,o,l,c){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],m=n[5],g=n[8],v=s[0],f=s[3],d=s[6],y=s[1],_=s[4],T=s[7],D=s[2],A=s[5],R=s[8];return r[0]=a*v+o*y+l*D,r[3]=a*f+o*_+l*A,r[6]=a*d+o*T+l*R,r[1]=c*v+h*y+u*D,r[4]=c*f+h*_+u*A,r[7]=c*d+h*T+u*R,r[2]=p*v+m*y+g*D,r[5]=p*f+m*_+g*A,r[8]=p*d+m*T+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,m=c*r-a*l,g=e*u+n*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(br.makeScale(t,e)),this}rotate(t){return this.premultiply(br.makeRotation(-t)),this}translate(t,e){return this.premultiply(br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const br=new ne;function Fl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eh(){const i=ns("canvas");return i.style.display="block",i}const Ea={};function Zi(i){i in Ea||(Ea[i]=!0,console.warn(i))}const wa=new ne().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ba=new ne().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),hs={[Dn]:{transfer:qs,primaries:Ys,toReference:i=>i,fromReference:i=>i},[Ee]:{transfer:me,primaries:Ys,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[nr]:{transfer:qs,primaries:$s,toReference:i=>i.applyMatrix3(ba),fromReference:i=>i.applyMatrix3(wa)},[Mo]:{transfer:me,primaries:$s,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ba),fromReference:i=>i.applyMatrix3(wa).convertLinearToSRGB()}},wh=new Set([Dn,nr]),ue={enabled:!0,_workingColorSpace:Dn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!wh.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=hs[t].toReference,s=hs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return hs[i].primaries},getTransfer:function(i){return i===ln?qs:hs[i].transfer}};function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ui;class zl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ui===void 0&&(ui=ns("canvas")),ui.width=t.width,ui.height=t.height;const n=ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ns("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bh=0;class Bl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=os(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ar(s[a].image)):r.push(Ar(s[a]))}else r=Ar(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ar(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Th=0;class Xe extends Fi{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=fn,s=fn,r=on,a=Ui,o=pn,l=Wn,c=Xe.DEFAULT_ANISOTROPY,h=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=os(),this.name="",this.source=new Bl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Zi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ai?Ee:ln),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Zi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ee?ai:Il}set encoding(t){Zi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ai?Ee:ln}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Tl;Xe.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,s=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],m=l[5],g=l[9],v=l[2],f=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,T=(m+1)/2,D=(d+1)/2,A=(h+p)/4,R=(u+v)/4,B=(g+f)/4;return _>T&&_>D?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=R/n):T>D?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=A/s,r=B/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=B/r),this.set(n,s,r,e),this}let y=Math.sqrt((f-g)*(f-g)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(u-v)/y,this.z=(p-h)/y,this.w=Math.acos((c+m+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ah extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const s={width:t,height:e,depth:1};n.encoding!==void 0&&(Zi("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ai?Ee:ln),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Xe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Bl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends Ah{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class kl extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rh extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class as{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const p=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==p||c!==m||h!==g){let f=1-o;const d=l*p+c*m+h*g+u*v,y=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){const D=Math.sqrt(_),A=Math.atan2(D,d*y);f=Math.sin(f*A)/D,o=Math.sin(o*A)/D}const T=o*y;if(l=l*f+p*T,c=c*f+m*T,h=h*f+g*T,u=u*f+v*T,f===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*m-c*p,t[e+1]=l*g+h*p+c*u-o*m,t[e+2]=c*g+h*m+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*m*g,this._y=c*m*u-p*h*g,this._z=c*h*g+p*m*u,this._w=c*h*u-p*m*g;break;case"YXZ":this._x=p*h*u+c*m*g,this._y=c*m*u-p*h*g,this._z=c*h*g-p*m*u,this._w=c*h*u+p*m*g;break;case"ZXY":this._x=p*h*u-c*m*g,this._y=c*m*u+p*h*g,this._z=c*h*g+p*m*u,this._w=c*h*u-p*m*g;break;case"ZYX":this._x=p*h*u-c*m*g,this._y=c*m*u+p*h*g,this._z=c*h*g-p*m*u,this._w=c*h*u+p*m*g;break;case"YZX":this._x=p*h*u+c*m*g,this._y=c*m*u+p*h*g,this._z=c*h*g-p*m*u,this._w=c*h*u-p*m*g;break;case"XZY":this._x=p*h*u-c*m*g,this._y=c*m*u-p*h*g,this._z=c*h*g+p*m*u,this._w=c*h*u+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){const m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){const m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ta.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ta.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rr.copy(this).projectOnVector(t),this.sub(Rr)}reflect(t){return this.sub(Rr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rr=new P,Ta=new as;class zi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),us.copy(n.boundingBox)),us.applyMatrix4(t.matrixWorld),this.union(us)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xi),ds.subVectors(this.max,Xi),di.subVectors(t.a,Xi),fi.subVectors(t.b,Xi),pi.subVectors(t.c,Xi),In.subVectors(fi,di),Nn.subVectors(pi,fi),Kn.subVectors(di,pi);let e=[0,-In.z,In.y,0,-Nn.z,Nn.y,0,-Kn.z,Kn.y,In.z,0,-In.x,Nn.z,0,-Nn.x,Kn.z,0,-Kn.x,-In.y,In.x,0,-Nn.y,Nn.x,0,-Kn.y,Kn.x,0];return!Cr(e,di,fi,pi,ds)||(e=[1,0,0,0,1,0,0,0,1],!Cr(e,di,fi,pi,ds))?!1:(fs.crossVectors(In,Nn),e=[fs.x,fs.y,fs.z],Cr(e,di,fi,pi,ds))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Sn=[new P,new P,new P,new P,new P,new P,new P,new P],cn=new P,us=new zi,di=new P,fi=new P,pi=new P,In=new P,Nn=new P,Kn=new P,Xi=new P,ds=new P,fs=new P,jn=new P;function Cr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){jn.fromArray(i,r);const o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ch=new zi,qi=new P,Lr=new P;class ir{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ch.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qi.subVectors(t,this.center);const e=qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qi.copy(t.center).add(Lr)),this.expandByPoint(qi.copy(t.center).sub(Lr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const En=new P,Pr=new P,ps=new P,On=new P,Dr=new P,ms=new P,Ur=new P;class yo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pr.copy(t).add(e).multiplyScalar(.5),ps.copy(e).sub(t).normalize(),On.copy(this.origin).sub(Pr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ps),o=On.dot(this.direction),l=-On.dot(ps),c=On.lengthSq(),h=Math.abs(1-a*a);let u,p,m,g;if(h>0)if(u=a*l-o,p=a*o-l,g=r*h,u>=0)if(p>=-g)if(p<=g){const v=1/h;u*=v,p*=v,m=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pr).addScaledVector(ps,p),m}intersectSphere(t,e){En.subVectors(t.center,this.origin);const n=En.dot(this.direction),s=En.dot(En)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,s,r){Dr.subVectors(e,t),ms.subVectors(n,t),Ur.crossVectors(Dr,ms);let a=this.direction.dot(Ur),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;On.subVectors(this.origin,t);const l=o*this.direction.dot(ms.crossVectors(On,ms));if(l<0)return null;const c=o*this.direction.dot(Dr.cross(On));if(c<0||l+c>a)return null;const h=-o*On.dot(Ur);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(t,e,n,s,r,a,o,l,c,h,u,p,m,g,v,f){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,p,m,g,v,f)}set(t,e,n,s,r,a,o,l,c,h,u,p,m,g,v,f){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=m,d[7]=g,d[11]=v,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/mi.setFromMatrixColumn(t,0).length(),r=1/mi.setFromMatrixColumn(t,1).length(),a=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=a*h,m=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){const p=l*h,m=l*u,g=c*h,v=c*u;e[0]=p+v*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){const p=l*h,m=l*u,g=c*h,v=c*u;e[0]=p-v*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const p=a*h,m=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-m,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-p*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+g,e[10]=p-v*u}else if(t.order==="XZY"){const p=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lh,t,Ph)}lookAt(t,e,n){const s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Fn.crossVectors(n,je),Fn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Fn.crossVectors(n,je)),Fn.normalize(),gs.crossVectors(je,Fn),s[0]=Fn.x,s[4]=gs.x,s[8]=je.x,s[1]=Fn.y,s[5]=gs.y,s[9]=je.y,s[2]=Fn.z,s[6]=gs.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],m=n[13],g=n[2],v=n[6],f=n[10],d=n[14],y=n[3],_=n[7],T=n[11],D=n[15],A=s[0],R=s[4],B=s[8],x=s[12],w=s[1],H=s[5],$=s[9],ot=s[13],U=s[2],G=s[6],J=s[10],nt=s[14],Z=s[3],Q=s[7],rt=s[11],ht=s[15];return r[0]=a*A+o*w+l*U+c*Z,r[4]=a*R+o*H+l*G+c*Q,r[8]=a*B+o*$+l*J+c*rt,r[12]=a*x+o*ot+l*nt+c*ht,r[1]=h*A+u*w+p*U+m*Z,r[5]=h*R+u*H+p*G+m*Q,r[9]=h*B+u*$+p*J+m*rt,r[13]=h*x+u*ot+p*nt+m*ht,r[2]=g*A+v*w+f*U+d*Z,r[6]=g*R+v*H+f*G+d*Q,r[10]=g*B+v*$+f*J+d*rt,r[14]=g*x+v*ot+f*nt+d*ht,r[3]=y*A+_*w+T*U+D*Z,r[7]=y*R+_*H+T*G+D*Q,r[11]=y*B+_*$+T*J+D*rt,r[15]=y*x+_*ot+T*nt+D*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],m=t[14],g=t[3],v=t[7],f=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*o*p+n*c*p+s*o*m-n*l*m)+v*(+e*l*m-e*c*p+r*a*p-s*a*m+s*c*h-r*l*h)+f*(+e*c*u-e*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+d*(-s*o*h-e*l*u+e*o*p+s*a*u-n*a*p+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],m=t[11],g=t[12],v=t[13],f=t[14],d=t[15],y=u*f*c-v*p*c+v*l*m-o*f*m-u*l*d+o*p*d,_=g*p*c-h*f*c-g*l*m+a*f*m+h*l*d-a*p*d,T=h*v*c-g*u*c+g*o*m-a*v*m-h*o*d+a*u*d,D=g*u*l-h*v*l-g*o*p+a*v*p+h*o*f-a*u*f,A=e*y+n*_+s*T+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=y*R,t[1]=(v*p*r-u*f*r-v*s*m+n*f*m+u*s*d-n*p*d)*R,t[2]=(o*f*r-v*l*r+v*s*c-n*f*c-o*s*d+n*l*d)*R,t[3]=(u*l*r-o*p*r-u*s*c+n*p*c+o*s*m-n*l*m)*R,t[4]=_*R,t[5]=(h*f*r-g*p*r+g*s*m-e*f*m-h*s*d+e*p*d)*R,t[6]=(g*l*r-a*f*r-g*s*c+e*f*c+a*s*d-e*l*d)*R,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*m+e*l*m)*R,t[8]=T*R,t[9]=(g*u*r-h*v*r-g*n*m+e*v*m+h*n*d-e*u*d)*R,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*d+e*o*d)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*m-e*o*m)*R,t[12]=D*R,t[13]=(h*v*s-g*u*s+g*n*p-e*v*p-h*n*f+e*u*f)*R,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*f-e*o*f)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*p+e*o*p)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,m=r*h,g=r*u,v=a*h,f=a*u,d=o*u,y=l*c,_=l*h,T=l*u,D=n.x,A=n.y,R=n.z;return s[0]=(1-(v+d))*D,s[1]=(m+T)*D,s[2]=(g-_)*D,s[3]=0,s[4]=(m-T)*A,s[5]=(1-(p+d))*A,s[6]=(f+y)*A,s[7]=0,s[8]=(g+_)*R,s[9]=(f-y)*R,s[10]=(1-(p+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=mi.set(s[0],s[1],s[2]).length();const a=mi.set(s[4],s[5],s[6]).length(),o=mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);const c=1/r,h=1/a,u=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ln){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s);let m,g;if(o===Ln)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ks)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),p=(e+t)*c,m=(n+s)*h;let g,v;if(o===Ln)g=(a+r)*u,v=-2*u;else if(o===Ks)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const mi=new P,hn=new we,Lh=new P(0,0,0),Ph=new P(1,1,1),Fn=new P,gs=new P,je=new P,Aa=new we,Ra=new as;class sr{constructor(t=0,e=0,n=0,s=sr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Aa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Aa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ra.setFromEuler(this),this.setFromQuaternion(Ra,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sr.DEFAULT_ORDER="XYZ";class So{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Dh=0;const Ca=new P,gi=new as,wn=new we,vs=new P,Yi=new P,Uh=new P,Ih=new as,La=new P(1,0,0),Pa=new P(0,1,0),Da=new P(0,0,1),Nh={type:"added"},Oh={type:"removed"};class Te extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new P,e=new sr,n=new as,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new ne}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(La,t)}rotateY(t){return this.rotateOnAxis(Pa,t)}rotateZ(t){return this.rotateOnAxis(Da,t)}translateOnAxis(t,e){return Ca.copy(t).applyQuaternion(this.quaternion),this.position.add(Ca.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(La,t)}translateY(t){return this.translateOnAxis(Pa,t)}translateZ(t){return this.translateOnAxis(Da,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vs.copy(t):vs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Yi,vs,this.up):wn.lookAt(vs,Yi,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),gi.setFromRotationMatrix(wn),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Nh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Oh)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,t,Uh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,Ih,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Te.DEFAULT_UP=new P(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new P,bn=new P,Ir=new P,Tn=new P,vi=new P,_i=new P,Ua=new P,Nr=new P,Or=new P,Fr=new P;let _s=!1;class dn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),bn.subVectors(n,e),Ir.subVectors(t,e);const a=un.dot(un),o=un.dot(bn),l=un.dot(Ir),c=bn.dot(bn),h=bn.dot(Ir),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const p=1/u,m=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getUV(t,e,n,s,r,a,o,l){return _s===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_s=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Tn.x),l.addScaledVector(a,Tn.y),l.addScaledVector(o,Tn.z),l)}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),bn.subVectors(t,e),un.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),un.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return _s===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_s=!0),dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;vi.subVectors(s,n),_i.subVectors(r,n),Nr.subVectors(t,n);const l=vi.dot(Nr),c=_i.dot(Nr);if(l<=0&&c<=0)return e.copy(n);Or.subVectors(t,s);const h=vi.dot(Or),u=_i.dot(Or);if(h>=0&&u<=h)return e.copy(s);const p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(vi,a);Fr.subVectors(t,r);const m=vi.dot(Fr),g=_i.dot(Fr);if(g>=0&&m<=g)return e.copy(r);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(_i,o);const f=h*g-m*u;if(f<=0&&u-h>=0&&m-g>=0)return Ua.subVectors(r,s),o=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Ua,o);const d=1/(f+v+p);return a=v*d,o=p*d,e.copy(n).addScaledVector(vi,a).addScaledVector(_i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Gl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},xs={h:0,s:0,l:0};function zr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Sh(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zr(a,r,t+1/3),this.g=zr(a,r,t),this.b=zr(a,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){const n=Gl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return ue.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ue(Oe.r*255,0,255))*65536+Math.round(Ue(Oe.g*255,0,255))*256+Math.round(Ue(Oe.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ee){ue.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(xs);const n=wr(zn.h,xs.h,e),s=wr(zn.s,xs.s,e),r=wr(zn.l,xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new te;te.NAMES=Gl;let Fh=0;class Bi extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Ci,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=no,this.blendDst=io,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==no&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class he extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new P,Ms=new Pt;class Qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ma,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ms.fromBufferAttribute(this,e),Ms.applyMatrix3(t),this.setXY(e,Ms.x,Ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ma&&(t.usage=this.usage),t}}class Hl extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vl extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let zh=0;const en=new we,Br=new Te,xi=new P,Je=new zi,$i=new zi,Pe=new P;class qe extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fl(t)?Vl:Hl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Br.lookAt(t),Br.updateMatrix(),this.applyMatrix4(Br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ge(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];$i.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Je.min,$i.min),Je.expandByPoint(Pe),Pe.addVectors(Je.max,$i.max),Je.expandByPoint(Pe)):(Je.expandByPoint($i.min),Je.expandByPoint($i.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pe.fromBufferAttribute(o,c),l&&(xi.fromBufferAttribute(t,c),Pe.add(xi)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<o;w++)c[w]=new P,h[w]=new P;const u=new P,p=new P,m=new P,g=new Pt,v=new Pt,f=new Pt,d=new P,y=new P;function _(w,H,$){u.fromArray(s,w*3),p.fromArray(s,H*3),m.fromArray(s,$*3),g.fromArray(a,w*2),v.fromArray(a,H*2),f.fromArray(a,$*2),p.sub(u),m.sub(u),v.sub(g),f.sub(g);const ot=1/(v.x*f.y-f.x*v.y);isFinite(ot)&&(d.copy(p).multiplyScalar(f.y).addScaledVector(m,-v.y).multiplyScalar(ot),y.copy(m).multiplyScalar(v.x).addScaledVector(p,-f.x).multiplyScalar(ot),c[w].add(d),c[H].add(d),c[$].add(d),h[w].add(y),h[H].add(y),h[$].add(y))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let w=0,H=T.length;w<H;++w){const $=T[w],ot=$.start,U=$.count;for(let G=ot,J=ot+U;G<J;G+=3)_(n[G+0],n[G+1],n[G+2])}const D=new P,A=new P,R=new P,B=new P;function x(w){R.fromArray(r,w*3),B.copy(R);const H=c[w];D.copy(H),D.sub(R.multiplyScalar(R.dot(H))).normalize(),A.crossVectors(B,H);const ot=A.dot(h[w])<0?-1:1;l[w*4]=D.x,l[w*4+1]=D.y,l[w*4+2]=D.z,l[w*4+3]=ot}for(let w=0,H=T.length;w<H;++w){const $=T[w],ot=$.start,U=$.count;for(let G=ot,J=ot+U;G<J;G+=3)x(n[G+0]),x(n[G+1]),x(n[G+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let p=0,m=t.count;p<m;p+=3){const g=t.getX(p+0),v=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h);let m=0,g=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let d=0;d<h;d++)p[g++]=c[m++]}return new Qe(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new qe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const p=c[h],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){const m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ia=new we,Jn=new yo,ys=new ir,Na=new P,Mi=new P,yi=new P,Si=new P,kr=new P,Ss=new P,Es=new Pt,ws=new Pt,bs=new Pt,Oa=new P,Fa=new P,za=new P,Ts=new P,As=new P;class At extends Te{constructor(t=new qe,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ss.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(kr.fromBufferAttribute(u,t),a?Ss.addScaledVector(kr,h):Ss.addScaledVector(kr.sub(e),h))}e.add(Ss)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(r),Jn.copy(t.ray).recast(t.near),!(ys.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(ys,Na)===null||Jn.origin.distanceToSquared(Na)>(t.far-t.near)**2))&&(Ia.copy(r).invert(),Jn.copy(t.ray).applyMatrix4(Ia),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const f=p[g],d=a[f.materialIndex],y=Math.max(f.start,m.start),_=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let T=y,D=_;T<D;T+=3){const A=o.getX(T),R=o.getX(T+1),B=o.getX(T+2);s=Rs(this,d,t,n,c,h,u,A,R,B),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let f=g,d=v;f<d;f+=3){const y=o.getX(f),_=o.getX(f+1),T=o.getX(f+2);s=Rs(this,a,t,n,c,h,u,y,_,T),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const f=p[g],d=a[f.materialIndex],y=Math.max(f.start,m.start),_=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let T=y,D=_;T<D;T+=3){const A=T,R=T+1,B=T+2;s=Rs(this,d,t,n,c,h,u,A,R,B),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let f=g,d=v;f<d;f+=3){const y=f,_=f+1,T=f+2;s=Rs(this,a,t,n,c,h,u,y,_,T),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function Bh(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qn,o),l===null)return null;As.copy(o),As.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(As);return c<e.near||c>e.far?null:{distance:c,point:As.clone(),object:i}}function Rs(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Mi),i.getVertexPosition(l,yi),i.getVertexPosition(c,Si);const h=Bh(i,t,e,n,Mi,yi,Si,Ts);if(h){s&&(Es.fromBufferAttribute(s,o),ws.fromBufferAttribute(s,l),bs.fromBufferAttribute(s,c),h.uv=dn.getInterpolation(Ts,Mi,yi,Si,Es,ws,bs,new Pt)),r&&(Es.fromBufferAttribute(r,o),ws.fromBufferAttribute(r,l),bs.fromBufferAttribute(r,c),h.uv1=dn.getInterpolation(Ts,Mi,yi,Si,Es,ws,bs,new Pt),h.uv2=h.uv1),a&&(Oa.fromBufferAttribute(a,o),Fa.fromBufferAttribute(a,l),za.fromBufferAttribute(a,c),h.normal=dn.getInterpolation(Ts,Mi,yi,Si,Oa,Fa,za,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new P,materialIndex:0};dn.getNormal(Mi,yi,Si,u.normal),h.face=u}return h}class zt extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let p=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function g(v,f,d,y,_,T,D,A,R,B,x){const w=T/R,H=D/B,$=T/2,ot=D/2,U=A/2,G=R+1,J=B+1;let nt=0,Z=0;const Q=new P;for(let rt=0;rt<J;rt++){const ht=rt*H-ot;for(let yt=0;yt<G;yt++){const L=yt*w-$;Q[v]=L*y,Q[f]=ht*_,Q[d]=U,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[f]=0,Q[d]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(yt/R),u.push(1-rt/B),nt+=1}}for(let rt=0;rt<B;rt++)for(let ht=0;ht<R;ht++){const yt=p+ht+G*rt,L=p+ht+G*(rt+1),O=p+(ht+1)+G*(rt+1),K=p+(ht+1)+G*rt;l.push(yt,L,K),l.push(L,O,K),Z+=6}o.addGroup(m,Z,x),m+=Z,p+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ni(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=Ni(i[e]);for(const s in n)t[s]=n[s]}return t}function kh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wl(i){return i.getRenderTarget()===null?i.outputColorSpace:ue.workingColorSpace}const Gh={clone:Ni,merge:Be};var Hh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hh,this.fragmentShader=Vh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=kh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Xl extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Fe extends Xl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ei=-90,wi=1;class Wh extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fe(Ei,wi,t,e);s.layers=this.layers,this.add(s);const r=new Fe(Ei,wi,t,e);r.layers=this.layers,this.add(r);const a=new Fe(Ei,wi,t,e);a.layers=this.layers,this.add(a);const o=new Fe(Ei,wi,t,e);o.layers=this.layers,this.add(o);const l=new Fe(Ei,wi,t,e);l.layers=this.layers,this.add(l);const c=new Fe(Ei,wi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ql extends Xe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Pi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xh extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Zi("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ai?Ee:ln),this.texture=new ql(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zt(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Hn});r.uniforms.tEquirect.value=e;const a=new At(s,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=on),new Wh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Gr=new P,qh=new P,Yh=new ne;class Qn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Gr.subVectors(n,e).cross(qh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Gr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Yh.getNormalMatrix(t),s=this.coplanarPoint(Gr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zn=new ir,Cs=new P;class Eo{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],m=s[8],g=s[9],v=s[10],f=s[11],d=s[12],y=s[13],_=s[14],T=s[15];if(n[0].setComponents(l-r,p-c,f-m,T-d).normalize(),n[1].setComponents(l+r,p+c,f+m,T+d).normalize(),n[2].setComponents(l+a,p+h,f+g,T+y).normalize(),n[3].setComponents(l-a,p-h,f-g,T-y).normalize(),n[4].setComponents(l-o,p-u,f-v,T-_).normalize(),e===Ln)n[5].setComponents(l+o,p+u,f+v,T+_).normalize();else if(e===Ks)n[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){return Zn.center.set(0,0,0),Zn.radius=.7071067811865476,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Cs.x=s.normal.x>0?t.max.x:t.min.x,Cs.y=s.normal.y>0?t.max.y:t.min.y,Cs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Yl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $h(i,t){const e=t.isWebGL2,n=new WeakMap;function s(c,h){const u=c.array,p=c.usage,m=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,p),c.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,u){const p=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),m.count===-1&&g.length===0&&i.bufferSubData(u,0,p),g.length!==0){for(let v=0,f=g.length;v<f;v++){const d=g[v];e?i.bufferSubData(u,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count):i.bufferSubData(u,d.start*p.BYTES_PER_ELEMENT,p.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(u,m.offset*p.BYTES_PER_ELEMENT,p,m.offset,m.count):i.bufferSubData(u,m.offset*p.BYTES_PER_ELEMENT,p.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const p=n.get(c);(!p||p.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}class gn extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,m=[],g=[],v=[],f=[];for(let d=0;d<h;d++){const y=d*p-a;for(let _=0;_<c;_++){const T=_*u-r;g.push(T,-y,0),v.push(0,0,1),f.push(_/o),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){const _=y+c*d,T=y+c*(d+1),D=y+1+c*(d+1),A=y+1+c*d;m.push(_,T,A),m.push(T,D,A)}this.setIndex(m),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Kh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jh=`#ifdef USE_ALPHAHASH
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
#endif`,Jh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qh=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,tu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eu=`#ifdef USE_AOMAP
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
#endif`,nu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iu=`#ifdef USE_BATCHING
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
#endif`,su=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ru=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ou=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,au=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lu=`#ifdef USE_IRIDESCENCE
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
#endif`,cu=`#ifdef USE_BUMPMAP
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
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,vu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,_u=`#define PI 3.141592653589793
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
} // validated`,xu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mu=`vec3 transformedNormal = objectNormal;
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
#endif`,yu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tu=`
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
}`,Au=`#ifdef USE_ENVMAP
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
#endif`,Ru=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pu=`#ifdef USE_ENVMAP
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
#endif`,Du=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ou=`#ifdef USE_GRADIENTMAP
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
#endif`,zu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gu=`uniform bool receiveShadow;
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
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,Vu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yu=`PhysicalMaterial material;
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
#endif`,$u=`struct PhysicalMaterial {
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
}`,Ku=`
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
#endif`,ju=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ju=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,td=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ed=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,nd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,id=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rd=`#if defined( USE_POINTS_UV )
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
#endif`,od=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ld=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cd=`#ifdef USE_MORPHNORMALS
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
#endif`,hd=`#ifdef USE_MORPHTARGETS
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
#endif`,ud=`#ifdef USE_MORPHTARGETS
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
#endif`,dd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vd=`#ifdef USE_NORMALMAP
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
#endif`,_d=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Md=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ed=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ad=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ld=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ud=`float getShadowMask() {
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
}`,Id=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nd=`#ifdef USE_SKINNING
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
#endif`,Od=`#ifdef USE_SKINNING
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
#endif`,zd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hd=`#ifdef USE_TRANSMISSION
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
#endif`,Vd=`#ifdef USE_TRANSMISSION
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $d=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kd=`uniform sampler2D t2D;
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
}`,jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tf=`#include <common>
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
}`,ef=`#if DEPTH_PACKING == 3200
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
}`,nf=`#define DISTANCE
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
}`,sf=`#define DISTANCE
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
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,of=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,af=`uniform float scale;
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
}`,lf=`uniform vec3 diffuse;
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
}`,cf=`#include <common>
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
}`,hf=`uniform vec3 diffuse;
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
}`,uf=`#define LAMBERT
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
}`,df=`#define LAMBERT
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
}`,ff=`#define MATCAP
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
}`,pf=`#define MATCAP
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
}`,mf=`#define NORMAL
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
}`,gf=`#define NORMAL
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
}`,vf=`#define PHONG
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
}`,_f=`#define PHONG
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
}`,xf=`#define STANDARD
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
}`,Mf=`#define STANDARD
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
}`,yf=`#define TOON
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
}`,Sf=`#define TOON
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
}`,Ef=`uniform float size;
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
}`,wf=`uniform vec3 diffuse;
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
}`,bf=`#include <common>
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
}`,Tf=`uniform vec3 color;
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
}`,Af=`uniform float rotation;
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
}`,Rf=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Kh,alphahash_pars_fragment:jh,alphamap_fragment:Jh,alphamap_pars_fragment:Zh,alphatest_fragment:Qh,alphatest_pars_fragment:tu,aomap_fragment:eu,aomap_pars_fragment:nu,batching_pars_vertex:iu,batching_vertex:su,begin_vertex:ru,beginnormal_vertex:ou,bsdfs:au,iridescence_fragment:lu,bumpmap_pars_fragment:cu,clipping_planes_fragment:hu,clipping_planes_pars_fragment:uu,clipping_planes_pars_vertex:du,clipping_planes_vertex:fu,color_fragment:pu,color_pars_fragment:mu,color_pars_vertex:gu,color_vertex:vu,common:_u,cube_uv_reflection_fragment:xu,defaultnormal_vertex:Mu,displacementmap_pars_vertex:yu,displacementmap_vertex:Su,emissivemap_fragment:Eu,emissivemap_pars_fragment:wu,colorspace_fragment:bu,colorspace_pars_fragment:Tu,envmap_fragment:Au,envmap_common_pars_fragment:Ru,envmap_pars_fragment:Cu,envmap_pars_vertex:Lu,envmap_physical_pars_fragment:Hu,envmap_vertex:Pu,fog_vertex:Du,fog_pars_vertex:Uu,fog_fragment:Iu,fog_pars_fragment:Nu,gradientmap_pars_fragment:Ou,lightmap_fragment:Fu,lightmap_pars_fragment:zu,lights_lambert_fragment:Bu,lights_lambert_pars_fragment:ku,lights_pars_begin:Gu,lights_toon_fragment:Vu,lights_toon_pars_fragment:Wu,lights_phong_fragment:Xu,lights_phong_pars_fragment:qu,lights_physical_fragment:Yu,lights_physical_pars_fragment:$u,lights_fragment_begin:Ku,lights_fragment_maps:ju,lights_fragment_end:Ju,logdepthbuf_fragment:Zu,logdepthbuf_pars_fragment:Qu,logdepthbuf_pars_vertex:td,logdepthbuf_vertex:ed,map_fragment:nd,map_pars_fragment:id,map_particle_fragment:sd,map_particle_pars_fragment:rd,metalnessmap_fragment:od,metalnessmap_pars_fragment:ad,morphcolor_vertex:ld,morphnormal_vertex:cd,morphtarget_pars_vertex:hd,morphtarget_vertex:ud,normal_fragment_begin:dd,normal_fragment_maps:fd,normal_pars_fragment:pd,normal_pars_vertex:md,normal_vertex:gd,normalmap_pars_fragment:vd,clearcoat_normal_fragment_begin:_d,clearcoat_normal_fragment_maps:xd,clearcoat_pars_fragment:Md,iridescence_pars_fragment:yd,opaque_fragment:Sd,packing:Ed,premultiplied_alpha_fragment:wd,project_vertex:bd,dithering_fragment:Td,dithering_pars_fragment:Ad,roughnessmap_fragment:Rd,roughnessmap_pars_fragment:Cd,shadowmap_pars_fragment:Ld,shadowmap_pars_vertex:Pd,shadowmap_vertex:Dd,shadowmask_pars_fragment:Ud,skinbase_vertex:Id,skinning_pars_vertex:Nd,skinning_vertex:Od,skinnormal_vertex:Fd,specularmap_fragment:zd,specularmap_pars_fragment:Bd,tonemapping_fragment:kd,tonemapping_pars_fragment:Gd,transmission_fragment:Hd,transmission_pars_fragment:Vd,uv_pars_fragment:Wd,uv_pars_vertex:Xd,uv_vertex:qd,worldpos_vertex:Yd,background_vert:$d,background_frag:Kd,backgroundCube_vert:jd,backgroundCube_frag:Jd,cube_vert:Zd,cube_frag:Qd,depth_vert:tf,depth_frag:ef,distanceRGBA_vert:nf,distanceRGBA_frag:sf,equirect_vert:rf,equirect_frag:of,linedashed_vert:af,linedashed_frag:lf,meshbasic_vert:cf,meshbasic_frag:hf,meshlambert_vert:uf,meshlambert_frag:df,meshmatcap_vert:ff,meshmatcap_frag:pf,meshnormal_vert:mf,meshnormal_frag:gf,meshphong_vert:vf,meshphong_frag:_f,meshphysical_vert:xf,meshphysical_frag:Mf,meshtoon_vert:yf,meshtoon_frag:Sf,points_vert:Ef,points_frag:wf,shadow_vert:bf,shadow_frag:Tf,sprite_vert:Af,sprite_frag:Rf},vt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},vn={basic:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new te(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Be([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Be([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new te(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Be([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Be([vt.points,vt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Be([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Be([vt.common,vt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Be([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Be([vt.sprite,vt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Be([vt.common,vt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Be([vt.lights,vt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};vn.physical={uniforms:Be([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Ls={r:0,b:0,g:0};function Cf(i,t,e,n,s,r,a){const o=new te(0);let l=r===!0?0:1,c,h,u=null,p=0,m=null;function g(f,d){let y=!1,_=d.isScene===!0?d.background:null;_&&_.isTexture&&(_=(d.backgroundBlurriness>0?e:t).get(_)),_===null?v(o,l):_&&_.isColor&&(v(_,1),y=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===er)?(h===void 0&&(h=new At(new zt(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Ni(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=ue.getTransfer(_.colorSpace)!==me,(u!==_||p!==_.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,p=_.version,m=i.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new At(new gn(2,2),new ci({name:"BackgroundMaterial",uniforms:Ni(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=ue.getTransfer(_.colorSpace)!==me,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,p=_.version,m=i.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}function v(f,d){f.getRGB(Ls,Wl(i)),n.buffers.color.setClear(Ls.r,Ls.g,Ls.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(f,d=1){o.set(f),l=d,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,v(o,l)},render:g}}function Lf(i,t,e,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=f(null);let c=l,h=!1;function u(U,G,J,nt,Z){let Q=!1;if(a){const rt=v(nt,J,G);c!==rt&&(c=rt,m(c.object)),Q=d(U,nt,J,Z),Q&&y(U,nt,J,Z)}else{const rt=G.wireframe===!0;(c.geometry!==nt.id||c.program!==J.id||c.wireframe!==rt)&&(c.geometry=nt.id,c.program=J.id,c.wireframe=rt,Q=!0)}Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(Q||h)&&(h=!1,B(U,G,J,nt),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function p(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function v(U,G,J){const nt=J.wireframe===!0;let Z=o[U.id];Z===void 0&&(Z={},o[U.id]=Z);let Q=Z[G.id];Q===void 0&&(Q={},Z[G.id]=Q);let rt=Q[nt];return rt===void 0&&(rt=f(p()),Q[nt]=rt),rt}function f(U){const G=[],J=[],nt=[];for(let Z=0;Z<s;Z++)G[Z]=0,J[Z]=0,nt[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:J,attributeDivisors:nt,object:U,attributes:{},index:null}}function d(U,G,J,nt){const Z=c.attributes,Q=G.attributes;let rt=0;const ht=J.getAttributes();for(const yt in ht)if(ht[yt].location>=0){const O=Z[yt];let K=Q[yt];if(K===void 0&&(yt==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),yt==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),O===void 0||O.attribute!==K||K&&O.data!==K.data)return!0;rt++}return c.attributesNum!==rt||c.index!==nt}function y(U,G,J,nt){const Z={},Q=G.attributes;let rt=0;const ht=J.getAttributes();for(const yt in ht)if(ht[yt].location>=0){let O=Q[yt];O===void 0&&(yt==="instanceMatrix"&&U.instanceMatrix&&(O=U.instanceMatrix),yt==="instanceColor"&&U.instanceColor&&(O=U.instanceColor));const K={};K.attribute=O,O&&O.data&&(K.data=O.data),Z[yt]=K,rt++}c.attributes=Z,c.attributesNum=rt,c.index=nt}function _(){const U=c.newAttributes;for(let G=0,J=U.length;G<J;G++)U[G]=0}function T(U){D(U,0)}function D(U,G){const J=c.newAttributes,nt=c.enabledAttributes,Z=c.attributeDivisors;J[U]=1,nt[U]===0&&(i.enableVertexAttribArray(U),nt[U]=1),Z[U]!==G&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,G),Z[U]=G)}function A(){const U=c.newAttributes,G=c.enabledAttributes;for(let J=0,nt=G.length;J<nt;J++)G[J]!==U[J]&&(i.disableVertexAttribArray(J),G[J]=0)}function R(U,G,J,nt,Z,Q,rt){rt===!0?i.vertexAttribIPointer(U,G,J,Z,Q):i.vertexAttribPointer(U,G,J,nt,Z,Q)}function B(U,G,J,nt){if(n.isWebGL2===!1&&(U.isInstancedMesh||nt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();const Z=nt.attributes,Q=J.getAttributes(),rt=G.defaultAttributeValues;for(const ht in Q){const yt=Q[ht];if(yt.location>=0){let L=Z[ht];if(L===void 0&&(ht==="instanceMatrix"&&U.instanceMatrix&&(L=U.instanceMatrix),ht==="instanceColor"&&U.instanceColor&&(L=U.instanceColor)),L!==void 0){const O=L.normalized,K=L.itemSize,it=e.get(L);if(it===void 0)continue;const at=it.buffer,wt=it.type,gt=it.bytesPerElement,bt=n.isWebGL2===!0&&(wt===i.INT||wt===i.UNSIGNED_INT||L.gpuType===Al);if(L.isInterleavedBufferAttribute){const Ht=L.data,z=Ht.stride,ve=L.offset;if(Ht.isInstancedInterleavedBuffer){for(let Nt=0;Nt<yt.locationSize;Nt++)D(yt.location+Nt,Ht.meshPerAttribute);U.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let Nt=0;Nt<yt.locationSize;Nt++)T(yt.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Nt=0;Nt<yt.locationSize;Nt++)R(yt.location+Nt,K/yt.locationSize,wt,O,z*gt,(ve+K/yt.locationSize*Nt)*gt,bt)}else{if(L.isInstancedBufferAttribute){for(let Ht=0;Ht<yt.locationSize;Ht++)D(yt.location+Ht,L.meshPerAttribute);U.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let Ht=0;Ht<yt.locationSize;Ht++)T(yt.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Ht=0;Ht<yt.locationSize;Ht++)R(yt.location+Ht,K/yt.locationSize,wt,O,K*gt,K/yt.locationSize*Ht*gt,bt)}}else if(rt!==void 0){const O=rt[ht];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(yt.location,O);break;case 3:i.vertexAttrib3fv(yt.location,O);break;case 4:i.vertexAttrib4fv(yt.location,O);break;default:i.vertexAttrib1fv(yt.location,O)}}}}A()}function x(){$();for(const U in o){const G=o[U];for(const J in G){const nt=G[J];for(const Z in nt)g(nt[Z].object),delete nt[Z];delete G[J]}delete o[U]}}function w(U){if(o[U.id]===void 0)return;const G=o[U.id];for(const J in G){const nt=G[J];for(const Z in nt)g(nt[Z].object),delete nt[Z];delete G[J]}delete o[U.id]}function H(U){for(const G in o){const J=o[G];if(J[U.id]===void 0)continue;const nt=J[U.id];for(const Z in nt)g(nt[Z].object),delete nt[Z];delete J[U.id]}}function $(){ot(),h=!0,c!==l&&(c=l,m(c.object))}function ot(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:$,resetDefaultState:ot,dispose:x,releaseStatesOfGeometry:w,releaseStatesOfProgram:H,initAttributes:_,enableAttribute:T,disableUnusedAttributes:A}}function Pf(i,t,e,n){const s=n.isWebGL2;let r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,p){if(p===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,u,p),e.update(u,r,p)}function c(h,u,p){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<p;g++)this.render(h[g],u[g]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,p);let g=0;for(let v=0;v<p;v++)g+=u[v];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Df(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),f=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=p>0,T=a||t.has("OES_texture_float"),D=_&&T,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:f,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:T,floatVertexTextures:D,maxSamples:A}}function Uf(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Qn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const m=u.length!==0||p||n!==0||s;return s=p,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,m){const g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{const y=r?0:n,_=y*4;let T=d.clippingState||null;l.value=T,T=h(g,p,_,m);for(let D=0;D!==_;++D)T[D]=e[D];d.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,m,g){const v=u!==null?u.length:0;let f=null;if(v!==0){if(f=l.value,g!==!0||f===null){const d=m+v*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<d)&&(f=new Float32Array(d));for(let _=0,T=m;_!==v;++_,T+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(f,T),f[T+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function If(i){let t=new WeakMap;function e(a,o){return o===so?a.mapping=Pi:o===ro&&(a.mapping=Di),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===so||o===ro)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Xh(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class $l extends Xl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ai=4,Ba=[.125,.215,.35,.446,.526,.582],ni=20,Hr=new $l,ka=new te;let Vr=null,Wr=0,Xr=0;const ti=(1+Math.sqrt(5))/2,bi=1/ti,Ga=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,ti,bi),new P(0,ti,-bi),new P(bi,0,ti),new P(-bi,0,ti),new P(ti,bi,0),new P(-ti,bi,0)];class Ha{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vr,Wr,Xr),t.scissorTest=!1,Ps(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pi||t.mapping===Di?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:es,format:pn,colorSpace:Dn,depthBuffer:!1},s=Va(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Va(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nf(r)),this._blurMaterial=Of(r,t,e)}return s}_compileMaterial(t){const e=new At(this._lodPlanes[0],t);this._renderer.compile(e,Hr)}_sceneToCubeUV(t,e,n,s){const o=new Fe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(ka),h.toneMapping=Vn,h.autoClear=!1;const m=new he({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new At(new zt,m);let v=!1;const f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,v=!0):(m.color.copy(ka),v=!0);for(let d=0;d<6;d++){const y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const _=this._cubeSize;Ps(s,y*_,d>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Pi||t.mapping===Di;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wa());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new At(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ps(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Hr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ga[(s-1)%Ga.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new At(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ni-1),v=r/g,f=isFinite(r)?1+Math.floor(h*v):ni;f>ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ni}`);const d=[];let y=0;for(let R=0;R<ni;++R){const B=R/v,x=Math.exp(-B*B/2);d.push(x),R===0?y+=x:R<f&&(y+=2*x)}for(let R=0;R<d.length;R++)d[R]=d[R]/y;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-n;const T=this._sizeLods[s],D=3*T*(s>_-Ai?s-_+Ai:0),A=4*(this._cubeSize-T);Ps(e,D,A,3*T,2*T),l.setRenderTarget(e),l.render(u,Hr)}}function Nf(i){const t=[],e=[],n=[];let s=i;const r=i-Ai+1+Ba.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ai?l=Ba[a-i+Ai-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,v=3,f=2,d=1,y=new Float32Array(v*g*m),_=new Float32Array(f*g*m),T=new Float32Array(d*g*m);for(let A=0;A<m;A++){const R=A%3*2/3-1,B=A>2?0:-1,x=[R,B,0,R+2/3,B,0,R+2/3,B+1,0,R,B,0,R+2/3,B+1,0,R,B+1,0];y.set(x,v*g*A),_.set(p,f*g*A);const w=[A,A,A,A,A,A];T.set(w,d*g*A)}const D=new qe;D.setAttribute("position",new Qe(y,v)),D.setAttribute("uv",new Qe(_,f)),D.setAttribute("faceIndex",new Qe(T,d)),t.push(D),s>Ai&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Va(i,t,e){const n=new li(i,t,e);return n.texture.mapping=er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ps(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Of(i,t,e){const n=new Float32Array(ni),s=new P(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Wa(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Xa(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wo(),fragmentShader:`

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
	`}function Ff(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===so||l===ro,h=l===Pi||l===Di;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Ha(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{const u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ha(i));const p=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,p),o.addEventListener("dispose",r),p.texture}else return null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function zf(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bf(i,t,e,n){const s={},r=new WeakMap;function a(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);for(const g in p.morphAttributes){const v=p.morphAttributes[g];for(let f=0,d=v.length;f<d;f++)t.remove(v[f])}p.removeEventListener("dispose",a),delete s[p.id];const m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(u){const p=u.attributes;for(const g in p)t.update(p[g],i.ARRAY_BUFFER);const m=u.morphAttributes;for(const g in m){const v=m[g];for(let f=0,d=v.length;f<d;f++)t.update(v[f],i.ARRAY_BUFFER)}}function c(u){const p=[],m=u.index,g=u.attributes.position;let v=0;if(m!==null){const y=m.array;v=m.version;for(let _=0,T=y.length;_<T;_+=3){const D=y[_+0],A=y[_+1],R=y[_+2];p.push(D,A,A,R,R,D)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,T=y.length/3-1;_<T;_+=3){const D=_+0,A=_+1,R=_+2;p.push(D,A,A,R,R,D)}}else return;const f=new(Fl(p)?Vl:Hl)(p,1);f.version=v;const d=r.get(u);d&&t.remove(d),r.set(u,f)}function h(u){const p=r.get(u);if(p){const m=u.index;m!==null&&p.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function kf(i,t,e,n){const s=n.isWebGL2;let r;function a(m){r=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function h(m,g){i.drawElements(r,g,o,m*l),e.update(g,r,1)}function u(m,g,v){if(v===0)return;let f,d;if(s)f=i,d="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[d](r,g,o,m*l,v),e.update(g,r,v)}function p(m,g,v){if(v===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<v;d++)this.render(m[d]/l,g[d]);else{f.multiDrawElementsWEBGL(r,g,0,o,m,0,v);let d=0;for(let y=0;y<v;y++)d+=g[y];e.update(d,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=p}function Gf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hf(i,t){return i[0]-t[0]}function Vf(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Wf(i,t,e){const n={},s=new Float32Array(8),r=new WeakMap,a=new xe,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){const p=c.morphTargetInfluences;if(t.isWebGL2===!0){const m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0;let v=r.get(h);if(v===void 0||v.count!==g){let U=function(){$.dispose(),r.delete(h),h.removeEventListener("dispose",U)};v!==void 0&&v.texture.dispose();const y=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,D=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],R=h.morphAttributes.color||[];let B=0;y===!0&&(B=1),_===!0&&(B=2),T===!0&&(B=3);let x=h.attributes.position.count*B,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const H=new Float32Array(x*w*4*g),$=new kl(H,x,w,g);$.type=Gn,$.needsUpdate=!0;const ot=B*4;for(let G=0;G<g;G++){const J=D[G],nt=A[G],Z=R[G],Q=x*w*4*G;for(let rt=0;rt<J.count;rt++){const ht=rt*ot;y===!0&&(a.fromBufferAttribute(J,rt),H[Q+ht+0]=a.x,H[Q+ht+1]=a.y,H[Q+ht+2]=a.z,H[Q+ht+3]=0),_===!0&&(a.fromBufferAttribute(nt,rt),H[Q+ht+4]=a.x,H[Q+ht+5]=a.y,H[Q+ht+6]=a.z,H[Q+ht+7]=0),T===!0&&(a.fromBufferAttribute(Z,rt),H[Q+ht+8]=a.x,H[Q+ht+9]=a.y,H[Q+ht+10]=a.z,H[Q+ht+11]=Z.itemSize===4?a.w:1)}}v={count:g,texture:$,size:new Pt(x,w)},r.set(h,v),h.addEventListener("dispose",U)}let f=0;for(let y=0;y<p.length;y++)f+=p[y];const d=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",p),u.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{const m=p===void 0?0:p.length;let g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let _=0;_<m;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<m;_++){const T=g[_];T[0]=_,T[1]=p[_]}g.sort(Vf);for(let _=0;_<8;_++)_<m&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(Hf);const v=h.morphAttributes.position,f=h.morphAttributes.normal;let d=0;for(let _=0;_<8;_++){const T=o[_],D=T[0],A=T[1];D!==Number.MAX_SAFE_INTEGER&&A?(v&&h.getAttribute("morphTarget"+_)!==v[D]&&h.setAttribute("morphTarget"+_,v[D]),f&&h.getAttribute("morphNormal"+_)!==f[D]&&h.setAttribute("morphNormal"+_,f[D]),s[_]=A,d+=A):(v&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),f&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}const y=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Xf(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Kl extends Xe{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:oi,h!==oi&&h!==Ii)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===oi&&(n=kn),n===void 0&&h===Ii&&(n=ri),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const jl=new Xe,Jl=new Kl(1,1);Jl.compareFunction=Ol;const Zl=new kl,Ql=new Rh,tc=new ql,qa=[],Ya=[],$a=new Float32Array(16),Ka=new Float32Array(9),ja=new Float32Array(4);function ki(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=qa[s];if(r===void 0&&(r=new Float32Array(s),qa[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rr(i,t){let e=Ya[t];e===void 0&&(e=new Int32Array(t),Ya[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function $f(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Kf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function jf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;ja.set(n),i.uniformMatrix2fv(this.addr,!1,ja),Ce(e,n)}}function Jf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Ka.set(n),i.uniformMatrix3fv(this.addr,!1,Ka),Ce(e,n)}}function Zf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;$a.set(n),i.uniformMatrix4fv(this.addr,!1,$a),Ce(e,n)}}function Qf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function ep(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function np(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function ip(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function ap(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const r=this.type===i.SAMPLER_2D_SHADOW?Jl:jl;e.setTexture2D(t||r,s)}function lp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ql,s)}function cp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tc,s)}function hp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zl,s)}function up(i){switch(i){case 5126:return qf;case 35664:return Yf;case 35665:return $f;case 35666:return Kf;case 35674:return jf;case 35675:return Jf;case 35676:return Zf;case 5124:case 35670:return Qf;case 35667:case 35671:return tp;case 35668:case 35672:return ep;case 35669:case 35673:return np;case 5125:return ip;case 36294:return sp;case 36295:return rp;case 36296:return op;case 35678:case 36198:case 36298:case 36306:case 35682:return ap;case 35679:case 36299:case 36307:return lp;case 35680:case 36300:case 36308:case 36293:return cp;case 36289:case 36303:case 36311:case 36292:return hp}}function dp(i,t){i.uniform1fv(this.addr,t)}function fp(i,t){const e=ki(t,this.size,2);i.uniform2fv(this.addr,e)}function pp(i,t){const e=ki(t,this.size,3);i.uniform3fv(this.addr,e)}function mp(i,t){const e=ki(t,this.size,4);i.uniform4fv(this.addr,e)}function gp(i,t){const e=ki(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vp(i,t){const e=ki(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _p(i,t){const e=ki(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xp(i,t){i.uniform1iv(this.addr,t)}function Mp(i,t){i.uniform2iv(this.addr,t)}function yp(i,t){i.uniform3iv(this.addr,t)}function Sp(i,t){i.uniform4iv(this.addr,t)}function Ep(i,t){i.uniform1uiv(this.addr,t)}function wp(i,t){i.uniform2uiv(this.addr,t)}function bp(i,t){i.uniform3uiv(this.addr,t)}function Tp(i,t){i.uniform4uiv(this.addr,t)}function Ap(i,t,e){const n=this.cache,s=t.length,r=rr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||jl,r[a])}function Rp(i,t,e){const n=this.cache,s=t.length,r=rr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ql,r[a])}function Cp(i,t,e){const n=this.cache,s=t.length,r=rr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||tc,r[a])}function Lp(i,t,e){const n=this.cache,s=t.length,r=rr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zl,r[a])}function Pp(i){switch(i){case 5126:return dp;case 35664:return fp;case 35665:return pp;case 35666:return mp;case 35674:return gp;case 35675:return vp;case 35676:return _p;case 5124:case 35670:return xp;case 35667:case 35671:return Mp;case 35668:case 35672:return yp;case 35669:case 35673:return Sp;case 5125:return Ep;case 36294:return wp;case 36295:return bp;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ap;case 35679:case 36299:case 36307:return Rp;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return Lp}}class Dp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=up(e.type)}}class Up{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pp(e.type)}}class Ip{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const qr=/(\w+)(\])?(\[|\.)?/g;function Ja(i,t){i.seq.push(t),i.map[t.id]=t}function Np(i,t,e){const n=i.name,s=n.length;for(qr.lastIndex=0;;){const r=qr.exec(n),a=qr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ja(e,c===void 0?new Dp(o,i,t):new Up(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ip(o),Ja(e,u)),e=u}}}class zs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Np(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Za(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Op=37297;let Fp=0;function zp(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Bp(i){const t=ue.getPrimaries(ue.workingColorSpace),e=ue.getPrimaries(i);let n;switch(t===e?n="":t===$s&&e===Ys?n="LinearDisplayP3ToLinearSRGB":t===Ys&&e===$s&&(n="LinearSRGBToLinearDisplayP3"),i){case Dn:case nr:return[n,"LinearTransferOETF"];case Ee:case Mo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Qa(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+zp(i.getShaderSource(t),a)}else return s}function kp(i,t){const e=Bp(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Gp(i,t){let e;switch(t){case Zc:e="Linear";break;case Qc:e="Reinhard";break;case th:e="OptimizedCineon";break;case bl:e="ACESFilmic";break;case nh:e="AgX";break;case eh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Hp(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ri).join(`
`)}function Vp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ri).join(`
`)}function Wp(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ri(i){return i!==""}function tl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function el(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qp=/^[ \t]*#include +<([\w\d./]+)>/gm;function co(i){return i.replace(qp,$p)}const Yp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function $p(i,t){let e=Zt[t];if(e===void 0){const n=Yp.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return co(e)}const Kp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nl(i){return i.replace(Kp,jp)}function jp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function il(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===El?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function Zp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pi:case Di:t="ENVMAP_TYPE_CUBE";break;case er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Di:t="ENVMAP_MODE_REFRACTION";break}return t}function tm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wl:t="ENVMAP_BLENDING_MULTIPLY";break;case jc:t="ENVMAP_BLENDING_MIX";break;case Jc:t="ENVMAP_BLENDING_ADD";break}return t}function em(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function nm(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Jp(e),c=Zp(e),h=Qp(e),u=tm(e),p=em(e),m=e.isWebGL2?"":Hp(e),g=Vp(e),v=Wp(r),f=s.createProgram();let d,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ri).join(`
`),d.length>0&&(d+=`
`),y=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ri).join(`
`),y.length>0&&(y+=`
`)):(d=[il(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ri).join(`
`),y=[m,il(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?Gp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,kp("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ri).join(`
`)),a=co(a),a=tl(a,e),a=el(a,e),o=co(o),o=tl(o,e),o=el(o,e),a=nl(a),o=nl(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const T=_+d+a,D=_+y+o,A=Za(s,s.VERTEX_SHADER,T),R=Za(s,s.FRAGMENT_SHADER,D);s.attachShader(f,A),s.attachShader(f,R),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function B($){if(i.debug.checkShaderErrors){const ot=s.getProgramInfoLog(f).trim(),U=s.getShaderInfoLog(A).trim(),G=s.getShaderInfoLog(R).trim();let J=!0,nt=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,A,R);else{const Z=Qa(s,A,"vertex"),Q=Qa(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Program Info Log: `+ot+`
`+Z+`
`+Q)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(U===""||G==="")&&(nt=!1);nt&&($.diagnostics={runnable:J,programLog:ot,vertexShader:{log:U,prefix:d},fragmentShader:{log:G,prefix:y}})}s.deleteShader(A),s.deleteShader(R),x=new zs(s,f),w=Xp(s,f)}let x;this.getUniforms=function(){return x===void 0&&B(this),x};let w;this.getAttributes=function(){return w===void 0&&B(this),w};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(f,Op)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fp++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=A,this.fragmentShader=R,this}let im=0;class sm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new rm(t),e.set(t,n)),n}}class rm{constructor(t){this.id=im++,this.code=t,this.usedTimes=0}}function om(i,t,e,n,s,r,a){const o=new So,l=new sm,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,p=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return x===0?"uv":`uv${x}`}function f(x,w,H,$,ot){const U=$.fog,G=ot.geometry,J=x.isMeshStandardMaterial?$.environment:null,nt=(x.isMeshStandardMaterial?e:t).get(x.envMap||J),Z=nt&&nt.mapping===er?nt.image.height:null,Q=g[x.type];x.precision!==null&&(m=s.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));const rt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ht=rt!==void 0?rt.length:0;let yt=0;G.morphAttributes.position!==void 0&&(yt=1),G.morphAttributes.normal!==void 0&&(yt=2),G.morphAttributes.color!==void 0&&(yt=3);let L,O,K,it;if(Q){const _t=vn[Q];L=_t.vertexShader,O=_t.fragmentShader}else L=x.vertexShader,O=x.fragmentShader,l.update(x),K=l.getVertexShaderID(x),it=l.getFragmentShaderID(x);const at=i.getRenderTarget(),wt=ot.isInstancedMesh===!0,gt=ot.isBatchedMesh===!0,bt=!!x.map,Ht=!!x.matcap,z=!!nt,ve=!!x.aoMap,Nt=!!x.lightMap,Ft=!!x.bumpMap,Rt=!!x.normalMap,Xt=!!x.displacementMap,Dt=!!x.emissiveMap,S=!!x.metalnessMap,M=!!x.roughnessMap,k=x.anisotropy>0,ct=x.clearcoat>0,lt=x.iridescence>0,dt=x.sheen>0,It=x.transmission>0,St=k&&!!x.anisotropyMap,Tt=ct&&!!x.clearcoatMap,Ot=ct&&!!x.clearcoatNormalMap,Yt=ct&&!!x.clearcoatRoughnessMap,N=lt&&!!x.iridescenceMap,tt=lt&&!!x.iridescenceThicknessMap,j=dt&&!!x.sheenColorMap,ut=dt&&!!x.sheenRoughnessMap,mt=!!x.specularMap,X=!!x.specularColorMap,Et=!!x.specularIntensityMap,Vt=It&&!!x.transmissionMap,ae=It&&!!x.thicknessMap,qt=!!x.gradientMap,pt=!!x.alphaMap,I=x.alphaTest>0,xt=!!x.alphaHash,Mt=!!x.extensions,b=!!G.attributes.uv1,C=!!G.attributes.uv2,V=!!G.attributes.uv3;let et=Vn;return x.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(et=i.toneMapping),{isWebGL2:h,shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:L,fragmentShader:O,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:gt,instancing:wt,instancingColor:wt&&ot.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Dn,map:bt,matcap:Ht,envMap:z,envMapMode:z&&nt.mapping,envMapCubeUVHeight:Z,aoMap:ve,lightMap:Nt,bumpMap:Ft,normalMap:Rt,displacementMap:p&&Xt,emissiveMap:Dt,normalMapObjectSpace:Rt&&x.normalMapType===ph,normalMapTangentSpace:Rt&&x.normalMapType===Nl,metalnessMap:S,roughnessMap:M,anisotropy:k,anisotropyMap:St,clearcoat:ct,clearcoatMap:Tt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:Yt,iridescence:lt,iridescenceMap:N,iridescenceThicknessMap:tt,sheen:dt,sheenColorMap:j,sheenRoughnessMap:ut,specularMap:mt,specularColorMap:X,specularIntensityMap:Et,transmission:It,transmissionMap:Vt,thicknessMap:ae,gradientMap:qt,opaque:x.transparent===!1&&x.blending===Ci,alphaMap:pt,alphaTest:I,alphaHash:xt,combine:x.combine,mapUv:bt&&v(x.map.channel),aoMapUv:ve&&v(x.aoMap.channel),lightMapUv:Nt&&v(x.lightMap.channel),bumpMapUv:Ft&&v(x.bumpMap.channel),normalMapUv:Rt&&v(x.normalMap.channel),displacementMapUv:Xt&&v(x.displacementMap.channel),emissiveMapUv:Dt&&v(x.emissiveMap.channel),metalnessMapUv:S&&v(x.metalnessMap.channel),roughnessMapUv:M&&v(x.roughnessMap.channel),anisotropyMapUv:St&&v(x.anisotropyMap.channel),clearcoatMapUv:Tt&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Yt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:N&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:j&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ut&&v(x.sheenRoughnessMap.channel),specularMapUv:mt&&v(x.specularMap.channel),specularColorMapUv:X&&v(x.specularColorMap.channel),specularIntensityMapUv:Et&&v(x.specularIntensityMap.channel),transmissionMapUv:Vt&&v(x.transmissionMap.channel),thicknessMapUv:ae&&v(x.thicknessMap.channel),alphaMapUv:pt&&v(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Rt||k),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,vertexUv1s:b,vertexUv2s:C,vertexUv3s:V,pointsUvs:ot.isPoints===!0&&!!G.attributes.uv&&(bt||pt),fog:!!U,useFog:x.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ot.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:yt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,useLegacyLights:i._useLegacyLights,decodeVideoTexture:bt&&x.map.isVideoTexture===!0&&ue.getTransfer(x.map.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===an,flipSided:x.side===We,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:Mt&&x.extensions.derivatives===!0,extensionFragDepth:Mt&&x.extensions.fragDepth===!0,extensionDrawBuffers:Mt&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:Mt&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Mt&&x.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function d(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const H in x.defines)w.push(H),w.push(x.defines[H]);return x.isRawShaderMaterial===!1&&(y(w,x),_(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function y(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function _(x,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),x.push(o.mask)}function T(x){const w=g[x.type];let H;if(w){const $=vn[w];H=Gh.clone($.uniforms)}else H=x.uniforms;return H}function D(x,w){let H;for(let $=0,ot=c.length;$<ot;$++){const U=c[$];if(U.cacheKey===w){H=U,++H.usedTimes;break}}return H===void 0&&(H=new nm(i,w,x,r),c.push(H)),H}function A(x){if(--x.usedTimes===0){const w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),x.destroy()}}function R(x){l.remove(x)}function B(){l.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:T,acquireProgram:D,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:B}}function am(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function lm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function sl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,p,m,g,v,f){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:f},i[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=f),t++,d}function o(u,p,m,g,v,f){const d=a(u,p,m,g,v,f);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function l(u,p,m,g,v,f){const d=a(u,p,m,g,v,f);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||lm),n.length>1&&n.sort(p||sl),s.length>1&&s.sort(p||sl)}function h(){for(let u=t,p=i.length;u<p;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function cm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new rl,i.set(n,[a])):s>=r.length?(a=new rl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function hm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new te};break;case"SpotLight":e={position:new P,direction:new P,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function um(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let dm=0;function fm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pm(i,t){const e=new hm,n=um(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);const r=new P,a=new we,o=new we;function l(h,u){let p=0,m=0,g=0;for(let $=0;$<9;$++)s.probe[$].set(0,0,0);let v=0,f=0,d=0,y=0,_=0,T=0,D=0,A=0,R=0,B=0,x=0;h.sort(fm);const w=u===!0?Math.PI:1;for(let $=0,ot=h.length;$<ot;$++){const U=h[$],G=U.color,J=U.intensity,nt=U.distance,Z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)p+=G.r*J*w,m+=G.g*J*w,g+=G.b*J*w;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(U.sh.coefficients[Q],J);x++}else if(U.isDirectionalLight){const Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*w),U.castShadow){const rt=U.shadow,ht=n.get(U);ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize=rt.mapSize,s.directionalShadow[v]=ht,s.directionalShadowMap[v]=Z,s.directionalShadowMatrix[v]=U.shadow.matrix,T++}s.directional[v]=Q,v++}else if(U.isSpotLight){const Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(G).multiplyScalar(J*w),Q.distance=nt,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,s.spot[d]=Q;const rt=U.shadow;if(U.map&&(s.spotLightMap[R]=U.map,R++,rt.updateMatrices(U),U.castShadow&&B++),s.spotLightMatrix[d]=rt.matrix,U.castShadow){const ht=n.get(U);ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize=rt.mapSize,s.spotShadow[d]=ht,s.spotShadowMap[d]=Z,A++}d++}else if(U.isRectAreaLight){const Q=e.get(U);Q.color.copy(G).multiplyScalar(J),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),s.rectArea[y]=Q,y++}else if(U.isPointLight){const Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*w),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){const rt=U.shadow,ht=n.get(U);ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize=rt.mapSize,ht.shadowCameraNear=rt.camera.near,ht.shadowCameraFar=rt.camera.far,s.pointShadow[f]=ht,s.pointShadowMap[f]=Z,s.pointShadowMatrix[f]=U.shadow.matrix,D++}s.point[f]=Q,f++}else if(U.isHemisphereLight){const Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(J*w),Q.groundColor.copy(U.groundColor).multiplyScalar(J*w),s.hemi[_]=Q,_++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_FLOAT_1,s.rectAreaLTC2=vt.LTC_FLOAT_2):(s.rectAreaLTC1=vt.LTC_HALF_1,s.rectAreaLTC2=vt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_FLOAT_1,s.rectAreaLTC2=vt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_HALF_1,s.rectAreaLTC2=vt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=m,s.ambient[2]=g;const H=s.hash;(H.directionalLength!==v||H.pointLength!==f||H.spotLength!==d||H.rectAreaLength!==y||H.hemiLength!==_||H.numDirectionalShadows!==T||H.numPointShadows!==D||H.numSpotShadows!==A||H.numSpotMaps!==R||H.numLightProbes!==x)&&(s.directional.length=v,s.spot.length=d,s.rectArea.length=y,s.point.length=f,s.hemi.length=_,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=D,s.pointShadowMap.length=D,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=D,s.spotLightMatrix.length=A+R-B,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=x,H.directionalLength=v,H.pointLength=f,H.spotLength=d,H.rectAreaLength=y,H.hemiLength=_,H.numDirectionalShadows=T,H.numPointShadows=D,H.numSpotShadows=A,H.numSpotMaps=R,H.numLightProbes=x,s.version=dm++)}function c(h,u){let p=0,m=0,g=0,v=0,f=0;const d=u.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){const T=h[y];if(T.isDirectionalLight){const D=s.directional[p];D.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(d),p++}else if(T.isSpotLight){const D=s.spot[g];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(d),D.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(d),g++}else if(T.isRectAreaLight){const D=s.rectArea[v];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(d),o.identity(),a.copy(T.matrixWorld),a.premultiply(d),o.extractRotation(a),D.halfWidth.set(T.width*.5,0,0),D.halfHeight.set(0,T.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),v++}else if(T.isPointLight){const D=s.point[m];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(d),m++}else if(T.isHemisphereLight){const D=s.hemi[f];D.direction.setFromMatrixPosition(T.matrixWorld),D.direction.transformDirection(d),f++}}}return{setup:l,setupView:c,state:s}}function ol(i,t){const e=new pm(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function mm(i,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new ol(i,t),e.set(r,[l])):a>=o.length?(l=new ol(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}class gm extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vm extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const _m=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xm=`uniform sampler2D shadow_pass;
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
}`;function Mm(i,t,e){let n=new Eo;const s=new Pt,r=new Pt,a=new xe,o=new gm({depthPacking:fh}),l=new vm,c={},h=e.maxTextureSize,u={[qn]:We,[We]:qn,[an]:an},p=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:_m,fragmentShader:xm}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const g=new qe;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new At(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sl;let d=this.type;this.render=function(A,R,B){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;const x=i.getRenderTarget(),w=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Hn),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const ot=d!==Rn&&this.type===Rn,U=d===Rn&&this.type!==Rn;for(let G=0,J=A.length;G<J;G++){const nt=A[G],Z=nt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const Q=Z.getFrameExtents();if(s.multiply(Q),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,Z.mapSize.y=r.y)),Z.map===null||ot===!0||U===!0){const ht=this.type!==Rn?{minFilter:Ve,magFilter:Ve}:{};Z.map!==null&&Z.map.dispose(),Z.map=new li(s.x,s.y,ht),Z.map.texture.name=nt.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();const rt=Z.getViewportCount();for(let ht=0;ht<rt;ht++){const yt=Z.getViewport(ht);a.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),$.viewport(a),Z.updateMatrices(nt,ht),n=Z.getFrustum(),T(R,B,Z.camera,nt,this.type)}Z.isPointLightShadow!==!0&&this.type===Rn&&y(Z,B),Z.needsUpdate=!1}d=this.type,f.needsUpdate=!1,i.setRenderTarget(x,w,H)};function y(A,R){const B=t.update(v);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new li(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,B,p,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,B,m,v,null)}function _(A,R,B,x){let w=null;const H=B.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(H!==void 0)w=H;else if(w=B.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const $=w.uuid,ot=R.uuid;let U=c[$];U===void 0&&(U={},c[$]=U);let G=U[ot];G===void 0&&(G=w.clone(),U[ot]=G,R.addEventListener("dispose",D)),w=G}if(w.visible=R.visible,w.wireframe=R.wireframe,x===Rn?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,B.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const $=i.properties.get(w);$.light=B}return w}function T(A,R,B,x,w){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Rn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,A.matrixWorld);const ot=t.update(A),U=A.material;if(Array.isArray(U)){const G=ot.groups;for(let J=0,nt=G.length;J<nt;J++){const Z=G[J],Q=U[Z.materialIndex];if(Q&&Q.visible){const rt=_(A,Q,x,w);A.onBeforeShadow(i,A,R,B,ot,rt,Z),i.renderBufferDirect(B,null,ot,rt,A,Z),A.onAfterShadow(i,A,R,B,ot,rt,Z)}}}else if(U.visible){const G=_(A,U,x,w);A.onBeforeShadow(i,A,R,B,ot,G,null),i.renderBufferDirect(B,null,ot,G,A,null),A.onAfterShadow(i,A,R,B,ot,G,null)}}const $=A.children;for(let ot=0,U=$.length;ot<U;ot++)T($[ot],R,B,x,w)}function D(A){A.target.removeEventListener("dispose",D);for(const B in c){const x=c[B],w=A.target.uuid;w in x&&(x[w].dispose(),delete x[w])}}}function ym(i,t,e){const n=e.isWebGL2;function s(){let I=!1;const xt=new xe;let Mt=null;const b=new xe(0,0,0,0);return{setMask:function(C){Mt!==C&&!I&&(i.colorMask(C,C,C,C),Mt=C)},setLocked:function(C){I=C},setClear:function(C,V,et,ft,_t){_t===!0&&(C*=ft,V*=ft,et*=ft),xt.set(C,V,et,ft),b.equals(xt)===!1&&(i.clearColor(C,V,et,ft),b.copy(xt))},reset:function(){I=!1,Mt=null,b.set(-1,0,0,0)}}}function r(){let I=!1,xt=null,Mt=null,b=null;return{setTest:function(C){C?gt(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(C){xt!==C&&!I&&(i.depthMask(C),xt=C)},setFunc:function(C){if(Mt!==C){switch(C){case Vc:i.depthFunc(i.NEVER);break;case Wc:i.depthFunc(i.ALWAYS);break;case Xc:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case qc:i.depthFunc(i.EQUAL);break;case Yc:i.depthFunc(i.GEQUAL);break;case $c:i.depthFunc(i.GREATER);break;case Kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=C}},setLocked:function(C){I=C},setClear:function(C){b!==C&&(i.clearDepth(C),b=C)},reset:function(){I=!1,xt=null,Mt=null,b=null}}}function a(){let I=!1,xt=null,Mt=null,b=null,C=null,V=null,et=null,ft=null,_t=null;return{setTest:function(st){I||(st?gt(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(st){xt!==st&&!I&&(i.stencilMask(st),xt=st)},setFunc:function(st,Lt,Ut){(Mt!==st||b!==Lt||C!==Ut)&&(i.stencilFunc(st,Lt,Ut),Mt=st,b=Lt,C=Ut)},setOp:function(st,Lt,Ut){(V!==st||et!==Lt||ft!==Ut)&&(i.stencilOp(st,Lt,Ut),V=st,et=Lt,ft=Ut)},setLocked:function(st){I=st},setClear:function(st){_t!==st&&(i.clearStencil(st),_t=st)},reset:function(){I=!1,xt=null,Mt=null,b=null,C=null,V=null,et=null,ft=null,_t=null}}}const o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap;let p={},m={},g=new WeakMap,v=[],f=null,d=!1,y=null,_=null,T=null,D=null,A=null,R=null,B=null,x=new te(0,0,0),w=0,H=!1,$=null,ot=null,U=null,G=null,J=null;const nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,Q=0;const rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(rt)[1]),Z=Q>=1):rt.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),Z=Q>=2);let ht=null,yt={};const L=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),K=new xe().fromArray(L),it=new xe().fromArray(O);function at(I,xt,Mt,b){const C=new Uint8Array(4),V=i.createTexture();i.bindTexture(I,V),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<Mt;et++)n&&(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)?i.texImage3D(xt,0,i.RGBA,1,1,b,0,i.RGBA,i.UNSIGNED_BYTE,C):i.texImage2D(xt+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,C);return V}const wt={};wt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(wt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),gt(i.DEPTH_TEST),l.setFunc(Ws),Dt(!1),S(Go),gt(i.CULL_FACE),Rt(Hn);function gt(I){p[I]!==!0&&(i.enable(I),p[I]=!0)}function bt(I){p[I]!==!1&&(i.disable(I),p[I]=!1)}function Ht(I,xt){return m[I]!==xt?(i.bindFramebuffer(I,xt),m[I]=xt,n&&(I===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=xt),I===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=xt)),!0):!1}function z(I,xt){let Mt=v,b=!1;if(I)if(Mt=g.get(xt),Mt===void 0&&(Mt=[],g.set(xt,Mt)),I.isWebGLMultipleRenderTargets){const C=I.texture;if(Mt.length!==C.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let V=0,et=C.length;V<et;V++)Mt[V]=i.COLOR_ATTACHMENT0+V;Mt.length=C.length,b=!0}}else Mt[0]!==i.COLOR_ATTACHMENT0&&(Mt[0]=i.COLOR_ATTACHMENT0,b=!0);else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,b=!0);b&&(e.isWebGL2?i.drawBuffers(Mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Mt))}function ve(I){return f!==I?(i.useProgram(I),f=I,!0):!1}const Nt={[ei]:i.FUNC_ADD,[Rc]:i.FUNC_SUBTRACT,[Cc]:i.FUNC_REVERSE_SUBTRACT};if(n)Nt[Xo]=i.MIN,Nt[qo]=i.MAX;else{const I=t.get("EXT_blend_minmax");I!==null&&(Nt[Xo]=I.MIN_EXT,Nt[qo]=I.MAX_EXT)}const Ft={[Lc]:i.ZERO,[Pc]:i.ONE,[Dc]:i.SRC_COLOR,[no]:i.SRC_ALPHA,[zc]:i.SRC_ALPHA_SATURATE,[Oc]:i.DST_COLOR,[Ic]:i.DST_ALPHA,[Uc]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[Fc]:i.ONE_MINUS_DST_COLOR,[Nc]:i.ONE_MINUS_DST_ALPHA,[Bc]:i.CONSTANT_COLOR,[kc]:i.ONE_MINUS_CONSTANT_COLOR,[Gc]:i.CONSTANT_ALPHA,[Hc]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(I,xt,Mt,b,C,V,et,ft,_t,st){if(I===Hn){d===!0&&(bt(i.BLEND),d=!1);return}if(d===!1&&(gt(i.BLEND),d=!0),I!==Ac){if(I!==y||st!==H){if((_!==ei||A!==ei)&&(i.blendEquation(i.FUNC_ADD),_=ei,A=ei),st)switch(I){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFunc(i.ONE,i.ONE);break;case Vo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}T=null,D=null,R=null,B=null,x.set(0,0,0),w=0,y=I,H=st}return}C=C||xt,V=V||Mt,et=et||b,(xt!==_||C!==A)&&(i.blendEquationSeparate(Nt[xt],Nt[C]),_=xt,A=C),(Mt!==T||b!==D||V!==R||et!==B)&&(i.blendFuncSeparate(Ft[Mt],Ft[b],Ft[V],Ft[et]),T=Mt,D=b,R=V,B=et),(ft.equals(x)===!1||_t!==w)&&(i.blendColor(ft.r,ft.g,ft.b,_t),x.copy(ft),w=_t),y=I,H=!1}function Xt(I,xt){I.side===an?bt(i.CULL_FACE):gt(i.CULL_FACE);let Mt=I.side===We;xt&&(Mt=!Mt),Dt(Mt),I.blending===Ci&&I.transparent===!1?Rt(Hn):Rt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),o.setMask(I.colorWrite);const b=I.stencilWrite;c.setTest(b),b&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),k(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(I){$!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),$=I)}function S(I){I!==bc?(gt(i.CULL_FACE),I!==ot&&(I===Go?i.cullFace(i.BACK):I===Tc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),ot=I}function M(I){I!==U&&(Z&&i.lineWidth(I),U=I)}function k(I,xt,Mt){I?(gt(i.POLYGON_OFFSET_FILL),(G!==xt||J!==Mt)&&(i.polygonOffset(xt,Mt),G=xt,J=Mt)):bt(i.POLYGON_OFFSET_FILL)}function ct(I){I?gt(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function lt(I){I===void 0&&(I=i.TEXTURE0+nt-1),ht!==I&&(i.activeTexture(I),ht=I)}function dt(I,xt,Mt){Mt===void 0&&(ht===null?Mt=i.TEXTURE0+nt-1:Mt=ht);let b=yt[Mt];b===void 0&&(b={type:void 0,texture:void 0},yt[Mt]=b),(b.type!==I||b.texture!==xt)&&(ht!==Mt&&(i.activeTexture(Mt),ht=Mt),i.bindTexture(I,xt||wt[I]),b.type=I,b.texture=xt)}function It(){const I=yt[ht];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function St(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ot(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Yt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function N(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(I){K.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function Vt(I){it.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),it.copy(I))}function ae(I,xt){let Mt=u.get(xt);Mt===void 0&&(Mt=new WeakMap,u.set(xt,Mt));let b=Mt.get(I);b===void 0&&(b=i.getUniformBlockIndex(xt,I.name),Mt.set(I,b))}function qt(I,xt){const b=u.get(xt).get(I);h.get(xt)!==b&&(i.uniformBlockBinding(xt,b,I.__bindingPointIndex),h.set(xt,b))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},ht=null,yt={},m={},g=new WeakMap,v=[],f=null,d=!1,y=null,_=null,T=null,D=null,A=null,R=null,B=null,x=new te(0,0,0),w=0,H=!1,$=null,ot=null,U=null,G=null,J=null,K.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:gt,disable:bt,bindFramebuffer:Ht,drawBuffers:z,useProgram:ve,setBlending:Rt,setMaterial:Xt,setFlipSided:Dt,setCullFace:S,setLineWidth:M,setPolygonOffset:k,setScissorTest:ct,activeTexture:lt,bindTexture:dt,unbindTexture:It,compressedTexImage2D:St,compressedTexImage3D:Tt,texImage2D:mt,texImage3D:X,updateUBOMapping:ae,uniformBlockBinding:qt,texStorage2D:j,texStorage3D:ut,texSubImage2D:Ot,texSubImage3D:Yt,compressedTexSubImage2D:N,compressedTexSubImage3D:tt,scissor:Et,viewport:Vt,reset:pt}}function Sm(i,t,e,n,s,r,a){const o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,M){return m?new OffscreenCanvas(S,M):ns("canvas")}function v(S,M,k,ct){let lt=1;if((S.width>ct||S.height>ct)&&(lt=ct/Math.max(S.width,S.height)),lt<1||M===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){const dt=M?lo:Math.floor,It=dt(lt*S.width),St=dt(lt*S.height);u===void 0&&(u=g(It,St));const Tt=k?g(It,St):u;return Tt.width=It,Tt.height=St,Tt.getContext("2d").drawImage(S,0,0,It,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+It+"x"+St+")."),Tt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function f(S){return Sa(S.width)&&Sa(S.height)}function d(S){return o?!1:S.wrapS!==fn||S.wrapT!==fn||S.minFilter!==Ve&&S.minFilter!==on}function y(S,M){return S.generateMipmaps&&M&&S.minFilter!==Ve&&S.minFilter!==on}function _(S){i.generateMipmap(S)}function T(S,M,k,ct,lt=!1){if(o===!1)return M;if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let dt=M;if(M===i.RED&&(k===i.FLOAT&&(dt=i.R32F),k===i.HALF_FLOAT&&(dt=i.R16F),k===i.UNSIGNED_BYTE&&(dt=i.R8)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(dt=i.R8UI),k===i.UNSIGNED_SHORT&&(dt=i.R16UI),k===i.UNSIGNED_INT&&(dt=i.R32UI),k===i.BYTE&&(dt=i.R8I),k===i.SHORT&&(dt=i.R16I),k===i.INT&&(dt=i.R32I)),M===i.RG&&(k===i.FLOAT&&(dt=i.RG32F),k===i.HALF_FLOAT&&(dt=i.RG16F),k===i.UNSIGNED_BYTE&&(dt=i.RG8)),M===i.RGBA){const It=lt?qs:ue.getTransfer(ct);k===i.FLOAT&&(dt=i.RGBA32F),k===i.HALF_FLOAT&&(dt=i.RGBA16F),k===i.UNSIGNED_BYTE&&(dt=It===me?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function D(S,M,k){return y(S,k)===!0||S.isFramebufferTexture&&S.minFilter!==Ve&&S.minFilter!==on?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function A(S){return S===Ve||S===Yo||S===vr?i.NEAREST:i.LINEAR}function R(S){const M=S.target;M.removeEventListener("dispose",R),x(M),M.isVideoTexture&&h.delete(M)}function B(S){const M=S.target;M.removeEventListener("dispose",B),H(M)}function x(S){const M=n.get(S);if(M.__webglInit===void 0)return;const k=S.source,ct=p.get(k);if(ct){const lt=ct[M.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&w(S),Object.keys(ct).length===0&&p.delete(k)}n.remove(S)}function w(S){const M=n.get(S);i.deleteTexture(M.__webglTexture);const k=S.source,ct=p.get(k);delete ct[M.__cacheKey],a.memory.textures--}function H(S){const M=S.texture,k=n.get(S),ct=n.get(M);if(ct.__webglTexture!==void 0&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(k.__webglFramebuffer[lt]))for(let dt=0;dt<k.__webglFramebuffer[lt].length;dt++)i.deleteFramebuffer(k.__webglFramebuffer[lt][dt]);else i.deleteFramebuffer(k.__webglFramebuffer[lt]);k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer[lt])}else{if(Array.isArray(k.__webglFramebuffer))for(let lt=0;lt<k.__webglFramebuffer.length;lt++)i.deleteFramebuffer(k.__webglFramebuffer[lt]);else i.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&i.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let lt=0;lt<k.__webglColorRenderbuffer.length;lt++)k.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(k.__webglColorRenderbuffer[lt]);k.__webglDepthRenderbuffer&&i.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let lt=0,dt=M.length;lt<dt;lt++){const It=n.get(M[lt]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),a.memory.textures--),n.remove(M[lt])}n.remove(M),n.remove(S)}let $=0;function ot(){$=0}function U(){const S=$;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),$+=1,S}function G(S){const M=[];return M.push(S.wrapS),M.push(S.wrapT),M.push(S.wrapR||0),M.push(S.magFilter),M.push(S.minFilter),M.push(S.anisotropy),M.push(S.internalFormat),M.push(S.format),M.push(S.type),M.push(S.generateMipmaps),M.push(S.premultiplyAlpha),M.push(S.flipY),M.push(S.unpackAlignment),M.push(S.colorSpace),M.join()}function J(S,M){const k=n.get(S);if(S.isVideoTexture&&Xt(S),S.isRenderTargetTexture===!1&&S.version>0&&k.__version!==S.version){const ct=S.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,S,M);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function nt(S,M){const k=n.get(S);if(S.version>0&&k.__version!==S.version){K(k,S,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Z(S,M){const k=n.get(S);if(S.version>0&&k.__version!==S.version){K(k,S,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function Q(S,M){const k=n.get(S);if(S.version>0&&k.__version!==S.version){it(k,S,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}const rt={[Xs]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},ht={[Ve]:i.NEAREST,[Yo]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[ih]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},yt={[mh]:i.NEVER,[yh]:i.ALWAYS,[gh]:i.LESS,[Ol]:i.LEQUAL,[vh]:i.EQUAL,[Mh]:i.GEQUAL,[_h]:i.GREATER,[xh]:i.NOTEQUAL};function L(S,M,k){if(k?(i.texParameteri(S,i.TEXTURE_WRAP_S,rt[M.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,rt[M.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,rt[M.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ht[M.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ht[M.minFilter])):(i.texParameteri(S,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(S,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==fn||M.wrapT!==fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(S,i.TEXTURE_MAG_FILTER,A(M.magFilter)),i.texParameteri(S,i.TEXTURE_MIN_FILTER,A(M.minFilter)),M.minFilter!==Ve&&M.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,yt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const ct=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===Ve||M.minFilter!==vr&&M.minFilter!==Ui||M.type===Gn&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===es&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(S,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function O(S,M){let k=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",R));const ct=M.source;let lt=p.get(ct);lt===void 0&&(lt={},p.set(ct,lt));const dt=G(M);if(dt!==S.__cacheKey){lt[dt]===void 0&&(lt[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),lt[dt].usedTimes++;const It=lt[S.__cacheKey];It!==void 0&&(lt[S.__cacheKey].usedTimes--,It.usedTimes===0&&w(M)),S.__cacheKey=dt,S.__webglTexture=lt[dt].texture}return k}function K(S,M,k){let ct=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ct=i.TEXTURE_3D);const lt=O(S,M),dt=M.source;e.bindTexture(ct,S.__webglTexture,i.TEXTURE0+k);const It=n.get(dt);if(dt.version!==It.__version||lt===!0){e.activeTexture(i.TEXTURE0+k);const St=ue.getPrimaries(ue.workingColorSpace),Tt=M.colorSpace===ln?null:ue.getPrimaries(M.colorSpace),Ot=M.colorSpace===ln||St===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const Yt=d(M)&&f(M.image)===!1;let N=v(M.image,Yt,!1,s.maxTextureSize);N=Dt(M,N);const tt=f(N)||o,j=r.convert(M.format,M.colorSpace);let ut=r.convert(M.type),mt=T(M.internalFormat,j,ut,M.colorSpace,M.isVideoTexture);L(ct,M,tt);let X;const Et=M.mipmaps,Vt=o&&M.isVideoTexture!==!0&&mt!==Ul,ae=It.__version===void 0||lt===!0,qt=D(M,N,tt);if(M.isDepthTexture)mt=i.DEPTH_COMPONENT,o?M.type===Gn?mt=i.DEPTH_COMPONENT32F:M.type===kn?mt=i.DEPTH_COMPONENT24:M.type===ri?mt=i.DEPTH24_STENCIL8:mt=i.DEPTH_COMPONENT16:M.type===Gn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===oi&&mt===i.DEPTH_COMPONENT&&M.type!==xo&&M.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=kn,ut=r.convert(M.type)),M.format===Ii&&mt===i.DEPTH_COMPONENT&&(mt=i.DEPTH_STENCIL,M.type!==ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=ri,ut=r.convert(M.type))),ae&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,mt,N.width,N.height):e.texImage2D(i.TEXTURE_2D,0,mt,N.width,N.height,0,j,ut,null));else if(M.isDataTexture)if(Et.length>0&&tt){Vt&&ae&&e.texStorage2D(i.TEXTURE_2D,qt,mt,Et[0].width,Et[0].height);for(let pt=0,I=Et.length;pt<I;pt++)X=Et[pt],Vt?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,X.width,X.height,j,ut,X.data):e.texImage2D(i.TEXTURE_2D,pt,mt,X.width,X.height,0,j,ut,X.data);M.generateMipmaps=!1}else Vt?(ae&&e.texStorage2D(i.TEXTURE_2D,qt,mt,N.width,N.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,j,ut,N.data)):e.texImage2D(i.TEXTURE_2D,0,mt,N.width,N.height,0,j,ut,N.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Vt&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,mt,Et[0].width,Et[0].height,N.depth);for(let pt=0,I=Et.length;pt<I;pt++)X=Et[pt],M.format!==pn?j!==null?Vt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,X.width,X.height,N.depth,j,X.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,mt,X.width,X.height,N.depth,0,X.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,X.width,X.height,N.depth,j,ut,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,mt,X.width,X.height,N.depth,0,j,ut,X.data)}else{Vt&&ae&&e.texStorage2D(i.TEXTURE_2D,qt,mt,Et[0].width,Et[0].height);for(let pt=0,I=Et.length;pt<I;pt++)X=Et[pt],M.format!==pn?j!==null?Vt?e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,X.width,X.height,j,X.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,mt,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,X.width,X.height,j,ut,X.data):e.texImage2D(i.TEXTURE_2D,pt,mt,X.width,X.height,0,j,ut,X.data)}else if(M.isDataArrayTexture)Vt?(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,mt,N.width,N.height,N.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,j,ut,N.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,N.width,N.height,N.depth,0,j,ut,N.data);else if(M.isData3DTexture)Vt?(ae&&e.texStorage3D(i.TEXTURE_3D,qt,mt,N.width,N.height,N.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,j,ut,N.data)):e.texImage3D(i.TEXTURE_3D,0,mt,N.width,N.height,N.depth,0,j,ut,N.data);else if(M.isFramebufferTexture){if(ae)if(Vt)e.texStorage2D(i.TEXTURE_2D,qt,mt,N.width,N.height);else{let pt=N.width,I=N.height;for(let xt=0;xt<qt;xt++)e.texImage2D(i.TEXTURE_2D,xt,mt,pt,I,0,j,ut,null),pt>>=1,I>>=1}}else if(Et.length>0&&tt){Vt&&ae&&e.texStorage2D(i.TEXTURE_2D,qt,mt,Et[0].width,Et[0].height);for(let pt=0,I=Et.length;pt<I;pt++)X=Et[pt],Vt?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,j,ut,X):e.texImage2D(i.TEXTURE_2D,pt,mt,j,ut,X);M.generateMipmaps=!1}else Vt?(ae&&e.texStorage2D(i.TEXTURE_2D,qt,mt,N.width,N.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,j,ut,N)):e.texImage2D(i.TEXTURE_2D,0,mt,j,ut,N);y(M,tt)&&_(ct),It.__version=dt.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function it(S,M,k){if(M.image.length!==6)return;const ct=O(S,M),lt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+k);const dt=n.get(lt);if(lt.version!==dt.__version||ct===!0){e.activeTexture(i.TEXTURE0+k);const It=ue.getPrimaries(ue.workingColorSpace),St=M.colorSpace===ln?null:ue.getPrimaries(M.colorSpace),Tt=M.colorSpace===ln||It===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Ot=M.isCompressedTexture||M.image[0].isCompressedTexture,Yt=M.image[0]&&M.image[0].isDataTexture,N=[];for(let pt=0;pt<6;pt++)!Ot&&!Yt?N[pt]=v(M.image[pt],!1,!0,s.maxCubemapSize):N[pt]=Yt?M.image[pt].image:M.image[pt],N[pt]=Dt(M,N[pt]);const tt=N[0],j=f(tt)||o,ut=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),X=T(M.internalFormat,ut,mt,M.colorSpace),Et=o&&M.isVideoTexture!==!0,Vt=dt.__version===void 0||ct===!0;let ae=D(M,tt,j);L(i.TEXTURE_CUBE_MAP,M,j);let qt;if(Ot){Et&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,X,tt.width,tt.height);for(let pt=0;pt<6;pt++){qt=N[pt].mipmaps;for(let I=0;I<qt.length;I++){const xt=qt[I];M.format!==pn?ut!==null?Et?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I,0,0,xt.width,xt.height,ut,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I,X,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I,0,0,xt.width,xt.height,ut,mt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I,X,xt.width,xt.height,0,ut,mt,xt.data)}}}else{qt=M.mipmaps,Et&&Vt&&(qt.length>0&&ae++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,X,N[0].width,N[0].height));for(let pt=0;pt<6;pt++)if(Yt){Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,N[pt].width,N[pt].height,ut,mt,N[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,X,N[pt].width,N[pt].height,0,ut,mt,N[pt].data);for(let I=0;I<qt.length;I++){const Mt=qt[I].image[pt].image;Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I+1,0,0,Mt.width,Mt.height,ut,mt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I+1,X,Mt.width,Mt.height,0,ut,mt,Mt.data)}}else{Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,ut,mt,N[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,X,ut,mt,N[pt]);for(let I=0;I<qt.length;I++){const xt=qt[I];Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I+1,0,0,ut,mt,xt.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,I+1,X,ut,mt,xt.image[pt])}}}y(M,j)&&_(i.TEXTURE_CUBE_MAP),dt.__version=lt.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function at(S,M,k,ct,lt,dt){const It=r.convert(k.format,k.colorSpace),St=r.convert(k.type),Tt=T(k.internalFormat,It,St,k.colorSpace);if(!n.get(M).__hasExternalTextures){const Yt=Math.max(1,M.width>>dt),N=Math.max(1,M.height>>dt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,dt,Tt,Yt,N,M.depth,0,It,St,null):e.texImage2D(lt,dt,Tt,Yt,N,0,It,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),Rt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,lt,n.get(k).__webglTexture,0,Ft(M)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,lt,n.get(k).__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(S,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,S),M.depthBuffer&&!M.stencilBuffer){let ct=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(k||Rt(M)){const lt=M.depthTexture;lt&&lt.isDepthTexture&&(lt.type===Gn?ct=i.DEPTH_COMPONENT32F:lt.type===kn&&(ct=i.DEPTH_COMPONENT24));const dt=Ft(M);Rt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,ct,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,ct,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,ct,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,S)}else if(M.depthBuffer&&M.stencilBuffer){const ct=Ft(M);k&&Rt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,M.width,M.height):Rt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,S)}else{const ct=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let lt=0;lt<ct.length;lt++){const dt=ct[lt],It=r.convert(dt.format,dt.colorSpace),St=r.convert(dt.type),Tt=T(dt.internalFormat,It,St,dt.colorSpace),Ot=Ft(M);k&&Rt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Tt,M.width,M.height):Rt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,Tt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(S,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);const ct=n.get(M.depthTexture).__webglTexture,lt=Ft(M);if(M.depthTexture.format===oi)Rt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(M.depthTexture.format===Ii)Rt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function bt(S){const M=n.get(S),k=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");gt(M.__webglFramebuffer,S)}else if(k){M.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ct]),M.__webglDepthbuffer[ct]=i.createRenderbuffer(),wt(M.__webglDepthbuffer[ct],S,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),wt(M.__webglDepthbuffer,S,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(S,M,k){const ct=n.get(S);M!==void 0&&at(ct.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&bt(S)}function z(S){const M=S.texture,k=n.get(S),ct=n.get(M);S.addEventListener("dispose",B),S.isWebGLMultipleRenderTargets!==!0&&(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=M.version,a.memory.textures++);const lt=S.isWebGLCubeRenderTarget===!0,dt=S.isWebGLMultipleRenderTargets===!0,It=f(S)||o;if(lt){k.__webglFramebuffer=[];for(let St=0;St<6;St++)if(o&&M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[St]=[];for(let Tt=0;Tt<M.mipmaps.length;Tt++)k.__webglFramebuffer[St][Tt]=i.createFramebuffer()}else k.__webglFramebuffer[St]=i.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let St=0;St<M.mipmaps.length;St++)k.__webglFramebuffer[St]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(dt)if(s.drawBuffers){const St=S.texture;for(let Tt=0,Ot=St.length;Tt<Ot;Tt++){const Yt=n.get(St[Tt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&S.samples>0&&Rt(S)===!1){const St=dt?M:[M];k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Tt=0;Tt<St.length;Tt++){const Ot=St[Tt];k.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Tt]);const Yt=r.convert(Ot.format,Ot.colorSpace),N=r.convert(Ot.type),tt=T(Ot.internalFormat,Yt,N,Ot.colorSpace,S.isXRRenderTarget===!0),j=Ft(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,tt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,k.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(k.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),L(i.TEXTURE_CUBE_MAP,M,It);for(let St=0;St<6;St++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let Tt=0;Tt<M.mipmaps.length;Tt++)at(k.__webglFramebuffer[St][Tt],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Tt);else at(k.__webglFramebuffer[St],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);y(M,It)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){const St=S.texture;for(let Tt=0,Ot=St.length;Tt<Ot;Tt++){const Yt=St[Tt],N=n.get(Yt);e.bindTexture(i.TEXTURE_2D,N.__webglTexture),L(i.TEXTURE_2D,Yt,It),at(k.__webglFramebuffer,S,Yt,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),y(Yt,It)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(o?St=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(St,ct.__webglTexture),L(St,M,It),o&&M.mipmaps&&M.mipmaps.length>0)for(let Tt=0;Tt<M.mipmaps.length;Tt++)at(k.__webglFramebuffer[Tt],S,M,i.COLOR_ATTACHMENT0,St,Tt);else at(k.__webglFramebuffer,S,M,i.COLOR_ATTACHMENT0,St,0);y(M,It)&&_(St),e.unbindTexture()}S.depthBuffer&&bt(S)}function ve(S){const M=f(S)||o,k=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ct=0,lt=k.length;ct<lt;ct++){const dt=k[ct];if(y(dt,M)){const It=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,St=n.get(dt).__webglTexture;e.bindTexture(It,St),_(It),e.unbindTexture()}}}function Nt(S){if(o&&S.samples>0&&Rt(S)===!1){const M=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],k=S.width,ct=S.height;let lt=i.COLOR_BUFFER_BIT;const dt=[],It=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(S),Tt=S.isWebGLMultipleRenderTargets===!0;if(Tt)for(let Ot=0;Ot<M.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ot=0;Ot<M.length;Ot++){dt.push(i.COLOR_ATTACHMENT0+Ot),S.depthBuffer&&dt.push(It);const Yt=St.__ignoreDepthValues!==void 0?St.__ignoreDepthValues:!1;if(Yt===!1&&(S.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),Tt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ot]),Yt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[It]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[It])),Tt){const N=n.get(M[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,k,ct,0,0,k,ct,lt,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Ot=0;Ot<M.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ot]);const Yt=n.get(M[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}}function Ft(S){return Math.min(s.maxSamples,S.samples)}function Rt(S){const M=n.get(S);return o&&S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Xt(S){const M=a.render.frame;h.get(S)!==M&&(h.set(S,M),S.update())}function Dt(S,M){const k=S.colorSpace,ct=S.format,lt=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===ao||k!==Dn&&k!==ln&&(ue.getTransfer(k)===me?o===!1?t.has("EXT_sRGB")===!0&&ct===pn?(S.format=ao,S.minFilter=on,S.generateMipmaps=!1):M=zl.sRGBToLinear(M):(ct!==pn||lt!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}this.allocateTextureUnit=U,this.resetTextureUnits=ot,this.setTexture2D=J,this.setTexture2DArray=nt,this.setTexture3D=Z,this.setTextureCube=Q,this.rebindTextures=Ht,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Rt}function Em(i,t,e){const n=e.isWebGL2;function s(r,a=ln){let o;const l=ue.getTransfer(a);if(r===Wn)return i.UNSIGNED_BYTE;if(r===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(r===sh)return i.BYTE;if(r===rh)return i.SHORT;if(r===xo)return i.UNSIGNED_SHORT;if(r===Al)return i.INT;if(r===kn)return i.UNSIGNED_INT;if(r===Gn)return i.FLOAT;if(r===es)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===oh)return i.ALPHA;if(r===pn)return i.RGBA;if(r===ah)return i.LUMINANCE;if(r===lh)return i.LUMINANCE_ALPHA;if(r===oi)return i.DEPTH_COMPONENT;if(r===Ii)return i.DEPTH_STENCIL;if(r===ao)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ch)return i.RED;if(r===Ll)return i.RED_INTEGER;if(r===hh)return i.RG;if(r===Pl)return i.RG_INTEGER;if(r===Dl)return i.RGBA_INTEGER;if(r===_r||r===xr||r===Mr||r===yr)if(l===me)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===_r)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Mr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===_r)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Mr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===yr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===$o||r===Ko||r===jo||r===Jo)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===$o)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ko)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===jo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Jo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ul)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Zo||r===Qo)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Zo)return l===me?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Qo)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ta||r===ea||r===na||r===ia||r===sa||r===ra||r===oa||r===aa||r===la||r===ca||r===ha||r===ua||r===da||r===fa)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===ta)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ea)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===na)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ia)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===sa)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ra)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===oa)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===aa)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===la)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ca)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ha)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ua)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===da)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===fa)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Sr||r===pa||r===ma)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Sr)return l===me?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===pa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ma)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===uh||r===ga||r===va||r===_a)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Sr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===ga)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===va)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===_a)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ri?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class wm extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class se extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bm={type:"move"};class Yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const f=e.getJointPose(v,n),d=this._getHandJoint(c,v);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Tm extends Fi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,m=null,g=null;const v=e.getContextAttributes();let f=null,d=null;const y=[],_=[],T=new Pt;let D=null;const A=new Fe;A.layers.enable(1),A.viewport=new xe;const R=new Fe;R.layers.enable(2),R.viewport=new xe;const B=[A,R],x=new wm;x.layers.enable(1),x.layers.enable(2);let w=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let O=y[L];return O===void 0&&(O=new Yr,y[L]=O),O.getTargetRaySpace()},this.getControllerGrip=function(L){let O=y[L];return O===void 0&&(O=new Yr,y[L]=O),O.getGripSpace()},this.getHand=function(L){let O=y[L];return O===void 0&&(O=new Yr,y[L]=O),O.getHandSpace()};function $(L){const O=_.indexOf(L.inputSource);if(O===-1)return;const K=y[O];K!==void 0&&(K.update(L.inputSource,L.frame,c||a),K.dispatchEvent({type:L.type,data:L.inputSource}))}function ot(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",U);for(let L=0;L<y.length;L++){const O=_[L];O!==null&&(_[L]=null,y[L].disconnect(O))}w=null,H=null,t.setRenderTarget(f),m=null,p=null,u=null,s=null,d=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const O={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new li(m.framebufferWidth,m.framebufferHeight,{format:pn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let O=null,K=null,it=null;v.depth&&(it=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=v.stencil?Ii:oi,K=v.stencil?ri:kn);const at={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(at),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),d=new li(p.textureWidth,p.textureHeight,{format:pn,type:Wn,depthTexture:new Kl(p.textureWidth,p.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});const wt=t.properties.get(d);wt.__ignoreDepthValues=p.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(L){for(let O=0;O<L.removed.length;O++){const K=L.removed[O],it=_.indexOf(K);it>=0&&(_[it]=null,y[it].disconnect(K))}for(let O=0;O<L.added.length;O++){const K=L.added[O];let it=_.indexOf(K);if(it===-1){for(let wt=0;wt<y.length;wt++)if(wt>=_.length){_.push(K),it=wt;break}else if(_[wt]===null){_[wt]=K,it=wt;break}if(it===-1)break}const at=y[it];at&&at.connect(K)}}const G=new P,J=new P;function nt(L,O,K){G.setFromMatrixPosition(O.matrixWorld),J.setFromMatrixPosition(K.matrixWorld);const it=G.distanceTo(J),at=O.projectionMatrix.elements,wt=K.projectionMatrix.elements,gt=at[14]/(at[10]-1),bt=at[14]/(at[10]+1),Ht=(at[9]+1)/at[5],z=(at[9]-1)/at[5],ve=(at[8]-1)/at[0],Nt=(wt[8]+1)/wt[0],Ft=gt*ve,Rt=gt*Nt,Xt=it/(-ve+Nt),Dt=Xt*-ve;O.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Dt),L.translateZ(Xt),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert();const S=gt+Xt,M=bt+Xt,k=Ft-Dt,ct=Rt+(it-Dt),lt=Ht*bt/M*S,dt=z*bt/M*S;L.projectionMatrix.makePerspective(k,ct,lt,dt,S,M),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}function Z(L,O){O===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(O.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;x.near=R.near=A.near=L.near,x.far=R.far=A.far=L.far,(w!==x.near||H!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,H=x.far);const O=L.parent,K=x.cameras;Z(x,O);for(let it=0;it<K.length;it++)Z(K[it],O);K.length===2?nt(x,A,R):x.projectionMatrix.copy(A.projectionMatrix),Q(L,x,O)};function Q(L,O,K){K===null?L.matrix.copy(O.matrixWorld):(L.matrix.copy(K.matrixWorld),L.matrix.invert(),L.matrix.multiply(O.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(O.projectionMatrix),L.projectionMatrixInverse.copy(O.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=js*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(L){l=L,p!==null&&(p.fixedFoveation=L),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=L)};let rt=null;function ht(L,O){if(h=O.getViewerPose(c||a),g=O,h!==null){const K=h.views;m!==null&&(t.setRenderTargetFramebuffer(d,m.framebuffer),t.setRenderTarget(d));let it=!1;K.length!==x.cameras.length&&(x.cameras.length=0,it=!0);for(let at=0;at<K.length;at++){const wt=K[at];let gt=null;if(m!==null)gt=m.getViewport(wt);else{const Ht=u.getViewSubImage(p,wt);gt=Ht.viewport,at===0&&(t.setRenderTargetTextures(d,Ht.colorTexture,p.ignoreDepthValues?void 0:Ht.depthStencilTexture),t.setRenderTarget(d))}let bt=B[at];bt===void 0&&(bt=new Fe,bt.layers.enable(at),bt.viewport=new xe,B[at]=bt),bt.matrix.fromArray(wt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(wt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(gt.x,gt.y,gt.width,gt.height),at===0&&(x.matrix.copy(bt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),it===!0&&x.cameras.push(bt)}}for(let K=0;K<y.length;K++){const it=_[K],at=y[K];it!==null&&at!==void 0&&at.update(it,O,c||a)}rt&&rt(L,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}const yt=new Yl;yt.setAnimationLoop(ht),this.setAnimationLoop=function(L){rt=L},this.dispose=function(){}}}function Am(i,t){function e(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,Wl(i)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,y,_,T){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(f,d):d.isMeshToonMaterial?(r(f,d),u(f,d)):d.isMeshPhongMaterial?(r(f,d),h(f,d)):d.isMeshStandardMaterial?(r(f,d),p(f,d),d.isMeshPhysicalMaterial&&m(f,d,T)):d.isMeshMatcapMaterial?(r(f,d),g(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),v(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(a(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?l(f,d,y,_):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,e(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===We&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,e(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===We&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,e(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,e(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);const y=t.get(d).envMap;if(y&&(f.envMap.value=y,f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap){f.lightMap.value=d.lightMap;const _=i._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=d.lightMapIntensity*_,e(d.lightMap,f.lightMapTransform)}d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,f.aoMapTransform))}function a(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,y,_){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*y,f.scale.value=_*.5,d.map&&(f.map.value=d.map,e(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function h(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function u(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function p(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,f.roughnessMapTransform)),t.get(d).envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function m(f,d,y){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===We&&f.clearcoatNormalScale.value.negate())),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,d){d.matcap&&(f.matcap.value=d.matcap)}function v(f,d){const y=t.get(d).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rm(i,t,e,n){let s={},r={},a=[];const o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,_){const T=_.program;n.uniformBlockBinding(y,T)}function c(y,_){let T=s[y.id];T===void 0&&(g(y),T=h(y),s[y.id]=T,y.addEventListener("dispose",f));const D=_.program;n.updateUBOMapping(y,D);const A=t.render.frame;r[y.id]!==A&&(p(y),r[y.id]=A)}function h(y){const _=u();y.__bindingPointIndex=_;const T=i.createBuffer(),D=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,T),T}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const _=s[y.id],T=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,R=T.length;A<R;A++){const B=Array.isArray(T[A])?T[A]:[T[A]];for(let x=0,w=B.length;x<w;x++){const H=B[x];if(m(H,A,x,D)===!0){const $=H.__offset,ot=Array.isArray(H.value)?H.value:[H.value];let U=0;for(let G=0;G<ot.length;G++){const J=ot[G],nt=v(J);typeof J=="number"||typeof J=="boolean"?(H.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,$+U,H.__data)):J.isMatrix3?(H.__data[0]=J.elements[0],H.__data[1]=J.elements[1],H.__data[2]=J.elements[2],H.__data[3]=0,H.__data[4]=J.elements[3],H.__data[5]=J.elements[4],H.__data[6]=J.elements[5],H.__data[7]=0,H.__data[8]=J.elements[6],H.__data[9]=J.elements[7],H.__data[10]=J.elements[8],H.__data[11]=0):(J.toArray(H.__data,U),U+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,H.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,_,T,D){const A=y.value,R=_+"_"+T;if(D[R]===void 0)return typeof A=="number"||typeof A=="boolean"?D[R]=A:D[R]=A.clone(),!0;{const B=D[R];if(typeof A=="number"||typeof A=="boolean"){if(B!==A)return D[R]=A,!0}else if(B.equals(A)===!1)return B.copy(A),!0}return!1}function g(y){const _=y.uniforms;let T=0;const D=16;for(let R=0,B=_.length;R<B;R++){const x=Array.isArray(_[R])?_[R]:[_[R]];for(let w=0,H=x.length;w<H;w++){const $=x[w],ot=Array.isArray($.value)?$.value:[$.value];for(let U=0,G=ot.length;U<G;U++){const J=ot[U],nt=v(J),Z=T%D;Z!==0&&D-Z<nt.boundary&&(T+=D-Z),$.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=T,T+=nt.storage}}}const A=T%D;return A>0&&(T+=D-A),y.__size=T,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function f(y){const _=y.target;_.removeEventListener("dispose",f);const T=a.indexOf(_.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class ec{constructor(t={}){const{canvas:e=Eh(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=a;const m=new Uint32Array(4),g=new Int32Array(4);let v=null,f=null;const d=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this._useLegacyLights=!1,this.toneMapping=Vn,this.toneMappingExposure=1;const _=this;let T=!1,D=0,A=0,R=null,B=-1,x=null;const w=new xe,H=new xe;let $=null;const ot=new te(0);let U=0,G=e.width,J=e.height,nt=1,Z=null,Q=null;const rt=new xe(0,0,G,J),ht=new xe(0,0,G,J);let yt=!1;const L=new Eo;let O=!1,K=!1,it=null;const at=new we,wt=new Pt,gt=new P,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ht(){return R===null?nt:1}let z=n;function ve(E,F){for(let W=0;W<E.length;W++){const Y=E[W],q=e.getContext(Y,F);if(q!==null)return q}return null}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_o}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",xt,!1),z===null){const F=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&F.shift(),z=ve(F,E),z===null)throw ve(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Nt,Ft,Rt,Xt,Dt,S,M,k,ct,lt,dt,It,St,Tt,Ot,Yt,N,tt,j,ut,mt,X,Et,Vt;function ae(){Nt=new zf(z),Ft=new Df(z,Nt,t),Nt.init(Ft),X=new Em(z,Nt,Ft),Rt=new ym(z,Nt,Ft),Xt=new Gf(z),Dt=new am,S=new Sm(z,Nt,Rt,Dt,Ft,X,Xt),M=new If(_),k=new Ff(_),ct=new $h(z,Ft),Et=new Lf(z,Nt,ct,Ft),lt=new Bf(z,ct,Xt,Et),dt=new Xf(z,lt,ct,Xt),j=new Wf(z,Ft,S),Yt=new Uf(Dt),It=new om(_,M,k,Nt,Ft,Et,Yt),St=new Am(_,Dt),Tt=new cm,Ot=new mm(Nt,Ft),tt=new Cf(_,M,k,Rt,dt,p,l),N=new Mm(_,dt,Ft),Vt=new Rm(z,Xt,Ft,Rt),ut=new Pf(z,Nt,Xt,Ft),mt=new kf(z,Nt,Xt,Ft),Xt.programs=It.programs,_.capabilities=Ft,_.extensions=Nt,_.properties=Dt,_.renderLists=Tt,_.shadowMap=N,_.state=Rt,_.info=Xt}ae();const qt=new Tm(_,z);this.xr=qt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=Nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(E){E!==void 0&&(nt=E,this.setSize(G,J,!1))},this.getSize=function(E){return E.set(G,J)},this.setSize=function(E,F,W=!0){if(qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,J=F,e.width=Math.floor(E*nt),e.height=Math.floor(F*nt),W===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(G*nt,J*nt).floor()},this.setDrawingBufferSize=function(E,F,W){G=E,J=F,nt=W,e.width=Math.floor(E*W),e.height=Math.floor(F*W),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(rt)},this.setViewport=function(E,F,W,Y){E.isVector4?rt.set(E.x,E.y,E.z,E.w):rt.set(E,F,W,Y),Rt.viewport(w.copy(rt).multiplyScalar(nt).floor())},this.getScissor=function(E){return E.copy(ht)},this.setScissor=function(E,F,W,Y){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,F,W,Y),Rt.scissor(H.copy(ht).multiplyScalar(nt).floor())},this.getScissorTest=function(){return yt},this.setScissorTest=function(E){Rt.setScissorTest(yt=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(E=!0,F=!0,W=!0){let Y=0;if(E){let q=!1;if(R!==null){const Ct=R.texture.format;q=Ct===Dl||Ct===Pl||Ct===Ll}if(q){const Ct=R.texture.type,Bt=Ct===Wn||Ct===kn||Ct===xo||Ct===ri||Ct===Rl||Ct===Cl,Wt=tt.getClearColor(),$t=tt.getClearAlpha(),Qt=Wt.r,jt=Wt.g,Jt=Wt.b;Bt?(m[0]=Qt,m[1]=jt,m[2]=Jt,m[3]=$t,z.clearBufferuiv(z.COLOR,0,m)):(g[0]=Qt,g[1]=jt,g[2]=Jt,g[3]=$t,z.clearBufferiv(z.COLOR,0,g))}else Y|=z.COLOR_BUFFER_BIT}F&&(Y|=z.DEPTH_BUFFER_BIT),W&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Tt.dispose(),Ot.dispose(),Dt.dispose(),M.dispose(),k.dispose(),dt.dispose(),Et.dispose(),Vt.dispose(),It.dispose(),qt.dispose(),qt.removeEventListener("sessionstart",_t),qt.removeEventListener("sessionend",st),it&&(it.dispose(),it=null),Lt.stop()};function pt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=Xt.autoReset,F=N.enabled,W=N.autoUpdate,Y=N.needsUpdate,q=N.type;ae(),Xt.autoReset=E,N.enabled=F,N.autoUpdate=W,N.needsUpdate=Y,N.type=q}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Mt(E){const F=E.target;F.removeEventListener("dispose",Mt),b(F)}function b(E){C(E),Dt.remove(E)}function C(E){const F=Dt.get(E).programs;F!==void 0&&(F.forEach(function(W){It.releaseProgram(W)}),E.isShaderMaterial&&It.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,W,Y,q,Ct){F===null&&(F=bt);const Bt=q.isMesh&&q.matrixWorld.determinant()<0,Wt=Hi(E,F,W,Y,q);Rt.setMaterial(Y,Bt);let $t=W.index,Qt=1;if(Y.wireframe===!0){if($t=lt.getWireframeAttribute(W),$t===void 0)return;Qt=2}const jt=W.drawRange,Jt=W.attributes.position;let be=jt.start*Qt,Ke=(jt.start+jt.count)*Qt;Ct!==null&&(be=Math.max(be,Ct.start*Qt),Ke=Math.min(Ke,(Ct.start+Ct.count)*Qt)),$t!==null?(be=Math.max(be,0),Ke=Math.min(Ke,$t.count)):Jt!=null&&(be=Math.max(be,0),Ke=Math.min(Ke,Jt.count));const Le=Ke-be;if(Le<0||Le===1/0)return;Et.setup(q,Y,Wt,W,$t);let yn,Me=ut;if($t!==null&&(yn=ct.get($t),Me=mt,Me.setIndex(yn)),q.isMesh)Y.wireframe===!0?(Rt.setLineWidth(Y.wireframeLinewidth*Ht()),Me.setMode(z.LINES)):Me.setMode(z.TRIANGLES);else if(q.isLine){let ee=Y.linewidth;ee===void 0&&(ee=1),Rt.setLineWidth(ee*Ht()),q.isLineSegments?Me.setMode(z.LINES):q.isLineLoop?Me.setMode(z.LINE_LOOP):Me.setMode(z.LINE_STRIP)}else q.isPoints?Me.setMode(z.POINTS):q.isSprite&&Me.setMode(z.TRIANGLES);if(q.isBatchedMesh)Me.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Me.renderInstances(be,Le,q.count);else if(W.isInstancedBufferGeometry){const ee=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,fr=Math.min(W.instanceCount,ee);Me.renderInstances(be,Le,fr)}else Me.render(be,Le)};function V(E,F,W){E.transparent===!0&&E.side===an&&E.forceSinglePass===!1?(E.side=We,E.needsUpdate=!0,_e(E,F,W),E.side=qn,E.needsUpdate=!0,_e(E,F,W),E.side=an):_e(E,F,W)}this.compile=function(E,F,W=null){W===null&&(W=E),f=Ot.get(W),f.init(),y.push(f),W.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),E!==W&&E.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights(_._useLegacyLights);const Y=new Set;return E.traverse(function(q){const Ct=q.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){const Wt=Ct[Bt];V(Wt,W,q),Y.add(Wt)}else V(Ct,W,q),Y.add(Ct)}),y.pop(),f=null,Y},this.compileAsync=function(E,F,W=null){const Y=this.compile(E,F,W);return new Promise(q=>{function Ct(){if(Y.forEach(function(Bt){Dt.get(Bt).currentProgram.isReady()&&Y.delete(Bt)}),Y.size===0){q(E);return}setTimeout(Ct,10)}Nt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let et=null;function ft(E){et&&et(E)}function _t(){Lt.stop()}function st(){Lt.start()}const Lt=new Yl;Lt.setAnimationLoop(ft),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(E){et=E,qt.setAnimationLoop(E),E===null?Lt.stop():Lt.start()},qt.addEventListener("sessionstart",_t),qt.addEventListener("sessionend",st),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),qt.enabled===!0&&qt.isPresenting===!0&&(qt.cameraAutoUpdate===!0&&qt.updateCamera(F),F=qt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,F,R),f=Ot.get(E,y.length),f.init(),y.push(f),at.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),L.setFromProjectionMatrix(at),K=this.localClippingEnabled,O=Yt.init(this.clippingPlanes,K),v=Tt.get(E,d.length),v.init(),d.push(v),Ut(E,F,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(Z,Q),this.info.render.frame++,O===!0&&Yt.beginShadows();const W=f.state.shadowsArray;if(N.render(W,E,F),O===!0&&Yt.endShadows(),this.info.autoReset===!0&&this.info.reset(),tt.render(v,E),f.setupLights(_._useLegacyLights),F.isArrayCamera){const Y=F.cameras;for(let q=0,Ct=Y.length;q<Ct;q++){const Bt=Y[q];Kt(v,E,Bt,Bt.viewport)}}else Kt(v,E,F);R!==null&&(S.updateMultisampleRenderTarget(R),S.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,F),Et.resetDefaultState(),B=-1,x=null,y.pop(),y.length>0?f=y[y.length-1]:f=null,d.pop(),d.length>0?v=d[d.length-1]:v=null};function Ut(E,F,W,Y){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||L.intersectsSprite(E)){Y&&gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(at);const Bt=dt.update(E),Wt=E.material;Wt.visible&&v.push(E,Bt,Wt,W,gt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||L.intersectsObject(E))){const Bt=dt.update(E),Wt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),gt.copy(E.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),gt.copy(Bt.boundingSphere.center)),gt.applyMatrix4(E.matrixWorld).applyMatrix4(at)),Array.isArray(Wt)){const $t=Bt.groups;for(let Qt=0,jt=$t.length;Qt<jt;Qt++){const Jt=$t[Qt],be=Wt[Jt.materialIndex];be&&be.visible&&v.push(E,Bt,be,W,gt.z,Jt)}}else Wt.visible&&v.push(E,Bt,Wt,W,gt.z,null)}}const Ct=E.children;for(let Bt=0,Wt=Ct.length;Bt<Wt;Bt++)Ut(Ct[Bt],F,W,Y)}function Kt(E,F,W,Y){const q=E.opaque,Ct=E.transmissive,Bt=E.transparent;f.setupLightsView(W),O===!0&&Yt.setGlobalState(_.clippingPlanes,W),Ct.length>0&&le(q,Ct,F,W),Y&&Rt.viewport(w.copy(Y)),q.length>0&&de(q,F,W),Ct.length>0&&de(Ct,F,W),Bt.length>0&&de(Bt,F,W),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function le(E,F,W,Y){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;const Ct=Ft.isWebGL2;it===null&&(it=new li(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")?es:Wn,minFilter:Ui,samples:Ct?4:0})),_.getDrawingBufferSize(wt),Ct?it.setSize(wt.x,wt.y):it.setSize(lo(wt.x),lo(wt.y));const Bt=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(ot),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();const Wt=_.toneMapping;_.toneMapping=Vn,de(E,W,Y),S.updateMultisampleRenderTarget(it),S.updateRenderTargetMipmap(it);let $t=!1;for(let Qt=0,jt=F.length;Qt<jt;Qt++){const Jt=F[Qt],be=Jt.object,Ke=Jt.geometry,Le=Jt.material,yn=Jt.group;if(Le.side===an&&be.layers.test(Y.layers)){const Me=Le.side;Le.side=We,Le.needsUpdate=!0,fe(be,W,Y,Ke,Le,yn),Le.side=Me,Le.needsUpdate=!0,$t=!0}}$t===!0&&(S.updateMultisampleRenderTarget(it),S.updateRenderTargetMipmap(it)),_.setRenderTarget(Bt),_.setClearColor(ot,U),_.toneMapping=Wt}function de(E,F,W){const Y=F.isScene===!0?F.overrideMaterial:null;for(let q=0,Ct=E.length;q<Ct;q++){const Bt=E[q],Wt=Bt.object,$t=Bt.geometry,Qt=Y===null?Bt.material:Y,jt=Bt.group;Wt.layers.test(W.layers)&&fe(Wt,F,W,$t,Qt,jt)}}function fe(E,F,W,Y,q,Ct){E.onBeforeRender(_,F,W,Y,q,Ct),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(_,F,W,Y,E,Ct),q.transparent===!0&&q.side===an&&q.forceSinglePass===!1?(q.side=We,q.needsUpdate=!0,_.renderBufferDirect(W,F,Y,q,E,Ct),q.side=qn,q.needsUpdate=!0,_.renderBufferDirect(W,F,Y,q,E,Ct),q.side=an):_.renderBufferDirect(W,F,Y,q,E,Ct),E.onAfterRender(_,F,W,Y,q,Ct)}function _e(E,F,W){F.isScene!==!0&&(F=bt);const Y=Dt.get(E),q=f.state.lights,Ct=f.state.shadowsArray,Bt=q.state.version,Wt=It.getParameters(E,q.state,Ct,F,W),$t=It.getProgramCacheKey(Wt);let Qt=Y.programs;Y.environment=E.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(E.isMeshStandardMaterial?k:M).get(E.envMap||Y.environment),Qt===void 0&&(E.addEventListener("dispose",Mt),Qt=new Map,Y.programs=Qt);let jt=Qt.get($t);if(jt!==void 0){if(Y.currentProgram===jt&&Y.lightsStateVersion===Bt)return Un(E,Wt),jt}else Wt.uniforms=It.getUniforms(E),E.onBuild(W,Wt,_),E.onBeforeCompile(Wt,_),jt=It.acquireProgram(Wt,$t),Qt.set($t,jt),Y.uniforms=Wt.uniforms;const Jt=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Jt.clippingPlanes=Yt.uniform),Un(E,Wt),Y.needsLights=dr(E),Y.lightsStateVersion=Bt,Y.needsLights&&(Jt.ambientLightColor.value=q.state.ambient,Jt.lightProbe.value=q.state.probe,Jt.directionalLights.value=q.state.directional,Jt.directionalLightShadows.value=q.state.directionalShadow,Jt.spotLights.value=q.state.spot,Jt.spotLightShadows.value=q.state.spotShadow,Jt.rectAreaLights.value=q.state.rectArea,Jt.ltc_1.value=q.state.rectAreaLTC1,Jt.ltc_2.value=q.state.rectAreaLTC2,Jt.pointLights.value=q.state.point,Jt.pointLightShadows.value=q.state.pointShadow,Jt.hemisphereLights.value=q.state.hemi,Jt.directionalShadowMap.value=q.state.directionalShadowMap,Jt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Jt.spotShadowMap.value=q.state.spotShadowMap,Jt.spotLightMatrix.value=q.state.spotLightMatrix,Jt.spotLightMap.value=q.state.spotLightMap,Jt.pointShadowMap.value=q.state.pointShadowMap,Jt.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.currentProgram=jt,Y.uniformsList=null,jt}function Mn(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=zs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Un(E,F){const W=Dt.get(E);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Hi(E,F,W,Y,q){F.isScene!==!0&&(F=bt),S.resetTextureUnits();const Ct=F.fog,Bt=Y.isMeshStandardMaterial?F.environment:null,Wt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Dn,$t=(Y.isMeshStandardMaterial?k:M).get(Y.envMap||Bt),Qt=Y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,jt=!!W.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Jt=!!W.morphAttributes.position,be=!!W.morphAttributes.normal,Ke=!!W.morphAttributes.color;let Le=Vn;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Le=_.toneMapping);const yn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=yn!==void 0?yn.length:0,ee=Dt.get(Y),fr=f.state.lights;if(O===!0&&(K===!0||E!==x)){const tn=E===x&&Y.id===B;Yt.setState(Y,E,tn)}let ye=!1;Y.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==fr.state.version||ee.outputColorSpace!==Wt||q.isBatchedMesh&&ee.batching===!1||!q.isBatchedMesh&&ee.batching===!0||q.isInstancedMesh&&ee.instancing===!1||!q.isInstancedMesh&&ee.instancing===!0||q.isSkinnedMesh&&ee.skinning===!1||!q.isSkinnedMesh&&ee.skinning===!0||q.isInstancedMesh&&ee.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ee.instancingColor===!1&&q.instanceColor!==null||ee.envMap!==$t||Y.fog===!0&&ee.fog!==Ct||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Yt.numPlanes||ee.numIntersection!==Yt.numIntersection)||ee.vertexAlphas!==Qt||ee.vertexTangents!==jt||ee.morphTargets!==Jt||ee.morphNormals!==be||ee.morphColors!==Ke||ee.toneMapping!==Le||Ft.isWebGL2===!0&&ee.morphTargetsCount!==Me)&&(ye=!0):(ye=!0,ee.__version=Y.version);let Yn=ee.currentProgram;ye===!0&&(Yn=_e(Y,F,q));let Bo=!1,Vi=!1,pr=!1;const Ie=Yn.getUniforms(),$n=ee.uniforms;if(Rt.useProgram(Yn.program)&&(Bo=!0,Vi=!0,pr=!0),Y.id!==B&&(B=Y.id,Vi=!0),Bo||x!==E){Ie.setValue(z,"projectionMatrix",E.projectionMatrix),Ie.setValue(z,"viewMatrix",E.matrixWorldInverse);const tn=Ie.map.cameraPosition;tn!==void 0&&tn.setValue(z,gt.setFromMatrixPosition(E.matrixWorld)),Ft.logarithmicDepthBuffer&&Ie.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ie.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Vi=!0,pr=!0)}if(q.isSkinnedMesh){Ie.setOptional(z,q,"bindMatrix"),Ie.setOptional(z,q,"bindMatrixInverse");const tn=q.skeleton;tn&&(Ft.floatVertexTextures?(tn.boneTexture===null&&tn.computeBoneTexture(),Ie.setValue(z,"boneTexture",tn.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Ie.setOptional(z,q,"batchingTexture"),Ie.setValue(z,"batchingTexture",q._matricesTexture,S));const mr=W.morphAttributes;if((mr.position!==void 0||mr.normal!==void 0||mr.color!==void 0&&Ft.isWebGL2===!0)&&j.update(q,W,Yn),(Vi||ee.receiveShadow!==q.receiveShadow)&&(ee.receiveShadow=q.receiveShadow,Ie.setValue(z,"receiveShadow",q.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&($n.envMap.value=$t,$n.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),Vi&&(Ie.setValue(z,"toneMappingExposure",_.toneMappingExposure),ee.needsLights&&cs($n,pr),Ct&&Y.fog===!0&&St.refreshFogUniforms($n,Ct),St.refreshMaterialUniforms($n,Y,nt,J,it),zs.upload(z,Mn(ee),$n,S)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(zs.upload(z,Mn(ee),$n,S),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ie.setValue(z,"center",q.center),Ie.setValue(z,"modelViewMatrix",q.modelViewMatrix),Ie.setValue(z,"normalMatrix",q.normalMatrix),Ie.setValue(z,"modelMatrix",q.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const tn=Y.uniformsGroups;for(let gr=0,wc=tn.length;gr<wc;gr++)if(Ft.isWebGL2){const ko=tn[gr];Vt.update(ko,Yn),Vt.bind(ko,Yn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yn}function cs(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function dr(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,F,W){Dt.get(E.texture).__webglTexture=F,Dt.get(E.depthTexture).__webglTexture=W;const Y=Dt.get(E);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=W===void 0,Y.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,F){const W=Dt.get(E);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,W=0){R=E,D=F,A=W;let Y=!0,q=null,Ct=!1,Bt=!1;if(E){const $t=Dt.get(E);$t.__useDefaultFramebuffer!==void 0?(Rt.bindFramebuffer(z.FRAMEBUFFER,null),Y=!1):$t.__webglFramebuffer===void 0?S.setupRenderTarget(E):$t.__hasExternalTextures&&S.rebindTextures(E,Dt.get(E.texture).__webglTexture,Dt.get(E.depthTexture).__webglTexture);const Qt=E.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Bt=!0);const jt=Dt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(jt[F])?q=jt[F][W]:q=jt[F],Ct=!0):Ft.isWebGL2&&E.samples>0&&S.useMultisampledRTT(E)===!1?q=Dt.get(E).__webglMultisampledFramebuffer:Array.isArray(jt)?q=jt[W]:q=jt,w.copy(E.viewport),H.copy(E.scissor),$=E.scissorTest}else w.copy(rt).multiplyScalar(nt).floor(),H.copy(ht).multiplyScalar(nt).floor(),$=yt;if(Rt.bindFramebuffer(z.FRAMEBUFFER,q)&&Ft.drawBuffers&&Y&&Rt.drawBuffers(E,q),Rt.viewport(w),Rt.scissor(H),Rt.setScissorTest($),Ct){const $t=Dt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,$t.__webglTexture,W)}else if(Bt){const $t=Dt.get(E.texture),Qt=F||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,$t.__webglTexture,W||0,Qt)}B=-1},this.readRenderTargetPixels=function(E,F,W,Y,q,Ct,Bt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt){Rt.bindFramebuffer(z.FRAMEBUFFER,Wt);try{const $t=E.texture,Qt=$t.format,jt=$t.type;if(Qt!==pn&&X.convert(Qt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Jt=jt===es&&(Nt.has("EXT_color_buffer_half_float")||Ft.isWebGL2&&Nt.has("EXT_color_buffer_float"));if(jt!==Wn&&X.convert(jt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(jt===Gn&&(Ft.isWebGL2||Nt.has("OES_texture_float")||Nt.has("WEBGL_color_buffer_float")))&&!Jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-Y&&W>=0&&W<=E.height-q&&z.readPixels(F,W,Y,q,X.convert(Qt),X.convert(jt),Ct)}finally{const $t=R!==null?Dt.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(z.FRAMEBUFFER,$t)}}},this.copyFramebufferToTexture=function(E,F,W=0){const Y=Math.pow(2,-W),q=Math.floor(F.image.width*Y),Ct=Math.floor(F.image.height*Y);S.setTexture2D(F,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,E.x,E.y,q,Ct),Rt.unbindTexture()},this.copyTextureToTexture=function(E,F,W,Y=0){const q=F.image.width,Ct=F.image.height,Bt=X.convert(W.format),Wt=X.convert(W.type);S.setTexture2D(W,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment),F.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Y,E.x,E.y,q,Ct,Bt,Wt,F.image.data):F.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Y,E.x,E.y,F.mipmaps[0].width,F.mipmaps[0].height,Bt,F.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,Y,E.x,E.y,Bt,Wt,F.image),Y===0&&W.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),Rt.unbindTexture()},this.copyTextureToTexture3D=function(E,F,W,Y,q=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ct=E.max.x-E.min.x+1,Bt=E.max.y-E.min.y+1,Wt=E.max.z-E.min.z+1,$t=X.convert(Y.format),Qt=X.convert(Y.type);let jt;if(Y.isData3DTexture)S.setTexture3D(Y,0),jt=z.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)S.setTexture2DArray(Y,0),jt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);const Jt=z.getParameter(z.UNPACK_ROW_LENGTH),be=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Ke=z.getParameter(z.UNPACK_SKIP_PIXELS),Le=z.getParameter(z.UNPACK_SKIP_ROWS),yn=z.getParameter(z.UNPACK_SKIP_IMAGES),Me=W.isCompressedTexture?W.mipmaps[q]:W.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,Me.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,E.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,E.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,E.min.z),W.isDataTexture||W.isData3DTexture?z.texSubImage3D(jt,q,F.x,F.y,F.z,Ct,Bt,Wt,$t,Qt,Me.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(jt,q,F.x,F.y,F.z,Ct,Bt,Wt,$t,Me.data)):z.texSubImage3D(jt,q,F.x,F.y,F.z,Ct,Bt,Wt,$t,Qt,Me),z.pixelStorei(z.UNPACK_ROW_LENGTH,Jt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,be),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ke),z.pixelStorei(z.UNPACK_SKIP_ROWS,Le),z.pixelStorei(z.UNPACK_SKIP_IMAGES,yn),q===0&&Y.generateMipmaps&&z.generateMipmap(jt),Rt.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?S.setTextureCube(E,0):E.isData3DTexture?S.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?S.setTexture2DArray(E,0):S.setTexture2D(E,0),Rt.unbindTexture()},this.resetState=function(){D=0,A=0,R=null,Rt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Mo?"display-p3":"srgb",e.unpackColorSpace=ue.workingColorSpace===nr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ee?ai:Il}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ai?Ee:Dn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class Cm extends ec{}Cm.prototype.isWebGL1Renderer=!0;class or{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new te(t),this.near=e,this.far=n}clone(){return new or(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bo extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class nc extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const al=new we,ho=new yo,Ds=new ir,Us=new P;class Lm extends Te{constructor(t=new qe,e=new nc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(s),Ds.radius+=r,t.ray.intersectsSphere(Ds)===!1)return;al.copy(s).invert(),ho.copy(t.ray).applyMatrix4(al);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=p,v=m;g<v;g++){const f=c.getX(g);Us.fromBufferAttribute(u,f),ll(Us,f,l,s,t,e,this)}}else{const p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=p,v=m;g<v;g++)Us.fromBufferAttribute(u,g),ll(Us,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ll(i,t,e,n,s,r,a){const o=ho.distanceSqToPoint(i);if(o<e){const l=new P;ho.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}class To extends Xe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],p=n[s+1]-h,m=(a-h)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Pt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,s=[],r=[],a=[],o=new P,l=new we;for(let m=0;m<=t;m++){const g=m/t;s[m]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ue(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ue(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ao extends xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){const n=e||new Pt,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*h-m*u+this.aX,c=p*u+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pm extends Ao{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ro(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,m*=h,s(a,o,p,m)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Is=new P,$r=new Ro,Kr=new Ro,jr=new Ro;class Dm extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Is.subVectors(s[0],s[1]).add(s[0]),c=Is);const u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Is.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Is),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),m),v=Math.pow(u.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(h),m);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),$r.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,v,f),Kr.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,v,f),jr.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,v,f)}else this.curveType==="catmullrom"&&($r.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Kr.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),jr.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set($r.calc(l),Kr.calc(l),jr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Um(i,t){const e=1-i;return e*e*t}function Im(i,t){return 2*(1-i)*i*t}function Nm(i,t){return i*i*t}function Qi(i,t,e,n){return Um(i,t)+Im(i,e)+Nm(i,n)}function Om(i,t){const e=1-i;return e*e*e*t}function Fm(i,t){const e=1-i;return 3*e*e*i*t}function zm(i,t){return 3*(1-i)*i*i*t}function Bm(i,t){return i*i*i*t}function ts(i,t,e,n,s){return Om(i,t)+Fm(i,e)+zm(i,n)+Bm(i,s)}class ic extends xn{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ts(t,s.x,r.x,a.x,o.x),ts(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class km extends xn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ts(t,s.x,r.x,a.x,o.x),ts(t,s.y,r.y,a.y,o.y),ts(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sc extends xn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gm extends xn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rc extends xn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qi(t,s.x,r.x,a.x),Qi(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hm extends xn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qi(t,s.x,r.x,a.x),Qi(t,s.y,r.y,a.y),Qi(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oc extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(cl(o,l.x,c.x,h.x,u.x),cl(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}}var hl=Object.freeze({__proto__:null,ArcCurve:Pm,CatmullRomCurve3:Dm,CubicBezierCurve:ic,CubicBezierCurve3:km,EllipseCurve:Ao,LineCurve:sc,LineCurve3:Gm,QuadraticBezierCurve:rc,QuadraticBezierCurve3:Hm,SplineCurve:oc});class Vm extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new hl[s.type]().fromJSON(s))}return this}}class Wm extends Vm{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new sc(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new rc(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new ic(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s),new Pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new oc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Ao(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Co extends qe{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ue(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,p=new Pt,m=new P,g=new P,v=new P;let f=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:f=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,m.x=d*1,m.y=-f,m.z=d*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:f=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,m.x=d*1,m.y=-f,m.z=d*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(g)}for(let y=0;y<=e;y++){const _=n+y*h*s,T=Math.sin(_),D=Math.cos(_);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*T,u.y=t[A].y,u.z=t[A].x*D,a.push(u.x,u.y,u.z),p.x=y/e,p.y=A/(t.length-1),o.push(p.x,p.y);const R=l[3*A+0]*T,B=l[3*A+1],x=l[3*A+0]*D;c.push(R,B,x)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const T=_+y*t.length,D=T,A=T+t.length,R=T+t.length+1,B=T+1;r.push(D,A,B),r.push(R,B,A)}this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("uv",new ge(o,2)),this.setAttribute("normal",new ge(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.points,t.segments,t.phiStart,t.phiLength)}}class Cn extends Co{constructor(t=1,e=1,n=4,s=8){const r=new Wm;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Cn(t.radius,t.length,t.capSegments,t.radialSegments)}}class is extends qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new P,h=new Pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Se extends qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],p=[],m=[];let g=0;const v=[],f=n/2;let d=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(p,3)),this.setAttribute("uv",new ge(m,2));function y(){const T=new P,D=new P;let A=0;const R=(e-t)/n;for(let B=0;B<=r;B++){const x=[],w=B/r,H=w*(e-t)+t;for(let $=0;$<=s;$++){const ot=$/s,U=ot*l+o,G=Math.sin(U),J=Math.cos(U);D.x=H*G,D.y=-w*n+f,D.z=H*J,u.push(D.x,D.y,D.z),T.set(G,R,J).normalize(),p.push(T.x,T.y,T.z),m.push(ot,1-w),x.push(g++)}v.push(x)}for(let B=0;B<s;B++)for(let x=0;x<r;x++){const w=v[x][B],H=v[x+1][B],$=v[x+1][B+1],ot=v[x][B+1];h.push(w,H,ot),h.push(H,$,ot),A+=6}c.addGroup(d,A,0),d+=A}function _(T){const D=g,A=new Pt,R=new P;let B=0;const x=T===!0?t:e,w=T===!0?1:-1;for(let $=1;$<=s;$++)u.push(0,f*w,0),p.push(0,w,0),m.push(.5,.5),g++;const H=g;for(let $=0;$<=s;$++){const U=$/s*l+o,G=Math.cos(U),J=Math.sin(U);R.x=x*J,R.y=f*w,R.z=x*G,u.push(R.x,R.y,R.z),p.push(0,w,0),A.x=G*.5+.5,A.y=J*.5*w+.5,m.push(A.x,A.y),g++}for(let $=0;$<s;$++){const ot=D+$,U=H+$;T===!0?h.push(U,U+1,ot):h.push(U+1,U,ot),B+=3}c.addGroup(d,B,T===!0?1:2),d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ss extends Se{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ss(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ar extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new P,T=new P,D=new P;for(let A=0;A<e.length;A+=3)m(e[A+0],_),m(e[A+1],T),m(e[A+2],D),l(_,T,D,y)}function l(y,_,T,D){const A=D+1,R=[];for(let B=0;B<=A;B++){R[B]=[];const x=y.clone().lerp(T,B/A),w=_.clone().lerp(T,B/A),H=A-B;for(let $=0;$<=H;$++)$===0&&B===A?R[B][$]=x:R[B][$]=x.clone().lerp(w,$/H)}for(let B=0;B<A;B++)for(let x=0;x<2*(A-B)-1;x++){const w=Math.floor(x/2);x%2===0?(p(R[B][w+1]),p(R[B+1][w]),p(R[B][w])):(p(R[B][w+1]),p(R[B+1][w+1]),p(R[B+1][w]))}}function c(y){const _=new P;for(let T=0;T<r.length;T+=3)_.x=r[T+0],_.y=r[T+1],_.z=r[T+2],_.normalize().multiplyScalar(y),r[T+0]=_.x,r[T+1]=_.y,r[T+2]=_.z}function h(){const y=new P;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const T=f(y)/2/Math.PI+.5,D=d(y)/Math.PI+.5;a.push(T,1-D)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const _=a[y+0],T=a[y+2],D=a[y+4],A=Math.max(_,T,D),R=Math.min(_,T,D);A>.9&&R<.1&&(_<.2&&(a[y+0]+=1),T<.2&&(a[y+2]+=1),D<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function m(y,_){const T=y*3;_.x=t[T+0],_.y=t[T+1],_.z=t[T+2]}function g(){const y=new P,_=new P,T=new P,D=new P,A=new Pt,R=new Pt,B=new Pt;for(let x=0,w=0;x<r.length;x+=9,w+=6){y.set(r[x+0],r[x+1],r[x+2]),_.set(r[x+3],r[x+4],r[x+5]),T.set(r[x+6],r[x+7],r[x+8]),A.set(a[w+0],a[w+1]),R.set(a[w+2],a[w+3]),B.set(a[w+4],a[w+5]),D.copy(y).add(_).add(T).divideScalar(3);const H=f(D);v(A,w+0,y,H),v(R,w+2,_,H),v(B,w+4,T,H)}}function v(y,_,T,D){D<0&&y.x===1&&(a[_]=y.x-1),T.x===0&&T.z===0&&(a[_]=D/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ar(t.vertices,t.indices,t.radius,t.details)}}class Js extends ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Js(t.radius,t.detail)}}class Lo extends ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lo(t.radius,t.detail)}}class De extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new P,p=new P,m=[],g=[],v=[],f=[];for(let d=0;d<=n;d++){const y=[],_=d/n;let T=0;d===0&&a===0?T=.5/e:d===n&&l===Math.PI&&(T=-.5/e);for(let D=0;D<=e;D++){const A=D/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),f.push(A+T,1-_),y.push(c++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){const _=h[d][y+1],T=h[d][y],D=h[d+1][y],A=h[d+1][y+1];(d!==0||a>0)&&m.push(_,T,A),(d!==n-1||l<Math.PI)&&m.push(T,D,A)}this.setIndex(m),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pn extends qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new P,u=new P,p=new P;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const v=g/s*r,f=m/n*Math.PI*2;u.x=(t+e*Math.cos(f))*Math.cos(v),u.y=(t+e*Math.cos(f))*Math.sin(v),u.z=e*Math.sin(f),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const v=(s+1)*m+g-1,f=(s+1)*(m-1)+g-1,d=(s+1)*(m-1)+g,y=(s+1)*m+g;a.push(v,f,y),a.push(f,d,y)}this.setIndex(a),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class re extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const ul={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Xm{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){const m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}}const qm=new Xm;class Po{constructor(t){this.manager=t!==void 0?t:qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Po.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ym extends Po{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=ul.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=ns("img");function l(){h(),ul.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class $m extends Po{constructor(t){super(t)}load(t,e,n,s){const r=new Xe,a=new Ym(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class lr extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class Do extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Jr=new we,dl=new P,fl=new P;class Uo{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(dl),fl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fl),e.updateMatrixWorld(),Jr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Km extends Uo{constructor(){super(new Fe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=js*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class jm extends lr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Km}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const pl=new we,Ki=new P,Zr=new P;class Jm extends Uo{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ki.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ki),Zr.copy(n.position),Zr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Zr),n.updateMatrixWorld(),s.makeTranslation(-Ki.x,-Ki.y,-Ki.z),pl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl)}}class Bs extends lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Zm extends Uo{constructor(){super(new $l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ac extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Zm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lc{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ml(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ml();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ml(){return(typeof performance>"u"?Date:performance).now()}class Qm{constructor(t,e,n=0,s=1/0){this.ray=new yo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new So,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return uo(t,this,n,e),n.sort(gl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)uo(t[s],this,n,e);return n.sort(gl),n}}function gl(i,t){return i.distance-t.distance}function uo(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)uo(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_o}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_o);const Gt=i=>document.getElementById(i);function Ge(i){const t=document.createElement("div");return t.innerHTML=i.trim(),t.firstElementChild}const ls=()=>Gt("app");function cr(i){i.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.add("show")))}function rs(i,t=600){return i.classList.remove("show"),new Promise(e=>setTimeout(()=>{i.classList.remove("on"),e()},t))}let vl=0;function ii(i){let t=document.querySelector(".toast");t||(t=Ge('<div class="toast"></div>'),document.body.appendChild(t)),t.textContent=i,t.classList.add("on"),clearTimeout(vl),vl=window.setTimeout(()=>t.classList.remove("on"),2600)}const _l=i=>new Promise(t=>setTimeout(t,i)),ji={char:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4" fill="#22e4ff"/><path d="M4 21c0-5 3.5-8 8-8s8 3 8 8z" fill="#2a8aff"/></svg>',inv:'<svg width="22" height="22" viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="14" rx="3" fill="#ffb02e"/><path d="M8 7V5a4 4 0 018 0v2" stroke="#fff" stroke-width="2" fill="none"/></svg>',col:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L2 9.4l7-.8z" fill="#ffd23a"/></svg>',mis:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff4a5a"/><circle cx="12" cy="12" r="6" fill="#fff"/><circle cx="12" cy="12" r="3" fill="#ff4a5a"/></svg>',evt:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M13 1L4 14h6l-1 9 10-14h-6z" fill="#ffe23a"/></svg>',fr:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="8" cy="8" r="3.5" fill="#22e4ff"/><circle cx="16.5" cy="9" r="3" fill="#8aff4a"/><path d="M1 20c0-4 3-6 7-6s7 2 7 6zM13 20c0-3 2-5 5-5s5 2 5 5z" fill="#2a8aff"/></svg>',set:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4 4l3 3M17 17l3 3M20 4l-3 3M7 17l-3 3" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',bell:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2a6 6 0 00-6 6v5l-2 3h16l-2-3V8a6 6 0 00-6-6z" fill="#ffb02e"/><circle cx="12" cy="20" r="2.4" fill="#ffb02e"/></svg>',coin:'<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:-3px"><circle cx="12" cy="12" r="10" fill="#b8740a"/><circle cx="12" cy="12" r="8.2" fill="#ffd23a"/><circle cx="12" cy="12" r="5.4" fill="none" stroke="#e29a10" stroke-width="1.6"/></svg>'},fo=["#22e4ff","#ffb02e","#ff4a8a","#8aff4a","#b08aff","#ff6a3a"],t0=(i,t)=>`<div class="pav" style="border-color:${fo[i%6]};background:linear-gradient(#10285a,#07102a);color:${fo[i%6]}">${t.slice(0,1).toUpperCase()}</div>`;class e0{constructor(){this.ctx=null,this.vol={master:.8,music:.5,sfx:.8},this.musicTimer=0,this.musicStep=0,this.musicNext=0,this.musicOn=!1,this.musicKind="none"}init(){if(this.ctx){this.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.musicG=e.createGain(),this.sfxG=e.createGain();const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.musicG.connect(this.master),this.sfxG.connect(this.master),this.master.connect(n),n.connect(e.destination);const s=e.sampleRate;this.noiseB=e.createBuffer(1,s,e.sampleRate);const r=this.noiseB.getChannelData(0);for(let a=0;a<s;a++)r[a]=Math.random()*2-1;this.applyVol()}resume(){try{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}catch{}}get ready(){return!!this.ctx&&this.ctx.state==="running"}setVol(t,e){this.vol[t]=e,this.applyVol()}applyVol(){this.ctx&&(this.master.gain.value=this.vol.master,this.musicG.gain.value=this.vol.music,this.sfxG.gain.value=this.vol.sfx)}osc(t,e,n,s,r,a,o,l){const c=this.ctx,h=c.createOscillator(),u=c.createGain();h.type=t,h.frequency.setValueAtTime(e,n),o&&h.frequency.exponentialRampToValueAtTime(o,n+s*.85);let p=h;if(l){const m=c.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(l,n),m.frequency.exponentialRampToValueAtTime(Math.max(180,l*.15),n+s),h.connect(m),p=m}p.connect(u),u.gain.setValueAtTime(1e-4,n),u.gain.linearRampToValueAtTime(r,n+.01),u.gain.exponentialRampToValueAtTime(8e-4,n+s),u.connect(a),h.start(n),h.stop(n+s+.05)}noise(t,e,n,s,r,a,o=.7){const l=this.ctx,c=l.createBufferSource(),h=l.createGain(),u=l.createBiquadFilter();c.buffer=this.noiseB,u.type=s,u.frequency.value=r,u.Q.value=o,c.connect(u),u.connect(h),h.gain.setValueAtTime(n,t),h.gain.exponentialRampToValueAtTime(8e-4,t+e),h.connect(a),c.start(t,Math.random()*.4),c.stop(t+e+.05)}now(){return this.ctx?this.ctx.currentTime:0}sting(){if(!this.ready)return;const t=this.ctx,e=t.currentTime+.05,n=this.sfxG;this.osc("sine",55,e,3.6,.5,n,48),this.osc("sine",110,e+.1,3.4,.25,n),[220,330,440,660,880].forEach((s,r)=>this.osc("triangle",s,e+.9+r*.07,2.6,.09,n)),this.noise(e+1.9,1.4,.12,"highpass",6e3,n),this.osc("sawtooth",880,e+1.9,.9,.05,n,1760,4e3)}click(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("square",880,t,.06,.07,this.sfxG,1200)}hover(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("sine",1400,t,.04,.03,this.sfxG)}confirm(){if(!this.ready)return;const t=this.ctx.currentTime;[0,4,7].forEach((e,n)=>this.osc("triangle",523*Math.pow(2,e/12),t+n*.07,.3,.12,this.sfxG))}deny(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("square",200,t,.18,.1,this.sfxG,120)}pickup(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("triangle",660,t,.12,.12,this.sfxG),this.osc("triangle",990,t+.07,.2,.12,this.sfxG)}hit(t){if(!this.ready)return;const e=this.ctx.currentTime;this.osc("square",t?1800:1100,e,.07,.09,this.sfxG),t&&this.osc("square",2400,e+.04,.09,.07,this.sfxG)}step(t){if(!this.ready)return;const e=this.ctx.currentTime;this.noise(e,.07,.07+t*.02,"lowpass",500+t*120,this.sfxG)}jump(){if(!this.ready)return;const t=this.ctx.currentTime;this.noise(t,.12,.1,"bandpass",600,this.sfxG)}land(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("sine",110,t,.18,.25,this.sfxG,50),this.noise(t,.1,.12,"lowpass",400,this.sfxG)}reload(t){if(!this.ready)return;const e=this.ctx.currentTime;t===0?(this.noise(e,.05,.2,"highpass",3e3,this.sfxG),this.osc("square",300,e,.05,.08,this.sfxG)):(this.noise(e,.04,.25,"highpass",2500,this.sfxG),this.osc("square",500,e,.06,.1,this.sfxG,250))}empty(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("square",700,t,.03,.08,this.sfxG)}shot(t){if(!this.ready)return;const e=this.ctx.currentTime,n=this.sfxG,s={rifle:[3200,120,.3,.22],smg:[4200,150,.2,.16],pistol:[2600,170,.24,.18],shotgun:[1800,80,.5,.35],sniper:[2400,70,.7,.55]},[r,a,o,l]=s[t]||s.rifle;this.noise(e,o,l,"lowpass",r,n),this.osc("sine",a*1.6,e,o*.7,l*1.2,n,a*.35),this.noise(e,.03,l*.6,"highpass",5e3,n)}explode(){if(!this.ready)return;const t=this.ctx.currentTime;this.noise(t,.9,.5,"lowpass",900,this.sfxG),this.osc("sine",90,t,.8,.6,this.sfxG,30)}playMusic(t){this.musicKind=t,this.ctx&&(clearInterval(this.musicTimer),this.musicOn=t!=="none",this.musicOn&&(this.musicStep=0,this.musicNext=this.ctx.currentTime+.1,this.musicTimer=window.setInterval(()=>this.schedule(),40)))}schedule(){if(!this.ctx||!this.musicOn||this.ctx.state!=="running")return;const t=this.ctx,e=this.musicG,n=this.musicKind==="victory"?112:88,s=60/n/4;for(;this.musicNext<t.currentTime+.25;){const r=this.musicStep,a=this.musicNext,o=Math.floor(r/16)%8,l=r%16,c=[45,41,48,43,45,41,52,47][o],h=u=>440*Math.pow(2,(u-69)/12);l===0&&([0,7,12,15].forEach(u=>this.osc("triangle",h(c+12+u),a,s*15,.05,e)),this.osc("sine",h(c),a,s*14,.2,e)),l%4===0&&this.osc("sine",120,a,.22,.2,e,40),(l===4||l===12)&&this.noise(a,.12,.06,"bandpass",1800,e),l%2===0&&o>=2&&this.osc("sawtooth",h(c+24+[0,3,7,10,12,10,7,3][l/2%8]),a,s*1.5,.04,e,0,2600),l%4===2&&this.noise(a,.04,.04,"highpass",8e3,e),this.musicStep++,this.musicNext+=s}}}const kt=new e0,n0=`<svg id="emb" viewBox="-70 -76 140 152"><defs>
<linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#9aa6b8"/><stop offset=".5" stop-color="#f4f8ff"/><stop offset=".7" stop-color="#7a8698"/><stop offset="1" stop-color="#dfe8f6"/></linearGradient>
<linearGradient id="sw" gradientUnits="userSpaceOnUse" x1="-90" y1="-90" x2="-40" y2="-40"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="0 0;190 190" dur="1.6s" begin="2.2s" fill="freeze"/></linearGradient>
<clipPath id="ec"><path id="ep" d="M0-70L58-8 38 6 0-34-38 6-58-8Z M-52 14L-30 24 0 56 30 24 52 14 0 72Z"/></clipPath></defs>
<g fill="url(#mg)"><path d="M0-70L60-6 40 8 0-32-40 8-60-6Z"/><path d="M-54 16L-30 28 0 62 30 28 54 16 0 74Z" opacity=".96"/><path d="M-18 6L0-10 18 6 0 22Z"/></g>
<g clip-path="url(#ec)"><rect x="-80" y="-80" width="160" height="160" fill="url(#sw)"/></g>
<path d="M0-70L60-6 40 8 0-32" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".8"/></svg>`;async function i0(){const i=Ge(`<div class="scr" id="intro">${n0}<div class="nm hd" id="inm">DUSKWAY</div></div>`);ls().appendChild(i),i.classList.add("on","show"),i.style.opacity="1";let t=!1;const e=()=>{t=!0};addEventListener("keydown",e),i.addEventListener("pointerdown",()=>{kt.init(),kt.resume()}),kt.init();const n=async s=>{const r=performance.now();for(;performance.now()-r<s&&!t;)await _l(40)};await n(900),Gt("emb").classList.add("on"),kt.sting(),await n(2300),Gt("inm").classList.add("on"),await n(2600),i.style.transition="opacity 1s",i.style.opacity="0",await _l(t?100:1100),removeEventListener("keydown",e),i.remove()}async function s0(i,t){const e=i.reduce((r,a)=>r+a.weight,0);let n=0;const s={};for(const r of i){t({pct:Math.round(n/e*100),label:r.label,group:r.group,statuses:s}),await new Promise(a=>requestAnimationFrame(()=>a(null)));try{const a=await r.run();s[r.group]=a==="offline"||s[r.group]==="offline"?"offline":"ok"}catch(a){console.error("load task failed",r.label,a),s[r.group]="error"}n+=r.weight}t({pct:100,label:"Ready",group:"battlefield",statuses:s})}async function r0(i){const t=Ge(`<div class="scr" id="load"><canvas id="lc"></canvas>
  <div class="logoFS hd"><span class="o a">Free</span><span class="o b" style="top:calc(100% - 1em)">Strike</span><span class="a">Free</span><span class="b">Strike</span><span class="tag">DROP IN. FIGHT HARD. OWN THE ZONE.</span></div>
  <div class="lbox"><div class="llab" id="llab">Starting</div><div class="lpct" id="lpct">0%</div><div class="lbar"><i id="lfill"></i></div>
  <div class="lst"><span id="s_assets"><b></b>Game assets</span><span id="s_server"><b></b>Servers</span><span id="s_battlefield"><b></b>Battlefield</span></div></div></div>`);ls().appendChild(t),cr(t);const e=Gt("lc"),n=e.getContext("2d");let s=0,r=0,a=!0,o=0;const l=()=>{s=e.width=innerWidth,r=e.height=innerHeight};l(),addEventListener("resize",l);const c=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),s:.3+Math.random()*.9,r:1+Math.random()*2.2}));function h(){if(!a)return;o+=.016;const p=n.createLinearGradient(0,0,0,r);p.addColorStop(0,"#050a1e"),p.addColorStop(.55,"#142a58"),p.addColorStop(.78,"#c8692a"),p.addColorStop(1,"#2a1208"),n.fillStyle=p,n.fillRect(0,0,s,r),n.save(),n.translate(s*.7,r*.32);for(let f=0;f<7;f++){n.rotate(o*.12+f*.9);const d=n.createRadialGradient(0,0,10,0,0,r*.5);d.addColorStop(0,"rgba(34,228,255,.0)"),d.addColorStop(.5,"rgba(34,228,255,.08)"),d.addColorStop(1,"rgba(34,228,255,0)"),n.fillStyle=d,n.beginPath(),n.ellipse(0,0,r*.55,r*.12,0,0,6.3),n.fill()}n.restore();const m=n.createRadialGradient(s*.25,r*.66,5,s*.25,r*.66,r*.38);m.addColorStop(0,"rgba(255,200,100,.95)"),m.addColorStop(.3,"rgba(255,140,50,.5)"),m.addColorStop(1,"rgba(255,100,40,0)"),n.fillStyle=m,n.fillRect(0,0,s,r);const g=(f,d,y,_,T)=>{n.fillStyle=y,n.beginPath(),n.moveTo(0,r);for(let D=0;D<=s;D+=12){const A=D/s;n.lineTo(D,r*f-Math.abs(Math.sin(A*T+_))*d-Math.sin(A*T*2.3+_*2)*d*.35)}n.lineTo(s,r),n.fill()};g(.7,r*.16,"#1a2a4a",.5,5),g(.78,r*.12,"#0e1a34",2,7),g(.86,r*.1,"#070e20",4,9),n.fillStyle="#050a18";for(let f=0;f<9;f++){const d=s*(.08+f*.105),y=r*(.05+f*37%7*.012);n.fillRect(d,r*.86-y,s*.04,y+r*.2),f%2&&(n.fillStyle="#22e4ff",n.fillRect(d+6,r*.86-y+6,6,3),n.fillStyle="#050a18")}c.forEach(f=>{f.y-=7e-4*f.s,f.x+=Math.sin(o+f.r)*2e-4,f.y<-.02&&(f.y=1.02,f.x=Math.random()),n.fillStyle=`rgba(255,${150+f.s*80|0},60,${.3+f.s*.5})`,n.beginPath(),n.arc(f.x*s,f.y*r,f.r,0,6.3),n.fill()});for(let f=0;f<4;f++){const d=((o*.012+f*.27)%1.2-.1)*s,y=r*(.2+f*.06)+Math.sin(o+f)*6;n.fillStyle=f%2?"#22e4ff":"#ffb02e",n.beginPath(),n.arc(d,y,14,Math.PI,0),n.fill(),n.strokeStyle="#fff8",n.lineWidth=1,n.beginPath(),n.moveTo(d-14,y),n.lineTo(d,y+24),n.lineTo(d+14,y),n.stroke(),n.fillStyle="#0a1430",n.fillRect(d-2,y+22,4,7)}const v=n.createRadialGradient(s/2,r/2,r*.3,s/2,r/2,r*.9);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(1,"rgba(0,0,0,.65)"),n.fillStyle=v,n.fillRect(0,0,s,r),requestAnimationFrame(h)}h();const u=(p,m)=>{const g=Gt("s_"+p);g&&(g.className=m)};u("assets",""),u("server",""),u("battlefield",""),await s0(i,p=>{Gt("lpct").textContent=p.pct+"%",Gt("lfill").style.width=p.pct+"%",Gt("llab").textContent=p.label.toUpperCase(),u(p.group,"warn");for(const m in p.statuses)m!==p.group&&u(m,p.statuses[m]==="ok"?"ok":p.statuses[m]==="offline"?"warn":"err")}),await new Promise(p=>setTimeout(p,450)),await rs(t,700),a=!1,t.remove()}const cc="fs_profiles_v1",Io="fs_current_v1",hc="fs_settings_v1";function No(i,t){try{const e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function Oo(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}const Xn=()=>new Date().toISOString().slice(0,10),Zs=i=>100+i*60,o0={gfx:"medium",master:.8,music:.5,sfx:.8,mouse:1,touch:1,layout:"right",lang:"English"},ie=Object.assign({},o0,No(hc,{}));function si(){Oo(hc,ie)}const ks=[{id:"kills10",title:"Destroy 10 targets",goal:10,reward:60},{id:"head3",title:"Land 3 headshots",goal:3,reward:80},{id:"loot3",title:"Collect 3 items",goal:3,reward:50},{id:"explore2",title:"Visit 2 training zones",goal:2,reward:70}];function uc(i,t,e){return{id:"FS-"+Array.from(crypto.getRandomValues(new Uint8Array(4))).map(s=>s.toString(16).padStart(2,"0")).join("").toUpperCase(),name:i,avatar:e,created:Date.now(),guest:t,level:1,xp:0,credits:500,kills:0,wins:0,matches:0,shots:0,hits:0,headshots:0,history:[],loadout:{outfit:0,helmet:0,back:0,gloves:0,boots:0,accent:0},unlocked:["outfit0","helmet0","back0","gloves0","boots0","accent0"],missions:{},missionDay:Xn(),claimedDay:"",claimedMissions:[],visited:[]}}let Oi=No(cc,[]),oe=null;function po(){Oo(cc,Oi)}function Gi(){(oe&&!oe.guest||oe&&oe.guest)&&po()}function a0(){const i=No(Io,"");return Oi.find(t=>t.id===i)||null}function hr(i){oe=i,Oo(Io,i.id),dc(),po()}function l0(){oe=null;try{localStorage.removeItem(Io)}catch{}}function dc(){oe&&oe.missionDay!==Xn()&&(oe.missionDay=Xn(),oe.missions={},oe.claimedMissions=[],oe.visited=[])}function c0(){const i=uc("Guest"+Math.floor(1e3+Math.random()*9e3),!0,Math.floor(Math.random()*6));return Oi.push(i),hr(i),i}async function fc(i,t){const e=new TextEncoder,n=await crypto.subtle.importKey("raw",e.encode(i),"PBKDF2",!1,["deriveBits"]),s=await crypto.subtle.deriveBits({name:"PBKDF2",salt:e.encode(t),iterations:12e4,hash:"SHA-256"},n,256);return Array.from(new Uint8Array(s)).map(r=>r.toString(16).padStart(2,"0")).join("")}async function h0(i,t,e){if(i=i.trim(),!/^[A-Za-z0-9_]{3,16}$/.test(i))return{ok:!1,err:"Username: 3-16 letters, numbers or _"};if(t.length<6)return{ok:!1,err:"Password needs at least 6 characters"};if(Oi.some(s=>s.name.toLowerCase()===i.toLowerCase()))return{ok:!1,err:"That username is already used on this device"};const n=uc(i,!1,e);return n.salt=Array.from(crypto.getRandomValues(new Uint8Array(12))).map(s=>s.toString(16).padStart(2,"0")).join(""),n.pwHash=await fc(t,n.salt),Oi.push(n),hr(n),{ok:!0,p:n}}async function u0(i,t){const e=Oi.find(n=>!n.guest&&n.name.toLowerCase()===i.trim().toLowerCase());return!e||!e.salt||!e.pwHash?{ok:!1,err:"No account with that username on this device"}:await fc(t,e.salt)!==e.pwHash?{ok:!1,err:"Wrong password"}:(hr(e),{ok:!0,p:e})}function Fo(i){if(!oe)return 0;oe.xp+=i;let t=0;for(;oe.xp>=Zs(oe.level);)oe.xp-=Zs(oe.level),oe.level++,oe.credits+=100,t++;return Gi(),t}function Ns(i,t=1){oe&&(dc(),oe.missions[i]=(oe.missions[i]||0)+t,Gi())}function d0(i){if(!oe)return 0;const t=ks.find(e=>e.id===i);return!t||oe.claimedMissions.includes(i)||(oe.missions[i]||0)<t.goal?0:(oe.claimedMissions.push(i),oe.credits+=t.reward,Fo(40),Gi(),t.reward)}function f0(){return!oe||oe.claimedDay===Xn()?0:(oe.claimedDay=Xn(),oe.credits+=150,Fo(30),Gi(),150)}function p0(){return new Promise(i=>{const t=a0();let e=t?"login":"guest",n=0;const s=Ge(`<div class="scr" id="auth"><div class="acard panel"><h2 class="hd" style="color:#22e4ff">Free Strike</h2><div style="text-align:center;font-size:11px;letter-spacing:.3em;color:#ffb02e;margin-bottom:14px">DUSKWAY</div>
    <div class="tabs"><button data-m="guest">Guest</button><button data-m="new">Create</button><button data-m="login">Login</button></div><div id="afrm"></div><div class="err" id="aerr"></div>
    <div class="note">Profiles are stored on this device for now. Online cloud accounts arrive with the multiplayer server stage, so there is no password recovery yet.</div></div></div>`);ls().appendChild(s),cr(s);function r(){s.querySelectorAll(".tabs button").forEach(h=>h.classList.toggle("sel",h.dataset.m===e)),Gt("aerr").textContent="";const l=Gt("afrm");e==="guest"&&(l.innerHTML='<span class="lbl">PLAY INSTANTLY</span><div class="note" style="margin:0 0 14px">A guest profile gets a random name and a unique player ID. You can still earn XP and credits on this device.</div><button class="btn am" id="go" style="width:100%;font-size:26px">Play as guest</button>'),e==="new"&&(l.innerHTML=`<span class="lbl">USERNAME</span><input id="u" maxlength="16" autocomplete="off" placeholder="3-16 letters or numbers"><span class="lbl">PASSWORD</span><input id="p" type="password" placeholder="at least 6 characters"><span class="lbl">AVATAR</span><div class="avs">${fo.map((h,u)=>`<div class="av ${u===n?"sel":""}" data-a="${u}" style="background:#0a1430;color:${h};border-color:${u===n?"#fff":h+"66"}">${"FSTRIKE"[u]}</div>`).join("")}</div><button class="btn" id="go" style="width:100%;margin-top:16px;font-size:24px">Create profile</button>`),e==="login"&&(l.innerHTML=`<span class="lbl">USERNAME</span><input id="u" value="${t&&!t.guest?t.name:""}" autocomplete="off"><span class="lbl">PASSWORD</span><input id="p" type="password"><button class="btn" id="go" style="width:100%;margin-top:16px;font-size:24px">Login</button>${t&&t.guest?`<button class="btn gh" id="rg" style="width:100%;margin-top:10px">Continue as ${t.name}</button>`:""}`),l.querySelectorAll(".av").forEach(h=>h.addEventListener("click",()=>{n=+h.dataset.a,kt.click(),r()}));const c=document.getElementById("rg");c&&c.addEventListener("click",()=>{hr(t),o()}),Gt("go").addEventListener("click",a)}async function a(){kt.init(),kt.click();const l=Gt("aerr");if(e==="guest")return c0(),o();const c=Gt("u").value,h=Gt("p").value;l.textContent="Working...";const u=e==="new"?await h0(c,h,n):await u0(c,h);if(!u.ok){l.textContent=u.err||"Error",kt.deny();return}o()}s.querySelectorAll(".tabs button").forEach(l=>l.addEventListener("click",()=>{e=l.dataset.m,kt.click(),r()}));async function o(){kt.confirm(),await rs(s,500),s.remove(),i()}r()})}const Gs=document.getElementById("gl");let mn;function m0(){mn=new ec({canvas:Gs,antialias:ie.gfx!=="low",powerPreference:"high-performance"}),mn.outputColorSpace=Ee,mn.toneMapping=bl,mn.toneMappingExposure=1.05,mo(),addEventListener("resize",mo)}const _n=()=>({low:{pr:.75,shadow:0,mapSize:0,far:90,props:.5},medium:{pr:1,shadow:1,mapSize:1024,far:150,props:.8},high:{pr:Math.min(2,devicePixelRatio||1),shadow:2,mapSize:2048,far:240,props:1}})[ie.gfx];function mo(){const i=_n();mn.setPixelRatio(Math.min(i.pr,devicePixelRatio||1)),mn.setSize(innerWidth,innerHeight,!1),mn.shadowMap.enabled=i.shadow>0,mn.shadowMap.type=El}function g0(i,t,e){const n=document.createElement("canvas");n.width=8,n.height=256;const s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,256);r.addColorStop(0,i),r.addColorStop(.55,t),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,8,256);const a=new To(n);return a.colorSpace=Ee,a}function pc(i,t,e,n=900){const s=new At(new De(n,24,16),new he({map:g0(i,t,e),side:We,fog:!1,depthWrite:!1}));return s.renderOrder=-10,s}function Os(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function v0(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Os(e,n)*(1-a)+Os(e+1,n)*a)*(1-o)+(Os(e,n+1)*(1-a)+Os(e+1,n+1)*a)*o}function zo(i,t,e=4){let n=.5,s=1,r=0;for(let a=0;a<e;a++)r+=n*v0(i*s,t*s),s*=2,n*=.5;return r}const Qr={};function nn(i){const t=document.createElement("canvas");return t.width=t.height=i,t}let Hs=1;function ce(){return Hs=Hs*1664525+1013904223>>>0,Hs/4294967296}function sn(i,t=1,e=!0){const n=new To(i);return n.wrapS=n.wrapT=Xs,n.repeat.set(t,t),n.anisotropy=4,e&&(n.colorSpace=Ee),n}function An(i,t,e,n,s){for(let r=0;r<e;r++){i.fillStyle=n[Math.floor(ce()*n.length)];const a=1+ce()*s;i.fillRect(ce()*t,ce()*t,a,a)}}const mc={concrete(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#8a8f98",e.fillRect(0,0,256,256),An(e,256,5e3,["#7a7f88","#9a9fa8","#6a6f78","#a8adb6"],3),e.strokeStyle="rgba(30,34,44,.5)",e.lineWidth=2,e.strokeRect(1,1,254,254),e.strokeStyle="rgba(30,34,44,.25)",e.lineWidth=1;for(let n=0;n<6;n++){e.beginPath();let s=ce()*256,r=ce()*256;e.moveTo(s,r);for(let a=0;a<6;a++)s+=(ce()-.5)*30,r+=(ce()-.5)*30,e.lineTo(s,r);e.stroke()}return sn(t)},asphalt(){const t=nn(256),e=t.getContext("2d");return e.fillStyle="#34383f",e.fillRect(0,0,256,256),An(e,256,7e3,["#2a2e35","#444850","#3c4048","#50545c"],2.5),sn(t)},grass(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#3d6b3a",e.fillRect(0,0,256,256),An(e,256,6e3,["#35602f","#4a7d44","#2e5428","#5a8f50","#6a9a55"],3);for(let n=0;n<1400;n++){e.strokeStyle=["#4f8a46","#3a6f35","#6aa05a"][Math.floor(ce()*3)],e.lineWidth=1;const s=ce()*256,r=ce()*256;e.beginPath(),e.moveTo(s,r),e.lineTo(s+(ce()-.5)*4,r-3-ce()*5),e.stroke()}return sn(t)},sand(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#c9a96e",e.fillRect(0,0,256,256),An(e,256,6e3,["#b8975a","#d8ba80","#c0a064","#e0c68e"],2);for(let n=0;n<12;n++)e.strokeStyle="rgba(150,115,60,.18)",e.lineWidth=3,e.beginPath(),e.moveTo(0,ce()*256),e.bezierCurveTo(256*.3,ce()*256,256*.7,ce()*256,256,ce()*256),e.stroke();return sn(t)},metal(){const t=nn(256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#59616e"),n.addColorStop(1,"#3e4550"),e.fillStyle=n,e.fillRect(0,0,256,256),e.strokeStyle="rgba(0,0,0,.45)",e.lineWidth=2,e.strokeRect(2,2,252,252),e.strokeRect(256/2,2,0,252);for(const[s,r]of[[10,10],[246,10],[10,246],[246,246]])e.fillStyle="#2a2f38",e.beginPath(),e.arc(s,r,4,0,6.3),e.fill(),e.fillStyle="#7a8494",e.beginPath(),e.arc(s-1,r-1,1.6,0,6.3),e.fill();An(e,256,2500,["rgba(255,255,255,.07)","rgba(0,0,0,.1)"],2),e.fillStyle="rgba(255,255,255,.05)";for(let s=0;s<256;s+=6)e.fillRect(0,s,256,1);return sn(t)},container(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#b8601e",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)e.fillStyle=n%32?"rgba(0,0,0,.18)":"rgba(255,255,255,.08)",e.fillRect(n,0,8,256);return e.strokeStyle="rgba(0,0,0,.5)",e.lineWidth=6,e.strokeRect(3,3,250,250),An(e,256,1600,["rgba(80,30,0,.35)","rgba(255,200,140,.15)"],3),sn(t)},crate(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#8a6a3c",e.fillRect(0,0,256,256);for(let n=0;n<8;n++)e.fillStyle=n%2?"#7a5c32":"#957545",e.fillRect(0,n*32,256,30),e.fillStyle="rgba(0,0,0,.25)",e.fillRect(0,n*32+30,256,2);return e.strokeStyle="#4a361c",e.lineWidth=12,e.strokeRect(6,6,244,244),e.beginPath(),e.moveTo(6,6),e.lineTo(250,250),e.stroke(),An(e,256,1500,["rgba(0,0,0,.2)","rgba(255,230,180,.12)"],2),sn(t)},rock(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#6e6a66",e.fillRect(0,0,256,256),An(e,256,6e3,["#5e5a56","#7e7a76","#4e4a46","#8e8a86"],5);for(let n=0;n<24;n++){e.strokeStyle="rgba(20,18,16,.3)",e.lineWidth=1.5,e.beginPath();let s=ce()*256,r=ce()*256;e.moveTo(s,r);for(let a=0;a<5;a++)s+=(ce()-.5)*40,r+=(ce()-.5)*40,e.lineTo(s,r);e.stroke()}return sn(t)},hexfloor(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#0c1428",e.fillRect(0,0,256,256);const n=32,s=n*Math.sqrt(3);for(let r=-1;r<6;r++)for(let a=-1;a<6;a++){const o=a*n*1.5,l=r*s+(a%2?s/2:0);e.beginPath();for(let c=0;c<6;c++){const h=Math.PI/3*c;e[c?"lineTo":"moveTo"](o+(n-2)*Math.cos(h),l+(n-2)*Math.sin(h))}e.closePath(),e.fillStyle="#121d38",e.fill(),e.strokeStyle="rgba(34,228,255,.35)",e.lineWidth=1.5,e.stroke()}return sn(t)},water(){const t=nn(256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#0e4a6e"),n.addColorStop(1,"#0a3552"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let s=0;s<90;s++){e.strokeStyle=`rgba(160,230,255,${.06+ce()*.12})`,e.lineWidth=1+ce()*1.5,e.beginPath();const r=ce()*256,a=ce()*256;e.moveTo(r,a),e.bezierCurveTo(r+10,a-4,r+24,a+4,r+36,a),e.stroke()}return sn(t)},fabric(){const t=nn(128),e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=3)e.fillStyle="rgba(0,0,0,.09)",e.fillRect(n,0,1,128),e.fillRect(0,n,128,1);return An(e,128,1200,["rgba(0,0,0,.08)","rgba(255,255,255,.1)"],2),sn(t)},camo(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#4a5240",e.fillRect(0,0,256,256);for(const n of["#3a4232","#5e6650","#2e3428"]){e.fillStyle=n;for(let s=0;s<18;s++){e.beginPath();const r=ce()*256,a=ce()*256;e.ellipse(r,a,14+ce()*26,8+ce()*16,ce()*3,0,6.3),e.fill()}}return sn(t)}},_0=Object.keys(mc);function gc(i){return Qr[i]||(Hs=7+i.length*31,Qr[i]=mc[i]()),Qr[i]}function Ze(i,t=1,e=t){const n=gc(i).clone();return n.needsUpdate=!0,n.repeat.set(t,e),n}const x0=""+new URL("op_back-D5K7ymSD.png",import.meta.url).href,M0=""+new URL("op_front-HnjKGnMF.png",import.meta.url).href,y0=""+new URL("drone-CP9m_bL7.png",import.meta.url).href,S0=new $m;function to(i){const t=S0.load(i);return t.colorSpace=Ee,t.anisotropy=4,t.generateMipmaps=!0,t.minFilter=Ui,t}let go,vc,_c;function E0(){go||(go=to(x0),vc=to(M0),_c=to(y0))}const Qs=1.82,xl=Qs*267/712,w0=Qs*256/712;class xc{constructor(t){this.lo=t,this.root=new se,this.body=new se,this.weapon=null,this.wg=new se,this.cam=null,this.hideWeapon=!1,this.aiming=!1,this.time=0,this.recoil=0,this.reloadK=0,E0();const e=n=>new he({map:n,transparent:!0,alphaTest:.35,side:an,color:15132914,fog:!0});this.mB=e(go),this.mF=e(vc),this.plane=new At(new gn(1,1),this.mB),this.plane.position.y=Qs/2,this.plane.scale.set(xl,Qs,1),this.body.add(this.plane),this.root.add(this.body),this.blob=new At(new is(.5,20),new he({color:0,transparent:!0,opacity:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})),this.blob.rotation.x=-Math.PI/2,this.blob.position.y=.03,this.blob.scale.set(1.1,.8,1),this.root.add(this.blob),this.drone=new At(new gn(.4,.34),new he({map:_c,transparent:!0,alphaTest:.3,side:an})),this.root.add(this.drone),this.wg.rotation.y=Math.PI,this.root.add(this.wg)}setLoadout(t){this.lo=t}setWeapon(t){this.weapon&&this.wg.remove(this.weapon),this.weapon=t,t&&this.wg.add(t)}shoot(){this.recoil=1}update(t,e="idle",n=1){this.time+=t;const s=this.time;this.recoil=Math.max(0,this.recoil-t*9),this.reloadK+=((e==="reload"?1:0)-this.reloadK)*Math.min(1,t*10);let r=0,a=0,o=1+Math.sin(s*2)*.004;const l=e==="walk"?7:e==="run"?10:e==="sprint"?13:e==="crouchwalk"?6:0;if(l){const h=s*l*Math.max(.7,n*.8);r=Math.abs(Math.sin(h))*(e==="sprint"?.09:.06),a=Math.sin(h)*(e==="sprint"?.06:.04)}if((e==="crouch"||e==="crouchwalk")&&(o*=.74),e==="land"&&(o*=.92),e==="jump"&&(o*=1.04),e==="victory"&&(r=Math.abs(Math.sin(s*6))*.12,a=Math.sin(s*3)*.05),this.body.position.y=r,this.body.rotation.z=a,this.body.scale.set(1/Math.sqrt(o),o,1),this.body.rotation.x=0,this.cam){const h=this.cam.position,u=this.root.position,p=h.x-u.x,m=h.z-u.z,g=this.root.rotation.y,v=Math.sin(g)*p+Math.cos(g)*m>0;this.plane.material=v?this.mF:this.mB,this.plane.scale.x=v?w0:xl,this.body.rotation.y=Math.atan2(p,m)-g,this.drone.rotation.y=this.body.rotation.y}this.drone.position.set(-.55,1.95+Math.sin(s*2.2)*.07,0),this.wg.visible=!!this.weapon&&!this.hideWeapon;const c=this.recoil*.12;this.wg.position.set(-.3,1.12-this.reloadK*.3+r*.5,.3-c+this.reloadK*.08),this.wg.rotation.x=this.reloadK*.5,this.blob.visible=!0}}const Vs=[{name:"Midnight Ops",main:3099266,sec:1780300,accent:2286847},{name:"Desert Fox",main:9071676,sec:5916196,accent:16756782},{name:"Forest Ranger",main:3824182,sec:2504991,accent:12124010},{name:"Crimson Edge",main:4856354,sec:1837582,accent:16730714},{name:"Arctic Wolf",main:13621476,sec:9082536,accent:5943551}],b0=["Tactical Visor","Headset Beanie","Field Cap","Hooded Mask"],T0=["Assault Pack","Radio Pack","Jet Frame","None"],Mc=[1711656,16756782,2286847,15265269],yc=[1316381,5915168,2767402,12634324],Ji=[2286847,16756782,16730762,9109322,11569919],Ml=new re({color:14264190,roughness:.7});class A0{constructor(t){this.lo=t,this.root=new se,this.hips=new se,this.torso=new se,this.head=new se,this.shL=new se,this.shR=new se,this.elL=new se,this.elR=new se,this.hipL=new se,this.hipR=new se,this.knL=new se,this.knR=new se,this.hand=new se,this.gear=new se,this.weapon=null,this.accentMats=[],this.time=0,this.recoil=0,this.aiming=!1,this.moveSpeed=0,this.root.add(this.hips),this.build(t)}mat(t,e="fabric",n=.78,s=1){return new re({color:t,roughness:n,map:Ze(e,s)})}add(t,e,n,s=0,r=0,a=0){const o=new At(e,n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,t.add(o),o}setLoadout(t){this.lo=t,this.build(t)}build(t){const e=this.weapon;for(e&&e.parent?.remove(e);this.hips.children.length;)this.hips.remove(this.hips.children[0]);this.accentMats=[];const n=Vs[t.outfit%Vs.length],s=Ji[t.accent%Ji.length],r=this.mat(n.main),a=this.mat(n.sec),o=this.mat(Mc[t.gloves%4],"fabric",.6),l=this.mat(yc[t.boots%4],"fabric",.55),c=new re({color:s,emissive:s,emissiveIntensity:1.1,roughness:.35});this.accentMats.push(c);const h=new re({color:new te(n.sec).multiplyScalar(1.15),roughness:.6,metalness:.15,map:Ze("camo",1)});this.hips.position.y=.96,this.hips.rotation.set(0,0,0),this.add(this.hips,new Cn(.17,.12,6,14),a,0,0,0).scale.set(1.15,.9,.85),this.torso=new se,this.torso.position.y=.1,this.hips.add(this.torso),this.add(this.torso,new Cn(.19,.3,8,18),r,0,.3,0).scale.set(1.15,1,.78),this.add(this.torso,new zt(.46,.4,.27),h,0,.36,0),this.add(this.torso,new zt(.3,.3,.05),a,0,.4,.15),this.add(this.torso,new zt(.28,.02,.06),c,0,.5,.17);for(const g of[-1,1])this.add(this.torso,new zt(.1,.12,.07),a,g*.12,.2,.15);this.add(this.torso,new zt(.5,.06,.3),a,0,.1,0),this.add(this.torso,new zt(.06,.06,.06),c,0,.1,.17),this.add(this.torso,new Se(.06,.07,.1,10),Ml,0,.62,0),this.head=new se,this.head.position.set(0,.76,0),this.torso.add(this.head),this.add(this.head,new De(.115,20,16),Ml,0,0,0).scale.set(.95,1.08,1);for(const g of[-1,1])this.add(this.head,new De(.014,8,6),new he({color:1118481}),g*.04,.015,.108);this.add(this.head,new zt(.05,.012,.01),new he({color:8010282}),0,-.05,.108),this.buildHelmet(t.helmet%4,r,a,c);const u=g=>{const v=g<0?this.shL:this.shR,f=g<0?this.elL:this.elR;for(;v.children.length;)v.remove(v.children[0]);for(;f.children.length;)f.remove(f.children[0]);return v.position.set(g*.27,.5,0),this.torso.add(v),this.add(v,new De(.075,12,10),h,0,0,0),this.add(v,new Cn(.052,.2,6,10),r,0,-.14,0),f.position.set(0,-.29,0),v.add(f),this.add(f,new Cn(.046,.2,6,10),r,0,-.13,0),this.add(f,new zt(.1,.02,.1),c,0,-.04,0),this.add(f,new De(.058,10,8),o,0,-.29,0),f};u(-1);const p=u(1);this.hand=new se,this.hand.position.set(0,-.3,0),p.add(this.hand);const m=g=>{const v=g<0?this.hipL:this.hipR,f=g<0?this.knL:this.knR;for(;v.children.length;)v.remove(v.children[0]);for(;f.children.length;)f.remove(f.children[0]);v.position.set(g*.1,-.05,0),this.hips.add(v),this.add(v,new Cn(.075,.3,6,12),a,0,-.2,0),this.add(v,new zt(.17,.12,.17),r,0,-.14,0),f.position.set(0,-.44,0),v.add(f),this.add(f,new Cn(.062,.3,6,12),a,0,-.2,0),this.add(f,new De(.07,10,8),h,0,.01,.025),this.add(f,new zt(.15,.1,.2),l,0,-.43,.04),this.add(f,new zt(.14,.17,.14),l,0,-.35,-.01),this.add(f,new zt(.152,.015,.2),c,0,-.395,.04)};m(-1),m(1),this.buildBack(t.back%4,a,r,c),this.root.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),e&&this.hand.add(e)}buildHelmet(t,e,n,s){const r=this.head,a=new re({color:new te(Vs[this.lo.outfit%5].sec).multiplyScalar(1.3),roughness:.4,metalness:.3}),o=new re({color:660516,roughness:.1,metalness:.9,emissive:Ji[this.lo.accent%5],emissiveIntensity:.35});if(t===0&&(this.add(r,new De(.142,22,14,0,Math.PI*2,0,Math.PI*.62),a,0,.02,-.005).scale.set(1,1,1.05),this.add(r,new zt(.2,.05,.05),o,0,0,.1),this.add(r,new zt(.21,.012,.052),s,0,.032,.103),this.add(r,new zt(.03,.06,.1),n,-.14,-.01,0),this.add(r,new zt(.03,.06,.1),n,.14,-.01,0),this.add(r,new zt(.02,.02,.22),s,0,.14,0)),t===1){this.add(r,new De(.128,20,12,0,Math.PI*2,0,Math.PI*.5),e,0,.03,0),this.add(r,new Pn(.12,.012,8,24,Math.PI),n,0,.04,0).rotation.set(0,0,0);for(const l of[-1,1])this.add(r,new Se(.04,.04,.045,14),n,l*.125,0,0).rotation.z=Math.PI/2,this.add(r,new De(.014,8,6),s,l*.152,0,0);this.add(r,new Se(.004,.004,.1,6),n,-.12,-.05,.05).rotation.x=.8}if(t===2){this.add(r,new De(.128,20,12,0,Math.PI*2,0,Math.PI*.5),a,0,.03,0),this.add(r,new zt(.2,.014,.12),a,0,.03,.12),this.add(r,new zt(.06,.02,.03),s,0,.06,.13);for(let l=0;l<14;l++)this.add(r,new De(.04,8,6),new re({color:3811866,roughness:1}),Math.cos(l/14*6.3)*.1,-.04+Math.random()*.03,-.09-Math.abs(Math.sin(l/14*6.3))*.02)}t===3&&(this.add(r,new De(.14,20,14),e,0,0,-.008).scale.set(1,1.08,1.05),this.add(r,new zt(.21,.07,.04),new re({color:330258,emissive:Ji[this.lo.accent%5],emissiveIntensity:.9}),0,.01,.12),this.add(r,new ss(.08,.18,10),e,0,0,-.17).rotation.x=-Math.PI/2+.5,this.add(r,new zt(.17,.09,.05),n,0,-.07,.115))}buildBack(t,e,n,s){const r=this.torso;if(t!==3){if(t===0){this.add(r,new zt(.34,.44,.18),e,0,.36,-.22),this.add(r,new zt(.3,.1,.14),n,0,.62,-.22),this.add(r,new zt(.22,.012,.19),s,0,.36,-.22);for(const a of[-1,1])this.add(r,new zt(.07,.18,.06),n,a*.2,.3,-.22)}if(t===1&&(this.add(r,new zt(.26,.36,.14),e,0,.36,-.2),this.add(r,new Se(.008,.008,.55,6),s,.1,.8,-.2),this.add(r,new De(.02,8,6),s,.1,1.07,-.2),this.add(r,new zt(.2,.08,.02),s,0,.42,-.275)),t===2){this.add(r,new zt(.36,.4,.14),e,0,.38,-.2);for(const a of[-1,1])this.add(r,new Se(.06,.07,.5,14),n,a*.14,.3,-.3),this.add(r,new Se(.045,.05,.05,14),s,a*.14,.03,-.3),this.add(r,new ss(.05,.12,12),new he({color:6737151,transparent:!0,opacity:.55}),a*.14,-.05,-.3).rotation.x=Math.PI}}}setWeapon(t){if(this.weapon&&this.weapon.parent?.remove(this.weapon),t){t.rotation.y=Math.PI;const e=new se;e.add(t),e.position.set(0,-.04,-.02),e.rotation.set(Math.PI/2,0,0),this.hand.add(e),this.weapon=e}else this.weapon=null}shoot(){this.recoil=1}update(t,e,n=1){this.time+=t*n;const s=this.time;this.recoil=Math.max(0,this.recoil-t*8);const r=Math.sin,a=this.hips,o=!!this.weapon,l=(this.aiming||e==="shoot"||e==="reload")&&o;let c=.96,h=0,u=0,p=0,m=0,g=0,v=0,f=0,d=.08,y=-.08,_=-.3,T=-.3,D=0;if(e==="idle")c+=r(s*1.6)*.006,v=r(s*1.6)*.03,f=-r(s*1.6)*.03,u=-.03,p=.03,D=r(s*.7)*.03,_=-.25,T=-.25;else if(e==="walk"||e==="run"||e==="sprint"||e==="crouchwalk"){const A=e==="walk"?7:e==="run"?10:e==="sprint"?13:6,R=e==="walk"?.55:e==="run"?.85:e==="sprint"?1.1:.5,B=s*A;u=r(B)*R,p=-r(B)*R,m=Math.max(0,-r(B+.9))*R*1.3,g=Math.max(0,r(B+.9))*R*1.3,c+=Math.abs(r(B))*.03*R-.01,v=-r(B)*R*.9,f=r(B)*R*.9,_=-.4-R*.5,T=-.4-R*.5,h=e==="sprint"?.28:e==="run"?.12:.04,D=r(B)*.12,e==="crouchwalk"&&(c-=.28,u-=.5,p-=.5,m+=.9,g+=.9,h=.2)}else e==="jump"?(u=-.7,p=.25,m=1,g=.4,v=-1,f=-1,d=.6,y=-.6,c+=0,h=.05):e==="land"?(c-=.16,u=-.6,p=-.6,m=1.1,g=1.1,h=.25):e==="crouch"?(c-=.3,u=-.95,p=-.8,m=1.7,g=1.55,h=.2,v=-.2,f=-.2):e==="victory"&&(c+=Math.abs(r(s*5))*.07,f=-2.9+r(s*8)*.15,y=-.25,T=-.25,v=-.2+r(s*5)*.25,d=.4,u=r(s*5)*.15,p=-r(s*5)*.15,D=r(s*2.5)*.35);if(e==="reload"&&(v=-.9,d=-.4,_=-1.5),a.position.y=c,a.rotation.x=h,this.torso.rotation.y=D,this.torso.rotation.x=-h*.6,this.hipL.rotation.x=u,this.hipR.rotation.x=p,this.knL.rotation.x=m,this.knR.rotation.x=g,this.shL.rotation.set(v,0,d),this.shR.rotation.set(f,0,y),this.elL.rotation.x=_,this.elR.rotation.x=T,l){const A=this.recoil*.12;this.shR.rotation.set(-1.38+A,-.22,-.1),this.elR.rotation.x=-.15,this.shL.rotation.set(-1.4+A,.55,.3),this.elL.rotation.x=-.6,this.torso.rotation.y=-.18,this.torso.rotation.x-=.02+this.recoil*.05,e==="reload"?(this.shL.rotation.set(-.9+r(s*9)*.2,.2,.55),this.elL.rotation.x=-1.4,this.weapon&&this.weapon.rotation.set(Math.PI/2+.5,0,.35)):this.weapon&&this.weapon.rotation.set(Math.PI/2,0,0)}else o&&(this.shR.rotation.set(-.7,-.15,-.1),this.elR.rotation.x=-.9,this.shL.rotation.x=Math.min(this.shL.rotation.x,-.6),this.shL.rotation.z=.35,this.elL.rotation.x=-1,this.weapon&&this.weapon.rotation.set(Math.PI/2-.35,0,0))}}const Ti={pistol:{id:"pistol",name:"Rook P-9",cat:"Pistol",dmg:26,pellets:1,rate:4.5,mag:12,reload:1.4,range:70,spread:.008,recoil:.9,auto:!1,zoom:1.15,sound:"pistol",blurb:"Reliable sidearm. Accurate and quick to draw."},smg:{id:"smg",name:"Ember-9",cat:"Submachine gun",dmg:13,pellets:1,rate:14,mag:32,reload:1.9,range:55,spread:.022,recoil:.7,auto:!0,zoom:1.2,sound:"smg",blurb:"Very high fire rate for close fights."},rifle:{id:"rifle",name:"VX-7 Vanguard",cat:"Assault rifle",dmg:21,pellets:1,rate:9,mag:30,reload:2.2,range:110,spread:.014,recoil:1,auto:!0,zoom:1.35,sound:"rifle",blurb:"All-round automatic rifle. Balanced damage and range."},shotgun:{id:"shotgun",name:"Thunder-12",cat:"Shotgun",dmg:11,pellets:9,rate:1.3,mag:6,reload:2.8,range:28,spread:.07,recoil:2.4,auto:!1,zoom:1.15,sound:"shotgun",blurb:"Devastating up close, weak at range."},sniper:{id:"sniper",name:"Longwatch X",cat:"Sniper rifle",dmg:95,pellets:1,rate:.85,mag:5,reload:3.2,range:260,spread:.002,recoil:3.2,auto:!1,zoom:3.4,sound:"sniper",blurb:"One-shot power at extreme range. Hold aim to zoom."}},tr=["pistol","smg","rifle","shotgun","sniper"],$e=new re({color:1843504,metalness:.7,roughness:.38}),rn=new re({color:3818068,metalness:.6,roughness:.45}),Fs=new re({color:16756782,metalness:.4,roughness:.35,emissive:6961664}),eo=new re({color:2286847,emissive:2286847,emissiveIntensity:1.2,roughness:.3});function pe(i,t,e,n,s=0,r=0,a=0){const o=new At(new zt(i,t,e),n);return o.position.set(s,r,a),o.castShadow=!0,o}function Bn(i,t,e,n=0,s=0,r=0,a=12){const o=new At(new Se(i,i,t,a),e);return o.rotation.x=Math.PI/2,o.position.set(n,s,r),o.castShadow=!0,o}function ur(i){const t=new se,e=new Te;return e.name="muzzle",i==="pistol"&&(t.add(pe(.05,.07,.26,rn,0,.02,-.1),pe(.045,.1,.06,$e,0,-.06,0),pe(.052,.012,.2,eo,0,.058,-.1),Bn(.014,.1,$e,0,.02,-.28)),e.position.set(0,.02,-.34)),i==="smg"&&(t.add(pe(.06,.1,.38,$e,0,.02,-.15),pe(.04,.2,.06,rn,0,-.14,-.12),pe(.05,.12,.06,$e,0,-.08,.04),Bn(.016,.22,rn,0,.03,-.45),pe(.062,.014,.3,Fs,0,.075,-.15),pe(.04,.05,.16,rn,0,0,.22)),e.position.set(0,.03,-.57)),i==="rifle"&&(t.add(pe(.07,.11,.55,$e,0,.02,-.2),pe(.06,.09,.3,rn,0,0,-.6),Bn(.018,.34,$e,0,.03,-.9),pe(.045,.2,.08,rn,0,-.15,-.12),pe(.05,.14,.07,$e,0,-.1,.06),pe(.07,.1,.3,rn,0,-.01,.38),pe(.05,.05,.14,$e,0,.1,-.22),pe(.072,.014,.4,eo,0,.078,-.2),pe(.062,.012,.28,Fs,0,0,-.6)),e.position.set(0,.03,-1.08)),i==="shotgun"&&(t.add(pe(.07,.1,.4,rn,0,.02,-.1),Bn(.026,.8,$e,0,.04,-.7),Bn(.022,.55,rn,0,-.02,-.55),pe(.06,.07,.24,Fs,0,-.02,-.5),pe(.05,.14,.07,$e,0,-.1,.06),pe(.07,.11,.34,$e,0,-.01,.34)),e.position.set(0,.04,-1.1)),i==="sniper"&&(t.add(pe(.065,.1,.6,$e,0,.02,-.15),Bn(.016,.8,rn,0,.03,-.95),Bn(.036,.36,$e,0,.12,-.2),Bn(.045,.06,eo,0,.12,-.4),pe(.05,.16,.06,$e,0,-.12,.04),pe(.06,.1,.4,rn,0,-.01,.42),pe(.05,.14,.05,rn,0,-.12,-.3),pe(.1,.01,.1,Fs,0,0,-1.3)),e.position.set(0,.03,-1.4)),t.add(e),t}const yl={outfit:[0,300,300,350,400],helmet:[0,200,150,250],back:[0,150,300,0],gloves:[0,80,80,80],boots:[0,80,80,80],accent:[0,60,60,60,60]};function R0(){return new Promise(i=>{const t=oe;let e="training",n=!0,s=2;const r=new bo;r.fog=new or(1714256,24,330);const a=new Fe(36,innerWidth/innerHeight,.1,2500),o=()=>{a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix()};o(),addEventListener("resize",o),r.add(pc("#050b22","#27427e","#e8905a")),r.add(new Do(11060479,4864554,1.5));const l=new ac(16763024,2.1);l.position.set(-4,6,9),l.castShadow=_n().shadow>0,l.shadow.mapSize.set(_n().mapSize||512,_n().mapSize||512);const c=l.shadow.camera;c.left=-6,c.right=6,c.top=7,c.bottom=-3,c.far=30,l.shadow.bias=-5e-4,r.add(l);const h=new Bs(2286847,60,16);h.position.set(3.2,2.2,3),r.add(h);const u=new Bs(16756782,40,14);u.position.set(-3.2,2,-2.5),r.add(u);const p=new jm(16777215,140,16,.55,.6);p.position.set(0,7,2.5),p.target.position.set(0,.9,0),p.castShadow=!1,r.add(p,p.target);const m=Ze("hexfloor",3,3),g=Ze("metal",1,1),v=new At(new Se(2.6,2.9,.4,48),new re({map:m,metalness:.6,roughness:.4,color:11189213}));v.position.y=-.2,v.receiveShadow=!0,r.add(v);const f=new At(new Pn(2.45,.04,8,72),new he({color:2286847}));f.rotation.x=Math.PI/2,f.position.y=.01,r.add(f);const d=new At(new Pn(1.5,.025,8,60),new he({color:16756782}));d.rotation.x=Math.PI/2,d.position.y=.012,r.add(d);const y=new At(new zt(18,.5,14),new re({map:Ze("metal",8,6),metalness:.5,roughness:.55,color:9082538}));y.position.set(0,-.65,-1),y.receiveShadow=!0,r.add(y);const _=new re({map:g,metalness:.7,roughness:.4,color:8030884});for(const N of[-6.5,6.5])for(const tt of[-5.2,3.2]){const j=new At(new zt(.5,7,.5),_);j.position.set(N,3.2,tt),j.castShadow=!0,r.add(j);const ut=new At(new zt(.06,6.4,.06),new he({color:tt<0?2286847:16756782}));ut.position.set(N+(N>0?-.28:.28),3.2,tt),r.add(ut)}for(const N of[-5.2,3.2]){const tt=new At(new zt(14,.4,.5),_);tt.position.set(0,6.8,N),r.add(tt)}for(const N of[-6.5,6.5]){const tt=new At(new zt(.5,.4,8.7),_);tt.position.set(N,6.8,-1),r.add(tt)}for(let N=-3;N<=3;N++){const tt=new At(new zt(.15,.2,8.7),_);tt.position.set(N*2,6.95,-1),r.add(tt)}for(let N=-8;N<=8;N++){const tt=new At(new Se(.04,.04,1,8),_);tt.position.set(N*1.05,.2,-6.6),r.add(tt)}const T=new At(new zt(17.6,.06,.08),new he({color:2286847}));T.position.set(0,.7,-6.6),r.add(T);function D(N,tt,j,ut){const mt=new se,X=new At(new zt(1.8,.9,.7),_);X.position.y=.45,X.castShadow=!0,mt.add(X);const Et=new At(new gn(1.5,.7),new he({map:R(ut),side:an}));return Et.position.set(0,1.35,.1),Et.rotation.x=-.15,mt.add(Et),mt.position.set(N,0,tt),mt.rotation.y=j,r.add(mt),Et}const A=[D(-5,-3.2,.5,2286847),D(5,-3.2,-.5,16756782),D(-5.6,.2,1.2,2286847)];function R(N){const tt=document.createElement("canvas");tt.width=256,tt.height=120;const j=tt.getContext("2d");j.fillStyle="#04101e",j.fillRect(0,0,256,120),j.strokeStyle="#"+N.toString(16).padStart(6,"0"),j.lineWidth=2,j.strokeRect(3,3,250,114);for(let mt=0;mt<9;mt++)j.fillStyle=j.strokeStyle,j.globalAlpha=.6,j.fillRect(12,14+mt*11,20+mt*53%150,5);j.globalAlpha=1,j.beginPath();for(let mt=0;mt<12;mt++)j.lineTo(150+mt*8,80-Math.sin(mt*1.3)*30);j.stroke();const ut=new To(tt);return ut.colorSpace=Ee,ut}const B=Ze("crate",1,1);for(const[N,tt,j]of[[4.6,-.6,.9],[5.3,.4,.7],[-5.2,-1.6,.8]]){const ut=new At(new zt(j,j,j),new re({map:B,roughness:.8}));ut.position.set(N,j/2,tt),ut.rotation.y=N,ut.castShadow=!0,r.add(ut)}const x=new se;x.position.set(-4.2,1.3,.8),r.add(x);const w=new At(new Se(.5,.6,.9,20),_);w.position.set(-4.2,.45,.8),r.add(w);const H=new At(new Lo(.42,2),new he({color:2286847,wireframe:!0,transparent:!0,opacity:.6}));x.add(H);const $=new At(new Pn(.55,.01,6,40),new he({color:16756782}));$.rotation.x=1.2,x.add($);const ot=new gn(420,420,150,150);ot.rotateX(-Math.PI/2);const U=ot.attributes.position,G=new Float32Array(U.count*3);for(let N=0;N<U.count;N++){const tt=U.getX(N),j=U.getZ(N),ut=Math.hypot(tt,j)/190,mt=zo(tt*.018+5,j*.018+5,5);let X=(1-ut*ut)*34*(.35+mt)-6+mt*8;ut>1&&(X=-6),U.setY(N,X);const Et=new te;X<.8?Et.set(14205064):X<14?Et.set(4160064).lerp(new te(2906672),mt):X<26?Et.set(8024940):Et.set(15397112),G[N*3]=Et.r,G[N*3+1]=Et.g,G[N*3+2]=Et.b}ot.setAttribute("color",new Qe(G,3)),ot.computeVertexNormals();const J=new At(ot,new re({vertexColors:!0,roughness:.95,flatShading:!0}));J.position.set(40,-4,-300),r.add(J);const nt=new At(new gn(1600,1600),new re({map:Ze("water",90,90),color:6994136,roughness:.25,metalness:.4,transparent:!0,opacity:.94}));nt.rotation.x=-Math.PI/2,nt.position.y=-5.4,r.add(nt);const Z=new se;Z.position.set(40,60,-300),r.add(Z);for(let N=0;N<9;N++){const tt=new At(new Pn(30+N*9,3+N*.5,8,60),new he({color:N%2?2286847:2779848,transparent:!0,opacity:.12}));tt.rotation.x=Math.PI/2,tt.position.y=N*8-30,tt.scale.set(1,1,.6),Z.add(tt)}const Q=new Bs(6741503,0,400);Q.position.set(40,80,-280),r.add(Q);const rt=160,ht=new qe,yt=new Float32Array(rt*3);for(let N=0;N<rt;N++)yt[N*3]=(Math.random()-.5)*14,yt[N*3+1]=Math.random()*6,yt[N*3+2]=(Math.random()-.5)*10-1;ht.setAttribute("position",new Qe(yt,3));const L=new Lm(ht,new nc({color:16769200,size:.03,transparent:!0,opacity:.6}));r.add(L);const O=new xc(t.loadout);O.cam=a,O.hideWeapon=!0,r.add(O.root);let K=.25,it=.25,at=!1,wt=0,gt=0,bt="idle";function Ht(N){s=N,O.setWeapon(ur(tr[N]))}Ht(2);const z=Ge('<div class="scr" id="lobby"></div>');ls().appendChild(z);function ve(){return Math.round(t.xp/Zs(t.level)*100)}const Nt=[["training","Training","Practice range - available now",!0],["solo","Solo","Needs online servers",!1],["duo","Duo","Needs online servers",!1],["squad","Squad","Needs online servers",!1],["ranked","Ranked","Needs online servers",!1]];function Ft(){const N=ks.map(j=>({...j,v:Math.min(j.goal,t.missions[j.id]||0)})),tt=N.filter(j=>j.v>=j.goal&&!t.claimedMissions.includes(j.id)).length;z.innerHTML=`<div class="top"><div class="pf" id="bProf">${t0(t.avatar,t.name)}<div><div class="pn">${t.name}</div><div class="pid">${t.id}</div></div></div>
      <div class="xpw"><div style="font-size:12px;letter-spacing:.12em"><span style="color:#ffb02e">LV ${t.level}</span> <span style="color:#8fb0d8">${t.xp}/${Zs(t.level)} XP</span></div><div class="xpb"><i style="width:${ve()}%"></i></div></div><div class="sp"></div>
      <div class="chip">${ji.coin} ${t.credits}</div><button class="ibtn" id="bNote">${ji.bell}${tt||!t.claimedDay||t.claimedDay!==Xn()?'<span class="dot"></span>':""}</button><button class="ibtn" id="bSet">${ji.set}</button></div>
      <div class="left">${[["char","Character"],["inv","Inventory"],["col","Collection"],["mis","Missions"],["evt","Events"],["fr","Friends"]].map(([j,ut])=>`<button class="nb" data-k="${j}">${ji[j]}<span class="t">${ut}</span></button>`).join("")}</div>
      <div class="right">${Nt.map(j=>`<button class="md ${j[0]===e?"sel":""}" data-m="${j[0]}">${j[1]}<small>${j[2]}</small></button>`).join("")}<button class="md" data-m="mm">Matchmaking<small>Server status</small></button></div>
      <div class="hint">DRAG TO ROTATE ${O.weapon,""}</div>
      <button class="btn am play hd" id="bPlay">Play</button>
      <div class="bottom"><div class="panel bc"><b>SEASON 1: VORTEX DAWN</b><br>Level ${t.level}<div class="pr"><i style="width:${ve()}%"></i></div></div>
      <div class="panel bc" id="bDaily" style="cursor:pointer"><b>DAILY MISSIONS</b><br>${N.map(j=>`${j.v>=j.goal?"Done":j.v+"/"+j.goal} ${j.title}`).slice(0,2).join("<br>")}</div>
      <div class="panel bc"><b>EVENT</b><br>No live event yet.<br>Online events need the server.</div>
      <div class="panel bc" id="bRew" style="cursor:pointer"><b>REWARDS</b><br>${t.claimedDay===Xn()?"Daily reward claimed":"Daily reward ready: tap to claim"}<br>${tt?tt+" mission reward(s) ready":""}</div></div>`,z.querySelectorAll(".nb").forEach(j=>j.addEventListener("click",()=>{kt.click(),S(j.dataset.k)})),z.querySelectorAll(".md").forEach(j=>j.addEventListener("click",()=>{kt.click();const ut=j.dataset.m;if(ut==="mm")return S("mm");e=ut,Nt.find(mt=>mt[0]===ut)[3]||S("server"),Ft()})),Gt("bPlay").addEventListener("click",()=>{kt.confirm(),e==="training"?St():S("server")}),Gt("bSet").addEventListener("click",()=>{kt.click(),S("set")}),Gt("bNote").addEventListener("click",()=>{kt.click(),S("note")}),Gt("bProf").addEventListener("click",()=>{kt.click(),S("prof")}),Gt("bDaily").addEventListener("click",()=>{kt.click(),S("mis")}),Gt("bRew").addEventListener("click",()=>{kt.click(),Rt()}),z.querySelectorAll("button").forEach(j=>j.addEventListener("mouseenter",()=>kt.hover()))}function Rt(){const N=f0();N?(kt.confirm(),ii("+"+N+" credits: daily reward"),Ft()):ii("Daily reward already claimed. Come back tomorrow.")}let Xt=null;function Dt(){Xt&&(Xt.remove(),Xt=null)}function S(N){Dt();const tt=M(N);Xt=Ge(`<div class="modal on"><div class="mbox panel">${tt}<div style="margin-top:14px;text-align:right"><button class="btn gh" id="mcl">Close</button></div></div></div>`),z.appendChild(Xt),Gt("mcl").addEventListener("click",()=>{kt.click(),Dt(),Ft()}),Xt.addEventListener("pointerdown",j=>{j.target===Xt&&(Dt(),Ft())}),ct(N)}function M(N){if(N==="server"||N==="mm")return'<h3 class="hd" style="color:#ffb02e">Online matches</h3><div style="font-weight:600;line-height:1.55">Solo, Duo, Squad and Ranked need the real multiplayer server, which is built in a later stage. It is not running yet, so matchmaking is not available and there are no online players to show. No fake players or counts are used.<br><br><b style="color:#22e4ff">Training</b> is fully playable now: a practice range with all five weapons, targets, loot and a minimap.</div><div class="row" style="margin-top:12px"><div>Server status<small>Not deployed</small></div><div style="color:#ffb02e">OFFLINE</div></div>';if(N==="set")return`<h3 class="hd">Settings</h3>
        <span class="lbl">GRAPHICS</span><div class="opts" id="gfxo">${["low","medium","high"].map(tt=>`<div class="op ${ie.gfx===tt?"sel":""}" data-g="${tt}">${tt.toUpperCase()}</div>`).join("")}</div>
        <span class="lbl">MASTER VOLUME</span><input type="range" id="vm" min="0" max="1" step="0.05" value="${ie.master}"><span class="lbl">MUSIC</span><input type="range" id="vmu" min="0" max="1" step="0.05" value="${ie.music}"><span class="lbl">EFFECTS</span><input type="range" id="vs" min="0" max="1" step="0.05" value="${ie.sfx}">
        <span class="lbl">MOUSE / CAMERA SENSITIVITY</span><input type="range" id="sm" min="0.3" max="2.5" step="0.1" value="${ie.mouse}"><span class="lbl">MOBILE CONTROL SENSITIVITY</span><input type="range" id="st" min="0.3" max="2.5" step="0.1" value="${ie.touch}">
        <span class="lbl">CONTROL LAYOUT</span><div class="opts" id="lay">${["right","left"].map(tt=>`<div class="op ${ie.layout===tt?"sel":""}" data-l="${tt}">${tt==="right"?"Right-handed":"Left-handed"}</div>`).join("")}</div>
        <span class="lbl">LANGUAGE</span><div class="opts"><div class="op sel">English</div></div><div class="note">More languages are planned.</div>
        <span class="lbl">ACCOUNT</span><div class="row"><div>${t.name}<small>${t.id} - ${t.guest?"Guest profile":"Local account"}</small></div><button class="btn gh" id="lo">Logout</button></div>
        <span class="lbl">PRIVACY</span><div class="note">Your profile and progress are stored only in this browser on this device. Nothing is sent to any server yet.</div><button class="btn gh" id="wipe" style="margin-top:8px">Delete all local data</button>`;if(N==="note")return`<h3 class="hd">Notifications</h3>${t.claimedDay!==Xn()?'<div class="row"><div>Daily reward is ready<small>Claim 150 credits from Rewards</small></div></div>':""}${ks.filter(tt=>(t.missions[tt.id]||0)>=tt.goal&&!t.claimedMissions.includes(tt.id)).map(tt=>`<div class="row"><div>Mission complete: ${tt.title}<small>Open Missions to claim ${tt.reward} credits</small></div></div>`).join("")}<div class="row"><div>Welcome to Free Strike<small>Training mode is open. Online modes arrive with the server stage.</small></div></div>`;if(N==="prof"){const tt=t.shots?Math.round(t.hits/t.shots*100):0;return`<h3 class="hd">${t.name}</h3><div class="row"><div>Player ID</div><div>${t.id}</div></div><div class="row"><div>Level</div><div>${t.level}</div></div><div class="row"><div>Targets destroyed</div><div>${t.kills}</div></div><div class="row"><div>Headshots</div><div>${t.headshots}</div></div><div class="row"><div>Accuracy</div><div>${tt}%</div></div><div class="row"><div>Training sessions</div><div>${t.matches}</div></div><div class="row"><div>Wins (online)</div><div>${t.wins}</div></div><span class="lbl">HISTORY</span>${t.history.length?t.history.slice(-6).reverse().map(j=>`<div class="row"><div>${j.mode}<small>${new Date(j.t).toLocaleString()}</small></div><div>${j.kills} kills</div></div>`).join(""):'<div class="note">No sessions yet.</div>'}`}return N==="inv"?`<h3 class="hd">Inventory</h3><div class="note" style="margin:0 0 8px">Pick your display weapon. In Training you can pick up every weapon from the lockers.</div>${tr.map((tt,j)=>{const ut=Ti[tt];return`<div class="row"><div>${ut.name}<small>${ut.cat} - ${ut.blurb}</small><small>DMG ${ut.dmg}${ut.pellets>1?"x"+ut.pellets:""} - RATE ${ut.rate}/s - MAG ${ut.mag} - RELOAD ${ut.reload}s - RANGE ${ut.range}m</small></div><button class="btn ${j===s?"am":"gh"}" data-w="${j}">${j===s?"Equipped":"Show"}</button></div>`}).join("")}`:N==="char"||N==="col"?k():N==="mis"?`<h3 class="hd">Missions</h3><span class="lbl">DAILY (resets every day)</span>${ks.map(tt=>{const j=Math.min(tt.goal,t.missions[tt.id]||0),ut=j>=tt.goal,mt=t.claimedMissions.includes(tt.id);return`<div class="row"><div>${tt.title}<small>${j}/${tt.goal} - reward ${tt.reward} credits + 40 XP</small></div><button class="btn ${ut&&!mt?"am":"gh"}" data-c="${tt.id}" ${ut&&!mt?"":"disabled"}>${mt?"Claimed":ut?"Claim":"In progress"}</button></div>`}).join("")}<span class="lbl">WEEKLY</span><div class="note">Weekly challenges will be added with online progression.</div>`:N==="evt"?'<h3 class="hd">Events</h3><div style="font-weight:600;line-height:1.55">There are no live events right now. Events will appear here once the online server and live operations are running.</div>':N==="fr"?`<h3 class="hd">Friends</h3><div class="row"><div>Your player ID<small>Share it with friends later</small></div><div style="color:#22e4ff">${t.id}</div></div><div style="font-weight:600;line-height:1.55;margin-top:10px">Friend search, requests, online status and squad invites need the multiplayer server, which is built in a later stage. They are not available yet and no fake friends are shown.</div>`:""}function k(){const N=t.loadout,tt=(j,ut,mt,X=!1)=>`<span class="lbl">${j}</span><div class="opts">${mt.map((Et,Vt)=>{const ae=t.unlocked.includes(ut+Vt),qt=yl[ut][Vt];return X?`<div class="sw ${N[ut]===Vt?"sel":""}" data-s="${ut}:${Vt}" style="background:#${Et.toString(16).padStart(6,"0")}${ae?"":";opacity:.45"}" title="${ae?"":qt+" credits"}"></div>`:`<div class="op ${N[ut]===Vt?"sel":""}" data-s="${ut}:${Vt}">${Et}${ae?"":" - "+qt}</div>`}).join("")}</div>`;return`<h3 class="hd">Character</h3><div class="note" style="margin:0 0 4px">The Vortex Operative skin is your character now; extra outfit options are not wired to it yet. Cosmetics never change damage, speed or health. Locked items show their credit price: tap to buy.</div>${tt("OUTFIT","outfit",Vs.map(j=>j.name))}${tt("HELMET / HEAD","helmet",b0)}${tt("BACK ITEM","back",T0)}${tt("GLOVES","gloves",Mc,!0)}${tt("BOOTS","boots",yc,!0)}${tt("ACCENT LIGHTS","accent",Ji,!0)}`}function ct(N){const tt=Xt;tt.querySelectorAll("[data-s]").forEach(X=>X.addEventListener("click",()=>{const[Et,Vt]=X.dataset.s.split(":"),ae=+Vt,qt=Et+ae;if(!t.unlocked.includes(qt)){const pt=yl[Et][ae];if(t.credits<pt)return kt.deny(),ii("Not enough credits ("+pt+" needed)");t.credits-=pt,t.unlocked.push(qt),kt.confirm(),ii("Unlocked!")}t.loadout[Et]=ae,Gi(),O.setLoadout(t.loadout),kt.click(),bt="victory",setTimeout(()=>bt="idle",900),Dt(),S(N)})),tt.querySelectorAll("[data-w]").forEach(X=>X.addEventListener("click",()=>{Ht(+X.dataset.w),kt.click(),Dt(),S(N)})),tt.querySelectorAll("[data-c]").forEach(X=>X.addEventListener("click",()=>{const Et=d0(X.dataset.c);Et&&(kt.confirm(),ii("+"+Et+" credits")),Dt(),S(N)})),tt.querySelectorAll("#gfxo .op").forEach(X=>X.addEventListener("click",()=>{ie.gfx=X.dataset.g,si(),mo(),Dt(),S(N),kt.click()})),tt.querySelectorAll("#lay .op").forEach(X=>X.addEventListener("click",()=>{ie.layout=X.dataset.l,si(),Dt(),S(N)}));const j=(X,Et)=>{const Vt=document.getElementById(X);Vt&&Vt.addEventListener("input",()=>{Et(+Vt.value),si()})};j("vm",X=>{ie.master=X,kt.setVol("master",X)}),j("vmu",X=>{ie.music=X,kt.setVol("music",X)}),j("vs",X=>{ie.sfx=X,kt.setVol("sfx",X),kt.click()}),j("sm",X=>ie.mouse=X),j("st",X=>ie.touch=X);const ut=document.getElementById("lo");ut&&ut.addEventListener("click",()=>{l0(),location.reload()});const mt=document.getElementById("wipe");mt&&mt.addEventListener("click",()=>{confirm("Delete all Free Strike data on this device?")&&(["fs_profiles_v1","fs_current_v1","fs_settings_v1"].forEach(X=>localStorage.removeItem(X)),location.reload())})}const lt=N=>{N.target.closest(".top,.left,.right,.bottom,.play,.modal")||(at=!0,wt=N.clientX,gt=0)},dt=N=>{at&&(it+=(N.clientX-wt)*.012,wt=N.clientX)},It=()=>at=!1;addEventListener("pointerdown",lt),addEventListener("pointermove",dt),addEventListener("pointerup",It);function St(){n=!1,removeEventListener("pointerdown",lt),removeEventListener("pointermove",dt),removeEventListener("pointerup",It),removeEventListener("resize",o),rs(z,500).then(()=>{z.remove(),r.traverse(N=>{const tt=N;tt.geometry&&tt.geometry.dispose()}),i("training")})}Ft(),cr(z),kt.playMusic("lobby");const Tt=new lc;let Ot=0;function Yt(){if(!n)return;requestAnimationFrame(Yt);const N=Math.min(.05,Tt.getDelta()),tt=Tt.elapsedTime;gt+=N,!at&&gt>6&&(it+=Math.sin(tt*.3)*.0015),K+=(it-K)*Math.min(1,N*8),O.root.rotation.y=K,O.update(N,bt),f.rotation.z+=N*.3,d.rotation.z-=N*.5,x.rotation.y+=N*.6,$.rotation.z+=N,Z.rotation.y+=N*.05,Z.children.forEach((X,Et)=>X.rotation.z=tt*(.1+Et*.02)),Ot-=N,Math.random()<.004&&(Ot=.25),Q.intensity=Ot>0?8e3*Ot:0;const j=L.geometry.attributes.position;for(let X=0;X<rt;X++){let Et=j.getY(X)+N*.05;Et>6&&(Et=0),j.setY(X,Et),j.setX(X,j.getX(X)+Math.sin(tt+X)*N*.02)}j.needsUpdate=!0,nt.material.map.offset.x=tt*.004,A.forEach((X,Et)=>X.scale.setScalar(1+Math.sin(tt*2+Et)*.01));const ut=innerWidth/innerHeight,mt=ut<1?7.4:5.6;a.position.set(Math.sin(tt*.2)*.3,1.35+Math.sin(tt*.25)*.03,mt),a.lookAt(0,1.05,0),mn.render(r,a)}Yt(),window.__fsLobby={ch:O,equip:Ht,openPanel:S,scene:r,cam:a}})}const He=95,C0=(i,t)=>{const e=Math.hypot(i+58,t-12);return Math.max(0,1-e/30)**1.4*9},ke=(i,t)=>C0(i,t)+(zo(i*.04,t*.04,3)-.5)*1.3*Math.min(1,Math.hypot(i,t)/18);let vo=null;function Sc(){vo||(vo=L0())}function ze(i,t,e,n=16777215,s=.85,r=0){return new re({map:Ze(i,t,e),color:n,roughness:s,metalness:r})}function L0(){const i=new bo;i.fog=new or(10129318,60,_n().far*1.4),i.add(pc("#101f4a","#5a74b0","#f0a468")),i.add(new Do(12111103,5917240,1.35));const t=new ac(16767144,2.6);t.position.set(-60,70,40),t.castShadow=_n().shadow>0,t.shadow.mapSize.set(_n().mapSize||512,_n().mapSize||512);const e=t.shadow.camera;e.left=-42,e.right=42,e.top=42,e.bottom=-42,e.near=10,e.far=220,t.shadow.bias=-4e-4,i.add(t,t.target);const n=[],s=[],r=[],a=new se;i.add(a);const o=new gn(He*2,He*2,120,120);o.rotateX(-Math.PI/2);const l=o.attributes.position,c=new Float32Array(l.count*3);for(let L=0;L<l.count;L++){const O=l.getX(L),K=l.getZ(L),it=ke(O,K);l.setY(L,it);const at=zo(O*.09,K*.09,2),wt=new te(it>6?9077880:it>3?6982218:5012798).multiplyScalar(.75+at*.5);c[L*3]=wt.r,c[L*3+1]=wt.g,c[L*3+2]=wt.b}o.setAttribute("color",new Qe(c,3)),o.computeVertexNormals();const h=new re({map:Ze("grass",60,60),vertexColors:!0,roughness:1}),u=new At(o,h);u.receiveShadow=!0,i.add(u);const p=new At(new gn(900,900),new re({map:Ze("water",100,100),color:5941448,roughness:.3,metalness:.3}));p.rotation.x=-Math.PI/2,p.position.y=-3,i.add(p);for(let L=0;L<70;L++){const O=L/70*6.283,K=He+3+Math.random()*4,it=5+Math.random()*8,at=new At(new Js(it,0),ze("rock",2,2,10130576));at.position.set(Math.cos(O)*K,it*.35-1,Math.sin(O)*K),at.rotation.set(Math.random()*3,Math.random()*3,0),at.castShadow=!0,i.add(at)}const m=(L,O,K,it,at,wt)=>{const gt=new At(new gn(K,it),new re({map:Ze(at,K/wt,it/wt),roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));gt.rotation.x=-Math.PI/2,gt.position.set(L,ke(L,O)+.03,O),gt.receiveShadow=!0,i.add(gt)};m(0,0,24,24,"concrete",6),m(0,-36,34,44,"concrete",6),m(55,0,44,52,"asphalt",6),m(0,22,6,40,"asphalt",6),m(28,0,40,6,"asphalt",6);const g=(L,O=!0,K=!0)=>{if(L.castShadow=K,L.receiveShadow=!0,i.add(L),O){L.updateMatrixWorld();const it=new zi().setFromObject(L);n.push({x0:it.min.x,x1:it.max.x,z0:it.min.z,z1:it.max.z,y0:it.min.y,y1:it.max.y})}return L},v=(L,O,K,it,at,wt,gt,bt=0,Ht=!0)=>{const z=new At(new zt(it,at,wt),gt);return z.position.set(L,O+at/2,K),z.rotation.y=bt,g(z,Ht)},f=ze("concrete",1,1);for(const[L,O]of[[-7,-4],[7,-4],[-8,6],[8,7]])v(L,0,O,3,1,.6,f,.2*L);for(const[L,O,K]of[[-4,8,2286847],[4,8,16756782]]){v(L,0,O,.5,2.8,.5,ze("metal",1,1),0);const it=new At(new zt(.5,.15,.5),new he({color:K}));it.position.set(L,2.9,O),i.add(it)}const d=-62;v(0,0,-24,34,1.1,.8,f);for(const L of[-12,-4,4,12])v(L,0,-22,.4,2.2,3.2,f);v(0,0,d-20,60,9,1.4,ze("concrete",8,2,6975616));for(const L of[-12,-4,4,12])for(const[O,K]of[[-14,"pop"],[-26,"dummy"],[-38,"pop"],[-52,"dummy"]])ht(K,L+(Math.random()-.5)*1.2,-24+O,0);const y=(L,O)=>{ht("rail",O,L,0)};y(-30,-8),y(-44,8),ze("container",1,1);const _=ze("metal",4,3,9082536),T=[12083230,2779816,3836490,11022378,13148202],D=(L,O,K,it=0,at=0)=>{const wt=new re({map:Ze("container",2,1),color:T[at%5],roughness:.7,metalness:.2}),gt=new At(new zt(6.1,2.6,2.4),wt);gt.position.set(L,it*2.6+1.3,O),gt.rotation.y=K,g(gt)};[[38,-14,0,0,0],[38,-14,0,1,1],[46,-18,1.57,0,2],[60,-16,0,0,3],[66,8,1.57,0,4],[66,8,1.57,1,0],[42,20,.3,0,1],[74,-4,0,0,2]].forEach(L=>D(L[0],L[1],L[2],L[3],L[4]));const A=54,R=24,B=22,x=14,w=6,H=(L,O,K,it)=>v(L,0,O,K,w,it,_);H(A,R-x/2,B,.5),H(A-B/2,R,.5,x),H(A+B/2,R,.5,x),H(A-7,R+x/2,8,.5),H(A+7,R+x/2,8,.5),v(A,4.2,R+x/2,6,1.8,.5,_),v(A,w,R,B+1,.4,x+1,ze("metal",6,4,5924472));for(const[L,O]of[[-6,0],[4,-2],[8,2]])v(A+L,0,R+O,2,1.4,2,ze("crate",1,1));const $=-58,ot=12,U=ke($,ot)+.2;for(const[L,O]of[[-2.5,-2.5],[2.5,-2.5],[-2.5,2.5],[2.5,2.5]])v($+L,U,ot+O,.4,7,.4,ze("metal",1,3));v($,U+7,ot,6.5,.3,6.5,ze("metal",2,2));for(const[L,O,K,it]of[[0,-3.1,6.5,.2],[0,3.1,6.5,.2],[-3.1,0,.2,6.5]])v($+L,U+7.3,ot+O,K,1,it,ze("metal",2,1,8029848));{const L=U+7.3;for(let O=0;O<40;O++){const K=$+3.5+O*.5,it=L-.42*(O+1),at=ke(K,ot);if(it<=at+.45){v(K,at-1,ot,.5,Math.max(.2,it-at+1),1.8,ze("metal",1,1,6977162));break}v(K,at-1,ot,.5,it-at+1,1.8,ze("metal",1,1,6977162))}}const G=ze("crate",1,1,6965802),J=new re({map:Ze("grass",2,2),color:2910772,roughness:1});let nt=Math.floor(70*_n().props),Z=0;for(;nt>0&&Z++<600;){const L=(Math.random()*2-1)*(He-6),O=(Math.random()*2-1)*(He-6);if(Math.hypot(L,O)<20||L>25&&L<90&&Math.abs(O)<40||Math.abs(L)<40&&O<-20&&O>-88||Math.hypot(L+58,O-12)<12)continue;nt--;const K=new se,it=3+Math.random()*3,at=new At(new Se(.2,.3,it,7),G);at.position.y=it/2,at.castShadow=!0,K.add(at);for(let wt=0;wt<3;wt++){const gt=new At(new ss(2.2-wt*.5,2.6,8),J);gt.position.y=it+wt*1.4-.6,gt.castShadow=!0,K.add(gt)}K.position.set(L,ke(L,O),O),i.add(K),n.push({x0:L-.4,x1:L+.4,z0:O-.4,z1:O+.4,y0:0,y1:99})}for(let L=0;L<22*_n().props;L++){const O=(Math.random()*2-1)*(He-8),K=(Math.random()*2-1)*(He-8);if(Math.hypot(O,K)<18)continue;const it=.8+Math.random()*1.6,at=new At(new Js(it,0),ze("rock",1,1));at.position.set(O,ke(O,K)+it*.3,K),at.castShadow=!0,i.add(at),n.push({x0:O-it*.8,x1:O+it*.8,z0:K-it*.8,z1:K+it*.8,y0:0,y1:ke(O,K)+it*1.1})}for(const[L,O]of[[8,14],[10,15],[-12,20],[36,-4],[34,2]]){const K=new At(new Se(.5,.5,1.1,14),new re({color:11024938,roughness:.5,metalness:.5}));K.position.set(L,ke(L,O)+.55,O),g(K)}const Q=L=>{const O=new se,K=new At(new Se(.5,.6,.15,16),new re({color:1713208,metalness:.7,roughness:.4}));K.position.y=.08,O.add(K);const it=new At(new Pn(.5,.03,6,24),new he({color:L}));return it.rotation.x=Math.PI/2,it.position.y=.17,O.add(it),O},rt=(L,O,K,it)=>{const wt=Q(L==="weapon"?16756782:L==="ammo"?16769594:L==="health"?3866490:4889343),gt=new se;if(gt.name="it",L==="weapon"){const bt=ur(it);bt.scale.setScalar(.9),bt.position.y=0,gt.add(bt),gt.position.y=.9}else if(L==="ammo"){const bt=new At(new zt(.5,.3,.3),new re({color:5917226,roughness:.7})),Ht=new At(new zt(.52,.06,.32),new he({color:16769594}));Ht.position.y=.05,gt.add(bt,Ht),gt.position.y=.7}else if(L==="health"){const bt=new At(new zt(.5,.36,.34),new re({color:15922682})),Ht=new At(new zt(.34,.1,.36),new he({color:16726602})),z=new At(new zt(.1,.34,.36),new he({color:16726602}));gt.add(bt,Ht,z),gt.position.y=.75}else{const bt=new At(new zt(.46,.5,.2),new re({color:2775720,metalness:.5,roughness:.4,emissive:666218}));gt.add(bt),gt.position.y=.8}wt.add(gt),wt.position.set(O,ke(O,K),K),i.add(wt),r.push({kind:L,w:it,g:wt,x:O,z:K,taken:0})};tr.forEach((L,O)=>{L!=="pistol"&&rt("weapon",-8+O*4.5,12,L)}),rt("weapon",0,-18,"rifle"),rt("weapon",46,10,"shotgun"),rt("weapon",$+3,ot+3,"sniper"),rt("weapon",54,24,"smg");for(const[L,O]of[[-3,4],[3,4],[30,6],[-40,14],[-10,-26],[10,-26],[50,22],[58,28]])rt("ammo",L,O);for(const[L,O]of[[-6,-2],[32,-8],[-52,8],[56,22],[0,-30]])rt("health",L,O);for(const[L,O]of[[6,-2],[35,8],[-56,16],[50,26],[0,-34]])rt("armor",L,O);for(const[L,O]of[[20,-26],[-26,-10],[70,24]])ht("turret",L,O,0);function ht(L,O,K,it){const at=new se,wt=ke(O,K);at.position.set(O,wt,K);const gt=new re({color:14169130,roughness:.6}),bt=new re({color:15921906,roughness:.6}),Ht=new re({color:2765120,metalness:.5,roughness:.5});let z=60,ve=new P(0,1.62,0),Nt=.38,Ft=.2,Rt=10;if(L==="dummy"){const Xt=new At(new Cn(.28,.7,6,12),gt);Xt.position.y=1;const Dt=new At(new De(.2,14,10),bt);Dt.position.y=1.62;const S=new At(new Se(.04,.04,.6,6),Ht);S.position.y=.3;const M=new At(new Se(.4,.45,.1,14),Ht);M.position.y=.05,[Xt,Dt,S,M].forEach(ct=>{ct.castShadow=!0,at.add(ct)});const k=new At(new Pn(.22,.03,6,16),new he({color:16777215}));k.position.set(0,1.05,.28),at.add(k)}if(L==="pop"||L==="rail"){z=40,ve.set(0,1.45,0),Nt=.45,Ft=.16;const Xt=new At(new zt(.9,1.5,.08),bt);Xt.position.y=.95,Xt.castShadow=!0,at.add(Xt);for(let M=0;M<4;M++){const k=new At(new is(.4-M*.1,20),M%2?bt:gt);k.position.set(0,1,.045+M*.002),at.add(k)}const Dt=new At(new is(.1,14),new he({color:16756782}));Dt.position.set(0,1.45,.06),at.add(Dt);const S=new At(new Se(.05,.05,.4,6),Ht);S.position.y=.2,at.add(S),Rt=L==="rail"?20:10}if(L==="turret"){z=150,ve.set(0,1.5,0),Nt=.6,Ft=.25,Rt=40;const Xt=new At(new Se(.5,.7,.9,10),Ht);Xt.position.y=.45;const Dt=new At(new De(.42,16,12),new re({color:4872304,metalness:.7,roughness:.3}));Dt.position.y=1.25;const S=new At(new Se(.07,.07,.9,8),Ht);S.rotation.x=Math.PI/2,S.position.set(0,1.25,.6);const M=new At(new De(.1,10,8),new he({color:16726602}));M.position.set(0,1.35,.38),[Xt,Dt,S,M].forEach(k=>{k.castShadow=!0,at.add(k)}),at.userData.pivot=Dt}i.add(at),s.push({kind:L,g:at,hp:z,max:z,head:ve,r:Nt,hr:Ft,alive:!0,respawn:0,base:at.position.clone(),ph:Math.random()*6,down:0,pts:Rt,nextShot:2+Math.random()*2,lane:it})}return{scene:i,boxes:n,tg:s,picks:r,sun:t,dyn:a,zones:[{n:"Spawn Plaza",x:0,z:0,r:16},{n:"Firing Range",x:0,z:-45,r:26},{n:"Warehouse Yard",x:55,z:10,r:30},{n:"Sniper Hill",x:-58,z:12,r:20}]}}function Ec(){return new Promise(i=>{Sc();const t=vo,e=oe,n=t.scene;t.tg.forEach(b=>{b.alive=!0,b.hp=b.max,b.g.visible=!0,b.g.position.copy(b.base),b.down=0}),t.picks.forEach(b=>{b.taken=0,b.g.visible=!0});const s=new Fe(62,innerWidth/innerHeight,.08,2500),r=()=>{s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix()};addEventListener("resize",r),n.add(s);const a=new xc(e.loadout);a.cam=s,n.add(a.root);const o={pos:new P(0,ke(0,6),6),vel:new P,yaw:0,pitch:.12,face:Math.PI,grounded:!0,crouch:!1,hp:100,armor:0,kills:0,heads:0,shots:0,hits:0,t:0,xp:0,aim:!1,fire:!1,sprint:!1,slot:2,recoilKick:0,spread:0,reloadT:0,reloadN:0,swapT:0,fireCd:0,step:0,hurt:0,dead:0,loot:0,visited:new Set,landT:0,shootAnim:0,paused:!1,over:!1},l=[{id:null,mag:0,res:0},{id:null,mag:0,res:0},{id:"pistol",mag:12,res:36},{id:"knife",mag:0,res:0}],c={},h=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||"ontouchstart"in window&&innerWidth<1100,u=Ge(`<div class="scr" id="hud" style="pointer-events:none">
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
      <button id="pbtn" class="ibtn" style="position:absolute;left:50%;top:78px;margin-left:120px;pointer-events:auto;display:none">${ji.set}</button>
      <div id="tcn" style="display:none"></div></div>`);ls().appendChild(u);const p=Ge(`<style>.xl{position:absolute;background:#fff;box-shadow:0 0 3px #000}.hb{height:12px;border-radius:7px;background:#0009;border:2px solid #ffffff44;overflow:hidden}.hb i{display:block;height:100%;width:100%;transition:width .15s}.sk{background:#0a1430cc;border:2px solid #ffffff33;border-radius:8px;padding:3px 9px;font-size:12px;min-width:34px;text-align:center}.sk.sel{border-color:#ffb02e;color:#ffb02e}
      .tb{position:absolute;pointer-events:auto;border-radius:50%;background:#0a143099;border:3px solid #ffffff55;display:flex;align-items:center;justify-content:center;font-family:Lilita;font-size:15px;color:#fff;touch-action:none}.tb:active{background:#22e4ff88}</style>`);document.head.appendChild(p),cr(u),kt.playMusic("none");const m=Ge(`<div class="modal"><div class="mbox panel"><h3 class="hd">Paused</h3><span class="lbl">MOUSE / CAMERA SENSITIVITY</span><input type="range" id="psm" min="0.3" max="2.5" step="0.1" value="${ie.mouse}"><span class="lbl">MOBILE CONTROL SENSITIVITY</span><input type="range" id="pst" min="0.3" max="2.5" step="0.1" value="${ie.touch}"><span class="lbl">MASTER VOLUME</span><input type="range" id="pvm" min="0" max="1" step="0.05" value="${ie.master}"><span class="lbl">EFFECTS</span><input type="range" id="pvs" min="0" max="1" step="0.05" value="${ie.sfx}"><div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end"><button class="btn gh" id="pEx">Exit to lobby</button><button class="btn am" id="pRe">Resume</button></div></div></div>`);u.appendChild(m),m.style.pointerEvents="auto",Gt("psm").oninput=b=>{ie.mouse=+b.target.value,si()},Gt("pst").oninput=b=>{ie.touch=+b.target.value,si()},Gt("pvm").oninput=b=>{ie.master=+b.target.value,kt.setVol("master",ie.master),si()},Gt("pvs").oninput=b=>{ie.sfx=+b.target.value,kt.setVol("sfx",ie.sfx),si()};const g=b=>{o.over||(o.paused=b,m.classList.toggle("on",b),b&&document.pointerLockElement&&document.exitPointerLock())};Gt("pRe").onclick=()=>{g(!1),R()},Gt("pEx").onclick=()=>qt();const v=b=>{if(!o.over){if(c[b.code]=!0,b.code==="Escape"){g(!o.paused);return}o.paused||(b.code==="KeyR"&&Q(),b.code==="KeyE"&&ht(),b.code==="Digit1"&&nt(0),b.code==="Digit2"&&nt(1),b.code==="Digit3"&&nt(2),b.code==="Digit4"&&nt(3),b.code==="Space"&&rt(),(b.code==="KeyC"||b.code==="ControlLeft")&&(o.crouch=!o.crouch),b.code==="KeyM"&&kt.setVol("master",kt.vol.master>0?0:ie.master))}},f=b=>{c[b.code]=!1},d=b=>{o.paused||o.over||document.pointerLockElement===Gs&&B(b.movementX*.0022*ie.mouse,b.movementY*.0022*ie.mouse)},y=b=>{if(!(o.paused||o.over||h)){if(document.pointerLockElement!==Gs){R();return}b.button===0&&(o.fire=!0),b.button===2&&(o.aim=!0)}},_=b=>{b.button===0&&(o.fire=!1),b.button===2&&(o.aim=!1)},T=b=>{o.paused||o.over||nt((o.slot+(b.deltaY>0?1:3))%4)},D=b=>b.preventDefault(),A=()=>{!document.pointerLockElement&&!o.paused&&!o.over&&!h&&g(!0)};addEventListener("keydown",v),addEventListener("keyup",f),addEventListener("mousemove",d),addEventListener("mousedown",y),addEventListener("mouseup",_),addEventListener("wheel",T),addEventListener("contextmenu",D),document.addEventListener("pointerlockchange",A);function R(){if(!h)try{Gs.requestPointerLock()?.catch?.(()=>0)}catch{}}function B(b,C){o.yaw-=b,o.pitch=Math.max(-.9,Math.min(1.1,o.pitch+C))}let x={x:0,y:0,id:-1,ox:0,oy:0},w=-1,H=0,$=0;if(h){const b=ie.layout==="left",C=(st,Lt,Ut,Kt,le,de)=>{const fe=Ge(`<div class="tb" style="${b?"left":"right"}:${Lt}px;bottom:${Ut}px;width:${Kt}px;height:${Kt}px">${st}</div>`);return fe.addEventListener("pointerdown",_e=>{_e.stopPropagation(),le()}),de&&(fe.addEventListener("pointerup",de),fe.addEventListener("pointercancel",de),fe.addEventListener("pointerleave",de)),u.appendChild(fe),fe};C("FIRE",24,70,86,()=>o.fire=!0,()=>o.fire=!1),C("JUMP",120,40,62,()=>rt()),C("CROUCH",120,114,58,()=>o.crouch=!o.crouch),C("RELOAD",24,170,56,()=>Q()),C("USE",90,186,50,()=>ht()),C("AIM",30,236,52,()=>o.aim=!o.aim),C("SWAP",150,180,52,()=>nt(o.slot===2||o.slot+1>3?0:o.slot+1)),Gt("pbtn").style.display="flex",Gt("pbtn").onclick=()=>g(!0);const V=Ge(`<div style="position:absolute;left:${b?"auto":"0"};right:${b?"0":"auto"};bottom:0;width:46vw;height:56vh;pointer-events:auto;touch-action:none"></div>`),et=Ge('<div style="position:absolute;width:110px;height:110px;border-radius:50%;border:3px solid #ffffff55;background:#ffffff14;display:none"><i style="position:absolute;left:35px;top:35px;width:40px;height:40px;border-radius:50%;background:#22e4ffcc"></i></div>');u.appendChild(V),V.appendChild(et),V.addEventListener("pointerdown",st=>{x.id=st.pointerId;const Lt=V.getBoundingClientRect();x.ox=st.clientX,x.oy=st.clientY,et.style.display="block",et.style.left=st.clientX-Lt.left-55+"px",et.style.top=st.clientY-Lt.top-55+"px",V.setPointerCapture(st.pointerId)}),V.addEventListener("pointermove",st=>{if(st.pointerId!==x.id)return;let Lt=(st.clientX-x.ox)/50,Ut=(st.clientY-x.oy)/50;const Kt=Math.hypot(Lt,Ut);Kt>1&&(Lt/=Kt,Ut/=Kt),x.x=Lt,x.y=Ut,et.firstElementChild.style.transform=`translate(${Lt*30}px,${Ut*30}px)`,o.sprint=Kt>1.25});const ft=st=>{st.pointerId===x.id&&(x.id=-1,x.x=x.y=0,et.style.display="none",o.sprint=!1)};V.addEventListener("pointerup",ft),V.addEventListener("pointercancel",ft);const _t=Ge(`<div style="position:absolute;${b?"left":"right"}:0;top:0;width:55vw;height:70vh;pointer-events:auto;touch-action:none"></div>`);u.insertBefore(_t,u.firstChild),_t.addEventListener("pointerdown",st=>{w=st.pointerId,H=st.clientX,$=st.clientY,_t.setPointerCapture(st.pointerId)}),_t.addEventListener("pointermove",st=>{st.pointerId===w&&(B((st.clientX-H)*.0055*ie.touch,(st.clientY-$)*.0055*ie.touch),H=st.clientX,$=st.clientY)}),_t.addEventListener("pointerup",()=>w=-1)}else{const b=Ge('<div style="position:absolute;left:50%;bottom:12px;transform:translateX(-50%);font-size:11px;letter-spacing:.12em;color:#9fb4d4;text-shadow:0 1px 4px #000;white-space:nowrap">WASD MOVE  -  SHIFT SPRINT  -  C CROUCH  -  SPACE JUMP  -  LMB FIRE  -  RMB AIM  -  R RELOAD  -  E USE  -  1-4 WEAPONS  -  ESC PAUSE</div>');u.appendChild(b)}const ot=()=>l[o.slot];function U(){const b=ot();return b.id&&b.id!=="knife"?Ti[b.id]:null}function G(){const b=ot();a.setWeapon(b.id==="knife"?J():b.id?ur(b.id):null)}function J(){const b=new se,C=new At(new zt(.03,.04,.26),new re({color:13620962,metalness:.9,roughness:.2}));C.position.z=-.2;const V=new At(new zt(.04,.05,.12),new re({color:1711656}));return b.add(C,V),b}function nt(b){if(b===o.slot||!l[b].id){l[b].id||Z("Slot "+(b+1)+" is empty");return}o.slot=b,o.reloadT=0,o.swapT=.35,G(),kt.reload(0),Vt()}function Z(b){const C=Gt("nf"),V=document.createElement("div");for(V.textContent=b,V.style.cssText="background:#0a1430cc;border-left:4px solid #22e4ff;padding:4px 10px;margin-bottom:4px;border-radius:6px",C.appendChild(V),setTimeout(()=>V.remove(),3500);C.children.length>5;)C.firstChild.remove()}function Q(){const b=ot(),C=U();!C||o.reloadT>0||b.mag>=C.mag||b.res<=0||(o.reloadT=C.reload,o.reloadN=0,kt.reload(0))}function rt(){o.grounded&&!o.dead&&(o.vel.y=6.4,o.grounded=!1,kt.jump())}function ht(){const b=yt();b&&L(b)}function yt(){let b=null,C=2.6;for(const V of t.picks){if(V.taken>0)continue;const et=Math.hypot(V.x-o.pos.x,V.z-o.pos.z);et<C&&(C=et,b=V)}return b}function L(b){if(b.kind==="weapon"){const C=b.w,V=Ti[C];let et=l.findIndex((ft,_t)=>_t<2&&ft.id===C);et>=0?(l[et].res+=V.mag*2,Z("Ammo: "+V.name)):(et=l[0].id?l[1].id?o.slot<2?o.slot:0:1:0,l[et]={id:C,mag:V.mag,res:V.mag*2},o.slot=et,G(),Z("Picked up "+V.name))}else if(b.kind==="ammo")l.forEach(C=>{C.id&&C.id!=="knife"&&(C.res+=Ti[C.id].mag)}),Z("Ammo restocked");else if(b.kind==="health"){if(o.hp>=100){Z("Health is full");return}o.hp=Math.min(100,o.hp+50),Z("+50 health")}else{if(o.armor>=100){Z("Armor is full");return}o.armor=Math.min(100,o.armor+50),Z("+50 armor")}b.taken=18,b.g.visible=!1,kt.pickup(),o.loot++,Ns("loot3"),Vt()}function O(b){if(o.dead||o.over)return;const C=Math.min(o.armor,b*.6);o.armor-=C,o.hp-=b-C,o.hurt=.5,Gt("dmg").style.opacity="1",setTimeout(()=>Gt("dmg").style.opacity="0",160),o.hp<=0&&(o.hp=0,o.dead=3,Gt("dead").style.display="flex",o.fire=!1),Vt()}new Qm;const K=new P;function it(b,C,V,et){let ft=0,_t=et;const st=[b.x,b.y,b.z],Lt=[C.x,C.y,C.z],Ut=[V.x0,V.y0,V.z0],Kt=[V.x1,V.y1,V.z1];for(let le=0;le<3;le++)if(Math.abs(Lt[le])<1e-8){if(st[le]<Ut[le]||st[le]>Kt[le])return 1/0}else{let de=(Ut[le]-st[le])/Lt[le],fe=(Kt[le]-st[le])/Lt[le];if(de>fe){const _e=de;de=fe,fe=_e}if(ft=Math.max(ft,de),_t=Math.min(_t,fe),ft>_t)return 1/0}return ft}function at(b,C,V,et){const ft=K.copy(b).sub(V),_t=ft.dot(C),st=ft.dot(ft)-et*et,Lt=_t*_t-st;if(Lt<0)return 1/0;const Ut=-_t-Math.sqrt(Lt);return Ut>0?Ut:1/0}function wt(b,C,V,et=!1){let ft=V,_t="none",st=null,Lt=!1;for(const Ut of t.boxes){const Kt=it(b,C,Ut,ft);Kt<ft&&(ft=Kt,_t="world")}for(let Ut=.5;Ut<ft;Ut+=.5){const Kt=b.x+C.x*Ut,le=b.y+C.y*Ut,de=b.z+C.z*Ut;if(le<ke(Kt,de)){ft=Ut,_t="world";break}}if(!et)for(const Ut of t.tg){if(!Ut.alive||Ut.down>0)continue;const Kt=Ut.g.position,le=new P(Kt.x,Kt.y+Ut.head.y,Kt.z),de=new P(Kt.x,Kt.y+(Ut.kind==="turret"?1:(Ut.kind==="dummy",.95)),Kt.z),fe=at(b,C,le,Ut.hr);if(fe<ft){ft=fe,_t="tgt",st=Ut,Lt=!0;continue}for(let _e=0;_e<4;_e++){const Mn=new P(de.x,Kt.y+.45+_e*.38,de.z),Un=at(b,C,Mn,Ut.r);Un<ft&&(ft=Un,_t="tgt",st=Ut,Lt=!1)}}return{t:ft,kind:_t,tgt:st,head:Lt}}const gt=[],bt=[],Ht=new he({color:16771496,transparent:!0,opacity:.9}),z=new zt(.04,.04,.04),ve=new he({color:16765040});function Nt(b,C,V=16771496,et=.012){const ft=C.clone().sub(b),_t=ft.length(),st=new At(new Se(et,et,_t,5),V===16771496?Ht:new he({color:V,transparent:!0,opacity:.9}));st.position.copy(b).addScaledVector(ft,.5),st.quaternion.setFromUnitVectors(new P(0,1,0),ft.normalize()),n.add(st),gt.push({m:st,l:.07})}function Ft(b,C,V=16765040){for(let et=0;et<C;et++){const ft=new At(z,V===16765040?ve:new he({color:V}));ft.position.copy(b),n.add(ft),bt.push({m:ft,v:new P((Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4),l:.4})}}const Rt=new Bs(16762992,0,12);n.add(Rt);let Xt=0;function Dt(b){const C=a.weapon?.getObjectByName("muzzle");return C?C.getWorldPosition(b):b.copy(o.pos).add(new P(0,1.4,0)),b}function S(b,C,V){const et=V?C*2:C;b.hp-=et,o.hits++,M(V,et,b.hp<=0),kt.hit(V),b.kind!=="turret"&&(b.g.rotation.x=-.15,setTimeout(()=>b.g.rotation.x=0,90)),b.hp<=0&&(b.alive=!1,b.respawn=b.kind==="turret"?14:8,o.kills++,V&&o.heads++,o.xp+=b.pts+(V?5:0),Ns("kills10"),V&&Ns("head3"),Z((V?"Headshot! ":"Target down. ")+"+"+(b.pts+(V?5:0))+" XP"),Ft(b.g.position.clone().add(new P(0,1,0)),14,b.kind==="turret"?16738858:16777215),b.kind==="turret"&&kt.explode(),b.down=1,Vt())}function M(b,C,V){const et=Gt("hm");et.style.opacity="1",et.style.borderColor=V?"#ff4a5a":b?"#ffb02e":"#fff",setTimeout(()=>et.style.opacity="0",110);const ft=Gt("dn");ft.textContent=String(Math.round(C)),ft.style.color=b?"#ffb02e":"#fff",ft.style.opacity="1",ft.style.transform="translate(-50%,0)",setTimeout(()=>{ft.style.opacity="0"},380)}const k=new P,ct=new P,lt=new P;function dt(b){const C=ot(),V=U();if(o.fireCd>0||o.reloadT>0||o.swapT>0||o.dead)return;if(C.id==="knife"){o.fireCd=.55,a.shoot(),o.shootAnim=.3,kt.jump(),ct.set(-Math.sin(o.yaw),0,-Math.cos(o.yaw));for(const _t of t.tg){if(!_t.alive||_t.down>0)continue;const st=_t.g.position.x-o.pos.x,Lt=_t.g.position.z-o.pos.z;if(Math.hypot(st,Lt)<2.2&&st*ct.x+Lt*ct.z>.5){S(_t,40,!1);break}}return}if(!V)return;if(C.mag<=0){kt.empty(),o.fireCd=.25,C.res>0&&Q();return}C.mag--,o.fireCd=1/V.rate,o.shots++,o.shootAnim=.25,a.shoot(),kt.shot(V.sound),Xt=.05,o.recoilKick+=V.recoil*.006*(o.aim?.6:1),o.spread=Math.min(.06,o.spread+V.spread*.4);const et=V.spread*(o.aim?.45:1)*(o.crouch?.7:1)*(1+Math.min(1,Math.hypot(o.vel.x,o.vel.z)/6)*1.2)+o.spread*.4;s.getWorldPosition(k);const ft=new P;s.getWorldDirection(ft),Dt(lt);for(let _t=0;_t<V.pellets;_t++){const st=ft.clone();st.x+=(Math.random()-.5)*2*et,st.y+=(Math.random()-.5)*2*et,st.z+=(Math.random()-.5)*2*et,st.normalize();const Lt=wt(k.clone().addScaledVector(st,.6),st,V.range),Ut=k.clone().addScaledVector(st,Lt.t+.6);Nt(lt,Ut),Lt.kind==="tgt"&&Lt.tgt?(S(Lt.tgt,V.dmg*Math.max(.4,1-Lt.t/V.range*.5),Lt.head),Ft(Ut,4,16743002)):Lt.kind==="world"&&Ft(Ut,5)}C.mag===0&&C.res>0&&setTimeout(()=>Q(),250),Vt()}function It(b,C,V,et){let ft=ke(b,C);for(const _t of t.boxes)_t.y1>50||b>_t.x0-et*.5&&b<_t.x1+et*.5&&C>_t.z0-et*.5&&C<_t.z1+et*.5&&V>=_t.y1-.5&&(ft=Math.max(ft,_t.y1));return ft}function St(b,C){for(let V=0;V<2;V++)for(const et of t.boxes){if(b.y>=et.y1-.46||b.y+1.7<=et.y0)continue;const ft=Math.max(et.x0,Math.min(b.x,et.x1)),_t=Math.max(et.z0,Math.min(b.z,et.z1)),st=b.x-ft,Lt=b.z-_t,Ut=st*st+Lt*Lt;if(Ut<C*C)if(Ut>1e-8){const Kt=Math.sqrt(Ut),le=(C-Kt)/Kt;b.x+=st*le,b.z+=Lt*le}else{const Kt=b.x-et.x0,le=et.x1-b.x,de=b.z-et.z0,fe=et.z1-b.z,_e=Math.min(Kt,le,de,fe);_e===Kt?b.x=et.x0-C:_e===le?b.x=et.x1+C:_e===de?b.z=et.z0-C:b.z=et.z1+C}}b.x=Math.max(-He+1,Math.min(He-1,b.x)),b.z=Math.max(-He+1,Math.min(He-1,b.z))}let Tt=!1,Ot=0;const Yt=new P;function N(b){if(o.dead>0){o.dead-=b,o.dead<=0&&(o.hp=100,o.armor=0,o.pos.set(0,ke(0,6),6),o.vel.set(0,0,0),Gt("dead").style.display="none",Vt());return}let C=0,V=0;(c.KeyW||c.ArrowUp)&&(V+=1),(c.KeyS||c.ArrowDown)&&(V-=1),(c.KeyD||c.ArrowRight)&&(C+=1),(c.KeyA||c.ArrowLeft)&&(C-=1),x.id>=0&&(C+=x.x,V-=x.y);const et=Math.hypot(C,V);et>1&&(C/=et,V/=et);const ft=(c.ShiftLeft||c.ShiftRight||o.sprint)&&V>.3&&!o.aim&&!o.crouch&&o.reloadT<=0,_t=o.crouch?2.3:ft?8.2:o.aim?3:5.4,st=Math.sin(o.yaw),Lt=Math.cos(o.yaw);Yt.set((-st*V+Lt*C)*_t,0,(-Lt*V-st*C)*_t);const Ut=o.grounded?14:4;o.vel.x+=(Yt.x-o.vel.x)*Math.min(1,Ut*b),o.vel.z+=(Yt.z-o.vel.z)*Math.min(1,Ut*b),o.vel.y-=18*b,o.pos.x+=o.vel.x*b,o.pos.z+=o.vel.z*b,o.pos.y+=o.vel.y*b,St(o.pos,.42);const Kt=It(o.pos.x,o.pos.z,o.pos.y+.46,.42),le=o.grounded;o.pos.y<=Kt+.001&&o.vel.y<=0?(!le&&o.vel.y<-4&&(kt.land(),o.landT=.25),o.pos.y=Kt,o.vel.y=0,o.grounded=!0):o.pos.y>Kt+.15?o.grounded=!1:o.grounded&&o.vel.y<=0&&(o.pos.y+=(Kt-o.pos.y)*Math.min(1,14*b)),Tt=et>.1,Ot=Math.hypot(o.vel.x,o.vel.z),Tt&&o.grounded&&(o.step+=Ot*b,o.step>(ft?2.2:1.8)&&(o.step=0,kt.step(Ot)));const de=o.aim||o.fire||o.shootAnim>0||!Tt?o.yaw+Math.PI:Math.atan2(o.vel.x,o.vel.z);if(Tt||o.aim||o.fire){let fe=de-o.face;fe=Math.atan2(Math.sin(fe),Math.cos(fe)),o.face+=fe*Math.min(1,12*b)}o.t+=b,a.aiming=o.aim||o.fire,a._sp=ft,o.sprint=!!ft&&(c.ShiftLeft||c.ShiftRight||o.sprint)}function tt(b){const C=U(),V=o.aim&&C?C.zoom:1;s.fov+=(62/V-s.fov)*Math.min(1,b*12),s.updateProjectionMatrix();const et=o.pos.clone();et.y+=o.crouch?1.15:1.58;const ft=o.aim?C&&C.id==="sniper"?.6:1.9:3.4,_t=o.aim?.45:.6,st=.1,Lt=Math.cos(o.pitch),Ut=Math.sin(o.yaw)*Lt,Kt=Math.cos(o.yaw)*Lt,le=Math.sin(o.pitch),de=Math.cos(o.yaw),fe=-Math.sin(o.yaw);let _e=new P(et.x+Ut*ft+de*_t,et.y+le*ft+st,et.z+Kt*ft+fe*_t);const Mn=_e.clone().sub(et),Un=Mn.length();Mn.normalize();let Hi=Un;for(const F of t.boxes){const W=it(et,Mn,F,Un);W<Hi&&(Hi=Math.max(.4,W-.25))}_e=et.clone().addScaledVector(Mn,Hi);const cs=ke(_e.x,_e.z)+.3;_e.y<cs&&(_e.y=cs),s.position.lerp(_e,Math.min(1,b*20));const dr=new P(et.x-Ut*20+de*_t,et.y-le*20,et.z-Kt*20+fe*_t);s.lookAt(dr),Gt("sc").style.display=o.aim&&C&&C.id==="sniper"?"block":"none",Gt("xh").style.opacity=o.aim&&C&&C.id==="sniper"?"0":"1";const E=6+o.spread*220+Math.min(10,Ot*1.2);document.querySelectorAll(".xl").forEach((F,W)=>{const Y=F.style;W===0&&(Y.left=-(E+8)+"px"),W===1&&(Y.left=E-1+"px"),W===2&&(Y.top=-(E+8)+"px"),W===3&&(Y.top=E-1+"px")})}function j(b){for(const C of t.tg){if(!C.alive){C.down>0&&(C.down-=b*2,C.g.rotation.x=-Math.min(1.5,(1-C.down)*1.5*2),C.down<=0&&(C.g.visible=!1)),C.respawn-=b,C.respawn<=0&&(C.alive=!0,C.hp=C.max,C.g.visible=!0,C.g.rotation.x=0,C.g.position.copy(C.base),C.down=0);continue}if(C.ph+=b,C.kind==="rail"&&(C.g.position.x=C.base.x+Math.sin(C.ph*.9)*8),C.kind==="pop"){const V=Math.sin(C.ph*.5+C.base.x)>-.3;C.g.position.y=C.base.y+(V?0:-1.6),V||(C.g.visible=!0)}if(C.kind==="turret"){const V=o.pos.x-C.g.position.x,et=o.pos.z-C.g.position.z,ft=Math.hypot(V,et);if(C.g.userData.pivot,ft<38&&!o.dead&&(C.g.rotation.y=Math.atan2(V,et),C.nextShot-=b,C.nextShot<=0)){C.nextShot=1.6;const _t=new P(C.g.position.x,C.g.position.y+1.3,C.g.position.z),st=new P(o.pos.x,o.pos.y+1.1,o.pos.z),Lt=st.clone().sub(_t),Ut=Lt.length();Lt.normalize(),wt(_t,Lt,Ut,!0).kind==="none"&&(Nt(_t,st.clone().add(new P((Math.random()-.5)*1.5,Math.random()-.5,(Math.random()-.5)*1.5)),16726602,.02),kt.shot("smg"),Math.random()<.55&&O(6))}}}}function ut(b){for(let C=gt.length-1;C>=0;C--){const V=gt[C];V.l-=b,V.l<=0&&(n.remove(V.m),V.m.geometry.dispose(),gt.splice(C,1))}for(let C=bt.length-1;C>=0;C--){const V=bt[C];V.l-=b,V.v.y-=12*b,V.m.position.addScaledVector(V.v,b),V.l<=0&&(n.remove(V.m),bt.splice(C,1))}Xt-=b,Rt.intensity=Xt>0?60:0,Xt>0&&(Dt(lt),Rt.position.copy(lt));for(const C of t.picks)if(C.taken>0)C.taken-=b,C.taken<=0&&(C.g.visible=!0);else{const V=C.g.getObjectByName("it");V&&(V.rotation.y+=b*1.6)}}const mt=Gt("mm"),X=mt.getContext("2d");function Et(){X.clearRect(0,0,160,160),X.save(),X.translate(80,80),X.rotate(o.yaw);const b=80/55;X.fillStyle="#16284a",X.fillRect(-80,-80,160,160),X.strokeStyle="#ffffff22",X.lineWidth=1,X.strokeRect((-He-o.pos.x)*b,(-He-o.pos.z)*b,He*2*b,He*2*b),X.fillStyle="#3a4a3a";for(const C of t.boxes)C.y1>50||X.fillRect((C.x0-o.pos.x)*b,(C.z0-o.pos.z)*b,Math.max(2,(C.x1-C.x0)*b),Math.max(2,(C.z1-C.z0)*b));for(const C of t.tg)C.alive&&(X.fillStyle=C.kind==="turret"?"#ff9a2a":"#ff4a5a",X.beginPath(),X.arc((C.g.position.x-o.pos.x)*b,(C.g.position.z-o.pos.z)*b,2.5,0,6.3),X.fill());for(const C of t.picks)C.taken<=0&&(X.fillStyle=C.kind==="health"?"#3aff7a":C.kind==="armor"?"#4a9aff":"#ffe23a",X.fillRect((C.x-o.pos.x)*b-2,(C.z-o.pos.z)*b-2,4,4));X.restore(),X.fillStyle="#fff",X.beginPath(),X.moveTo(80,72),X.lineTo(86,88),X.lineTo(80,84),X.lineTo(74,88),X.closePath(),X.fill()}function Vt(){Gt("hpn").textContent=String(Math.round(o.hp)),Gt("hpb").style.width=o.hp+"%",Gt("arn").textContent=String(Math.round(o.armor)),Gt("arb").style.width=o.armor+"%";const b=ot(),C=U();Gt("wn").textContent=b.id==="knife"?"Combat Knife":C?C.name:"",Gt("am").textContent=C?b.mag+" / "+b.res:"-",Gt("sl").innerHTML=l.map((et,ft)=>`<div class="sk ${ft===o.slot?"sel":""}">${ft+1} ${et.id?et.id==="knife"?"KNIFE":Ti[et.id].name.split(" ")[0].toUpperCase():"-"}</div>`).join("");const V=t.tg.filter(et=>et.alive&&et.kind!=="turret").length;Gt("tc").innerHTML=`TARGETS DESTROYED <b style="color:#ffb02e">${o.kills}</b> &nbsp;|&nbsp; TARGETS REMAINING <b style="color:#22e4ff">${V}</b>`}function ae(){const b=(-o.yaw*180/Math.PI%360+360)%360,V=["N","NE","E","SE","S","SW","W","NW"][Math.round(b/45)%8];Gt("cmp").textContent=V+" "+Math.round(b)+"°"}function qt(){if(o.over)return;o.over=!0,pt=!1,g(!1),o.over=!0,document.exitPointerLock?.();const b=o.shots?Math.round(o.hits/o.shots*100):0,C=o.xp+10,V=20+o.kills*5,et=Fo(C);e.credits+=V,e.kills+=o.kills,e.headshots+=o.heads,e.shots+=o.shots,e.hits+=o.hits,e.matches++,e.history.push({t:Date.now(),mode:"Training",kills:o.kills,place:0,xp:C,time:Math.round(o.t)}),Gi();const ft=Ge(`<div class="modal on" style="z-index:50"><div class="mbox panel"><h3 class="hd" style="color:#22e4ff">Session results</h3>
        <div class="row"><div>Mode</div><div>Training</div></div><div class="row"><div>Survival time</div><div>${Math.floor(o.t/60)}:${String(Math.floor(o.t%60)).padStart(2,"0")}</div></div><div class="row"><div>Targets destroyed</div><div>${o.kills}</div></div><div class="row"><div>Headshots</div><div>${o.heads}</div></div><div class="row"><div>Shots fired / accuracy</div><div>${o.shots} / ${b}%</div></div><div class="row"><div>Items collected</div><div>${o.loot}</div></div>
        <div class="row"><div>XP earned</div><div style="color:#ffb02e">+${C}${et?" (LEVEL UP x"+et+")":""}</div></div><div class="row"><div>Credits earned</div><div style="color:#ffb02e">+${V}</div></div><div class="row"><div>Placement</div><div>Not ranked in Training</div></div>
        <div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap"><button class="btn gh" id="rSt">View statistics</button><button class="btn" id="rAg">Play again</button><button class="btn am" id="rLb">Return to lobby</button></div></div></div>`);u.appendChild(ft),ft.style.pointerEvents="auto",kt.confirm();const _t=()=>{removeEventListener("keydown",v),removeEventListener("keyup",f),removeEventListener("mousemove",d),removeEventListener("mousedown",y),removeEventListener("mouseup",_),removeEventListener("wheel",T),removeEventListener("contextmenu",D),removeEventListener("resize",r),document.removeEventListener("pointerlockchange",A),p.remove(),n.remove(a.root,s,Rt),gt.forEach(st=>n.remove(st.m)),bt.forEach(st=>n.remove(st.m))};Gt("rLb").onclick=async()=>{_t(),await rs(u,400),u.remove(),i()},Gt("rAg").onclick=async()=>{_t(),await rs(u,300),u.remove(),await Ec(),i()},Gt("rSt").onclick=()=>{ii("Lifetime: "+e.kills+" targets, "+e.headshots+" headshots, "+(e.shots?Math.round(e.hits/e.shots*100):0)+"% accuracy")}}let pt=!0;const I=new lc;let xt="";l[2].id="pistol",o.slot=2,G(),Vt(),ii(h?"Left stick moves, right side looks":"Click the screen to capture the mouse"),Z("Training range: shoot targets, pick up loot"),window.__fs={st:o,slots:l,W:t,hurt:O,finish:qt,cam:s,ch:a,castRay:wt,take:L,swap:nt};function Mt(){if(!pt)return;requestAnimationFrame(Mt);const b=Math.min(.05,I.getDelta());if(!o.paused){if(o.fireCd=Math.max(0,o.fireCd-b),o.swapT=Math.max(0,o.swapT-b),o.shootAnim=Math.max(0,o.shootAnim-b),o.landT=Math.max(0,o.landT-b),o.spread=Math.max(0,o.spread-b*.08),o.recoilKick*=Math.pow(.001,b),o.recoilKick>5e-4&&(o.pitch+=o.recoilKick*b*18),o.reloadT>0){const st=U();if(o.reloadT-=b,st&&o.reloadN===0&&o.reloadT<st.reload*.5&&(o.reloadN=1,kt.reload(1)),o.reloadT<=0){const Lt=ot();if(st){const Ut=st.mag-Lt.mag,Kt=Math.min(Ut,Lt.res);Lt.mag+=Kt,Lt.res-=Kt}Vt()}}N(b);const C=U();o.fire&&(C?C.auto||o.fireCd<=0:ot().id==="knife")?dt():!o.fire&&C&&C.auto,j(b),ut(b);let V="idle";const et=a._sp;o.grounded?o.landT>0?V="land":o.reloadT>0?V="reload":o.shootAnim>0?V="shoot":o.crouch?V=Tt?"crouchwalk":"crouch":Tt&&(V=et?"sprint":Ot>4.8?"run":"walk"):V="jump",o.dead>0&&(V="victory"),a.root.position.copy(o.pos),a.root.rotation.y=o.face,a.update(b,V,V==="walk"||V==="run"||V==="sprint"?Math.max(.6,Ot/5.4):1);const ft=yt(),_t=Gt("pr");ft?(_t.style.display="block",_t.textContent=(h?"USE":"E")+" - "+(ft.kind==="weapon"?"Pick up "+Ti[ft.w].name:ft.kind==="ammo"?"Take ammo":ft.kind==="health"?"Use medkit":"Equip armor plate")):_t.style.display="none";for(const st of t.zones)Math.hypot(o.pos.x-st.x,o.pos.z-st.z)<st.r&&xt!==st.n&&(xt=st.n,Gt("zn").textContent=st.n.toUpperCase(),o.visited.has(st.n)||(o.visited.add(st.n),Ns("explore2"),Z("Discovered: "+st.n)));o.hurt>0&&(o.hurt-=b),t.sun.position.set(o.pos.x-60,70,o.pos.z+40),t.sun.target.position.copy(o.pos),t.sun.target.updateMatrixWorld(),tt(b),Et(),ae()}mn.render(n,s)}Mt()})}async function P0(){const i=location.search,t=/[?&]fast=/.test(i);/[?&]nointro=/.test(i)||await i0(),m0();const n=[{label:"Loading game fonts",group:"assets",weight:2,run:async()=>{await Promise.all([document.fonts.load("28px Lilita"),document.fonts.load("800 16px Exo")])}},..._0.map(s=>({label:"Generating texture: "+s,group:"assets",weight:1,run:()=>{gc(s)}})),{label:"Starting audio engine",group:"assets",weight:1,run:()=>{kt.init(),kt.setVol("master",ie.master),kt.setVol("music",ie.music),kt.setVol("sfx",ie.sfx)}},{label:"Connecting to servers",group:"server",weight:2,run:async()=>(await new Promise(s=>setTimeout(s,t?10:500)),"offline")},{label:"Building characters and weapons",group:"battlefield",weight:3,run:()=>{const s=new bo,r=new A0({outfit:0,helmet:0,back:0,gloves:0,boots:0,accent:0});s.add(r.root),tr.forEach(a=>s.add(ur(a))),s.add(new Do(16777215,4473924,1)),mn.compile(s,new Fe)}},{label:"Preparing training battlefield",group:"battlefield",weight:5,run:()=>{Sc()}}];for(await r0(n),await p0();;)await R0(),await Ec()}P0().catch(i=>{console.error(i),document.body.insertAdjacentHTML("beforeend",'<pre style="position:fixed;z-index:99;color:#f66;top:0;left:0;padding:10px">'+String(i)+"</pre>")});
