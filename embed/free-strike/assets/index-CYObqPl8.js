(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mo="160",_c=0,zo=1,vc=2,_l=1,vl=2,An=3,qn=0,We=1,_n=2,Hn=0,Ci=1,Bo=2,ko=3,Go=4,xc=5,ei=100,Mc=101,yc=102,Ho=103,Vo=104,Sc=200,Ec=201,wc=202,bc=203,to=204,eo=205,Tc=206,Ac=207,Rc=208,Cc=209,Lc=210,Pc=211,Dc=212,Uc=213,Ic=214,Nc=0,Oc=1,Fc=2,Hs=3,zc=4,Bc=5,kc=6,Gc=7,xl=0,Hc=1,Vc=2,Vn=0,Wc=1,Xc=2,qc=3,Ml=4,Yc=5,$c=6,yl=300,Pi=301,Di=302,no=303,io=304,tr=306,Vs=1e3,dn=1001,so=1002,Ve=1003,Wo=1004,gr=1005,on=1006,Kc=1007,ts=1008,Wn=1009,jc=1010,Jc=1011,go=1012,Sl=1013,kn=1014,Gn=1015,es=1016,El=1017,wl=1018,ri=1020,Zc=1021,fn=1023,Qc=1024,th=1025,oi=1026,Ui=1027,eh=1028,bl=1029,nh=1030,Tl=1031,Al=1033,_r=33776,vr=33777,xr=33778,Mr=33779,Xo=35840,qo=35841,Yo=35842,$o=35843,Rl=36196,Ko=37492,jo=37496,Jo=37808,Zo=37809,Qo=37810,ta=37811,ea=37812,na=37813,ia=37814,sa=37815,ra=37816,oa=37817,aa=37818,la=37819,ca=37820,ha=37821,yr=36492,ua=36494,da=36495,ih=36283,fa=36284,pa=36285,ma=36286,Cl=3e3,ai=3001,sh=3200,rh=3201,Ll=0,oh=1,an="",be="srgb",Dn="srgb-linear",_o="display-p3",er="display-p3-linear",Ws="linear",me="srgb",Xs="rec709",qs="p3",hi=7680,ga=519,ah=512,lh=513,ch=514,Pl=515,hh=516,uh=517,dh=518,fh=519,_a=35044,va="300 es",ro=1035,Cn=2e3,Ys=2001;class Oi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sr=Math.PI/180,$s=180/Math.PI;function ss(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function ph(i,t){return(i%t+t)%t}function Er(i,t,e){return(1-e)*i+e*t}function xa(i){return(i&i-1)===0&&i!==0}function oo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ne{constructor(t,e,n,s,r,a,o,l,c){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],m=n[5],_=n[8],g=s[0],f=s[3],d=s[6],y=s[1],M=s[4],w=s[7],D=s[2],A=s[5],R=s[8];return r[0]=a*g+o*y+l*D,r[3]=a*f+o*M+l*A,r[6]=a*d+o*w+l*R,r[1]=c*g+h*y+u*D,r[4]=c*f+h*M+u*A,r[7]=c*d+h*w+u*R,r[2]=p*g+m*y+_*D,r[5]=p*f+m*M+_*A,r[8]=p*d+m*w+_*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,m=c*r-a*l,_=e*u+n*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=p*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=m*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wr.makeScale(t,e)),this}rotate(t){return this.premultiply(wr.makeRotation(-t)),this}translate(t,e){return this.premultiply(wr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wr=new ne;function Dl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mh(){const i=Ks("canvas");return i.style.display="block",i}const Ma={};function Ji(i){i in Ma||(Ma[i]=!0,console.warn(i))}const ya=new ne().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Sa=new ne().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ls={[Dn]:{transfer:Ws,primaries:Xs,toReference:i=>i,fromReference:i=>i},[be]:{transfer:me,primaries:Xs,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[er]:{transfer:Ws,primaries:qs,toReference:i=>i.applyMatrix3(Sa),fromReference:i=>i.applyMatrix3(ya)},[_o]:{transfer:me,primaries:qs,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Sa),fromReference:i=>i.applyMatrix3(ya).convertLinearToSRGB()}},gh=new Set([Dn,er]),he={enabled:!0,_workingColorSpace:Dn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!gh.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=ls[t].toReference,s=ls[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ls[i].primaries},getTransfer:function(i){return i===an?Ws:ls[i].transfer}};function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ui;class Ul{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ui===void 0&&(ui=Ks("canvas")),ui.width=t.width,ui.height=t.height;const n=ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ks("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _h=0;class Il{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=ss(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tr(s[a].image)):r.push(Tr(s[a]))}else r=Tr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Tr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vh=0;class $e extends Oi{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=dn,s=dn,r=on,a=ts,o=fn,l=Wn,c=$e.DEFAULT_ANISOTROPY,h=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=ss(),this.name="",this.source=new Il(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ji("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ai?be:an),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case dn:t.x=t.x<0?0:1;break;case so:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case dn:t.y=t.y<0?0:1;break;case so:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ji("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===be?ai:Cl}set encoding(t){Ji("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ai?be:an}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=yl;$e.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,s=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],m=l[5],_=l[9],g=l[2],f=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-g)<.01&&Math.abs(_-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+g)<.1&&Math.abs(_+f)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,w=(m+1)/2,D=(d+1)/2,A=(h+p)/4,R=(u+g)/4,k=(_+f)/4;return M>w&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=R/n):w>D?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=A/s,r=k/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=k/r),this.set(n,s,r,e),this}let y=Math.sqrt((f-_)*(f-_)+(u-g)*(u-g)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(f-_)/y,this.y=(u-g)/y,this.z=(p-h)/y,this.w=Math.acos((c+m+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xh extends Oi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const s={width:t,height:e,depth:1};n.encoding!==void 0&&(Ji("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ai?be:an),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new $e(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Il(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends xh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Nl extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mh extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const p=r[a+0],m=r[a+1],_=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=_,t[e+3]=g;return}if(u!==g||l!==p||c!==m||h!==_){let f=1-o;const d=l*p+c*m+h*_+u*g,y=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const D=Math.sqrt(M),A=Math.atan2(D,d*y);f=Math.sin(f*A)/D,o=Math.sin(o*A)/D}const w=o*y;if(l=l*f+p*w,c=c*f+m*w,h=h*f+_*w,u=u*f+g*w,f===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*u+l*m-c*p,t[e+1]=l*_+h*p+c*u-o*m,t[e+2]=c*_+h*m+o*p-l*u,t[e+3]=h*_-o*u-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*m*_,this._y=c*m*u-p*h*_,this._z=c*h*_+p*m*u,this._w=c*h*u-p*m*_;break;case"YXZ":this._x=p*h*u+c*m*_,this._y=c*m*u-p*h*_,this._z=c*h*_-p*m*u,this._w=c*h*u+p*m*_;break;case"ZXY":this._x=p*h*u-c*m*_,this._y=c*m*u+p*h*_,this._z=c*h*_+p*m*u,this._w=c*h*u-p*m*_;break;case"ZYX":this._x=p*h*u-c*m*_,this._y=c*m*u+p*h*_,this._z=c*h*_-p*m*u,this._w=c*h*u+p*m*_;break;case"YZX":this._x=p*h*u+c*m*_,this._y=c*m*u+p*h*_,this._z=c*h*_-p*m*u,this._w=c*h*u-p*m*_;break;case"XZY":this._x=p*h*u-c*m*_,this._y=c*m*u-p*h*_,this._z=c*h*_+p*m*u,this._w=c*h*u+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){const m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){const m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ea.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ea.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ar.copy(this).projectOnVector(t),this.sub(Ar)}reflect(t){return this.sub(Ar.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ar=new P,Ea=new rs;class Fi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cs.copy(n.boundingBox)),cs.applyMatrix4(t.matrixWorld),this.union(cs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),hs.subVectors(this.max,Wi),di.subVectors(t.a,Wi),fi.subVectors(t.b,Wi),pi.subVectors(t.c,Wi),In.subVectors(fi,di),Nn.subVectors(pi,fi),Kn.subVectors(di,pi);let e=[0,-In.z,In.y,0,-Nn.z,Nn.y,0,-Kn.z,Kn.y,In.z,0,-In.x,Nn.z,0,-Nn.x,Kn.z,0,-Kn.x,-In.y,In.x,0,-Nn.y,Nn.x,0,-Kn.y,Kn.x,0];return!Rr(e,di,fi,pi,hs)||(e=[1,0,0,0,1,0,0,0,1],!Rr(e,di,fi,pi,hs))?!1:(us.crossVectors(In,Nn),e=[us.x,us.y,us.z],Rr(e,di,fi,pi,hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yn=[new P,new P,new P,new P,new P,new P,new P,new P],ln=new P,cs=new Fi,di=new P,fi=new P,pi=new P,In=new P,Nn=new P,Kn=new P,Wi=new P,hs=new P,us=new P,jn=new P;function Rr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){jn.fromArray(i,r);const o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const yh=new Fi,Xi=new P,Cr=new P;class nr{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);const e=Xi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(Cr)),this.expandByPoint(Xi.copy(t.center).sub(Cr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new P,Lr=new P,ds=new P,On=new P,Pr=new P,fs=new P,Dr=new P;class vo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lr.copy(t).add(e).multiplyScalar(.5),ds.copy(e).sub(t).normalize(),On.copy(this.origin).sub(Lr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ds),o=On.dot(this.direction),l=-On.dot(ds),c=On.lengthSq(),h=Math.abs(1-a*a);let u,p,m,_;if(h>0)if(u=a*l-o,p=a*o-l,_=r*h,u>=0)if(p>=-_)if(p<=_){const g=1/h;u*=g,p*=g,m=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;else p<=-_?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c):p<=_?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lr).addScaledVector(ds,p),m}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);const n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,s,r){Pr.subVectors(e,t),fs.subVectors(n,t),Dr.crossVectors(Pr,fs);let a=this.direction.dot(Dr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;On.subVectors(this.origin,t);const l=o*this.direction.dot(fs.crossVectors(On,fs));if(l<0)return null;const c=o*this.direction.dot(Pr.cross(On));if(c<0||l+c>a)return null;const h=-o*On.dot(Dr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,n,s,r,a,o,l,c,h,u,p,m,_,g,f){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,p,m,_,g,f)}set(t,e,n,s,r,a,o,l,c,h,u,p,m,_,g,f){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=m,d[7]=_,d[11]=g,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/mi.setFromMatrixColumn(t,0).length(),r=1/mi.setFromMatrixColumn(t,1).length(),a=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=a*h,m=a*u,_=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+_*c,e[5]=p-g*c,e[9]=-o*l,e[2]=g-p*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){const p=l*h,m=l*u,_=c*h,g=c*u;e[0]=p+g*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=g+p*o,e[10]=a*l}else if(t.order==="ZXY"){const p=l*h,m=l*u,_=c*h,g=c*u;e[0]=p-g*o,e[4]=-a*u,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=g-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const p=a*h,m=a*u,_=o*h,g=o*u;e[0]=l*h,e[4]=_*c-m,e[8]=p*c+g,e[1]=l*u,e[5]=g*c+p,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,m=a*c,_=o*l,g=o*c;e[0]=l*h,e[4]=g-p*u,e[8]=_*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+_,e[10]=p-g*u}else if(t.order==="XZY"){const p=a*l,m=a*c,_=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+g,e[5]=a*h,e[9]=m*u-_,e[2]=_*u-m,e[6]=o*h,e[10]=g*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sh,t,Eh)}lookAt(t,e,n){const s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Fn.crossVectors(n,je),Fn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Fn.crossVectors(n,je)),Fn.normalize(),ps.crossVectors(je,Fn),s[0]=Fn.x,s[4]=ps.x,s[8]=je.x,s[1]=Fn.y,s[5]=ps.y,s[9]=je.y,s[2]=Fn.z,s[6]=ps.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],m=n[13],_=n[2],g=n[6],f=n[10],d=n[14],y=n[3],M=n[7],w=n[11],D=n[15],A=s[0],R=s[4],k=s[8],v=s[12],b=s[1],X=s[5],q=s[9],rt=s[13],U=s[2],G=s[6],K=s[10],et=s[14],Z=s[3],st=s[7],nt=s[11],dt=s[15];return r[0]=a*A+o*b+l*U+c*Z,r[4]=a*R+o*X+l*G+c*st,r[8]=a*k+o*q+l*K+c*nt,r[12]=a*v+o*rt+l*et+c*dt,r[1]=h*A+u*b+p*U+m*Z,r[5]=h*R+u*X+p*G+m*st,r[9]=h*k+u*q+p*K+m*nt,r[13]=h*v+u*rt+p*et+m*dt,r[2]=_*A+g*b+f*U+d*Z,r[6]=_*R+g*X+f*G+d*st,r[10]=_*k+g*q+f*K+d*nt,r[14]=_*v+g*rt+f*et+d*dt,r[3]=y*A+M*b+w*U+D*Z,r[7]=y*R+M*X+w*G+D*st,r[11]=y*k+M*q+w*K+D*nt,r[15]=y*v+M*rt+w*et+D*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],m=t[14],_=t[3],g=t[7],f=t[11],d=t[15];return _*(+r*l*u-s*c*u-r*o*p+n*c*p+s*o*m-n*l*m)+g*(+e*l*m-e*c*p+r*a*p-s*a*m+s*c*h-r*l*h)+f*(+e*c*u-e*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+d*(-s*o*h-e*l*u+e*o*p+s*a*u-n*a*p+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],m=t[11],_=t[12],g=t[13],f=t[14],d=t[15],y=u*f*c-g*p*c+g*l*m-o*f*m-u*l*d+o*p*d,M=_*p*c-h*f*c-_*l*m+a*f*m+h*l*d-a*p*d,w=h*g*c-_*u*c+_*o*m-a*g*m-h*o*d+a*u*d,D=_*u*l-h*g*l-_*o*p+a*g*p+h*o*f-a*u*f,A=e*y+n*M+s*w+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=y*R,t[1]=(g*p*r-u*f*r-g*s*m+n*f*m+u*s*d-n*p*d)*R,t[2]=(o*f*r-g*l*r+g*s*c-n*f*c-o*s*d+n*l*d)*R,t[3]=(u*l*r-o*p*r-u*s*c+n*p*c+o*s*m-n*l*m)*R,t[4]=M*R,t[5]=(h*f*r-_*p*r+_*s*m-e*f*m-h*s*d+e*p*d)*R,t[6]=(_*l*r-a*f*r-_*s*c+e*f*c+a*s*d-e*l*d)*R,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*m+e*l*m)*R,t[8]=w*R,t[9]=(_*u*r-h*g*r-_*n*m+e*g*m+h*n*d-e*u*d)*R,t[10]=(a*g*r-_*o*r+_*n*c-e*g*c-a*n*d+e*o*d)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*m-e*o*m)*R,t[12]=D*R,t[13]=(h*g*s-_*u*s+_*n*p-e*g*p-h*n*f+e*u*f)*R,t[14]=(_*o*s-a*g*s-_*n*l+e*g*l+a*n*f-e*o*f)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*p+e*o*p)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,m=r*h,_=r*u,g=a*h,f=a*u,d=o*u,y=l*c,M=l*h,w=l*u,D=n.x,A=n.y,R=n.z;return s[0]=(1-(g+d))*D,s[1]=(m+w)*D,s[2]=(_-M)*D,s[3]=0,s[4]=(m-w)*A,s[5]=(1-(p+d))*A,s[6]=(f+y)*A,s[7]=0,s[8]=(_+M)*R,s[9]=(f-y)*R,s[10]=(1-(p+g))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=mi.set(s[0],s[1],s[2]).length();const a=mi.set(s[4],s[5],s[6]).length(),o=mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],cn.copy(this);const c=1/r,h=1/a,u=1/o;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Cn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s);let m,_;if(o===Cn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ys)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Cn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),p=(e+t)*c,m=(n+s)*h;let _,g;if(o===Cn)_=(a+r)*u,g=-2*u;else if(o===Ys)_=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const mi=new P,cn=new Ee,Sh=new P(0,0,0),Eh=new P(1,1,1),Fn=new P,ps=new P,je=new P,wa=new Ee,ba=new rs;class ir{constructor(t=0,e=0,n=0,s=ir.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ba.setFromEuler(this),this.setFromQuaternion(ba,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ir.DEFAULT_ORDER="XYZ";class xo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wh=0;const Ta=new P,gi=new rs,En=new Ee,ms=new P,qi=new P,bh=new P,Th=new rs,Aa=new P(1,0,0),Ra=new P(0,1,0),Ca=new P(0,0,1),Ah={type:"added"},Rh={type:"removed"};class Te extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new P,e=new ir,n=new rs,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ne}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(Aa,t)}rotateY(t){return this.rotateOnAxis(Ra,t)}rotateZ(t){return this.rotateOnAxis(Ca,t)}translateOnAxis(t,e){return Ta.copy(t).applyQuaternion(this.quaternion),this.position.add(Ta.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Aa,t)}translateY(t){return this.translateOnAxis(Ra,t)}translateZ(t){return this.translateOnAxis(Ca,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ms.copy(t):ms.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(qi,ms,this.up):En.lookAt(ms,qi,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),gi.setFromRotationMatrix(En),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Ah)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rh)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,t,bh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,Th,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Te.DEFAULT_UP=new P(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new P,wn=new P,Ur=new P,bn=new P,_i=new P,vi=new P,La=new P,Ir=new P,Nr=new P,Or=new P;let gs=!1;class un{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),wn.subVectors(n,e),Ur.subVectors(t,e);const a=hn.dot(hn),o=hn.dot(wn),l=hn.dot(Ur),c=wn.dot(wn),h=wn.dot(Ur),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const p=1/u,m=(c*l-o*h)*p,_=(a*h-o*l)*p;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getUV(t,e,n,s,r,a,o,l){return gs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),gs=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bn.x),l.addScaledVector(a,bn.y),l.addScaledVector(o,bn.z),l)}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),wn.subVectors(t,e),hn.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),hn.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return gs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),gs=!0),un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;_i.subVectors(s,n),vi.subVectors(r,n),Ir.subVectors(t,n);const l=_i.dot(Ir),c=vi.dot(Ir);if(l<=0&&c<=0)return e.copy(n);Nr.subVectors(t,s);const h=_i.dot(Nr),u=vi.dot(Nr);if(h>=0&&u<=h)return e.copy(s);const p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(_i,a);Or.subVectors(t,r);const m=_i.dot(Or),_=vi.dot(Or);if(_>=0&&m<=_)return e.copy(r);const g=m*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(vi,o);const f=h*_-m*u;if(f<=0&&u-h>=0&&m-_>=0)return La.subVectors(r,s),o=(u-h)/(u-h+(m-_)),e.copy(s).addScaledVector(La,o);const d=1/(f+g+p);return a=g*d,o=p*d,e.copy(n).addScaledVector(_i,a).addScaledVector(vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ol={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},_s={h:0,s:0,l:0};function Fr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=ph(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fr(a,r,t+1/3),this.g=Fr(a,r,t),this.b=Fr(a,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=Ol[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return he.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ue(Oe.r*255,0,255))*65536+Math.round(Ue(Oe.g*255,0,255))*256+Math.round(Ue(Oe.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=be){he.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(_s);const n=Er(zn.h,_s.h,e),s=Er(zn.s,_s.s,e),r=Er(zn.l,_s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new te;te.NAMES=Ol;let Ch=0;class zi extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Ci,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=eo,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ga,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==to&&(n.blendSrc=this.blendSrc),this.blendDst!==eo&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ga&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fe extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new P,vs=new Pt;class Qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_a,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vs.fromBufferAttribute(this,e),vs.applyMatrix3(t),this.setXY(e,vs.x,vs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_a&&(t.usage=this.usage),t}}class Fl extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zl extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Lh=0;const en=new Ee,zr=new Te,xi=new P,Je=new Fi,Yi=new Fi,Pe=new P;class Xe extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dl(t)?zl:Fl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return zr.lookAt(t),zr.updateMatrix(),this.applyMatrix4(zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ge(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Je.min,Yi.min),Je.expandByPoint(Pe),Pe.addVectors(Je.max,Yi.max),Je.expandByPoint(Pe)):(Je.expandByPoint(Yi.min),Je.expandByPoint(Yi.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pe.fromBufferAttribute(o,c),l&&(xi.fromBufferAttribute(t,c),Pe.add(xi)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<o;b++)c[b]=new P,h[b]=new P;const u=new P,p=new P,m=new P,_=new Pt,g=new Pt,f=new Pt,d=new P,y=new P;function M(b,X,q){u.fromArray(s,b*3),p.fromArray(s,X*3),m.fromArray(s,q*3),_.fromArray(a,b*2),g.fromArray(a,X*2),f.fromArray(a,q*2),p.sub(u),m.sub(u),g.sub(_),f.sub(_);const rt=1/(g.x*f.y-f.x*g.y);isFinite(rt)&&(d.copy(p).multiplyScalar(f.y).addScaledVector(m,-g.y).multiplyScalar(rt),y.copy(m).multiplyScalar(g.x).addScaledVector(p,-f.x).multiplyScalar(rt),c[b].add(d),c[X].add(d),c[q].add(d),h[b].add(y),h[X].add(y),h[q].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:n.length}]);for(let b=0,X=w.length;b<X;++b){const q=w[b],rt=q.start,U=q.count;for(let G=rt,K=rt+U;G<K;G+=3)M(n[G+0],n[G+1],n[G+2])}const D=new P,A=new P,R=new P,k=new P;function v(b){R.fromArray(r,b*3),k.copy(R);const X=c[b];D.copy(X),D.sub(R.multiplyScalar(R.dot(X))).normalize(),A.crossVectors(k,X);const rt=A.dot(h[b])<0?-1:1;l[b*4]=D.x,l[b*4+1]=D.y,l[b*4+2]=D.z,l[b*4+3]=rt}for(let b=0,X=w.length;b<X;++b){const q=w[b],rt=q.start,U=q.count;for(let G=rt,K=rt+U;G<K;G+=3)v(n[G+0]),v(n[G+1]),v(n[G+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let p=0,m=t.count;p<m;p+=3){const _=t.getX(p+0),g=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h);let m=0,_=0;for(let g=0,f=l.length;g<f;g++){o.isInterleavedBufferAttribute?m=l[g]*o.data.stride+o.offset:m=l[g]*h;for(let d=0;d<h;d++)p[_++]=c[m++]}return new Qe(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const p=c[h],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){const m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pa=new Ee,Jn=new vo,xs=new nr,Da=new P,Mi=new P,yi=new P,Si=new P,Br=new P,Ms=new P,ys=new Pt,Ss=new Pt,Es=new Pt,Ua=new P,Ia=new P,Na=new P,ws=new P,bs=new P;class At extends Te{constructor(t=new Xe,e=new fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ms.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Br.fromBufferAttribute(u,t),a?Ms.addScaledVector(Br,h):Ms.addScaledVector(Br.sub(e),h))}e.add(Ms)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(r),Jn.copy(t.ray).recast(t.near),!(xs.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(xs,Da)===null||Jn.origin.distanceToSquared(Da)>(t.far-t.near)**2))&&(Pa.copy(r).invert(),Jn.copy(t.ray).applyMatrix4(Pa),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=p.length;_<g;_++){const f=p[_],d=a[f.materialIndex],y=Math.max(f.start,m.start),M=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let w=y,D=M;w<D;w+=3){const A=o.getX(w),R=o.getX(w+1),k=o.getX(w+2);s=Ts(this,d,t,n,c,h,u,A,R,k),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let f=_,d=g;f<d;f+=3){const y=o.getX(f),M=o.getX(f+1),w=o.getX(f+2);s=Ts(this,a,t,n,c,h,u,y,M,w),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=p.length;_<g;_++){const f=p[_],d=a[f.materialIndex],y=Math.max(f.start,m.start),M=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let w=y,D=M;w<D;w+=3){const A=w,R=w+1,k=w+2;s=Ts(this,d,t,n,c,h,u,A,R,k),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let f=_,d=g;f<d;f+=3){const y=f,M=f+1,w=f+2;s=Ts(this,a,t,n,c,h,u,y,M,w),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function Ph(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qn,o),l===null)return null;bs.copy(o),bs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(bs);return c<e.near||c>e.far?null:{distance:c,point:bs.clone(),object:i}}function Ts(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Mi),i.getVertexPosition(l,yi),i.getVertexPosition(c,Si);const h=Ph(i,t,e,n,Mi,yi,Si,ws);if(h){s&&(ys.fromBufferAttribute(s,o),Ss.fromBufferAttribute(s,l),Es.fromBufferAttribute(s,c),h.uv=un.getInterpolation(ws,Mi,yi,Si,ys,Ss,Es,new Pt)),r&&(ys.fromBufferAttribute(r,o),Ss.fromBufferAttribute(r,l),Es.fromBufferAttribute(r,c),h.uv1=un.getInterpolation(ws,Mi,yi,Si,ys,Ss,Es,new Pt),h.uv2=h.uv1),a&&(Ua.fromBufferAttribute(a,o),Ia.fromBufferAttribute(a,l),Na.fromBufferAttribute(a,c),h.normal=un.getInterpolation(ws,Mi,yi,Si,Ua,Ia,Na,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new P,materialIndex:0};un.getNormal(Mi,yi,Si,u.normal),h.face=u}return h}class zt extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let p=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function _(g,f,d,y,M,w,D,A,R,k,v){const b=w/R,X=D/k,q=w/2,rt=D/2,U=A/2,G=R+1,K=k+1;let et=0,Z=0;const st=new P;for(let nt=0;nt<K;nt++){const dt=nt*X-rt;for(let pt=0;pt<G;pt++){const L=pt*b-q;st[g]=L*y,st[f]=dt*M,st[d]=U,c.push(st.x,st.y,st.z),st[g]=0,st[f]=0,st[d]=A>0?1:-1,h.push(st.x,st.y,st.z),u.push(pt/R),u.push(1-nt/k),et+=1}}for(let nt=0;nt<k;nt++)for(let dt=0;dt<R;dt++){const pt=p+dt+G*nt,L=p+dt+G*(nt+1),O=p+(dt+1)+G*(nt+1),j=p+(dt+1)+G*nt;l.push(pt,L,j),l.push(L,O,j),Z+=6}o.addGroup(m,Z,v),m+=Z,p+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ii(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=Ii(i[e]);for(const s in n)t[s]=n[s]}return t}function Dh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bl(i){return i.getRenderTarget()===null?i.outputColorSpace:he.workingColorSpace}const Uh={clone:Ii,merge:Be};var Ih=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ih,this.fragmentShader=Nh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=Dh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kl extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Cn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Fe extends kl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=$s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ei=-90,wi=1;class Oh extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fe(Ei,wi,t,e);s.layers=this.layers,this.add(s);const r=new Fe(Ei,wi,t,e);r.layers=this.layers,this.add(r);const a=new Fe(Ei,wi,t,e);a.layers=this.layers,this.add(a);const o=new Fe(Ei,wi,t,e);o.layers=this.layers,this.add(o);const l=new Fe(Ei,wi,t,e);l.layers=this.layers,this.add(l);const c=new Fe(Ei,wi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Gl extends $e{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Pi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fh extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Ji("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ai?be:an),this.texture=new Gl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zt(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Hn});r.uniforms.tEquirect.value=e;const a=new At(s,r),o=e.minFilter;return e.minFilter===ts&&(e.minFilter=on),new Oh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const kr=new P,zh=new P,Bh=new ne;class Qn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=kr.subVectors(n,e).cross(zh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(kr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Bh.getNormalMatrix(t),s=this.coplanarPoint(kr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zn=new nr,As=new P;class Mo{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],m=s[8],_=s[9],g=s[10],f=s[11],d=s[12],y=s[13],M=s[14],w=s[15];if(n[0].setComponents(l-r,p-c,f-m,w-d).normalize(),n[1].setComponents(l+r,p+c,f+m,w+d).normalize(),n[2].setComponents(l+a,p+h,f+_,w+y).normalize(),n[3].setComponents(l-a,p-h,f-_,w-y).normalize(),n[4].setComponents(l-o,p-u,f-g,w-M).normalize(),e===Cn)n[5].setComponents(l+o,p+u,f+g,w+M).normalize();else if(e===Ys)n[5].setComponents(o,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){return Zn.center.set(0,0,0),Zn.radius=.7071067811865476,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(As.x=s.normal.x>0?t.max.x:t.min.x,As.y=s.normal.y>0?t.max.y:t.min.y,As.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(As)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kh(i,t){const e=t.isWebGL2,n=new WeakMap;function s(c,h){const u=c.array,p=c.usage,m=u.byteLength,_=i.createBuffer();i.bindBuffer(h,_),i.bufferData(h,u,p),c.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)g=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,u){const p=h.array,m=h._updateRange,_=h.updateRanges;if(i.bindBuffer(u,c),m.count===-1&&_.length===0&&i.bufferSubData(u,0,p),_.length!==0){for(let g=0,f=_.length;g<f;g++){const d=_[g];e?i.bufferSubData(u,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count):i.bufferSubData(u,d.start*p.BYTES_PER_ELEMENT,p.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(u,m.offset*p.BYTES_PER_ELEMENT,p,m.offset,m.count):i.bufferSubData(u,m.offset*p.BYTES_PER_ELEMENT,p.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const p=n.get(c);(!p||p.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}class Pn extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,m=[],_=[],g=[],f=[];for(let d=0;d<h;d++){const y=d*p-a;for(let M=0;M<c;M++){const w=M*u-r;_.push(w,-y,0),g.push(0,0,1),f.push(M/o),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){const M=y+c*d,w=y+c*(d+1),D=y+1+c*(d+1),A=y+1+c*d;m.push(M,w,A),m.push(w,D,A)}this.setIndex(m),this.setAttribute("position",new ge(_,3)),this.setAttribute("normal",new ge(g,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Gh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hh=`#ifdef USE_ALPHAHASH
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
#endif`,Vh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xh=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,qh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yh=`#ifdef USE_AOMAP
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
#endif`,$h=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kh=`#ifdef USE_BATCHING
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
#endif`,jh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Jh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tu=`#ifdef USE_IRIDESCENCE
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
#endif`,eu=`#ifdef USE_BUMPMAP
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
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ou=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,au=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,cu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,hu=`#define PI 3.141592653589793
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
} // validated`,uu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,du=`vec3 transformedNormal = objectNormal;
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
#endif`,fu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_u="gl_FragColor = linearToOutputTexel( gl_FragColor );",vu=`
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
}`,xu=`#ifdef USE_ENVMAP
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
#endif`,Mu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yu=`#ifdef USE_ENVMAP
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
#endif`,Su=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eu=`#ifdef USE_ENVMAP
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
#endif`,wu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Au=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ru=`#ifdef USE_GRADIENTMAP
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
}`,Cu=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Lu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uu=`uniform bool receiveShadow;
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
#endif`,Iu=`#ifdef USE_ENVMAP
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
#endif`,Nu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bu=`PhysicalMaterial material;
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
#endif`,ku=`struct PhysicalMaterial {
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
}`,Gu=`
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
#endif`,Hu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Yu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,$u=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ku=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ju=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ju=`#if defined( USE_POINTS_UV )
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
#endif`,Zu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,td=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ed=`#ifdef USE_MORPHNORMALS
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
#endif`,nd=`#ifdef USE_MORPHTARGETS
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
#endif`,id=`#ifdef USE_MORPHTARGETS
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
#endif`,sd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ld=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cd=`#ifdef USE_NORMALMAP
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
#endif`,hd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ud=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,md=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_d=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Md=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ed=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bd=`float getShadowMask() {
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
}`,Td=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ad=`#ifdef USE_SKINNING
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
#endif`,Rd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cd=`#ifdef USE_SKINNING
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
#endif`,Ld=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ud=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Id=`#ifdef USE_TRANSMISSION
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
#endif`,Nd=`#ifdef USE_TRANSMISSION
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
#endif`,Od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gd=`uniform sampler2D t2D;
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
}`,Hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qd=`#include <common>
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
}`,Yd=`#if DEPTH_PACKING == 3200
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
}`,$d=`#define DISTANCE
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
}`,Kd=`#define DISTANCE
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
}`,jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zd=`uniform float scale;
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
}`,Qd=`uniform vec3 diffuse;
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
}`,tf=`#include <common>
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
}`,ef=`uniform vec3 diffuse;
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
}`,nf=`#define LAMBERT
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
}`,sf=`#define LAMBERT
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
}`,rf=`#define MATCAP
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
}`,of=`#define MATCAP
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
}`,af=`#define NORMAL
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
}`,lf=`#define NORMAL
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
}`,cf=`#define PHONG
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
}`,hf=`#define PHONG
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
}`,uf=`#define STANDARD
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
}`,df=`#define STANDARD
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
}`,ff=`#define TOON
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
}`,pf=`#define TOON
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
}`,mf=`uniform float size;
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
}`,gf=`uniform vec3 diffuse;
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
}`,_f=`#include <common>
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
}`,vf=`uniform vec3 color;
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
}`,xf=`uniform float rotation;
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
}`,Mf=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Gh,alphahash_pars_fragment:Hh,alphamap_fragment:Vh,alphamap_pars_fragment:Wh,alphatest_fragment:Xh,alphatest_pars_fragment:qh,aomap_fragment:Yh,aomap_pars_fragment:$h,batching_pars_vertex:Kh,batching_vertex:jh,begin_vertex:Jh,beginnormal_vertex:Zh,bsdfs:Qh,iridescence_fragment:tu,bumpmap_pars_fragment:eu,clipping_planes_fragment:nu,clipping_planes_pars_fragment:iu,clipping_planes_pars_vertex:su,clipping_planes_vertex:ru,color_fragment:ou,color_pars_fragment:au,color_pars_vertex:lu,color_vertex:cu,common:hu,cube_uv_reflection_fragment:uu,defaultnormal_vertex:du,displacementmap_pars_vertex:fu,displacementmap_vertex:pu,emissivemap_fragment:mu,emissivemap_pars_fragment:gu,colorspace_fragment:_u,colorspace_pars_fragment:vu,envmap_fragment:xu,envmap_common_pars_fragment:Mu,envmap_pars_fragment:yu,envmap_pars_vertex:Su,envmap_physical_pars_fragment:Iu,envmap_vertex:Eu,fog_vertex:wu,fog_pars_vertex:bu,fog_fragment:Tu,fog_pars_fragment:Au,gradientmap_pars_fragment:Ru,lightmap_fragment:Cu,lightmap_pars_fragment:Lu,lights_lambert_fragment:Pu,lights_lambert_pars_fragment:Du,lights_pars_begin:Uu,lights_toon_fragment:Nu,lights_toon_pars_fragment:Ou,lights_phong_fragment:Fu,lights_phong_pars_fragment:zu,lights_physical_fragment:Bu,lights_physical_pars_fragment:ku,lights_fragment_begin:Gu,lights_fragment_maps:Hu,lights_fragment_end:Vu,logdepthbuf_fragment:Wu,logdepthbuf_pars_fragment:Xu,logdepthbuf_pars_vertex:qu,logdepthbuf_vertex:Yu,map_fragment:$u,map_pars_fragment:Ku,map_particle_fragment:ju,map_particle_pars_fragment:Ju,metalnessmap_fragment:Zu,metalnessmap_pars_fragment:Qu,morphcolor_vertex:td,morphnormal_vertex:ed,morphtarget_pars_vertex:nd,morphtarget_vertex:id,normal_fragment_begin:sd,normal_fragment_maps:rd,normal_pars_fragment:od,normal_pars_vertex:ad,normal_vertex:ld,normalmap_pars_fragment:cd,clearcoat_normal_fragment_begin:hd,clearcoat_normal_fragment_maps:ud,clearcoat_pars_fragment:dd,iridescence_pars_fragment:fd,opaque_fragment:pd,packing:md,premultiplied_alpha_fragment:gd,project_vertex:_d,dithering_fragment:vd,dithering_pars_fragment:xd,roughnessmap_fragment:Md,roughnessmap_pars_fragment:yd,shadowmap_pars_fragment:Sd,shadowmap_pars_vertex:Ed,shadowmap_vertex:wd,shadowmask_pars_fragment:bd,skinbase_vertex:Td,skinning_pars_vertex:Ad,skinning_vertex:Rd,skinnormal_vertex:Cd,specularmap_fragment:Ld,specularmap_pars_fragment:Pd,tonemapping_fragment:Dd,tonemapping_pars_fragment:Ud,transmission_fragment:Id,transmission_pars_fragment:Nd,uv_pars_fragment:Od,uv_pars_vertex:Fd,uv_vertex:zd,worldpos_vertex:Bd,background_vert:kd,background_frag:Gd,backgroundCube_vert:Hd,backgroundCube_frag:Vd,cube_vert:Wd,cube_frag:Xd,depth_vert:qd,depth_frag:Yd,distanceRGBA_vert:$d,distanceRGBA_frag:Kd,equirect_vert:jd,equirect_frag:Jd,linedashed_vert:Zd,linedashed_frag:Qd,meshbasic_vert:tf,meshbasic_frag:ef,meshlambert_vert:nf,meshlambert_frag:sf,meshmatcap_vert:rf,meshmatcap_frag:of,meshnormal_vert:af,meshnormal_frag:lf,meshphong_vert:cf,meshphong_frag:hf,meshphysical_vert:uf,meshphysical_frag:df,meshtoon_vert:ff,meshtoon_frag:pf,points_vert:mf,points_frag:gf,shadow_vert:_f,shadow_frag:vf,sprite_vert:xf,sprite_frag:Mf},vt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},mn={basic:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new te(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Be([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Be([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new te(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Be([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Be([vt.points,vt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Be([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Be([vt.common,vt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Be([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Be([vt.sprite,vt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Be([vt.common,vt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Be([vt.lights,vt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};mn.physical={uniforms:Be([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Rs={r:0,b:0,g:0};function yf(i,t,e,n,s,r,a){const o=new te(0);let l=r===!0?0:1,c,h,u=null,p=0,m=null;function _(f,d){let y=!1,M=d.isScene===!0?d.background:null;M&&M.isTexture&&(M=(d.backgroundBlurriness>0?e:t).get(M)),M===null?g(o,l):M&&M.isColor&&(g(M,1),y=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===tr)?(h===void 0&&(h=new At(new zt(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Ii(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=he.getTransfer(M.colorSpace)!==me,(u!==M||p!==M.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,p=M.version,m=i.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new At(new Pn(2,2),new ci({name:"BackgroundMaterial",uniforms:Ii(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=he.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||p!==M.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,p=M.version,m=i.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}function g(f,d){f.getRGB(Rs,Bl(i)),n.buffers.color.setClear(Rs.r,Rs.g,Rs.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(f,d=1){o.set(f),l=d,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,g(o,l)},render:_}}function Sf(i,t,e,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=f(null);let c=l,h=!1;function u(U,G,K,et,Z){let st=!1;if(a){const nt=g(et,K,G);c!==nt&&(c=nt,m(c.object)),st=d(U,et,K,Z),st&&y(U,et,K,Z)}else{const nt=G.wireframe===!0;(c.geometry!==et.id||c.program!==K.id||c.wireframe!==nt)&&(c.geometry=et.id,c.program=K.id,c.wireframe=nt,st=!0)}Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(st||h)&&(h=!1,k(U,G,K,et),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function p(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function _(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function g(U,G,K){const et=K.wireframe===!0;let Z=o[U.id];Z===void 0&&(Z={},o[U.id]=Z);let st=Z[G.id];st===void 0&&(st={},Z[G.id]=st);let nt=st[et];return nt===void 0&&(nt=f(p()),st[et]=nt),nt}function f(U){const G=[],K=[],et=[];for(let Z=0;Z<s;Z++)G[Z]=0,K[Z]=0,et[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:K,attributeDivisors:et,object:U,attributes:{},index:null}}function d(U,G,K,et){const Z=c.attributes,st=G.attributes;let nt=0;const dt=K.getAttributes();for(const pt in dt)if(dt[pt].location>=0){const O=Z[pt];let j=st[pt];if(j===void 0&&(pt==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),pt==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),O===void 0||O.attribute!==j||j&&O.data!==j.data)return!0;nt++}return c.attributesNum!==nt||c.index!==et}function y(U,G,K,et){const Z={},st=G.attributes;let nt=0;const dt=K.getAttributes();for(const pt in dt)if(dt[pt].location>=0){let O=st[pt];O===void 0&&(pt==="instanceMatrix"&&U.instanceMatrix&&(O=U.instanceMatrix),pt==="instanceColor"&&U.instanceColor&&(O=U.instanceColor));const j={};j.attribute=O,O&&O.data&&(j.data=O.data),Z[pt]=j,nt++}c.attributes=Z,c.attributesNum=nt,c.index=et}function M(){const U=c.newAttributes;for(let G=0,K=U.length;G<K;G++)U[G]=0}function w(U){D(U,0)}function D(U,G){const K=c.newAttributes,et=c.enabledAttributes,Z=c.attributeDivisors;K[U]=1,et[U]===0&&(i.enableVertexAttribArray(U),et[U]=1),Z[U]!==G&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,G),Z[U]=G)}function A(){const U=c.newAttributes,G=c.enabledAttributes;for(let K=0,et=G.length;K<et;K++)G[K]!==U[K]&&(i.disableVertexAttribArray(K),G[K]=0)}function R(U,G,K,et,Z,st,nt){nt===!0?i.vertexAttribIPointer(U,G,K,Z,st):i.vertexAttribPointer(U,G,K,et,Z,st)}function k(U,G,K,et){if(n.isWebGL2===!1&&(U.isInstancedMesh||et.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();const Z=et.attributes,st=K.getAttributes(),nt=G.defaultAttributeValues;for(const dt in st){const pt=st[dt];if(pt.location>=0){let L=Z[dt];if(L===void 0&&(dt==="instanceMatrix"&&U.instanceMatrix&&(L=U.instanceMatrix),dt==="instanceColor"&&U.instanceColor&&(L=U.instanceColor)),L!==void 0){const O=L.normalized,j=L.itemSize,it=e.get(L);if(it===void 0)continue;const at=it.buffer,wt=it.type,_t=it.bytesPerElement,bt=n.isWebGL2===!0&&(wt===i.INT||wt===i.UNSIGNED_INT||L.gpuType===Sl);if(L.isInterleavedBufferAttribute){const Ht=L.data,z=Ht.stride,_e=L.offset;if(Ht.isInstancedInterleavedBuffer){for(let Nt=0;Nt<pt.locationSize;Nt++)D(pt.location+Nt,Ht.meshPerAttribute);U.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let Nt=0;Nt<pt.locationSize;Nt++)w(pt.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Nt=0;Nt<pt.locationSize;Nt++)R(pt.location+Nt,j/pt.locationSize,wt,O,z*_t,(_e+j/pt.locationSize*Nt)*_t,bt)}else{if(L.isInstancedBufferAttribute){for(let Ht=0;Ht<pt.locationSize;Ht++)D(pt.location+Ht,L.meshPerAttribute);U.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let Ht=0;Ht<pt.locationSize;Ht++)w(pt.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Ht=0;Ht<pt.locationSize;Ht++)R(pt.location+Ht,j/pt.locationSize,wt,O,j*_t,j/pt.locationSize*Ht*_t,bt)}}else if(nt!==void 0){const O=nt[dt];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(pt.location,O);break;case 3:i.vertexAttrib3fv(pt.location,O);break;case 4:i.vertexAttrib4fv(pt.location,O);break;default:i.vertexAttrib1fv(pt.location,O)}}}}A()}function v(){q();for(const U in o){const G=o[U];for(const K in G){const et=G[K];for(const Z in et)_(et[Z].object),delete et[Z];delete G[K]}delete o[U]}}function b(U){if(o[U.id]===void 0)return;const G=o[U.id];for(const K in G){const et=G[K];for(const Z in et)_(et[Z].object),delete et[Z];delete G[K]}delete o[U.id]}function X(U){for(const G in o){const K=o[G];if(K[U.id]===void 0)continue;const et=K[U.id];for(const Z in et)_(et[Z].object),delete et[Z];delete K[U.id]}}function q(){rt(),h=!0,c!==l&&(c=l,m(c.object))}function rt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:q,resetDefaultState:rt,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:X,initAttributes:M,enableAttribute:w,disableUnusedAttributes:A}}function Ef(i,t,e,n){const s=n.isWebGL2;let r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,p){if(p===0)return;let m,_;if(s)m=i,_="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[_](r,h,u,p),e.update(u,r,p)}function c(h,u,p){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<p;_++)this.render(h[_],u[_]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,p);let _=0;for(let g=0;g<p;g++)_+=u[g];e.update(_,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function wf(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),f=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,w=a||t.has("OES_texture_float"),D=M&&w,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:f,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:M,floatFragmentTextures:w,floatVertexTextures:D,maxSamples:A}}function bf(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Qn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const m=u.length!==0||p||n!==0||s;return s=p,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,m){const _=u.clippingPlanes,g=u.clipIntersection,f=u.clipShadows,d=i.get(u);if(!s||_===null||_.length===0||r&&!f)r?h(null):c();else{const y=r?0:n,M=y*4;let w=d.clippingState||null;l.value=w,w=h(_,p,M,m);for(let D=0;D!==M;++D)w[D]=e[D];d.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,m,_){const g=u!==null?u.length:0;let f=null;if(g!==0){if(f=l.value,_!==!0||f===null){const d=m+g*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<d)&&(f=new Float32Array(d));for(let M=0,w=m;M!==g;++M,w+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(f,w),f[w+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,f}}function Tf(i){let t=new WeakMap;function e(a,o){return o===no?a.mapping=Pi:o===io&&(a.mapping=Di),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===no||o===io)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Fh(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Vl extends kl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ai=4,Oa=[.125,.215,.35,.446,.526,.582],ni=20,Gr=new Vl,Fa=new te;let Hr=null,Vr=0,Wr=0;const ti=(1+Math.sqrt(5))/2,bi=1/ti,za=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,ti,bi),new P(0,ti,-bi),new P(bi,0,ti),new P(-bi,0,ti),new P(ti,bi,0),new P(-ti,bi,0)];class Ba{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Hr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ha(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ga(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hr,Vr,Wr),t.scissorTest=!1,Cs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pi||t.mapping===Di?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:es,format:fn,colorSpace:Dn,depthBuffer:!1},s=ka(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ka(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Af(r)),this._blurMaterial=Rf(r,t,e)}return s}_compileMaterial(t){const e=new At(this._lodPlanes[0],t);this._renderer.compile(e,Gr)}_sceneToCubeUV(t,e,n,s){const o=new Fe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Fa),h.toneMapping=Vn,h.autoClear=!1;const m=new fe({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),_=new At(new zt,m);let g=!1;const f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,g=!0):(m.color.copy(Fa),g=!0);for(let d=0;d<6;d++){const y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const M=this._cubeSize;Cs(s,y*M,d>2?M:0,M,M),h.setRenderTarget(s),g&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Pi||t.mapping===Di;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ha()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ga());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new At(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Cs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Gr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=za[(s-1)%za.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new At(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ni-1),g=r/_,f=isFinite(r)?1+Math.floor(h*g):ni;f>ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ni}`);const d=[];let y=0;for(let R=0;R<ni;++R){const k=R/g,v=Math.exp(-k*k/2);d.push(v),R===0?y+=v:R<f&&(y+=2*v)}for(let R=0;R<d.length;R++)d[R]=d[R]/y;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:M}=this;p.dTheta.value=_,p.mipInt.value=M-n;const w=this._sizeLods[s],D=3*w*(s>M-Ai?s-M+Ai:0),A=4*(this._cubeSize-w);Cs(e,D,A,3*w,2*w),l.setRenderTarget(e),l.render(u,Gr)}}function Af(i){const t=[],e=[],n=[];let s=i;const r=i-Ai+1+Oa.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ai?l=Oa[a-i+Ai-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,_=6,g=3,f=2,d=1,y=new Float32Array(g*_*m),M=new Float32Array(f*_*m),w=new Float32Array(d*_*m);for(let A=0;A<m;A++){const R=A%3*2/3-1,k=A>2?0:-1,v=[R,k,0,R+2/3,k,0,R+2/3,k+1,0,R,k,0,R+2/3,k+1,0,R,k+1,0];y.set(v,g*_*A),M.set(p,f*_*A);const b=[A,A,A,A,A,A];w.set(b,d*_*A)}const D=new Xe;D.setAttribute("position",new Qe(y,g)),D.setAttribute("uv",new Qe(M,f)),D.setAttribute("faceIndex",new Qe(w,d)),t.push(D),s>Ai&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ka(i,t,e){const n=new li(i,t,e);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Rf(i,t,e){const n=new Float32Array(ni),s=new P(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Ga(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Ha(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function yo(){return`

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
	`}function Cf(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===no||l===io,h=l===Pi||l===Di;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Ba(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{const u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ba(i));const p=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,p),o.addEventListener("dispose",r),p.texture}else return null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Lf(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Pf(i,t,e,n){const s={},r=new WeakMap;function a(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const _ in p.attributes)t.remove(p.attributes[_]);for(const _ in p.morphAttributes){const g=p.morphAttributes[_];for(let f=0,d=g.length;f<d;f++)t.remove(g[f])}p.removeEventListener("dispose",a),delete s[p.id];const m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(u){const p=u.attributes;for(const _ in p)t.update(p[_],i.ARRAY_BUFFER);const m=u.morphAttributes;for(const _ in m){const g=m[_];for(let f=0,d=g.length;f<d;f++)t.update(g[f],i.ARRAY_BUFFER)}}function c(u){const p=[],m=u.index,_=u.attributes.position;let g=0;if(m!==null){const y=m.array;g=m.version;for(let M=0,w=y.length;M<w;M+=3){const D=y[M+0],A=y[M+1],R=y[M+2];p.push(D,A,A,R,R,D)}}else if(_!==void 0){const y=_.array;g=_.version;for(let M=0,w=y.length/3-1;M<w;M+=3){const D=M+0,A=M+1,R=M+2;p.push(D,A,A,R,R,D)}}else return;const f=new(Dl(p)?zl:Fl)(p,1);f.version=g;const d=r.get(u);d&&t.remove(d),r.set(u,f)}function h(u){const p=r.get(u);if(p){const m=u.index;m!==null&&p.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Df(i,t,e,n){const s=n.isWebGL2;let r;function a(m){r=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function h(m,_){i.drawElements(r,_,o,m*l),e.update(_,r,1)}function u(m,_,g){if(g===0)return;let f,d;if(s)f=i,d="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[d](r,_,o,m*l,g),e.update(_,r,g)}function p(m,_,g){if(g===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<g;d++)this.render(m[d]/l,_[d]);else{f.multiDrawElementsWEBGL(r,_,0,o,m,0,g);let d=0;for(let y=0;y<g;y++)d+=_[y];e.update(d,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=p}function Uf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function If(i,t){return i[0]-t[0]}function Nf(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Of(i,t,e){const n={},s=new Float32Array(8),r=new WeakMap,a=new xe,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){const p=c.morphTargetInfluences;if(t.isWebGL2===!0){const _=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=_!==void 0?_.length:0;let f=r.get(h);if(f===void 0||f.count!==g){let G=function(){rt.dispose(),r.delete(h),h.removeEventListener("dispose",G)};var m=G;f!==void 0&&f.texture.dispose();const M=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,D=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],k=h.morphAttributes.color||[];let v=0;M===!0&&(v=1),w===!0&&(v=2),D===!0&&(v=3);let b=h.attributes.position.count*v,X=1;b>t.maxTextureSize&&(X=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const q=new Float32Array(b*X*4*g),rt=new Nl(q,b,X,g);rt.type=Gn,rt.needsUpdate=!0;const U=v*4;for(let K=0;K<g;K++){const et=A[K],Z=R[K],st=k[K],nt=b*X*4*K;for(let dt=0;dt<et.count;dt++){const pt=dt*U;M===!0&&(a.fromBufferAttribute(et,dt),q[nt+pt+0]=a.x,q[nt+pt+1]=a.y,q[nt+pt+2]=a.z,q[nt+pt+3]=0),w===!0&&(a.fromBufferAttribute(Z,dt),q[nt+pt+4]=a.x,q[nt+pt+5]=a.y,q[nt+pt+6]=a.z,q[nt+pt+7]=0),D===!0&&(a.fromBufferAttribute(st,dt),q[nt+pt+8]=a.x,q[nt+pt+9]=a.y,q[nt+pt+10]=a.z,q[nt+pt+11]=st.itemSize===4?a.w:1)}}f={count:g,texture:rt,size:new Pt(b,X)},r.set(h,f),h.addEventListener("dispose",G)}let d=0;for(let M=0;M<p.length;M++)d+=p[M];const y=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",p),u.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}else{const _=p===void 0?0:p.length;let g=n[h.id];if(g===void 0||g.length!==_){g=[];for(let w=0;w<_;w++)g[w]=[w,0];n[h.id]=g}for(let w=0;w<_;w++){const D=g[w];D[0]=w,D[1]=p[w]}g.sort(Nf);for(let w=0;w<8;w++)w<_&&g[w][1]?(o[w][0]=g[w][0],o[w][1]=g[w][1]):(o[w][0]=Number.MAX_SAFE_INTEGER,o[w][1]=0);o.sort(If);const f=h.morphAttributes.position,d=h.morphAttributes.normal;let y=0;for(let w=0;w<8;w++){const D=o[w],A=D[0],R=D[1];A!==Number.MAX_SAFE_INTEGER&&R?(f&&h.getAttribute("morphTarget"+w)!==f[A]&&h.setAttribute("morphTarget"+w,f[A]),d&&h.getAttribute("morphNormal"+w)!==d[A]&&h.setAttribute("morphNormal"+w,d[A]),s[w]=R,y+=R):(f&&h.hasAttribute("morphTarget"+w)===!0&&h.deleteAttribute("morphTarget"+w),d&&h.hasAttribute("morphNormal"+w)===!0&&h.deleteAttribute("morphNormal"+w),s[w]=0)}const M=h.morphTargetsRelative?1:1-y;u.getUniforms().setValue(i,"morphTargetBaseInfluence",M),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Ff(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Wl extends $e{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:oi,h!==oi&&h!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===oi&&(n=kn),n===void 0&&h===Ui&&(n=ri),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Xl=new $e,ql=new Wl(1,1);ql.compareFunction=Pl;const Yl=new Nl,$l=new Mh,Kl=new Gl,Va=[],Wa=[],Xa=new Float32Array(16),qa=new Float32Array(9),Ya=new Float32Array(4);function Bi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Va[s];if(r===void 0&&(r=new Float32Array(s),Va[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sr(i,t){let e=Wa[t];e===void 0&&(e=new Int32Array(t),Wa[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function kf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Gf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Hf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Ya.set(n),i.uniformMatrix2fv(this.addr,!1,Ya),Ce(e,n)}}function Vf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;qa.set(n),i.uniformMatrix3fv(this.addr,!1,qa),Ce(e,n)}}function Wf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Xa.set(n),i.uniformMatrix4fv(this.addr,!1,Xa),Ce(e,n)}}function Xf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Yf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function $f(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Kf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Jf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Zf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Qf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const r=this.type===i.SAMPLER_2D_SHADOW?ql:Xl;e.setTexture2D(t||r,s)}function tp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$l,s)}function ep(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Kl,s)}function np(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yl,s)}function ip(i){switch(i){case 5126:return zf;case 35664:return Bf;case 35665:return kf;case 35666:return Gf;case 35674:return Hf;case 35675:return Vf;case 35676:return Wf;case 5124:case 35670:return Xf;case 35667:case 35671:return qf;case 35668:case 35672:return Yf;case 35669:case 35673:return $f;case 5125:return Kf;case 36294:return jf;case 36295:return Jf;case 36296:return Zf;case 35678:case 36198:case 36298:case 36306:case 35682:return Qf;case 35679:case 36299:case 36307:return tp;case 35680:case 36300:case 36308:case 36293:return ep;case 36289:case 36303:case 36311:case 36292:return np}}function sp(i,t){i.uniform1fv(this.addr,t)}function rp(i,t){const e=Bi(t,this.size,2);i.uniform2fv(this.addr,e)}function op(i,t){const e=Bi(t,this.size,3);i.uniform3fv(this.addr,e)}function ap(i,t){const e=Bi(t,this.size,4);i.uniform4fv(this.addr,e)}function lp(i,t){const e=Bi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cp(i,t){const e=Bi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hp(i,t){const e=Bi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function up(i,t){i.uniform1iv(this.addr,t)}function dp(i,t){i.uniform2iv(this.addr,t)}function fp(i,t){i.uniform3iv(this.addr,t)}function pp(i,t){i.uniform4iv(this.addr,t)}function mp(i,t){i.uniform1uiv(this.addr,t)}function gp(i,t){i.uniform2uiv(this.addr,t)}function _p(i,t){i.uniform3uiv(this.addr,t)}function vp(i,t){i.uniform4uiv(this.addr,t)}function xp(i,t,e){const n=this.cache,s=t.length,r=sr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Xl,r[a])}function Mp(i,t,e){const n=this.cache,s=t.length,r=sr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$l,r[a])}function yp(i,t,e){const n=this.cache,s=t.length,r=sr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Kl,r[a])}function Sp(i,t,e){const n=this.cache,s=t.length,r=sr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yl,r[a])}function Ep(i){switch(i){case 5126:return sp;case 35664:return rp;case 35665:return op;case 35666:return ap;case 35674:return lp;case 35675:return cp;case 35676:return hp;case 5124:case 35670:return up;case 35667:case 35671:return dp;case 35668:case 35672:return fp;case 35669:case 35673:return pp;case 5125:return mp;case 36294:return gp;case 36295:return _p;case 36296:return vp;case 35678:case 36198:case 36298:case 36306:case 35682:return xp;case 35679:case 36299:case 36307:return Mp;case 35680:case 36300:case 36308:case 36293:return yp;case 36289:case 36303:case 36311:case 36292:return Sp}}class wp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ip(e.type)}}class bp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ep(e.type)}}class Tp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Xr=/(\w+)(\])?(\[|\.)?/g;function $a(i,t){i.seq.push(t),i.map[t.id]=t}function Ap(i,t,e){const n=i.name,s=n.length;for(Xr.lastIndex=0;;){const r=Xr.exec(n),a=Xr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$a(e,c===void 0?new wp(o,i,t):new bp(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Tp(o),$a(e,u)),e=u}}}class Os{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ap(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Ka(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Rp=37297;let Cp=0;function Lp(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Pp(i){const t=he.getPrimaries(he.workingColorSpace),e=he.getPrimaries(i);let n;switch(t===e?n="":t===qs&&e===Xs?n="LinearDisplayP3ToLinearSRGB":t===Xs&&e===qs&&(n="LinearSRGBToLinearDisplayP3"),i){case Dn:case er:return[n,"LinearTransferOETF"];case be:case _o:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ja(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Lp(i.getShaderSource(t),a)}else return s}function Dp(i,t){const e=Pp(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Up(i,t){let e;switch(t){case Wc:e="Linear";break;case Xc:e="Reinhard";break;case qc:e="OptimizedCineon";break;case Ml:e="ACESFilmic";break;case $c:e="AgX";break;case Yc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ip(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ri).join(`
`)}function Np(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ri).join(`
`)}function Op(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ri(i){return i!==""}function Ja(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Za(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ao(i){return i.replace(zp,kp)}const Bp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function kp(i,t){let e=Zt[t];if(e===void 0){const n=Bp.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ao(e)}const Gp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qa(i){return i.replace(Gp,Hp)}function Hp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tl(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Vp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_l?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function Wp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pi:case Di:t="ENVMAP_TYPE_CUBE";break;case tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Di:t="ENVMAP_MODE_REFRACTION";break}return t}function qp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xl:t="ENVMAP_BLENDING_MULTIPLY";break;case Hc:t="ENVMAP_BLENDING_MIX";break;case Vc:t="ENVMAP_BLENDING_ADD";break}return t}function Yp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function $p(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Vp(e),c=Wp(e),h=Xp(e),u=qp(e),p=Yp(e),m=e.isWebGL2?"":Ip(e),_=Np(e),g=Op(r),f=s.createProgram();let d,y,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ri).join(`
`),d.length>0&&(d+=`
`),y=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ri).join(`
`),y.length>0&&(y+=`
`)):(d=[tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ri).join(`
`),y=[m,tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?Up("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Dp("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ri).join(`
`)),a=ao(a),a=Ja(a,e),a=Za(a,e),o=ao(o),o=Ja(o,e),o=Za(o,e),a=Qa(a),o=Qa(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===va?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const w=M+d+a,D=M+y+o,A=Ka(s,s.VERTEX_SHADER,w),R=Ka(s,s.FRAGMENT_SHADER,D);s.attachShader(f,A),s.attachShader(f,R),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function k(q){if(i.debug.checkShaderErrors){const rt=s.getProgramInfoLog(f).trim(),U=s.getShaderInfoLog(A).trim(),G=s.getShaderInfoLog(R).trim();let K=!0,et=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,A,R);else{const Z=ja(s,A,"vertex"),st=ja(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Program Info Log: `+rt+`
`+Z+`
`+st)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(U===""||G==="")&&(et=!1);et&&(q.diagnostics={runnable:K,programLog:rt,vertexShader:{log:U,prefix:d},fragmentShader:{log:G,prefix:y}})}s.deleteShader(A),s.deleteShader(R),v=new Os(s,f),b=Fp(s,f)}let v;this.getUniforms=function(){return v===void 0&&k(this),v};let b;this.getAttributes=function(){return b===void 0&&k(this),b};let X=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(f,Rp)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cp++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=A,this.fragmentShader=R,this}let Kp=0;class jp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Jp(t),e.set(t,n)),n}}class Jp{constructor(t){this.id=Kp++,this.code=t,this.usedTimes=0}}function Zp(i,t,e,n,s,r,a){const o=new xo,l=new jp,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,p=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return v===0?"uv":`uv${v}`}function f(v,b,X,q,rt){const U=q.fog,G=rt.geometry,K=v.isMeshStandardMaterial?q.environment:null,et=(v.isMeshStandardMaterial?e:t).get(v.envMap||K),Z=et&&et.mapping===tr?et.image.height:null,st=_[v.type];v.precision!==null&&(m=s.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));const nt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,dt=nt!==void 0?nt.length:0;let pt=0;G.morphAttributes.position!==void 0&&(pt=1),G.morphAttributes.normal!==void 0&&(pt=2),G.morphAttributes.color!==void 0&&(pt=3);let L,O,j,it;if(st){const xt=mn[st];L=xt.vertexShader,O=xt.fragmentShader}else L=v.vertexShader,O=v.fragmentShader,l.update(v),j=l.getVertexShaderID(v),it=l.getFragmentShaderID(v);const at=i.getRenderTarget(),wt=rt.isInstancedMesh===!0,_t=rt.isBatchedMesh===!0,bt=!!v.map,Ht=!!v.matcap,z=!!et,_e=!!v.aoMap,Nt=!!v.lightMap,Ft=!!v.bumpMap,Rt=!!v.normalMap,Xt=!!v.displacementMap,Dt=!!v.emissiveMap,S=!!v.metalnessMap,x=!!v.roughnessMap,B=v.anisotropy>0,ct=v.clearcoat>0,lt=v.iridescence>0,ut=v.sheen>0,It=v.transmission>0,St=B&&!!v.anisotropyMap,Tt=ct&&!!v.clearcoatMap,Ot=ct&&!!v.clearcoatNormalMap,Yt=ct&&!!v.clearcoatRoughnessMap,N=lt&&!!v.iridescenceMap,Q=lt&&!!v.iridescenceThicknessMap,J=ut&&!!v.sheenColorMap,ht=ut&&!!v.sheenRoughnessMap,gt=!!v.specularMap,W=!!v.specularColorMap,Et=!!v.specularIntensityMap,Vt=It&&!!v.transmissionMap,oe=It&&!!v.thicknessMap,qt=!!v.gradientMap,mt=!!v.alphaMap,I=v.alphaTest>0,Mt=!!v.alphaHash,yt=!!v.extensions,T=!!G.attributes.uv1,C=!!G.attributes.uv2,H=!!G.attributes.uv3;let tt=Vn;return v.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(tt=i.toneMapping),{isWebGL2:h,shaderID:st,shaderType:v.type,shaderName:v.name,vertexShader:L,fragmentShader:O,defines:v.defines,customVertexShaderID:j,customFragmentShaderID:it,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:_t,instancing:wt,instancingColor:wt&&rt.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Dn,map:bt,matcap:Ht,envMap:z,envMapMode:z&&et.mapping,envMapCubeUVHeight:Z,aoMap:_e,lightMap:Nt,bumpMap:Ft,normalMap:Rt,displacementMap:p&&Xt,emissiveMap:Dt,normalMapObjectSpace:Rt&&v.normalMapType===oh,normalMapTangentSpace:Rt&&v.normalMapType===Ll,metalnessMap:S,roughnessMap:x,anisotropy:B,anisotropyMap:St,clearcoat:ct,clearcoatMap:Tt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:Yt,iridescence:lt,iridescenceMap:N,iridescenceThicknessMap:Q,sheen:ut,sheenColorMap:J,sheenRoughnessMap:ht,specularMap:gt,specularColorMap:W,specularIntensityMap:Et,transmission:It,transmissionMap:Vt,thicknessMap:oe,gradientMap:qt,opaque:v.transparent===!1&&v.blending===Ci,alphaMap:mt,alphaTest:I,alphaHash:Mt,combine:v.combine,mapUv:bt&&g(v.map.channel),aoMapUv:_e&&g(v.aoMap.channel),lightMapUv:Nt&&g(v.lightMap.channel),bumpMapUv:Ft&&g(v.bumpMap.channel),normalMapUv:Rt&&g(v.normalMap.channel),displacementMapUv:Xt&&g(v.displacementMap.channel),emissiveMapUv:Dt&&g(v.emissiveMap.channel),metalnessMapUv:S&&g(v.metalnessMap.channel),roughnessMapUv:x&&g(v.roughnessMap.channel),anisotropyMapUv:St&&g(v.anisotropyMap.channel),clearcoatMapUv:Tt&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Yt&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:N&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:J&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ht&&g(v.sheenRoughnessMap.channel),specularMapUv:gt&&g(v.specularMap.channel),specularColorMapUv:W&&g(v.specularColorMap.channel),specularIntensityMapUv:Et&&g(v.specularIntensityMap.channel),transmissionMapUv:Vt&&g(v.transmissionMap.channel),thicknessMapUv:oe&&g(v.thicknessMap.channel),alphaMapUv:mt&&g(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Rt||B),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,vertexUv1s:T,vertexUv2s:C,vertexUv3s:H,pointsUvs:rt.isPoints===!0&&!!G.attributes.uv&&(bt||mt),fog:!!U,useFog:v.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:rt.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:pt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:bt&&v.map.isVideoTexture===!0&&he.getTransfer(v.map.colorSpace)===me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_n,flipSided:v.side===We,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:yt&&v.extensions.derivatives===!0,extensionFragDepth:yt&&v.extensions.fragDepth===!0,extensionDrawBuffers:yt&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:yt&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:yt&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function d(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const X in v.defines)b.push(X),b.push(v.defines[X]);return v.isRawShaderMaterial===!1&&(y(b,v),M(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function y(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function M(v,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),v.push(o.mask)}function w(v){const b=_[v.type];let X;if(b){const q=mn[b];X=Uh.clone(q.uniforms)}else X=v.uniforms;return X}function D(v,b){let X;for(let q=0,rt=c.length;q<rt;q++){const U=c[q];if(U.cacheKey===b){X=U,++X.usedTimes;break}}return X===void 0&&(X=new $p(i,b,v,r),c.push(X)),X}function A(v){if(--v.usedTimes===0){const b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),v.destroy()}}function R(v){l.remove(v)}function k(){l.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:w,acquireProgram:D,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:k}}function Qp(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function el(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,p,m,_,g,f){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:m,groupOrder:_,renderOrder:u.renderOrder,z:g,group:f},i[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=m,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=g,d.group=f),t++,d}function o(u,p,m,_,g,f){const d=a(u,p,m,_,g,f);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function l(u,p,m,_,g,f){const d=a(u,p,m,_,g,f);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||tm),n.length>1&&n.sort(p||el),s.length>1&&s.sort(p||el)}function h(){for(let u=t,p=i.length;u<p;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function em(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new nl,i.set(n,[a])):s>=r.length?(a=new nl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function nm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new te};break;case"SpotLight":e={position:new P,direction:new P,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function im(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let sm=0;function rm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function om(i,t){const e=new nm,n=im(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);const r=new P,a=new Ee,o=new Ee;function l(h,u){let p=0,m=0,_=0;for(let q=0;q<9;q++)s.probe[q].set(0,0,0);let g=0,f=0,d=0,y=0,M=0,w=0,D=0,A=0,R=0,k=0,v=0;h.sort(rm);const b=u===!0?Math.PI:1;for(let q=0,rt=h.length;q<rt;q++){const U=h[q],G=U.color,K=U.intensity,et=U.distance,Z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)p+=G.r*K*b,m+=G.g*K*b,_+=G.b*K*b;else if(U.isLightProbe){for(let st=0;st<9;st++)s.probe[st].addScaledVector(U.sh.coefficients[st],K);v++}else if(U.isDirectionalLight){const st=e.get(U);if(st.color.copy(U.color).multiplyScalar(U.intensity*b),U.castShadow){const nt=U.shadow,dt=n.get(U);dt.shadowBias=nt.bias,dt.shadowNormalBias=nt.normalBias,dt.shadowRadius=nt.radius,dt.shadowMapSize=nt.mapSize,s.directionalShadow[g]=dt,s.directionalShadowMap[g]=Z,s.directionalShadowMatrix[g]=U.shadow.matrix,w++}s.directional[g]=st,g++}else if(U.isSpotLight){const st=e.get(U);st.position.setFromMatrixPosition(U.matrixWorld),st.color.copy(G).multiplyScalar(K*b),st.distance=et,st.coneCos=Math.cos(U.angle),st.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),st.decay=U.decay,s.spot[d]=st;const nt=U.shadow;if(U.map&&(s.spotLightMap[R]=U.map,R++,nt.updateMatrices(U),U.castShadow&&k++),s.spotLightMatrix[d]=nt.matrix,U.castShadow){const dt=n.get(U);dt.shadowBias=nt.bias,dt.shadowNormalBias=nt.normalBias,dt.shadowRadius=nt.radius,dt.shadowMapSize=nt.mapSize,s.spotShadow[d]=dt,s.spotShadowMap[d]=Z,A++}d++}else if(U.isRectAreaLight){const st=e.get(U);st.color.copy(G).multiplyScalar(K),st.halfWidth.set(U.width*.5,0,0),st.halfHeight.set(0,U.height*.5,0),s.rectArea[y]=st,y++}else if(U.isPointLight){const st=e.get(U);if(st.color.copy(U.color).multiplyScalar(U.intensity*b),st.distance=U.distance,st.decay=U.decay,U.castShadow){const nt=U.shadow,dt=n.get(U);dt.shadowBias=nt.bias,dt.shadowNormalBias=nt.normalBias,dt.shadowRadius=nt.radius,dt.shadowMapSize=nt.mapSize,dt.shadowCameraNear=nt.camera.near,dt.shadowCameraFar=nt.camera.far,s.pointShadow[f]=dt,s.pointShadowMap[f]=Z,s.pointShadowMatrix[f]=U.shadow.matrix,D++}s.point[f]=st,f++}else if(U.isHemisphereLight){const st=e.get(U);st.skyColor.copy(U.color).multiplyScalar(K*b),st.groundColor.copy(U.groundColor).multiplyScalar(K*b),s.hemi[M]=st,M++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_FLOAT_1,s.rectAreaLTC2=vt.LTC_FLOAT_2):(s.rectAreaLTC1=vt.LTC_HALF_1,s.rectAreaLTC2=vt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_FLOAT_1,s.rectAreaLTC2=vt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_HALF_1,s.rectAreaLTC2=vt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=m,s.ambient[2]=_;const X=s.hash;(X.directionalLength!==g||X.pointLength!==f||X.spotLength!==d||X.rectAreaLength!==y||X.hemiLength!==M||X.numDirectionalShadows!==w||X.numPointShadows!==D||X.numSpotShadows!==A||X.numSpotMaps!==R||X.numLightProbes!==v)&&(s.directional.length=g,s.spot.length=d,s.rectArea.length=y,s.point.length=f,s.hemi.length=M,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=D,s.pointShadowMap.length=D,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=D,s.spotLightMatrix.length=A+R-k,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=v,X.directionalLength=g,X.pointLength=f,X.spotLength=d,X.rectAreaLength=y,X.hemiLength=M,X.numDirectionalShadows=w,X.numPointShadows=D,X.numSpotShadows=A,X.numSpotMaps=R,X.numLightProbes=v,s.version=sm++)}function c(h,u){let p=0,m=0,_=0,g=0,f=0;const d=u.matrixWorldInverse;for(let y=0,M=h.length;y<M;y++){const w=h[y];if(w.isDirectionalLight){const D=s.directional[p];D.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(d),p++}else if(w.isSpotLight){const D=s.spot[_];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(d),D.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(d),_++}else if(w.isRectAreaLight){const D=s.rectArea[g];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(d),o.identity(),a.copy(w.matrixWorld),a.premultiply(d),o.extractRotation(a),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){const D=s.point[m];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(d),m++}else if(w.isHemisphereLight){const D=s.hemi[f];D.direction.setFromMatrixPosition(w.matrixWorld),D.direction.transformDirection(d),f++}}}return{setup:l,setupView:c,state:s}}function il(i,t){const e=new om(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function am(i,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new il(i,t),e.set(r,[l])):a>=o.length?(l=new il(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}class lm extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cm extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,um=`uniform sampler2D shadow_pass;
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
}`;function dm(i,t,e){let n=new Mo;const s=new Pt,r=new Pt,a=new xe,o=new lm({depthPacking:rh}),l=new cm,c={},h=e.maxTextureSize,u={[qn]:We,[We]:qn,[_n]:_n},p=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:hm,fragmentShader:um}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const _=new Xe;_.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new At(_,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let d=this.type;this.render=function(A,R,k){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;const v=i.getRenderTarget(),b=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Hn),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const rt=d!==An&&this.type===An,U=d===An&&this.type!==An;for(let G=0,K=A.length;G<K;G++){const et=A[G],Z=et.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const st=Z.getFrameExtents();if(s.multiply(st),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,Z.mapSize.y=r.y)),Z.map===null||rt===!0||U===!0){const dt=this.type!==An?{minFilter:Ve,magFilter:Ve}:{};Z.map!==null&&Z.map.dispose(),Z.map=new li(s.x,s.y,dt),Z.map.texture.name=et.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();const nt=Z.getViewportCount();for(let dt=0;dt<nt;dt++){const pt=Z.getViewport(dt);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),q.viewport(a),Z.updateMatrices(et,dt),n=Z.getFrustum(),w(R,k,Z.camera,et,this.type)}Z.isPointLightShadow!==!0&&this.type===An&&y(Z,k),Z.needsUpdate=!1}d=this.type,f.needsUpdate=!1,i.setRenderTarget(v,b,X)};function y(A,R){const k=t.update(g);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new li(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,k,p,g,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,k,m,g,null)}function M(A,R,k,v){let b=null;const X=k.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(X!==void 0)b=X;else if(b=k.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const q=b.uuid,rt=R.uuid;let U=c[q];U===void 0&&(U={},c[q]=U);let G=U[rt];G===void 0&&(G=b.clone(),U[rt]=G,R.addEventListener("dispose",D)),b=G}if(b.visible=R.visible,b.wireframe=R.wireframe,v===An?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,k.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const q=i.properties.get(b);q.light=k}return b}function w(A,R,k,v,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===An)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld);const rt=t.update(A),U=A.material;if(Array.isArray(U)){const G=rt.groups;for(let K=0,et=G.length;K<et;K++){const Z=G[K],st=U[Z.materialIndex];if(st&&st.visible){const nt=M(A,st,v,b);A.onBeforeShadow(i,A,R,k,rt,nt,Z),i.renderBufferDirect(k,null,rt,nt,A,Z),A.onAfterShadow(i,A,R,k,rt,nt,Z)}}}else if(U.visible){const G=M(A,U,v,b);A.onBeforeShadow(i,A,R,k,rt,G,null),i.renderBufferDirect(k,null,rt,G,A,null),A.onAfterShadow(i,A,R,k,rt,G,null)}}const q=A.children;for(let rt=0,U=q.length;rt<U;rt++)w(q[rt],R,k,v,b)}function D(A){A.target.removeEventListener("dispose",D);for(const k in c){const v=c[k],b=A.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}function fm(i,t,e){const n=e.isWebGL2;function s(){let I=!1;const Mt=new xe;let yt=null;const T=new xe(0,0,0,0);return{setMask:function(C){yt!==C&&!I&&(i.colorMask(C,C,C,C),yt=C)},setLocked:function(C){I=C},setClear:function(C,H,tt,ft,xt){xt===!0&&(C*=ft,H*=ft,tt*=ft),Mt.set(C,H,tt,ft),T.equals(Mt)===!1&&(i.clearColor(C,H,tt,ft),T.copy(Mt))},reset:function(){I=!1,yt=null,T.set(-1,0,0,0)}}}function r(){let I=!1,Mt=null,yt=null,T=null;return{setTest:function(C){C?_t(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(C){Mt!==C&&!I&&(i.depthMask(C),Mt=C)},setFunc:function(C){if(yt!==C){switch(C){case Nc:i.depthFunc(i.NEVER);break;case Oc:i.depthFunc(i.ALWAYS);break;case Fc:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case zc:i.depthFunc(i.EQUAL);break;case Bc:i.depthFunc(i.GEQUAL);break;case kc:i.depthFunc(i.GREATER);break;case Gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=C}},setLocked:function(C){I=C},setClear:function(C){T!==C&&(i.clearDepth(C),T=C)},reset:function(){I=!1,Mt=null,yt=null,T=null}}}function a(){let I=!1,Mt=null,yt=null,T=null,C=null,H=null,tt=null,ft=null,xt=null;return{setTest:function(ot){I||(ot?_t(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(ot){Mt!==ot&&!I&&(i.stencilMask(ot),Mt=ot)},setFunc:function(ot,Lt,Ut){(yt!==ot||T!==Lt||C!==Ut)&&(i.stencilFunc(ot,Lt,Ut),yt=ot,T=Lt,C=Ut)},setOp:function(ot,Lt,Ut){(H!==ot||tt!==Lt||ft!==Ut)&&(i.stencilOp(ot,Lt,Ut),H=ot,tt=Lt,ft=Ut)},setLocked:function(ot){I=ot},setClear:function(ot){xt!==ot&&(i.clearStencil(ot),xt=ot)},reset:function(){I=!1,Mt=null,yt=null,T=null,C=null,H=null,tt=null,ft=null,xt=null}}}const o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap;let p={},m={},_=new WeakMap,g=[],f=null,d=!1,y=null,M=null,w=null,D=null,A=null,R=null,k=null,v=new te(0,0,0),b=0,X=!1,q=null,rt=null,U=null,G=null,K=null;const et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,st=0;const nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Z=st>=1):nt.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Z=st>=2);let dt=null,pt={};const L=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),j=new xe().fromArray(L),it=new xe().fromArray(O);function at(I,Mt,yt,T){const C=new Uint8Array(4),H=i.createTexture();i.bindTexture(I,H),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<yt;tt++)n&&(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)?i.texImage3D(Mt,0,i.RGBA,1,1,T,0,i.RGBA,i.UNSIGNED_BYTE,C):i.texImage2D(Mt+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,C);return H}const wt={};wt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(wt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),_t(i.DEPTH_TEST),l.setFunc(Hs),Dt(!1),S(zo),_t(i.CULL_FACE),Rt(Hn);function _t(I){p[I]!==!0&&(i.enable(I),p[I]=!0)}function bt(I){p[I]!==!1&&(i.disable(I),p[I]=!1)}function Ht(I,Mt){return m[I]!==Mt?(i.bindFramebuffer(I,Mt),m[I]=Mt,n&&(I===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Mt),I===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Mt)),!0):!1}function z(I,Mt){let yt=g,T=!1;if(I)if(yt=_.get(Mt),yt===void 0&&(yt=[],_.set(Mt,yt)),I.isWebGLMultipleRenderTargets){const C=I.texture;if(yt.length!==C.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let H=0,tt=C.length;H<tt;H++)yt[H]=i.COLOR_ATTACHMENT0+H;yt.length=C.length,T=!0}}else yt[0]!==i.COLOR_ATTACHMENT0&&(yt[0]=i.COLOR_ATTACHMENT0,T=!0);else yt[0]!==i.BACK&&(yt[0]=i.BACK,T=!0);T&&(e.isWebGL2?i.drawBuffers(yt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(yt))}function _e(I){return f!==I?(i.useProgram(I),f=I,!0):!1}const Nt={[ei]:i.FUNC_ADD,[Mc]:i.FUNC_SUBTRACT,[yc]:i.FUNC_REVERSE_SUBTRACT};if(n)Nt[Ho]=i.MIN,Nt[Vo]=i.MAX;else{const I=t.get("EXT_blend_minmax");I!==null&&(Nt[Ho]=I.MIN_EXT,Nt[Vo]=I.MAX_EXT)}const Ft={[Sc]:i.ZERO,[Ec]:i.ONE,[wc]:i.SRC_COLOR,[to]:i.SRC_ALPHA,[Lc]:i.SRC_ALPHA_SATURATE,[Rc]:i.DST_COLOR,[Tc]:i.DST_ALPHA,[bc]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[Cc]:i.ONE_MINUS_DST_COLOR,[Ac]:i.ONE_MINUS_DST_ALPHA,[Pc]:i.CONSTANT_COLOR,[Dc]:i.ONE_MINUS_CONSTANT_COLOR,[Uc]:i.CONSTANT_ALPHA,[Ic]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(I,Mt,yt,T,C,H,tt,ft,xt,ot){if(I===Hn){d===!0&&(bt(i.BLEND),d=!1);return}if(d===!1&&(_t(i.BLEND),d=!0),I!==xc){if(I!==y||ot!==X){if((M!==ei||A!==ei)&&(i.blendEquation(i.FUNC_ADD),M=ei,A=ei),ot)switch(I){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bo:i.blendFunc(i.ONE,i.ONE);break;case ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Go:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Go:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}w=null,D=null,R=null,k=null,v.set(0,0,0),b=0,y=I,X=ot}return}C=C||Mt,H=H||yt,tt=tt||T,(Mt!==M||C!==A)&&(i.blendEquationSeparate(Nt[Mt],Nt[C]),M=Mt,A=C),(yt!==w||T!==D||H!==R||tt!==k)&&(i.blendFuncSeparate(Ft[yt],Ft[T],Ft[H],Ft[tt]),w=yt,D=T,R=H,k=tt),(ft.equals(v)===!1||xt!==b)&&(i.blendColor(ft.r,ft.g,ft.b,xt),v.copy(ft),b=xt),y=I,X=!1}function Xt(I,Mt){I.side===_n?bt(i.CULL_FACE):_t(i.CULL_FACE);let yt=I.side===We;Mt&&(yt=!yt),Dt(yt),I.blending===Ci&&I.transparent===!1?Rt(Hn):Rt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),o.setMask(I.colorWrite);const T=I.stencilWrite;c.setTest(T),T&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),B(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(I){q!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),q=I)}function S(I){I!==_c?(_t(i.CULL_FACE),I!==rt&&(I===zo?i.cullFace(i.BACK):I===vc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),rt=I}function x(I){I!==U&&(Z&&i.lineWidth(I),U=I)}function B(I,Mt,yt){I?(_t(i.POLYGON_OFFSET_FILL),(G!==Mt||K!==yt)&&(i.polygonOffset(Mt,yt),G=Mt,K=yt)):bt(i.POLYGON_OFFSET_FILL)}function ct(I){I?_t(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function lt(I){I===void 0&&(I=i.TEXTURE0+et-1),dt!==I&&(i.activeTexture(I),dt=I)}function ut(I,Mt,yt){yt===void 0&&(dt===null?yt=i.TEXTURE0+et-1:yt=dt);let T=pt[yt];T===void 0&&(T={type:void 0,texture:void 0},pt[yt]=T),(T.type!==I||T.texture!==Mt)&&(dt!==yt&&(i.activeTexture(yt),dt=yt),i.bindTexture(I,Mt||wt[I]),T.type=I,T.texture=Mt)}function It(){const I=pt[dt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function St(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ot(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Yt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function N(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function W(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(I){j.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function Vt(I){it.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),it.copy(I))}function oe(I,Mt){let yt=u.get(Mt);yt===void 0&&(yt=new WeakMap,u.set(Mt,yt));let T=yt.get(I);T===void 0&&(T=i.getUniformBlockIndex(Mt,I.name),yt.set(I,T))}function qt(I,Mt){const T=u.get(Mt).get(I);h.get(Mt)!==T&&(i.uniformBlockBinding(Mt,T,I.__bindingPointIndex),h.set(Mt,T))}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},dt=null,pt={},m={},_=new WeakMap,g=[],f=null,d=!1,y=null,M=null,w=null,D=null,A=null,R=null,k=null,v=new te(0,0,0),b=0,X=!1,q=null,rt=null,U=null,G=null,K=null,j.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:_t,disable:bt,bindFramebuffer:Ht,drawBuffers:z,useProgram:_e,setBlending:Rt,setMaterial:Xt,setFlipSided:Dt,setCullFace:S,setLineWidth:x,setPolygonOffset:B,setScissorTest:ct,activeTexture:lt,bindTexture:ut,unbindTexture:It,compressedTexImage2D:St,compressedTexImage3D:Tt,texImage2D:gt,texImage3D:W,updateUBOMapping:oe,uniformBlockBinding:qt,texStorage2D:J,texStorage3D:ht,texSubImage2D:Ot,texSubImage3D:Yt,compressedTexSubImage2D:N,compressedTexSubImage3D:Q,scissor:Et,viewport:Vt,reset:mt}}function pm(i,t,e,n,s,r,a){const o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(S,x){return m?new OffscreenCanvas(S,x):Ks("canvas")}function g(S,x,B,ct){let lt=1;if((S.width>ct||S.height>ct)&&(lt=ct/Math.max(S.width,S.height)),lt<1||x===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){const ut=x?oo:Math.floor,It=ut(lt*S.width),St=ut(lt*S.height);u===void 0&&(u=_(It,St));const Tt=B?_(It,St):u;return Tt.width=It,Tt.height=St,Tt.getContext("2d").drawImage(S,0,0,It,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+It+"x"+St+")."),Tt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function f(S){return xa(S.width)&&xa(S.height)}function d(S){return o?!1:S.wrapS!==dn||S.wrapT!==dn||S.minFilter!==Ve&&S.minFilter!==on}function y(S,x){return S.generateMipmaps&&x&&S.minFilter!==Ve&&S.minFilter!==on}function M(S){i.generateMipmap(S)}function w(S,x,B,ct,lt=!1){if(o===!1)return x;if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ut=x;if(x===i.RED&&(B===i.FLOAT&&(ut=i.R32F),B===i.HALF_FLOAT&&(ut=i.R16F),B===i.UNSIGNED_BYTE&&(ut=i.R8)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(ut=i.R8UI),B===i.UNSIGNED_SHORT&&(ut=i.R16UI),B===i.UNSIGNED_INT&&(ut=i.R32UI),B===i.BYTE&&(ut=i.R8I),B===i.SHORT&&(ut=i.R16I),B===i.INT&&(ut=i.R32I)),x===i.RG&&(B===i.FLOAT&&(ut=i.RG32F),B===i.HALF_FLOAT&&(ut=i.RG16F),B===i.UNSIGNED_BYTE&&(ut=i.RG8)),x===i.RGBA){const It=lt?Ws:he.getTransfer(ct);B===i.FLOAT&&(ut=i.RGBA32F),B===i.HALF_FLOAT&&(ut=i.RGBA16F),B===i.UNSIGNED_BYTE&&(ut=It===me?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function D(S,x,B){return y(S,B)===!0||S.isFramebufferTexture&&S.minFilter!==Ve&&S.minFilter!==on?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function A(S){return S===Ve||S===Wo||S===gr?i.NEAREST:i.LINEAR}function R(S){const x=S.target;x.removeEventListener("dispose",R),v(x),x.isVideoTexture&&h.delete(x)}function k(S){const x=S.target;x.removeEventListener("dispose",k),X(x)}function v(S){const x=n.get(S);if(x.__webglInit===void 0)return;const B=S.source,ct=p.get(B);if(ct){const lt=ct[x.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&b(S),Object.keys(ct).length===0&&p.delete(B)}n.remove(S)}function b(S){const x=n.get(S);i.deleteTexture(x.__webglTexture);const B=S.source,ct=p.get(B);delete ct[x.__cacheKey],a.memory.textures--}function X(S){const x=S.texture,B=n.get(S),ct=n.get(x);if(ct.__webglTexture!==void 0&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(B.__webglFramebuffer[lt]))for(let ut=0;ut<B.__webglFramebuffer[lt].length;ut++)i.deleteFramebuffer(B.__webglFramebuffer[lt][ut]);else i.deleteFramebuffer(B.__webglFramebuffer[lt]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[lt])}else{if(Array.isArray(B.__webglFramebuffer))for(let lt=0;lt<B.__webglFramebuffer.length;lt++)i.deleteFramebuffer(B.__webglFramebuffer[lt]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let lt=0;lt<B.__webglColorRenderbuffer.length;lt++)B.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[lt]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let lt=0,ut=x.length;lt<ut;lt++){const It=n.get(x[lt]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),a.memory.textures--),n.remove(x[lt])}n.remove(x),n.remove(S)}let q=0;function rt(){q=0}function U(){const S=q;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),q+=1,S}function G(S){const x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function K(S,x){const B=n.get(S);if(S.isVideoTexture&&Xt(S),S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){const ct=S.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(B,S,x);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function et(S,x){const B=n.get(S);if(S.version>0&&B.__version!==S.version){j(B,S,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Z(S,x){const B=n.get(S);if(S.version>0&&B.__version!==S.version){j(B,S,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function st(S,x){const B=n.get(S);if(S.version>0&&B.__version!==S.version){it(B,S,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}const nt={[Vs]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[so]:i.MIRRORED_REPEAT},dt={[Ve]:i.NEAREST,[Wo]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Kc]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},pt={[ah]:i.NEVER,[fh]:i.ALWAYS,[lh]:i.LESS,[Pl]:i.LEQUAL,[ch]:i.EQUAL,[dh]:i.GEQUAL,[hh]:i.GREATER,[uh]:i.NOTEQUAL};function L(S,x,B){if(B?(i.texParameteri(S,i.TEXTURE_WRAP_S,nt[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,nt[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,nt[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,dt[x.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,dt[x.minFilter])):(i.texParameteri(S,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(S,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(x.wrapS!==dn||x.wrapT!==dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(S,i.TEXTURE_MAG_FILTER,A(x.magFilter)),i.texParameteri(S,i.TEXTURE_MIN_FILTER,A(x.minFilter)),x.minFilter!==Ve&&x.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,pt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const ct=t.get("EXT_texture_filter_anisotropic");if(x.magFilter===Ve||x.minFilter!==gr&&x.minFilter!==ts||x.type===Gn&&t.has("OES_texture_float_linear")===!1||o===!1&&x.type===es&&t.has("OES_texture_half_float_linear")===!1)return;(x.anisotropy>1||n.get(x).__currentAnisotropy)&&(i.texParameterf(S,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy)}}function O(S,x){let B=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",R));const ct=x.source;let lt=p.get(ct);lt===void 0&&(lt={},p.set(ct,lt));const ut=G(x);if(ut!==S.__cacheKey){lt[ut]===void 0&&(lt[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),lt[ut].usedTimes++;const It=lt[S.__cacheKey];It!==void 0&&(lt[S.__cacheKey].usedTimes--,It.usedTimes===0&&b(x)),S.__cacheKey=ut,S.__webglTexture=lt[ut].texture}return B}function j(S,x,B){let ct=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ct=i.TEXTURE_3D);const lt=O(S,x),ut=x.source;e.bindTexture(ct,S.__webglTexture,i.TEXTURE0+B);const It=n.get(ut);if(ut.version!==It.__version||lt===!0){e.activeTexture(i.TEXTURE0+B);const St=he.getPrimaries(he.workingColorSpace),Tt=x.colorSpace===an?null:he.getPrimaries(x.colorSpace),Ot=x.colorSpace===an||St===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const Yt=d(x)&&f(x.image)===!1;let N=g(x.image,Yt,!1,s.maxTextureSize);N=Dt(x,N);const Q=f(N)||o,J=r.convert(x.format,x.colorSpace);let ht=r.convert(x.type),gt=w(x.internalFormat,J,ht,x.colorSpace,x.isVideoTexture);L(ct,x,Q);let W;const Et=x.mipmaps,Vt=o&&x.isVideoTexture!==!0&&gt!==Rl,oe=It.__version===void 0||lt===!0,qt=D(x,N,Q);if(x.isDepthTexture)gt=i.DEPTH_COMPONENT,o?x.type===Gn?gt=i.DEPTH_COMPONENT32F:x.type===kn?gt=i.DEPTH_COMPONENT24:x.type===ri?gt=i.DEPTH24_STENCIL8:gt=i.DEPTH_COMPONENT16:x.type===Gn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===oi&&gt===i.DEPTH_COMPONENT&&x.type!==go&&x.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=kn,ht=r.convert(x.type)),x.format===Ui&&gt===i.DEPTH_COMPONENT&&(gt=i.DEPTH_STENCIL,x.type!==ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=ri,ht=r.convert(x.type))),oe&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,gt,N.width,N.height):e.texImage2D(i.TEXTURE_2D,0,gt,N.width,N.height,0,J,ht,null));else if(x.isDataTexture)if(Et.length>0&&Q){Vt&&oe&&e.texStorage2D(i.TEXTURE_2D,qt,gt,Et[0].width,Et[0].height);for(let mt=0,I=Et.length;mt<I;mt++)W=Et[mt],Vt?e.texSubImage2D(i.TEXTURE_2D,mt,0,0,W.width,W.height,J,ht,W.data):e.texImage2D(i.TEXTURE_2D,mt,gt,W.width,W.height,0,J,ht,W.data);x.generateMipmaps=!1}else Vt?(oe&&e.texStorage2D(i.TEXTURE_2D,qt,gt,N.width,N.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,J,ht,N.data)):e.texImage2D(i.TEXTURE_2D,0,gt,N.width,N.height,0,J,ht,N.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Vt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,gt,Et[0].width,Et[0].height,N.depth);for(let mt=0,I=Et.length;mt<I;mt++)W=Et[mt],x.format!==fn?J!==null?Vt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,W.width,W.height,N.depth,J,W.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,gt,W.width,W.height,N.depth,0,W.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,W.width,W.height,N.depth,J,ht,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,gt,W.width,W.height,N.depth,0,J,ht,W.data)}else{Vt&&oe&&e.texStorage2D(i.TEXTURE_2D,qt,gt,Et[0].width,Et[0].height);for(let mt=0,I=Et.length;mt<I;mt++)W=Et[mt],x.format!==fn?J!==null?Vt?e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,W.width,W.height,J,W.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,gt,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?e.texSubImage2D(i.TEXTURE_2D,mt,0,0,W.width,W.height,J,ht,W.data):e.texImage2D(i.TEXTURE_2D,mt,gt,W.width,W.height,0,J,ht,W.data)}else if(x.isDataArrayTexture)Vt?(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,gt,N.width,N.height,N.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,J,ht,N.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,N.width,N.height,N.depth,0,J,ht,N.data);else if(x.isData3DTexture)Vt?(oe&&e.texStorage3D(i.TEXTURE_3D,qt,gt,N.width,N.height,N.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,J,ht,N.data)):e.texImage3D(i.TEXTURE_3D,0,gt,N.width,N.height,N.depth,0,J,ht,N.data);else if(x.isFramebufferTexture){if(oe)if(Vt)e.texStorage2D(i.TEXTURE_2D,qt,gt,N.width,N.height);else{let mt=N.width,I=N.height;for(let Mt=0;Mt<qt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,gt,mt,I,0,J,ht,null),mt>>=1,I>>=1}}else if(Et.length>0&&Q){Vt&&oe&&e.texStorage2D(i.TEXTURE_2D,qt,gt,Et[0].width,Et[0].height);for(let mt=0,I=Et.length;mt<I;mt++)W=Et[mt],Vt?e.texSubImage2D(i.TEXTURE_2D,mt,0,0,J,ht,W):e.texImage2D(i.TEXTURE_2D,mt,gt,J,ht,W);x.generateMipmaps=!1}else Vt?(oe&&e.texStorage2D(i.TEXTURE_2D,qt,gt,N.width,N.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,J,ht,N)):e.texImage2D(i.TEXTURE_2D,0,gt,J,ht,N);y(x,Q)&&M(ct),It.__version=ut.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function it(S,x,B){if(x.image.length!==6)return;const ct=O(S,x),lt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+B);const ut=n.get(lt);if(lt.version!==ut.__version||ct===!0){e.activeTexture(i.TEXTURE0+B);const It=he.getPrimaries(he.workingColorSpace),St=x.colorSpace===an?null:he.getPrimaries(x.colorSpace),Tt=x.colorSpace===an||It===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Ot=x.isCompressedTexture||x.image[0].isCompressedTexture,Yt=x.image[0]&&x.image[0].isDataTexture,N=[];for(let mt=0;mt<6;mt++)!Ot&&!Yt?N[mt]=g(x.image[mt],!1,!0,s.maxCubemapSize):N[mt]=Yt?x.image[mt].image:x.image[mt],N[mt]=Dt(x,N[mt]);const Q=N[0],J=f(Q)||o,ht=r.convert(x.format,x.colorSpace),gt=r.convert(x.type),W=w(x.internalFormat,ht,gt,x.colorSpace),Et=o&&x.isVideoTexture!==!0,Vt=ut.__version===void 0||ct===!0;let oe=D(x,Q,J);L(i.TEXTURE_CUBE_MAP,x,J);let qt;if(Ot){Et&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,W,Q.width,Q.height);for(let mt=0;mt<6;mt++){qt=N[mt].mipmaps;for(let I=0;I<qt.length;I++){const Mt=qt[I];x.format!==fn?ht!==null?Et?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I,0,0,Mt.width,Mt.height,ht,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I,W,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I,0,0,Mt.width,Mt.height,ht,gt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I,W,Mt.width,Mt.height,0,ht,gt,Mt.data)}}}else{qt=x.mipmaps,Et&&Vt&&(qt.length>0&&oe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,W,N[0].width,N[0].height));for(let mt=0;mt<6;mt++)if(Yt){Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,N[mt].width,N[mt].height,ht,gt,N[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,W,N[mt].width,N[mt].height,0,ht,gt,N[mt].data);for(let I=0;I<qt.length;I++){const yt=qt[I].image[mt].image;Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I+1,0,0,yt.width,yt.height,ht,gt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I+1,W,yt.width,yt.height,0,ht,gt,yt.data)}}else{Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ht,gt,N[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,W,ht,gt,N[mt]);for(let I=0;I<qt.length;I++){const Mt=qt[I];Et?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I+1,0,0,ht,gt,Mt.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I+1,W,ht,gt,Mt.image[mt])}}}y(x,J)&&M(i.TEXTURE_CUBE_MAP),ut.__version=lt.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function at(S,x,B,ct,lt,ut){const It=r.convert(B.format,B.colorSpace),St=r.convert(B.type),Tt=w(B.internalFormat,It,St,B.colorSpace);if(!n.get(x).__hasExternalTextures){const Yt=Math.max(1,x.width>>ut),N=Math.max(1,x.height>>ut);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,ut,Tt,Yt,N,x.depth,0,It,St,null):e.texImage2D(lt,ut,Tt,Yt,N,0,It,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),Rt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,lt,n.get(B).__webglTexture,0,Ft(x)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,lt,n.get(B).__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(S,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer&&!x.stencilBuffer){let ct=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(B||Rt(x)){const lt=x.depthTexture;lt&&lt.isDepthTexture&&(lt.type===Gn?ct=i.DEPTH_COMPONENT32F:lt.type===kn&&(ct=i.DEPTH_COMPONENT24));const ut=Ft(x);Rt(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,ct,x.width,x.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,ct,x.width,x.height)}else i.renderbufferStorage(i.RENDERBUFFER,ct,x.width,x.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,S)}else if(x.depthBuffer&&x.stencilBuffer){const ct=Ft(x);B&&Rt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,x.width,x.height):Rt(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,S)}else{const ct=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let lt=0;lt<ct.length;lt++){const ut=ct[lt],It=r.convert(ut.format,ut.colorSpace),St=r.convert(ut.type),Tt=w(ut.internalFormat,It,St,ut.colorSpace),Ot=Ft(x);B&&Rt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Tt,x.width,x.height):Rt(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,Tt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const ct=n.get(x.depthTexture).__webglTexture,lt=Ft(x);if(x.depthTexture.format===oi)Rt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(x.depthTexture.format===Ui)Rt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function bt(S){const x=n.get(S),B=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");_t(x.__webglFramebuffer,S)}else if(B){x.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ct]),x.__webglDepthbuffer[ct]=i.createRenderbuffer(),wt(x.__webglDepthbuffer[ct],S,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=i.createRenderbuffer(),wt(x.__webglDepthbuffer,S,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(S,x,B){const ct=n.get(S);x!==void 0&&at(ct.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&bt(S)}function z(S){const x=S.texture,B=n.get(S),ct=n.get(x);S.addEventListener("dispose",k),S.isWebGLMultipleRenderTargets!==!0&&(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=x.version,a.memory.textures++);const lt=S.isWebGLCubeRenderTarget===!0,ut=S.isWebGLMultipleRenderTargets===!0,It=f(S)||o;if(lt){B.__webglFramebuffer=[];for(let St=0;St<6;St++)if(o&&x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[St]=[];for(let Tt=0;Tt<x.mipmaps.length;Tt++)B.__webglFramebuffer[St][Tt]=i.createFramebuffer()}else B.__webglFramebuffer[St]=i.createFramebuffer()}else{if(o&&x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let St=0;St<x.mipmaps.length;St++)B.__webglFramebuffer[St]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ut)if(s.drawBuffers){const St=S.texture;for(let Tt=0,Ot=St.length;Tt<Ot;Tt++){const Yt=n.get(St[Tt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&S.samples>0&&Rt(S)===!1){const St=ut?x:[x];B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Tt=0;Tt<St.length;Tt++){const Ot=St[Tt];B.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Tt]);const Yt=r.convert(Ot.format,Ot.colorSpace),N=r.convert(Ot.type),Q=w(Ot.internalFormat,Yt,N,Ot.colorSpace,S.isXRRenderTarget===!0),J=Ft(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,Q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,B.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(B.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),L(i.TEXTURE_CUBE_MAP,x,It);for(let St=0;St<6;St++)if(o&&x.mipmaps&&x.mipmaps.length>0)for(let Tt=0;Tt<x.mipmaps.length;Tt++)at(B.__webglFramebuffer[St][Tt],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Tt);else at(B.__webglFramebuffer[St],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);y(x,It)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){const St=S.texture;for(let Tt=0,Ot=St.length;Tt<Ot;Tt++){const Yt=St[Tt],N=n.get(Yt);e.bindTexture(i.TEXTURE_2D,N.__webglTexture),L(i.TEXTURE_2D,Yt,It),at(B.__webglFramebuffer,S,Yt,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),y(Yt,It)&&M(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(o?St=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(St,ct.__webglTexture),L(St,x,It),o&&x.mipmaps&&x.mipmaps.length>0)for(let Tt=0;Tt<x.mipmaps.length;Tt++)at(B.__webglFramebuffer[Tt],S,x,i.COLOR_ATTACHMENT0,St,Tt);else at(B.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,St,0);y(x,It)&&M(St),e.unbindTexture()}S.depthBuffer&&bt(S)}function _e(S){const x=f(S)||o,B=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ct=0,lt=B.length;ct<lt;ct++){const ut=B[ct];if(y(ut,x)){const It=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,St=n.get(ut).__webglTexture;e.bindTexture(It,St),M(It),e.unbindTexture()}}}function Nt(S){if(o&&S.samples>0&&Rt(S)===!1){const x=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],B=S.width,ct=S.height;let lt=i.COLOR_BUFFER_BIT;const ut=[],It=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(S),Tt=S.isWebGLMultipleRenderTargets===!0;if(Tt)for(let Ot=0;Ot<x.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ot=0;Ot<x.length;Ot++){ut.push(i.COLOR_ATTACHMENT0+Ot),S.depthBuffer&&ut.push(It);const Yt=St.__ignoreDepthValues!==void 0?St.__ignoreDepthValues:!1;if(Yt===!1&&(S.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),Tt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ot]),Yt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[It]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[It])),Tt){const N=n.get(x[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,B,ct,0,0,B,ct,lt,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Ot=0;Ot<x.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ot]);const Yt=n.get(x[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}}function Ft(S){return Math.min(s.maxSamples,S.samples)}function Rt(S){const x=n.get(S);return o&&S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Xt(S){const x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function Dt(S,x){const B=S.colorSpace,ct=S.format,lt=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===ro||B!==Dn&&B!==an&&(he.getTransfer(B)===me?o===!1?t.has("EXT_sRGB")===!0&&ct===fn?(S.format=ro,S.minFilter=on,S.generateMipmaps=!1):x=Ul.sRGBToLinear(x):(ct!==fn||lt!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}this.allocateTextureUnit=U,this.resetTextureUnits=rt,this.setTexture2D=K,this.setTexture2DArray=et,this.setTexture3D=Z,this.setTextureCube=st,this.rebindTextures=Ht,this.setupRenderTarget=z,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Rt}function mm(i,t,e){const n=e.isWebGL2;function s(r,a=an){let o;const l=he.getTransfer(a);if(r===Wn)return i.UNSIGNED_BYTE;if(r===El)return i.UNSIGNED_SHORT_4_4_4_4;if(r===wl)return i.UNSIGNED_SHORT_5_5_5_1;if(r===jc)return i.BYTE;if(r===Jc)return i.SHORT;if(r===go)return i.UNSIGNED_SHORT;if(r===Sl)return i.INT;if(r===kn)return i.UNSIGNED_INT;if(r===Gn)return i.FLOAT;if(r===es)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Zc)return i.ALPHA;if(r===fn)return i.RGBA;if(r===Qc)return i.LUMINANCE;if(r===th)return i.LUMINANCE_ALPHA;if(r===oi)return i.DEPTH_COMPONENT;if(r===Ui)return i.DEPTH_STENCIL;if(r===ro)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===eh)return i.RED;if(r===bl)return i.RED_INTEGER;if(r===nh)return i.RG;if(r===Tl)return i.RG_INTEGER;if(r===Al)return i.RGBA_INTEGER;if(r===_r||r===vr||r===xr||r===Mr)if(l===me)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===_r)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===vr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Mr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===_r)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===vr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===xr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Mr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Xo||r===qo||r===Yo||r===$o)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Xo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===qo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Yo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$o)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Rl)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ko||r===jo)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Ko)return l===me?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===jo)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Jo||r===Zo||r===Qo||r===ta||r===ea||r===na||r===ia||r===sa||r===ra||r===oa||r===aa||r===la||r===ca||r===ha)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Jo)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Zo)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Qo)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ta)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ea)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===na)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ia)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===sa)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ra)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===oa)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===aa)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===la)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ca)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ha)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===yr||r===ua||r===da)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===yr)return l===me?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ua)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===da)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ih||r===fa||r===pa||r===ma)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===yr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===fa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===pa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ma)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ri?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class gm extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class le extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _m={type:"move"};class qr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const f=e.getJointPose(g,n),d=this._getHandJoint(c,g);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,_=.005;c.inputState.pinching&&p>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_m)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class vm extends Oi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,m=null,_=null;const g=e.getContextAttributes();let f=null,d=null;const y=[],M=[],w=new Pt;let D=null;const A=new Fe;A.layers.enable(1),A.viewport=new xe;const R=new Fe;R.layers.enable(2),R.viewport=new xe;const k=[A,R],v=new gm;v.layers.enable(1),v.layers.enable(2);let b=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let O=y[L];return O===void 0&&(O=new qr,y[L]=O),O.getTargetRaySpace()},this.getControllerGrip=function(L){let O=y[L];return O===void 0&&(O=new qr,y[L]=O),O.getGripSpace()},this.getHand=function(L){let O=y[L];return O===void 0&&(O=new qr,y[L]=O),O.getHandSpace()};function q(L){const O=M.indexOf(L.inputSource);if(O===-1)return;const j=y[O];j!==void 0&&(j.update(L.inputSource,L.frame,c||a),j.dispatchEvent({type:L.type,data:L.inputSource}))}function rt(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",U);for(let L=0;L<y.length;L++){const O=M[L];O!==null&&(M[L]=null,y[L].disconnect(O))}b=null,X=null,t.setRenderTarget(f),m=null,p=null,u=null,s=null,d=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const O={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new li(m.framebufferWidth,m.framebufferHeight,{format:fn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let O=null,j=null,it=null;g.depth&&(it=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=g.stencil?Ui:oi,j=g.stencil?ri:kn);const at={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(at),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),d=new li(p.textureWidth,p.textureHeight,{format:fn,type:Wn,depthTexture:new Wl(p.textureWidth,p.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});const wt=t.properties.get(d);wt.__ignoreDepthValues=p.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(L){for(let O=0;O<L.removed.length;O++){const j=L.removed[O],it=M.indexOf(j);it>=0&&(M[it]=null,y[it].disconnect(j))}for(let O=0;O<L.added.length;O++){const j=L.added[O];let it=M.indexOf(j);if(it===-1){for(let wt=0;wt<y.length;wt++)if(wt>=M.length){M.push(j),it=wt;break}else if(M[wt]===null){M[wt]=j,it=wt;break}if(it===-1)break}const at=y[it];at&&at.connect(j)}}const G=new P,K=new P;function et(L,O,j){G.setFromMatrixPosition(O.matrixWorld),K.setFromMatrixPosition(j.matrixWorld);const it=G.distanceTo(K),at=O.projectionMatrix.elements,wt=j.projectionMatrix.elements,_t=at[14]/(at[10]-1),bt=at[14]/(at[10]+1),Ht=(at[9]+1)/at[5],z=(at[9]-1)/at[5],_e=(at[8]-1)/at[0],Nt=(wt[8]+1)/wt[0],Ft=_t*_e,Rt=_t*Nt,Xt=it/(-_e+Nt),Dt=Xt*-_e;O.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Dt),L.translateZ(Xt),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert();const S=_t+Xt,x=bt+Xt,B=Ft-Dt,ct=Rt+(it-Dt),lt=Ht*bt/x*S,ut=z*bt/x*S;L.projectionMatrix.makePerspective(B,ct,lt,ut,S,x),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}function Z(L,O){O===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(O.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;v.near=R.near=A.near=L.near,v.far=R.far=A.far=L.far,(b!==v.near||X!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,X=v.far);const O=L.parent,j=v.cameras;Z(v,O);for(let it=0;it<j.length;it++)Z(j[it],O);j.length===2?et(v,A,R):v.projectionMatrix.copy(A.projectionMatrix),st(L,v,O)};function st(L,O,j){j===null?L.matrix.copy(O.matrixWorld):(L.matrix.copy(j.matrixWorld),L.matrix.invert(),L.matrix.multiply(O.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(O.projectionMatrix),L.projectionMatrixInverse.copy(O.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=$s*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(L){l=L,p!==null&&(p.fixedFoveation=L),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=L)};let nt=null;function dt(L,O){if(h=O.getViewerPose(c||a),_=O,h!==null){const j=h.views;m!==null&&(t.setRenderTargetFramebuffer(d,m.framebuffer),t.setRenderTarget(d));let it=!1;j.length!==v.cameras.length&&(v.cameras.length=0,it=!0);for(let at=0;at<j.length;at++){const wt=j[at];let _t=null;if(m!==null)_t=m.getViewport(wt);else{const Ht=u.getViewSubImage(p,wt);_t=Ht.viewport,at===0&&(t.setRenderTargetTextures(d,Ht.colorTexture,p.ignoreDepthValues?void 0:Ht.depthStencilTexture),t.setRenderTarget(d))}let bt=k[at];bt===void 0&&(bt=new Fe,bt.layers.enable(at),bt.viewport=new xe,k[at]=bt),bt.matrix.fromArray(wt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(wt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(_t.x,_t.y,_t.width,_t.height),at===0&&(v.matrix.copy(bt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),it===!0&&v.cameras.push(bt)}}for(let j=0;j<y.length;j++){const it=M[j],at=y[j];it!==null&&at!==void 0&&at.update(it,O,c||a)}nt&&nt(L,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),_=null}const pt=new Hl;pt.setAnimationLoop(dt),this.setAnimationLoop=function(L){nt=L},this.dispose=function(){}}}function xm(i,t){function e(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,Bl(i)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,y,M,w){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(f,d):d.isMeshToonMaterial?(r(f,d),u(f,d)):d.isMeshPhongMaterial?(r(f,d),h(f,d)):d.isMeshStandardMaterial?(r(f,d),p(f,d),d.isMeshPhysicalMaterial&&m(f,d,w)):d.isMeshMatcapMaterial?(r(f,d),_(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),g(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(a(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?l(f,d,y,M):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,e(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===We&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,e(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===We&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,e(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,e(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);const y=t.get(d).envMap;if(y&&(f.envMap.value=y,f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap){f.lightMap.value=d.lightMap;const M=i._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=d.lightMapIntensity*M,e(d.lightMap,f.lightMapTransform)}d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,f.aoMapTransform))}function a(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,y,M){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*y,f.scale.value=M*.5,d.map&&(f.map.value=d.map,e(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function h(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function u(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function p(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,f.roughnessMapTransform)),t.get(d).envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function m(f,d,y){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===We&&f.clearcoatNormalScale.value.negate())),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,d){d.matcap&&(f.matcap.value=d.matcap)}function g(f,d){const y=t.get(d).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mm(i,t,e,n){let s={},r={},a=[];const o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,M){const w=M.program;n.uniformBlockBinding(y,w)}function c(y,M){let w=s[y.id];w===void 0&&(_(y),w=h(y),s[y.id]=w,y.addEventListener("dispose",f));const D=M.program;n.updateUBOMapping(y,D);const A=t.render.frame;r[y.id]!==A&&(p(y),r[y.id]=A)}function h(y){const M=u();y.__bindingPointIndex=M;const w=i.createBuffer(),D=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,w),w}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const M=s[y.id],w=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,R=w.length;A<R;A++){const k=Array.isArray(w[A])?w[A]:[w[A]];for(let v=0,b=k.length;v<b;v++){const X=k[v];if(m(X,A,v,D)===!0){const q=X.__offset,rt=Array.isArray(X.value)?X.value:[X.value];let U=0;for(let G=0;G<rt.length;G++){const K=rt[G],et=g(K);typeof K=="number"||typeof K=="boolean"?(X.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,q+U,X.__data)):K.isMatrix3?(X.__data[0]=K.elements[0],X.__data[1]=K.elements[1],X.__data[2]=K.elements[2],X.__data[3]=0,X.__data[4]=K.elements[3],X.__data[5]=K.elements[4],X.__data[6]=K.elements[5],X.__data[7]=0,X.__data[8]=K.elements[6],X.__data[9]=K.elements[7],X.__data[10]=K.elements[8],X.__data[11]=0):(K.toArray(X.__data,U),U+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,X.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,M,w,D){const A=y.value,R=M+"_"+w;if(D[R]===void 0)return typeof A=="number"||typeof A=="boolean"?D[R]=A:D[R]=A.clone(),!0;{const k=D[R];if(typeof A=="number"||typeof A=="boolean"){if(k!==A)return D[R]=A,!0}else if(k.equals(A)===!1)return k.copy(A),!0}return!1}function _(y){const M=y.uniforms;let w=0;const D=16;for(let R=0,k=M.length;R<k;R++){const v=Array.isArray(M[R])?M[R]:[M[R]];for(let b=0,X=v.length;b<X;b++){const q=v[b],rt=Array.isArray(q.value)?q.value:[q.value];for(let U=0,G=rt.length;U<G;U++){const K=rt[U],et=g(K),Z=w%D;Z!==0&&D-Z<et.boundary&&(w+=D-Z),q.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=w,w+=et.storage}}}const A=w%D;return A>0&&(w+=D-A),y.__size=w,y.__cache={},this}function g(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function f(y){const M=y.target;M.removeEventListener("dispose",f);const w=a.indexOf(M.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class jl{constructor(t={}){const{canvas:e=mh(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,f=null;const d=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this._useLegacyLights=!1,this.toneMapping=Vn,this.toneMappingExposure=1;const M=this;let w=!1,D=0,A=0,R=null,k=-1,v=null;const b=new xe,X=new xe;let q=null;const rt=new te(0);let U=0,G=e.width,K=e.height,et=1,Z=null,st=null;const nt=new xe(0,0,G,K),dt=new xe(0,0,G,K);let pt=!1;const L=new Mo;let O=!1,j=!1,it=null;const at=new Ee,wt=new Pt,_t=new P,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ht(){return R===null?et:1}let z=n;function _e(E,F){for(let V=0;V<E.length;V++){const $=E[V],Y=e.getContext($,F);if(Y!==null)return Y}return null}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mo}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),z===null){const F=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&F.shift(),z=_e(F,E),z===null)throw _e(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Nt,Ft,Rt,Xt,Dt,S,x,B,ct,lt,ut,It,St,Tt,Ot,Yt,N,Q,J,ht,gt,W,Et,Vt;function oe(){Nt=new Lf(z),Ft=new wf(z,Nt,t),Nt.init(Ft),W=new mm(z,Nt,Ft),Rt=new fm(z,Nt,Ft),Xt=new Uf(z),Dt=new Qp,S=new pm(z,Nt,Rt,Dt,Ft,W,Xt),x=new Tf(M),B=new Cf(M),ct=new kh(z,Ft),Et=new Sf(z,Nt,ct,Ft),lt=new Pf(z,ct,Xt,Et),ut=new Ff(z,lt,ct,Xt),J=new Of(z,Ft,S),Yt=new bf(Dt),It=new Zp(M,x,B,Nt,Ft,Et,Yt),St=new xm(M,Dt),Tt=new em,Ot=new am(Nt,Ft),Q=new yf(M,x,B,Rt,ut,p,l),N=new dm(M,ut,Ft),Vt=new Mm(z,Xt,Ft,Rt),ht=new Ef(z,Nt,Xt,Ft),gt=new Df(z,Nt,Xt,Ft),Xt.programs=It.programs,M.capabilities=Ft,M.extensions=Nt,M.properties=Dt,M.renderLists=Tt,M.shadowMap=N,M.state=Rt,M.info=Xt}oe();const qt=new vm(M,z);this.xr=qt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=Nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(E){E!==void 0&&(et=E,this.setSize(G,K,!1))},this.getSize=function(E){return E.set(G,K)},this.setSize=function(E,F,V=!0){if(qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,K=F,e.width=Math.floor(E*et),e.height=Math.floor(F*et),V===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(G*et,K*et).floor()},this.setDrawingBufferSize=function(E,F,V){G=E,K=F,et=V,e.width=Math.floor(E*V),e.height=Math.floor(F*V),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(b)},this.getViewport=function(E){return E.copy(nt)},this.setViewport=function(E,F,V,$){E.isVector4?nt.set(E.x,E.y,E.z,E.w):nt.set(E,F,V,$),Rt.viewport(b.copy(nt).multiplyScalar(et).floor())},this.getScissor=function(E){return E.copy(dt)},this.setScissor=function(E,F,V,$){E.isVector4?dt.set(E.x,E.y,E.z,E.w):dt.set(E,F,V,$),Rt.scissor(X.copy(dt).multiplyScalar(et).floor())},this.getScissorTest=function(){return pt},this.setScissorTest=function(E){Rt.setScissorTest(pt=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){st=E},this.getClearColor=function(E){return E.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor.apply(Q,arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha.apply(Q,arguments)},this.clear=function(E=!0,F=!0,V=!0){let $=0;if(E){let Y=!1;if(R!==null){const Ct=R.texture.format;Y=Ct===Al||Ct===Tl||Ct===bl}if(Y){const Ct=R.texture.type,Bt=Ct===Wn||Ct===kn||Ct===go||Ct===ri||Ct===El||Ct===wl,Wt=Q.getClearColor(),$t=Q.getClearAlpha(),Qt=Wt.r,jt=Wt.g,Jt=Wt.b;Bt?(m[0]=Qt,m[1]=jt,m[2]=Jt,m[3]=$t,z.clearBufferuiv(z.COLOR,0,m)):(_[0]=Qt,_[1]=jt,_[2]=Jt,_[3]=$t,z.clearBufferiv(z.COLOR,0,_))}else $|=z.COLOR_BUFFER_BIT}F&&($|=z.DEPTH_BUFFER_BIT),V&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Tt.dispose(),Ot.dispose(),Dt.dispose(),x.dispose(),B.dispose(),ut.dispose(),Et.dispose(),Vt.dispose(),It.dispose(),qt.dispose(),qt.removeEventListener("sessionstart",xt),qt.removeEventListener("sessionend",ot),it&&(it.dispose(),it=null),Lt.stop()};function mt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=Xt.autoReset,F=N.enabled,V=N.autoUpdate,$=N.needsUpdate,Y=N.type;oe(),Xt.autoReset=E,N.enabled=F,N.autoUpdate=V,N.needsUpdate=$,N.type=Y}function Mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function yt(E){const F=E.target;F.removeEventListener("dispose",yt),T(F)}function T(E){C(E),Dt.remove(E)}function C(E){const F=Dt.get(E).programs;F!==void 0&&(F.forEach(function(V){It.releaseProgram(V)}),E.isShaderMaterial&&It.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,V,$,Y,Ct){F===null&&(F=bt);const Bt=Y.isMesh&&Y.matrixWorld.determinant()<0,Wt=Gi(E,F,V,$,Y);Rt.setMaterial($,Bt);let $t=V.index,Qt=1;if($.wireframe===!0){if($t=lt.getWireframeAttribute(V),$t===void 0)return;Qt=2}const jt=V.drawRange,Jt=V.attributes.position;let we=jt.start*Qt,Ke=(jt.start+jt.count)*Qt;Ct!==null&&(we=Math.max(we,Ct.start*Qt),Ke=Math.min(Ke,(Ct.start+Ct.count)*Qt)),$t!==null?(we=Math.max(we,0),Ke=Math.min(Ke,$t.count)):Jt!=null&&(we=Math.max(we,0),Ke=Math.min(Ke,Jt.count));const Le=Ke-we;if(Le<0||Le===1/0)return;Et.setup(Y,$,Wt,V,$t);let Mn,Me=ht;if($t!==null&&(Mn=ct.get($t),Me=gt,Me.setIndex(Mn)),Y.isMesh)$.wireframe===!0?(Rt.setLineWidth($.wireframeLinewidth*Ht()),Me.setMode(z.LINES)):Me.setMode(z.TRIANGLES);else if(Y.isLine){let ee=$.linewidth;ee===void 0&&(ee=1),Rt.setLineWidth(ee*Ht()),Y.isLineSegments?Me.setMode(z.LINES):Y.isLineLoop?Me.setMode(z.LINE_LOOP):Me.setMode(z.LINE_STRIP)}else Y.isPoints?Me.setMode(z.POINTS):Y.isSprite&&Me.setMode(z.TRIANGLES);if(Y.isBatchedMesh)Me.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)Me.renderInstances(we,Le,Y.count);else if(V.isInstancedBufferGeometry){const ee=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,dr=Math.min(V.instanceCount,ee);Me.renderInstances(we,Le,dr)}else Me.render(we,Le)};function H(E,F,V){E.transparent===!0&&E.side===_n&&E.forceSinglePass===!1?(E.side=We,E.needsUpdate=!0,ve(E,F,V),E.side=qn,E.needsUpdate=!0,ve(E,F,V),E.side=_n):ve(E,F,V)}this.compile=function(E,F,V=null){V===null&&(V=E),f=Ot.get(V),f.init(),y.push(f),V.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),E!==V&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),f.setupLights(M._useLegacyLights);const $=new Set;return E.traverse(function(Y){const Ct=Y.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){const Wt=Ct[Bt];H(Wt,V,Y),$.add(Wt)}else H(Ct,V,Y),$.add(Ct)}),y.pop(),f=null,$},this.compileAsync=function(E,F,V=null){const $=this.compile(E,F,V);return new Promise(Y=>{function Ct(){if($.forEach(function(Bt){Dt.get(Bt).currentProgram.isReady()&&$.delete(Bt)}),$.size===0){Y(E);return}setTimeout(Ct,10)}Nt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let tt=null;function ft(E){tt&&tt(E)}function xt(){Lt.stop()}function ot(){Lt.start()}const Lt=new Hl;Lt.setAnimationLoop(ft),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(E){tt=E,qt.setAnimationLoop(E),E===null?Lt.stop():Lt.start()},qt.addEventListener("sessionstart",xt),qt.addEventListener("sessionend",ot),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),qt.enabled===!0&&qt.isPresenting===!0&&(qt.cameraAutoUpdate===!0&&qt.updateCamera(F),F=qt.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,F,R),f=Ot.get(E,y.length),f.init(),y.push(f),at.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),L.setFromProjectionMatrix(at),j=this.localClippingEnabled,O=Yt.init(this.clippingPlanes,j),g=Tt.get(E,d.length),g.init(),d.push(g),Ut(E,F,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(Z,st),this.info.render.frame++,O===!0&&Yt.beginShadows();const V=f.state.shadowsArray;if(N.render(V,E,F),O===!0&&Yt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Q.render(g,E),f.setupLights(M._useLegacyLights),F.isArrayCamera){const $=F.cameras;for(let Y=0,Ct=$.length;Y<Ct;Y++){const Bt=$[Y];Kt(g,E,Bt,Bt.viewport)}}else Kt(g,E,F);R!==null&&(S.updateMultisampleRenderTarget(R),S.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(M,E,F),Et.resetDefaultState(),k=-1,v=null,y.pop(),y.length>0?f=y[y.length-1]:f=null,d.pop(),d.length>0?g=d[d.length-1]:g=null};function Ut(E,F,V,$){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||L.intersectsSprite(E)){$&&_t.setFromMatrixPosition(E.matrixWorld).applyMatrix4(at);const Bt=ut.update(E),Wt=E.material;Wt.visible&&g.push(E,Bt,Wt,V,_t.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||L.intersectsObject(E))){const Bt=ut.update(E),Wt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),_t.copy(E.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),_t.copy(Bt.boundingSphere.center)),_t.applyMatrix4(E.matrixWorld).applyMatrix4(at)),Array.isArray(Wt)){const $t=Bt.groups;for(let Qt=0,jt=$t.length;Qt<jt;Qt++){const Jt=$t[Qt],we=Wt[Jt.materialIndex];we&&we.visible&&g.push(E,Bt,we,V,_t.z,Jt)}}else Wt.visible&&g.push(E,Bt,Wt,V,_t.z,null)}}const Ct=E.children;for(let Bt=0,Wt=Ct.length;Bt<Wt;Bt++)Ut(Ct[Bt],F,V,$)}function Kt(E,F,V,$){const Y=E.opaque,Ct=E.transmissive,Bt=E.transparent;f.setupLightsView(V),O===!0&&Yt.setGlobalState(M.clippingPlanes,V),Ct.length>0&&ae(Y,Ct,F,V),$&&Rt.viewport(b.copy($)),Y.length>0&&ue(Y,F,V),Ct.length>0&&ue(Ct,F,V),Bt.length>0&&ue(Bt,F,V),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function ae(E,F,V,$){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;const Ct=Ft.isWebGL2;it===null&&(it=new li(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")?es:Wn,minFilter:ts,samples:Ct?4:0})),M.getDrawingBufferSize(wt),Ct?it.setSize(wt.x,wt.y):it.setSize(oo(wt.x),oo(wt.y));const Bt=M.getRenderTarget();M.setRenderTarget(it),M.getClearColor(rt),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear();const Wt=M.toneMapping;M.toneMapping=Vn,ue(E,V,$),S.updateMultisampleRenderTarget(it),S.updateRenderTargetMipmap(it);let $t=!1;for(let Qt=0,jt=F.length;Qt<jt;Qt++){const Jt=F[Qt],we=Jt.object,Ke=Jt.geometry,Le=Jt.material,Mn=Jt.group;if(Le.side===_n&&we.layers.test($.layers)){const Me=Le.side;Le.side=We,Le.needsUpdate=!0,de(we,V,$,Ke,Le,Mn),Le.side=Me,Le.needsUpdate=!0,$t=!0}}$t===!0&&(S.updateMultisampleRenderTarget(it),S.updateRenderTargetMipmap(it)),M.setRenderTarget(Bt),M.setClearColor(rt,U),M.toneMapping=Wt}function ue(E,F,V){const $=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,Ct=E.length;Y<Ct;Y++){const Bt=E[Y],Wt=Bt.object,$t=Bt.geometry,Qt=$===null?Bt.material:$,jt=Bt.group;Wt.layers.test(V.layers)&&de(Wt,F,V,$t,Qt,jt)}}function de(E,F,V,$,Y,Ct){E.onBeforeRender(M,F,V,$,Y,Ct),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(M,F,V,$,E,Ct),Y.transparent===!0&&Y.side===_n&&Y.forceSinglePass===!1?(Y.side=We,Y.needsUpdate=!0,M.renderBufferDirect(V,F,$,Y,E,Ct),Y.side=qn,Y.needsUpdate=!0,M.renderBufferDirect(V,F,$,Y,E,Ct),Y.side=_n):M.renderBufferDirect(V,F,$,Y,E,Ct),E.onAfterRender(M,F,V,$,Y,Ct)}function ve(E,F,V){F.isScene!==!0&&(F=bt);const $=Dt.get(E),Y=f.state.lights,Ct=f.state.shadowsArray,Bt=Y.state.version,Wt=It.getParameters(E,Y.state,Ct,F,V),$t=It.getProgramCacheKey(Wt);let Qt=$.programs;$.environment=E.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(E.isMeshStandardMaterial?B:x).get(E.envMap||$.environment),Qt===void 0&&(E.addEventListener("dispose",yt),Qt=new Map,$.programs=Qt);let jt=Qt.get($t);if(jt!==void 0){if($.currentProgram===jt&&$.lightsStateVersion===Bt)return Un(E,Wt),jt}else Wt.uniforms=It.getUniforms(E),E.onBuild(V,Wt,M),E.onBeforeCompile(Wt,M),jt=It.acquireProgram(Wt,$t),Qt.set($t,jt),$.uniforms=Wt.uniforms;const Jt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Jt.clippingPlanes=Yt.uniform),Un(E,Wt),$.needsLights=ur(E),$.lightsStateVersion=Bt,$.needsLights&&(Jt.ambientLightColor.value=Y.state.ambient,Jt.lightProbe.value=Y.state.probe,Jt.directionalLights.value=Y.state.directional,Jt.directionalLightShadows.value=Y.state.directionalShadow,Jt.spotLights.value=Y.state.spot,Jt.spotLightShadows.value=Y.state.spotShadow,Jt.rectAreaLights.value=Y.state.rectArea,Jt.ltc_1.value=Y.state.rectAreaLTC1,Jt.ltc_2.value=Y.state.rectAreaLTC2,Jt.pointLights.value=Y.state.point,Jt.pointLightShadows.value=Y.state.pointShadow,Jt.hemisphereLights.value=Y.state.hemi,Jt.directionalShadowMap.value=Y.state.directionalShadowMap,Jt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Jt.spotShadowMap.value=Y.state.spotShadowMap,Jt.spotLightMatrix.value=Y.state.spotLightMatrix,Jt.spotLightMap.value=Y.state.spotLightMap,Jt.pointShadowMap.value=Y.state.pointShadowMap,Jt.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.currentProgram=jt,$.uniformsList=null,jt}function xn(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Os.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Un(E,F){const V=Dt.get(E);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Gi(E,F,V,$,Y){F.isScene!==!0&&(F=bt),S.resetTextureUnits();const Ct=F.fog,Bt=$.isMeshStandardMaterial?F.environment:null,Wt=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Dn,$t=($.isMeshStandardMaterial?B:x).get($.envMap||Bt),Qt=$.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,jt=!!V.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Jt=!!V.morphAttributes.position,we=!!V.morphAttributes.normal,Ke=!!V.morphAttributes.color;let Le=Vn;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Le=M.toneMapping);const Mn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Me=Mn!==void 0?Mn.length:0,ee=Dt.get($),dr=f.state.lights;if(O===!0&&(j===!0||E!==v)){const tn=E===v&&$.id===k;Yt.setState($,E,tn)}let ye=!1;$.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==dr.state.version||ee.outputColorSpace!==Wt||Y.isBatchedMesh&&ee.batching===!1||!Y.isBatchedMesh&&ee.batching===!0||Y.isInstancedMesh&&ee.instancing===!1||!Y.isInstancedMesh&&ee.instancing===!0||Y.isSkinnedMesh&&ee.skinning===!1||!Y.isSkinnedMesh&&ee.skinning===!0||Y.isInstancedMesh&&ee.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ee.instancingColor===!1&&Y.instanceColor!==null||ee.envMap!==$t||$.fog===!0&&ee.fog!==Ct||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Yt.numPlanes||ee.numIntersection!==Yt.numIntersection)||ee.vertexAlphas!==Qt||ee.vertexTangents!==jt||ee.morphTargets!==Jt||ee.morphNormals!==we||ee.morphColors!==Ke||ee.toneMapping!==Le||Ft.isWebGL2===!0&&ee.morphTargetsCount!==Me)&&(ye=!0):(ye=!0,ee.__version=$.version);let Yn=ee.currentProgram;ye===!0&&(Yn=ve($,F,Y));let Oo=!1,Hi=!1,fr=!1;const Ie=Yn.getUniforms(),$n=ee.uniforms;if(Rt.useProgram(Yn.program)&&(Oo=!0,Hi=!0,fr=!0),$.id!==k&&(k=$.id,Hi=!0),Oo||v!==E){Ie.setValue(z,"projectionMatrix",E.projectionMatrix),Ie.setValue(z,"viewMatrix",E.matrixWorldInverse);const tn=Ie.map.cameraPosition;tn!==void 0&&tn.setValue(z,_t.setFromMatrixPosition(E.matrixWorld)),Ft.logarithmicDepthBuffer&&Ie.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ie.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,Hi=!0,fr=!0)}if(Y.isSkinnedMesh){Ie.setOptional(z,Y,"bindMatrix"),Ie.setOptional(z,Y,"bindMatrixInverse");const tn=Y.skeleton;tn&&(Ft.floatVertexTextures?(tn.boneTexture===null&&tn.computeBoneTexture(),Ie.setValue(z,"boneTexture",tn.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(Ie.setOptional(z,Y,"batchingTexture"),Ie.setValue(z,"batchingTexture",Y._matricesTexture,S));const pr=V.morphAttributes;if((pr.position!==void 0||pr.normal!==void 0||pr.color!==void 0&&Ft.isWebGL2===!0)&&J.update(Y,V,Yn),(Hi||ee.receiveShadow!==Y.receiveShadow)&&(ee.receiveShadow=Y.receiveShadow,Ie.setValue(z,"receiveShadow",Y.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&($n.envMap.value=$t,$n.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),Hi&&(Ie.setValue(z,"toneMappingExposure",M.toneMappingExposure),ee.needsLights&&as($n,fr),Ct&&$.fog===!0&&St.refreshFogUniforms($n,Ct),St.refreshMaterialUniforms($n,$,et,K,it),Os.upload(z,xn(ee),$n,S)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Os.upload(z,xn(ee),$n,S),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ie.setValue(z,"center",Y.center),Ie.setValue(z,"modelViewMatrix",Y.modelViewMatrix),Ie.setValue(z,"normalMatrix",Y.normalMatrix),Ie.setValue(z,"modelMatrix",Y.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const tn=$.uniformsGroups;for(let mr=0,gc=tn.length;mr<gc;mr++)if(Ft.isWebGL2){const Fo=tn[mr];Vt.update(Fo,Yn),Vt.bind(Fo,Yn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yn}function as(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ur(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,F,V){Dt.get(E.texture).__webglTexture=F,Dt.get(E.depthTexture).__webglTexture=V;const $=Dt.get(E);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=V===void 0,$.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,F){const V=Dt.get(E);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,V=0){R=E,D=F,A=V;let $=!0,Y=null,Ct=!1,Bt=!1;if(E){const $t=Dt.get(E);$t.__useDefaultFramebuffer!==void 0?(Rt.bindFramebuffer(z.FRAMEBUFFER,null),$=!1):$t.__webglFramebuffer===void 0?S.setupRenderTarget(E):$t.__hasExternalTextures&&S.rebindTextures(E,Dt.get(E.texture).__webglTexture,Dt.get(E.depthTexture).__webglTexture);const Qt=E.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Bt=!0);const jt=Dt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(jt[F])?Y=jt[F][V]:Y=jt[F],Ct=!0):Ft.isWebGL2&&E.samples>0&&S.useMultisampledRTT(E)===!1?Y=Dt.get(E).__webglMultisampledFramebuffer:Array.isArray(jt)?Y=jt[V]:Y=jt,b.copy(E.viewport),X.copy(E.scissor),q=E.scissorTest}else b.copy(nt).multiplyScalar(et).floor(),X.copy(dt).multiplyScalar(et).floor(),q=pt;if(Rt.bindFramebuffer(z.FRAMEBUFFER,Y)&&Ft.drawBuffers&&$&&Rt.drawBuffers(E,Y),Rt.viewport(b),Rt.scissor(X),Rt.setScissorTest(q),Ct){const $t=Dt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,$t.__webglTexture,V)}else if(Bt){const $t=Dt.get(E.texture),Qt=F||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,$t.__webglTexture,V||0,Qt)}k=-1},this.readRenderTargetPixels=function(E,F,V,$,Y,Ct,Bt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt){Rt.bindFramebuffer(z.FRAMEBUFFER,Wt);try{const $t=E.texture,Qt=$t.format,jt=$t.type;if(Qt!==fn&&W.convert(Qt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Jt=jt===es&&(Nt.has("EXT_color_buffer_half_float")||Ft.isWebGL2&&Nt.has("EXT_color_buffer_float"));if(jt!==Wn&&W.convert(jt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(jt===Gn&&(Ft.isWebGL2||Nt.has("OES_texture_float")||Nt.has("WEBGL_color_buffer_float")))&&!Jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-$&&V>=0&&V<=E.height-Y&&z.readPixels(F,V,$,Y,W.convert(Qt),W.convert(jt),Ct)}finally{const $t=R!==null?Dt.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(z.FRAMEBUFFER,$t)}}},this.copyFramebufferToTexture=function(E,F,V=0){const $=Math.pow(2,-V),Y=Math.floor(F.image.width*$),Ct=Math.floor(F.image.height*$);S.setTexture2D(F,0),z.copyTexSubImage2D(z.TEXTURE_2D,V,0,0,E.x,E.y,Y,Ct),Rt.unbindTexture()},this.copyTextureToTexture=function(E,F,V,$=0){const Y=F.image.width,Ct=F.image.height,Bt=W.convert(V.format),Wt=W.convert(V.type);S.setTexture2D(V,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment),F.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,$,E.x,E.y,Y,Ct,Bt,Wt,F.image.data):F.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,$,E.x,E.y,F.mipmaps[0].width,F.mipmaps[0].height,Bt,F.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,$,E.x,E.y,Bt,Wt,F.image),$===0&&V.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),Rt.unbindTexture()},this.copyTextureToTexture3D=function(E,F,V,$,Y=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ct=E.max.x-E.min.x+1,Bt=E.max.y-E.min.y+1,Wt=E.max.z-E.min.z+1,$t=W.convert($.format),Qt=W.convert($.type);let jt;if($.isData3DTexture)S.setTexture3D($,0),jt=z.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)S.setTexture2DArray($,0),jt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,$.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,$.unpackAlignment);const Jt=z.getParameter(z.UNPACK_ROW_LENGTH),we=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Ke=z.getParameter(z.UNPACK_SKIP_PIXELS),Le=z.getParameter(z.UNPACK_SKIP_ROWS),Mn=z.getParameter(z.UNPACK_SKIP_IMAGES),Me=V.isCompressedTexture?V.mipmaps[Y]:V.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,Me.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,E.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,E.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,E.min.z),V.isDataTexture||V.isData3DTexture?z.texSubImage3D(jt,Y,F.x,F.y,F.z,Ct,Bt,Wt,$t,Qt,Me.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(jt,Y,F.x,F.y,F.z,Ct,Bt,Wt,$t,Me.data)):z.texSubImage3D(jt,Y,F.x,F.y,F.z,Ct,Bt,Wt,$t,Qt,Me),z.pixelStorei(z.UNPACK_ROW_LENGTH,Jt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,we),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ke),z.pixelStorei(z.UNPACK_SKIP_ROWS,Le),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Mn),Y===0&&$.generateMipmaps&&z.generateMipmap(jt),Rt.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?S.setTextureCube(E,0):E.isData3DTexture?S.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?S.setTexture2DArray(E,0):S.setTexture2D(E,0),Rt.unbindTexture()},this.resetState=function(){D=0,A=0,R=null,Rt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===_o?"display-p3":"srgb",e.unpackColorSpace=he.workingColorSpace===er?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===be?ai:Cl}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ai?be:Dn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class ym extends jl{}ym.prototype.isWebGL1Renderer=!0;class rr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new te(t),this.near=e,this.far=n}clone(){return new rr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class So extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class Jl extends zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sl=new Ee,lo=new vo,Ls=new nr,Ps=new P;class Sm extends Te{constructor(t=new Xe,e=new Jl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(s),Ls.radius+=r,t.ray.intersectsSphere(Ls)===!1)return;sl.copy(s).invert(),lo.copy(t.ray).applyMatrix4(sl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=p,g=m;_<g;_++){const f=c.getX(_);Ps.fromBufferAttribute(u,f),rl(Ps,f,l,s,t,e,this)}}else{const p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=p,g=m;_<g;_++)Ps.fromBufferAttribute(u,_),rl(Ps,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function rl(i,t,e,n,s,r,a){const o=lo.distanceSqToPoint(i);if(o<e){const l=new P;lo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}class Eo extends $e{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],p=n[s+1]-h,m=(a-h)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Pt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,s=[],r=[],a=[],o=new P,l=new Ee;for(let m=0;m<=t;m++){const _=m/t;s[m]=this.getTangentAt(_,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Ue(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ue(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wo extends vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){const n=e||new Pt,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*h-m*u+this.aX,c=p*u+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Em extends wo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function bo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,m*=h,s(a,o,p,m)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Ds=new P,Yr=new bo,$r=new bo,Kr=new bo;class wm extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ds.subVectors(s[0],s[1]).add(s[0]),c=Ds);const u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ds.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ds),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(h),m);g<1e-4&&(g=1),_<1e-4&&(_=g),f<1e-4&&(f=g),Yr.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,_,g,f),$r.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,_,g,f),Kr.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,_,g,f)}else this.curveType==="catmullrom"&&(Yr.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),$r.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Kr.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Yr.calc(l),$r.calc(l),Kr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ol(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function bm(i,t){const e=1-i;return e*e*t}function Tm(i,t){return 2*(1-i)*i*t}function Am(i,t){return i*i*t}function Zi(i,t,e,n){return bm(i,t)+Tm(i,e)+Am(i,n)}function Rm(i,t){const e=1-i;return e*e*e*t}function Cm(i,t){const e=1-i;return 3*e*e*i*t}function Lm(i,t){return 3*(1-i)*i*i*t}function Pm(i,t){return i*i*i*t}function Qi(i,t,e,n,s){return Rm(i,t)+Cm(i,e)+Lm(i,n)+Pm(i,s)}class Zl extends vn{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(t,s.x,r.x,a.x,o.x),Qi(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dm extends vn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(t,s.x,r.x,a.x,o.x),Qi(t,s.y,r.y,a.y,o.y),Qi(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ql extends vn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Um extends vn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tc extends vn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Zi(t,s.x,r.x,a.x),Zi(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Im extends vn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Zi(t,s.x,r.x,a.x),Zi(t,s.y,r.y,a.y),Zi(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ec extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ol(o,l.x,c.x,h.x,u.x),ol(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}}var al=Object.freeze({__proto__:null,ArcCurve:Em,CatmullRomCurve3:wm,CubicBezierCurve:Zl,CubicBezierCurve3:Dm,EllipseCurve:wo,LineCurve:Ql,LineCurve3:Um,QuadraticBezierCurve:tc,QuadraticBezierCurve3:Im,SplineCurve:ec});class Nm extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new al[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new al[s.type]().fromJSON(s))}return this}}class Om extends Nm{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ql(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new tc(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Zl(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s),new Pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ec(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new wo(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class To extends Xe{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ue(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,p=new Pt,m=new P,_=new P,g=new P;let f=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:f=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,m.x=d*1,m.y=-f,m.z=d*0,g.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:f=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,m.x=d*1,m.y=-f,m.z=d*0,_.copy(m),m.x+=g.x,m.y+=g.y,m.z+=g.z,m.normalize(),l.push(m.x,m.y,m.z),g.copy(_)}for(let y=0;y<=e;y++){const M=n+y*h*s,w=Math.sin(M),D=Math.cos(M);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*w,u.y=t[A].y,u.z=t[A].x*D,a.push(u.x,u.y,u.z),p.x=y/e,p.y=A/(t.length-1),o.push(p.x,p.y);const R=l[3*A+0]*w,k=l[3*A+1],v=l[3*A+0]*D;c.push(R,k,v)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const w=M+y*t.length,D=w,A=w+t.length,R=w+t.length+1,k=w+1;r.push(D,A,k),r.push(R,k,A)}this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("uv",new ge(o,2)),this.setAttribute("normal",new ge(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.points,t.segments,t.phiStart,t.phiLength)}}class Rn extends To{constructor(t=1,e=1,n=4,s=8){const r=new Om;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Rn(t.radius,t.length,t.capSegments,t.radialSegments)}}class js extends Xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new P,h=new Pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Se extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],p=[],m=[];let _=0;const g=[],f=n/2;let d=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(p,3)),this.setAttribute("uv",new ge(m,2));function y(){const w=new P,D=new P;let A=0;const R=(e-t)/n;for(let k=0;k<=r;k++){const v=[],b=k/r,X=b*(e-t)+t;for(let q=0;q<=s;q++){const rt=q/s,U=rt*l+o,G=Math.sin(U),K=Math.cos(U);D.x=X*G,D.y=-b*n+f,D.z=X*K,u.push(D.x,D.y,D.z),w.set(G,R,K).normalize(),p.push(w.x,w.y,w.z),m.push(rt,1-b),v.push(_++)}g.push(v)}for(let k=0;k<s;k++)for(let v=0;v<r;v++){const b=g[v][k],X=g[v+1][k],q=g[v+1][k+1],rt=g[v][k+1];h.push(b,X,rt),h.push(X,q,rt),A+=6}c.addGroup(d,A,0),d+=A}function M(w){const D=_,A=new Pt,R=new P;let k=0;const v=w===!0?t:e,b=w===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,f*b,0),p.push(0,b,0),m.push(.5,.5),_++;const X=_;for(let q=0;q<=s;q++){const U=q/s*l+o,G=Math.cos(U),K=Math.sin(U);R.x=v*K,R.y=f*b,R.z=v*G,u.push(R.x,R.y,R.z),p.push(0,b,0),A.x=G*.5+.5,A.y=K*.5*b+.5,m.push(A.x,A.y),_++}for(let q=0;q<s;q++){const rt=D+q,U=X+q;w===!0?h.push(U,U+1,rt):h.push(U+1,U,rt),k+=3}c.addGroup(d,k,w===!0?1:2),d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ns extends Se{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ns(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class or extends Xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new P,w=new P,D=new P;for(let A=0;A<e.length;A+=3)m(e[A+0],M),m(e[A+1],w),m(e[A+2],D),l(M,w,D,y)}function l(y,M,w,D){const A=D+1,R=[];for(let k=0;k<=A;k++){R[k]=[];const v=y.clone().lerp(w,k/A),b=M.clone().lerp(w,k/A),X=A-k;for(let q=0;q<=X;q++)q===0&&k===A?R[k][q]=v:R[k][q]=v.clone().lerp(b,q/X)}for(let k=0;k<A;k++)for(let v=0;v<2*(A-k)-1;v++){const b=Math.floor(v/2);v%2===0?(p(R[k][b+1]),p(R[k+1][b]),p(R[k][b])):(p(R[k][b+1]),p(R[k+1][b+1]),p(R[k+1][b]))}}function c(y){const M=new P;for(let w=0;w<r.length;w+=3)M.x=r[w+0],M.y=r[w+1],M.z=r[w+2],M.normalize().multiplyScalar(y),r[w+0]=M.x,r[w+1]=M.y,r[w+2]=M.z}function h(){const y=new P;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const w=f(y)/2/Math.PI+.5,D=d(y)/Math.PI+.5;a.push(w,1-D)}_(),u()}function u(){for(let y=0;y<a.length;y+=6){const M=a[y+0],w=a[y+2],D=a[y+4],A=Math.max(M,w,D),R=Math.min(M,w,D);A>.9&&R<.1&&(M<.2&&(a[y+0]+=1),w<.2&&(a[y+2]+=1),D<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function m(y,M){const w=y*3;M.x=t[w+0],M.y=t[w+1],M.z=t[w+2]}function _(){const y=new P,M=new P,w=new P,D=new P,A=new Pt,R=new Pt,k=new Pt;for(let v=0,b=0;v<r.length;v+=9,b+=6){y.set(r[v+0],r[v+1],r[v+2]),M.set(r[v+3],r[v+4],r[v+5]),w.set(r[v+6],r[v+7],r[v+8]),A.set(a[b+0],a[b+1]),R.set(a[b+2],a[b+3]),k.set(a[b+4],a[b+5]),D.copy(y).add(M).add(w).divideScalar(3);const X=f(D);g(A,b+0,y,X),g(R,b+2,M,X),g(k,b+4,w,X)}}function g(y,M,w,D){D<0&&y.x===1&&(a[M]=y.x-1),w.x===0&&w.z===0&&(a[M]=D/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.vertices,t.indices,t.radius,t.details)}}class Js extends or{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Js(t.radius,t.detail)}}class Ao extends or{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ao(t.radius,t.detail)}}class De extends Xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new P,p=new P,m=[],_=[],g=[],f=[];for(let d=0;d<=n;d++){const y=[],M=d/n;let w=0;d===0&&a===0?w=.5/e:d===n&&l===Math.PI&&(w=-.5/e);for(let D=0;D<=e;D++){const A=D/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+M*o),_.push(u.x,u.y,u.z),p.copy(u).normalize(),g.push(p.x,p.y,p.z),f.push(A+w,1-M),y.push(c++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){const M=h[d][y+1],w=h[d][y],D=h[d+1][y],A=h[d+1][y+1];(d!==0||a>0)&&m.push(M,w,A),(d!==n-1||l<Math.PI)&&m.push(w,D,A)}this.setIndex(m),this.setAttribute("position",new ge(_,3)),this.setAttribute("normal",new ge(g,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ln extends Xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new P,u=new P,p=new P;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){const g=_/s*r,f=m/n*Math.PI*2;u.x=(t+e*Math.cos(f))*Math.cos(g),u.y=(t+e*Math.cos(f))*Math.sin(g),u.z=e*Math.sin(f),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){const g=(s+1)*m+_-1,f=(s+1)*(m-1)+_-1,d=(s+1)*(m-1)+_,y=(s+1)*m+_;a.push(g,f,y),a.push(f,d,y)}this.setIndex(a),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class se extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ar extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class Ro extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const jr=new Ee,ll=new P,cl=new P;class Co{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ll.setFromMatrixPosition(t.matrixWorld),e.position.copy(ll),cl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cl),e.updateMatrixWorld(),jr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Fm extends Co{constructor(){super(new Fe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=$s*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class zm extends ar{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Fm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const hl=new Ee,$i=new P,Jr=new P;class Bm extends Co{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$i.setFromMatrixPosition(t.matrixWorld),n.position.copy($i),Jr.copy(n.position),Jr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Jr),n.updateMatrixWorld(),s.makeTranslation(-$i.x,-$i.y,-$i.z),hl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl)}}class Fs extends ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class km extends Co{constructor(){super(new Vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nc extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new km}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ic{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ul(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ul();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ul(){return(typeof performance>"u"?Date:performance).now()}class Gm{constructor(t,e,n=0,s=1/0){this.ray=new vo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return co(t,this,n,e),n.sort(dl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)co(t[s],this,n,e);return n.sort(dl),n}}function dl(i,t){return i.distance-t.distance}function co(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)co(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mo);const Gt=i=>document.getElementById(i);function Ge(i){const t=document.createElement("div");return t.innerHTML=i.trim(),t.firstElementChild}const os=()=>Gt("app");function lr(i){i.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.add("show")))}function is(i,t=600){return i.classList.remove("show"),new Promise(e=>setTimeout(()=>{i.classList.remove("on"),e()},t))}let fl=0;function ii(i){let t=document.querySelector(".toast");t||(t=Ge('<div class="toast"></div>'),document.body.appendChild(t)),t.textContent=i,t.classList.add("on"),clearTimeout(fl),fl=window.setTimeout(()=>t.classList.remove("on"),2600)}const pl=i=>new Promise(t=>setTimeout(t,i)),Ki={char:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4" fill="#22e4ff"/><path d="M4 21c0-5 3.5-8 8-8s8 3 8 8z" fill="#2a8aff"/></svg>',inv:'<svg width="22" height="22" viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="14" rx="3" fill="#ffb02e"/><path d="M8 7V5a4 4 0 018 0v2" stroke="#fff" stroke-width="2" fill="none"/></svg>',col:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L2 9.4l7-.8z" fill="#ffd23a"/></svg>',mis:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff4a5a"/><circle cx="12" cy="12" r="6" fill="#fff"/><circle cx="12" cy="12" r="3" fill="#ff4a5a"/></svg>',evt:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M13 1L4 14h6l-1 9 10-14h-6z" fill="#ffe23a"/></svg>',fr:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="8" cy="8" r="3.5" fill="#22e4ff"/><circle cx="16.5" cy="9" r="3" fill="#8aff4a"/><path d="M1 20c0-4 3-6 7-6s7 2 7 6zM13 20c0-3 2-5 5-5s5 2 5 5z" fill="#2a8aff"/></svg>',set:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4 4l3 3M17 17l3 3M20 4l-3 3M7 17l-3 3" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',bell:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2a6 6 0 00-6 6v5l-2 3h16l-2-3V8a6 6 0 00-6-6z" fill="#ffb02e"/><circle cx="12" cy="20" r="2.4" fill="#ffb02e"/></svg>',coin:'<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:-3px"><circle cx="12" cy="12" r="10" fill="#b8740a"/><circle cx="12" cy="12" r="8.2" fill="#ffd23a"/><circle cx="12" cy="12" r="5.4" fill="none" stroke="#e29a10" stroke-width="1.6"/></svg>'},ho=["#22e4ff","#ffb02e","#ff4a8a","#8aff4a","#b08aff","#ff6a3a"],Hm=(i,t)=>`<div class="pav" style="border-color:${ho[i%6]};background:linear-gradient(#10285a,#07102a);color:${ho[i%6]}">${t.slice(0,1).toUpperCase()}</div>`;class Vm{constructor(){this.ctx=null,this.vol={master:.8,music:.5,sfx:.8},this.musicTimer=0,this.musicStep=0,this.musicNext=0,this.musicOn=!1,this.musicKind="none"}init(){if(this.ctx){this.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.musicG=e.createGain(),this.sfxG=e.createGain();const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.musicG.connect(this.master),this.sfxG.connect(this.master),this.master.connect(n),n.connect(e.destination);const s=e.sampleRate;this.noiseB=e.createBuffer(1,s,e.sampleRate);const r=this.noiseB.getChannelData(0);for(let a=0;a<s;a++)r[a]=Math.random()*2-1;this.applyVol()}resume(){try{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}catch{}}get ready(){return!!this.ctx&&this.ctx.state==="running"}setVol(t,e){this.vol[t]=e,this.applyVol()}applyVol(){this.ctx&&(this.master.gain.value=this.vol.master,this.musicG.gain.value=this.vol.music,this.sfxG.gain.value=this.vol.sfx)}osc(t,e,n,s,r,a,o,l){const c=this.ctx,h=c.createOscillator(),u=c.createGain();h.type=t,h.frequency.setValueAtTime(e,n),o&&h.frequency.exponentialRampToValueAtTime(o,n+s*.85);let p=h;if(l){const m=c.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(l,n),m.frequency.exponentialRampToValueAtTime(Math.max(180,l*.15),n+s),h.connect(m),p=m}p.connect(u),u.gain.setValueAtTime(1e-4,n),u.gain.linearRampToValueAtTime(r,n+.01),u.gain.exponentialRampToValueAtTime(8e-4,n+s),u.connect(a),h.start(n),h.stop(n+s+.05)}noise(t,e,n,s,r,a,o=.7){const l=this.ctx,c=l.createBufferSource(),h=l.createGain(),u=l.createBiquadFilter();c.buffer=this.noiseB,u.type=s,u.frequency.value=r,u.Q.value=o,c.connect(u),u.connect(h),h.gain.setValueAtTime(n,t),h.gain.exponentialRampToValueAtTime(8e-4,t+e),h.connect(a),c.start(t,Math.random()*.4),c.stop(t+e+.05)}now(){return this.ctx?this.ctx.currentTime:0}sting(){if(!this.ready)return;const t=this.ctx,e=t.currentTime+.05,n=this.sfxG;this.osc("sine",55,e,3.6,.5,n,48),this.osc("sine",110,e+.1,3.4,.25,n),[220,330,440,660,880].forEach((s,r)=>this.osc("triangle",s,e+.9+r*.07,2.6,.09,n)),this.noise(e+1.9,1.4,.12,"highpass",6e3,n),this.osc("sawtooth",880,e+1.9,.9,.05,n,1760,4e3)}click(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("square",880,t,.06,.07,this.sfxG,1200)}hover(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("sine",1400,t,.04,.03,this.sfxG)}confirm(){if(!this.ready)return;const t=this.ctx.currentTime;[0,4,7].forEach((e,n)=>this.osc("triangle",523*Math.pow(2,e/12),t+n*.07,.3,.12,this.sfxG))}deny(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("square",200,t,.18,.1,this.sfxG,120)}pickup(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("triangle",660,t,.12,.12,this.sfxG),this.osc("triangle",990,t+.07,.2,.12,this.sfxG)}hit(t){if(!this.ready)return;const e=this.ctx.currentTime;this.osc("square",t?1800:1100,e,.07,.09,this.sfxG),t&&this.osc("square",2400,e+.04,.09,.07,this.sfxG)}step(t){if(!this.ready)return;const e=this.ctx.currentTime;this.noise(e,.07,.07+t*.02,"lowpass",500+t*120,this.sfxG)}jump(){if(!this.ready)return;const t=this.ctx.currentTime;this.noise(t,.12,.1,"bandpass",600,this.sfxG)}land(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("sine",110,t,.18,.25,this.sfxG,50),this.noise(t,.1,.12,"lowpass",400,this.sfxG)}reload(t){if(!this.ready)return;const e=this.ctx.currentTime;t===0?(this.noise(e,.05,.2,"highpass",3e3,this.sfxG),this.osc("square",300,e,.05,.08,this.sfxG)):(this.noise(e,.04,.25,"highpass",2500,this.sfxG),this.osc("square",500,e,.06,.1,this.sfxG,250))}empty(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("square",700,t,.03,.08,this.sfxG)}shot(t){if(!this.ready)return;const e=this.ctx.currentTime,n=this.sfxG,s={rifle:[3200,120,.3,.22],smg:[4200,150,.2,.16],pistol:[2600,170,.24,.18],shotgun:[1800,80,.5,.35],sniper:[2400,70,.7,.55]},[r,a,o,l]=s[t]||s.rifle;this.noise(e,o,l,"lowpass",r,n),this.osc("sine",a*1.6,e,o*.7,l*1.2,n,a*.35),this.noise(e,.03,l*.6,"highpass",5e3,n)}explode(){if(!this.ready)return;const t=this.ctx.currentTime;this.noise(t,.9,.5,"lowpass",900,this.sfxG),this.osc("sine",90,t,.8,.6,this.sfxG,30)}playMusic(t){this.musicKind=t,this.ctx&&(clearInterval(this.musicTimer),this.musicOn=t!=="none",this.musicOn&&(this.musicStep=0,this.musicNext=this.ctx.currentTime+.1,this.musicTimer=window.setInterval(()=>this.schedule(),40)))}schedule(){if(!this.ctx||!this.musicOn||this.ctx.state!=="running")return;const t=this.ctx,e=this.musicG,n=this.musicKind==="victory"?112:88,s=60/n/4;for(;this.musicNext<t.currentTime+.25;){const r=this.musicStep,a=this.musicNext,o=Math.floor(r/16)%8,l=r%16,c=[45,41,48,43,45,41,52,47][o],h=u=>440*Math.pow(2,(u-69)/12);l===0&&([0,7,12,15].forEach(u=>this.osc("triangle",h(c+12+u),a,s*15,.05,e)),this.osc("sine",h(c),a,s*14,.2,e)),l%4===0&&this.osc("sine",120,a,.22,.2,e,40),(l===4||l===12)&&this.noise(a,.12,.06,"bandpass",1800,e),l%2===0&&o>=2&&this.osc("sawtooth",h(c+24+[0,3,7,10,12,10,7,3][l/2%8]),a,s*1.5,.04,e,0,2600),l%4===2&&this.noise(a,.04,.04,"highpass",8e3,e),this.musicStep++,this.musicNext+=s}}}const kt=new Vm,Wm=`<svg id="emb" viewBox="-70 -76 140 152"><defs>
<linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#9aa6b8"/><stop offset=".5" stop-color="#f4f8ff"/><stop offset=".7" stop-color="#7a8698"/><stop offset="1" stop-color="#dfe8f6"/></linearGradient>
<linearGradient id="sw" gradientUnits="userSpaceOnUse" x1="-90" y1="-90" x2="-40" y2="-40"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="0 0;190 190" dur="1.6s" begin="2.2s" fill="freeze"/></linearGradient>
<clipPath id="ec"><path id="ep" d="M0-70L58-8 38 6 0-34-38 6-58-8Z M-52 14L-30 24 0 56 30 24 52 14 0 72Z"/></clipPath></defs>
<g fill="url(#mg)"><path d="M0-70L60-6 40 8 0-32-40 8-60-6Z"/><path d="M-54 16L-30 28 0 62 30 28 54 16 0 74Z" opacity=".96"/><path d="M-18 6L0-10 18 6 0 22Z"/></g>
<g clip-path="url(#ec)"><rect x="-80" y="-80" width="160" height="160" fill="url(#sw)"/></g>
<path d="M0-70L60-6 40 8 0-32" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".8"/></svg>`;async function Xm(){const i=Ge(`<div class="scr" id="intro">${Wm}<div class="nm hd" id="inm">DUSKWAY</div></div>`);os().appendChild(i),i.classList.add("on","show"),i.style.opacity="1";let t=!1;const e=()=>{t=!0};addEventListener("keydown",e),i.addEventListener("pointerdown",()=>{kt.init(),kt.resume()}),kt.init();const n=async s=>{const r=performance.now();for(;performance.now()-r<s&&!t;)await pl(40)};await n(900),Gt("emb").classList.add("on"),kt.sting(),await n(2300),Gt("inm").classList.add("on"),await n(2600),i.style.transition="opacity 1s",i.style.opacity="0",await pl(t?100:1100),removeEventListener("keydown",e),i.remove()}async function qm(i,t){const e=i.reduce((r,a)=>r+a.weight,0);let n=0;const s={};for(const r of i){t({pct:Math.round(n/e*100),label:r.label,group:r.group,statuses:s}),await new Promise(a=>requestAnimationFrame(()=>a(null)));try{const a=await r.run();s[r.group]=a==="offline"||s[r.group]==="offline"?"offline":"ok"}catch(a){console.error("load task failed",r.label,a),s[r.group]="error"}n+=r.weight}t({pct:100,label:"Ready",group:"battlefield",statuses:s})}async function Ym(i){const t=Ge(`<div class="scr" id="load"><canvas id="lc"></canvas>
  <div class="logoFS hd"><span class="o a">Free</span><span class="o b" style="top:calc(100% - 1em)">Strike</span><span class="a">Free</span><span class="b">Strike</span><span class="tag">DROP IN. FIGHT HARD. OWN THE ZONE.</span></div>
  <div class="lbox"><div class="llab" id="llab">Starting</div><div class="lpct" id="lpct">0%</div><div class="lbar"><i id="lfill"></i></div>
  <div class="lst"><span id="s_assets"><b></b>Game assets</span><span id="s_server"><b></b>Servers</span><span id="s_battlefield"><b></b>Battlefield</span></div></div></div>`);os().appendChild(t),lr(t);const e=Gt("lc"),n=e.getContext("2d");let s=0,r=0,a=!0,o=0;const l=()=>{s=e.width=innerWidth,r=e.height=innerHeight};l(),addEventListener("resize",l);const c=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),s:.3+Math.random()*.9,r:1+Math.random()*2.2}));function h(){if(!a)return;o+=.016;const p=n.createLinearGradient(0,0,0,r);p.addColorStop(0,"#050a1e"),p.addColorStop(.55,"#142a58"),p.addColorStop(.78,"#c8692a"),p.addColorStop(1,"#2a1208"),n.fillStyle=p,n.fillRect(0,0,s,r),n.save(),n.translate(s*.7,r*.32);for(let f=0;f<7;f++){n.rotate(o*.12+f*.9);const d=n.createRadialGradient(0,0,10,0,0,r*.5);d.addColorStop(0,"rgba(34,228,255,.0)"),d.addColorStop(.5,"rgba(34,228,255,.08)"),d.addColorStop(1,"rgba(34,228,255,0)"),n.fillStyle=d,n.beginPath(),n.ellipse(0,0,r*.55,r*.12,0,0,6.3),n.fill()}n.restore();const m=n.createRadialGradient(s*.25,r*.66,5,s*.25,r*.66,r*.38);m.addColorStop(0,"rgba(255,200,100,.95)"),m.addColorStop(.3,"rgba(255,140,50,.5)"),m.addColorStop(1,"rgba(255,100,40,0)"),n.fillStyle=m,n.fillRect(0,0,s,r);const _=(f,d,y,M,w)=>{n.fillStyle=y,n.beginPath(),n.moveTo(0,r);for(let D=0;D<=s;D+=12){const A=D/s;n.lineTo(D,r*f-Math.abs(Math.sin(A*w+M))*d-Math.sin(A*w*2.3+M*2)*d*.35)}n.lineTo(s,r),n.fill()};_(.7,r*.16,"#1a2a4a",.5,5),_(.78,r*.12,"#0e1a34",2,7),_(.86,r*.1,"#070e20",4,9),n.fillStyle="#050a18";for(let f=0;f<9;f++){const d=s*(.08+f*.105),y=r*(.05+f*37%7*.012);n.fillRect(d,r*.86-y,s*.04,y+r*.2),f%2&&(n.fillStyle="#22e4ff",n.fillRect(d+6,r*.86-y+6,6,3),n.fillStyle="#050a18")}c.forEach(f=>{f.y-=7e-4*f.s,f.x+=Math.sin(o+f.r)*2e-4,f.y<-.02&&(f.y=1.02,f.x=Math.random()),n.fillStyle=`rgba(255,${150+f.s*80|0},60,${.3+f.s*.5})`,n.beginPath(),n.arc(f.x*s,f.y*r,f.r,0,6.3),n.fill()});for(let f=0;f<4;f++){const d=((o*.012+f*.27)%1.2-.1)*s,y=r*(.2+f*.06)+Math.sin(o+f)*6;n.fillStyle=f%2?"#22e4ff":"#ffb02e",n.beginPath(),n.arc(d,y,14,Math.PI,0),n.fill(),n.strokeStyle="#fff8",n.lineWidth=1,n.beginPath(),n.moveTo(d-14,y),n.lineTo(d,y+24),n.lineTo(d+14,y),n.stroke(),n.fillStyle="#0a1430",n.fillRect(d-2,y+22,4,7)}const g=n.createRadialGradient(s/2,r/2,r*.3,s/2,r/2,r*.9);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(1,"rgba(0,0,0,.65)"),n.fillStyle=g,n.fillRect(0,0,s,r),requestAnimationFrame(h)}h();const u=(p,m)=>{const _=Gt("s_"+p);_&&(_.className=m)};u("assets",""),u("server",""),u("battlefield",""),await qm(i,p=>{Gt("lpct").textContent=p.pct+"%",Gt("lfill").style.width=p.pct+"%",Gt("llab").textContent=p.label.toUpperCase(),u(p.group,"warn");for(const m in p.statuses)m!==p.group&&u(m,p.statuses[m]==="ok"?"ok":p.statuses[m]==="offline"?"warn":"err")}),await new Promise(p=>setTimeout(p,450)),await is(t,700),a=!1,t.remove()}const sc="fs_profiles_v1",Lo="fs_current_v1",rc="fs_settings_v1";function Po(i,t){try{const e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function Do(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}const Xn=()=>new Date().toISOString().slice(0,10),Zs=i=>100+i*60,$m={gfx:"medium",master:.8,music:.5,sfx:.8,mouse:1,touch:1,layout:"right",lang:"English"},ie=Object.assign({},$m,Po(rc,{}));function si(){Do(rc,ie)}const zs=[{id:"kills10",title:"Destroy 10 targets",goal:10,reward:60},{id:"head3",title:"Land 3 headshots",goal:3,reward:80},{id:"loot3",title:"Collect 3 items",goal:3,reward:50},{id:"explore2",title:"Visit 2 training zones",goal:2,reward:70}];function oc(i,t,e){return{id:"FS-"+Array.from(crypto.getRandomValues(new Uint8Array(4))).map(s=>s.toString(16).padStart(2,"0")).join("").toUpperCase(),name:i,avatar:e,created:Date.now(),guest:t,level:1,xp:0,credits:500,kills:0,wins:0,matches:0,shots:0,hits:0,headshots:0,history:[],loadout:{outfit:0,helmet:0,back:0,gloves:0,boots:0,accent:0},unlocked:["outfit0","helmet0","back0","gloves0","boots0","accent0"],missions:{},missionDay:Xn(),claimedDay:"",claimedMissions:[],visited:[]}}let Ni=Po(sc,[]),re=null;function uo(){Do(sc,Ni)}function ki(){(re&&!re.guest||re&&re.guest)&&uo()}function Km(){const i=Po(Lo,"");return Ni.find(t=>t.id===i)||null}function cr(i){re=i,Do(Lo,i.id),ac(),uo()}function jm(){re=null;try{localStorage.removeItem(Lo)}catch{}}function ac(){re&&re.missionDay!==Xn()&&(re.missionDay=Xn(),re.missions={},re.claimedMissions=[],re.visited=[])}function Jm(){const i=oc("Guest"+Math.floor(1e3+Math.random()*9e3),!0,Math.floor(Math.random()*6));return Ni.push(i),cr(i),i}async function lc(i,t){const e=new TextEncoder,n=await crypto.subtle.importKey("raw",e.encode(i),"PBKDF2",!1,["deriveBits"]),s=await crypto.subtle.deriveBits({name:"PBKDF2",salt:e.encode(t),iterations:12e4,hash:"SHA-256"},n,256);return Array.from(new Uint8Array(s)).map(r=>r.toString(16).padStart(2,"0")).join("")}async function Zm(i,t,e){if(i=i.trim(),!/^[A-Za-z0-9_]{3,16}$/.test(i))return{ok:!1,err:"Username: 3-16 letters, numbers or _"};if(t.length<6)return{ok:!1,err:"Password needs at least 6 characters"};if(Ni.some(s=>s.name.toLowerCase()===i.toLowerCase()))return{ok:!1,err:"That username is already used on this device"};const n=oc(i,!1,e);return n.salt=Array.from(crypto.getRandomValues(new Uint8Array(12))).map(s=>s.toString(16).padStart(2,"0")).join(""),n.pwHash=await lc(t,n.salt),Ni.push(n),cr(n),{ok:!0,p:n}}async function Qm(i,t){const e=Ni.find(n=>!n.guest&&n.name.toLowerCase()===i.trim().toLowerCase());return!e||!e.salt||!e.pwHash?{ok:!1,err:"No account with that username on this device"}:await lc(t,e.salt)!==e.pwHash?{ok:!1,err:"Wrong password"}:(cr(e),{ok:!0,p:e})}function Uo(i){if(!re)return 0;re.xp+=i;let t=0;for(;re.xp>=Zs(re.level);)re.xp-=Zs(re.level),re.level++,re.credits+=100,t++;return ki(),t}function Us(i,t=1){re&&(ac(),re.missions[i]=(re.missions[i]||0)+t,ki())}function t0(i){if(!re)return 0;const t=zs.find(e=>e.id===i);return!t||re.claimedMissions.includes(i)||(re.missions[i]||0)<t.goal?0:(re.claimedMissions.push(i),re.credits+=t.reward,Uo(40),ki(),t.reward)}function e0(){return!re||re.claimedDay===Xn()?0:(re.claimedDay=Xn(),re.credits+=150,Uo(30),ki(),150)}function n0(){return new Promise(i=>{const t=Km();let e=t?"login":"guest",n=0;const s=Ge(`<div class="scr" id="auth"><div class="acard panel"><h2 class="hd" style="color:#22e4ff">Free Strike</h2><div style="text-align:center;font-size:11px;letter-spacing:.3em;color:#ffb02e;margin-bottom:14px">DUSKWAY</div>
    <div class="tabs"><button data-m="guest">Guest</button><button data-m="new">Create</button><button data-m="login">Login</button></div><div id="afrm"></div><div class="err" id="aerr"></div>
    <div class="note">Profiles are stored on this device for now. Online cloud accounts arrive with the multiplayer server stage, so there is no password recovery yet.</div></div></div>`);os().appendChild(s),lr(s);function r(){s.querySelectorAll(".tabs button").forEach(h=>h.classList.toggle("sel",h.dataset.m===e)),Gt("aerr").textContent="";const l=Gt("afrm");e==="guest"&&(l.innerHTML='<span class="lbl">PLAY INSTANTLY</span><div class="note" style="margin:0 0 14px">A guest profile gets a random name and a unique player ID. You can still earn XP and credits on this device.</div><button class="btn am" id="go" style="width:100%;font-size:26px">Play as guest</button>'),e==="new"&&(l.innerHTML=`<span class="lbl">USERNAME</span><input id="u" maxlength="16" autocomplete="off" placeholder="3-16 letters or numbers"><span class="lbl">PASSWORD</span><input id="p" type="password" placeholder="at least 6 characters"><span class="lbl">AVATAR</span><div class="avs">${ho.map((h,u)=>`<div class="av ${u===n?"sel":""}" data-a="${u}" style="background:#0a1430;color:${h};border-color:${u===n?"#fff":h+"66"}">${"FSTRIKE"[u]}</div>`).join("")}</div><button class="btn" id="go" style="width:100%;margin-top:16px;font-size:24px">Create profile</button>`),e==="login"&&(l.innerHTML=`<span class="lbl">USERNAME</span><input id="u" value="${t&&!t.guest?t.name:""}" autocomplete="off"><span class="lbl">PASSWORD</span><input id="p" type="password"><button class="btn" id="go" style="width:100%;margin-top:16px;font-size:24px">Login</button>${t&&t.guest?`<button class="btn gh" id="rg" style="width:100%;margin-top:10px">Continue as ${t.name}</button>`:""}`),l.querySelectorAll(".av").forEach(h=>h.addEventListener("click",()=>{n=+h.dataset.a,kt.click(),r()}));const c=document.getElementById("rg");c&&c.addEventListener("click",()=>{cr(t),o()}),Gt("go").addEventListener("click",a)}async function a(){kt.init(),kt.click();const l=Gt("aerr");if(e==="guest")return Jm(),o();const c=Gt("u").value,h=Gt("p").value;l.textContent="Working...";const u=e==="new"?await Zm(c,h,n):await Qm(c,h);if(!u.ok){l.textContent=u.err||"Error",kt.deny();return}o()}s.querySelectorAll(".tabs button").forEach(l=>l.addEventListener("click",()=>{e=l.dataset.m,kt.click(),r()}));async function o(){kt.confirm(),await is(s,500),s.remove(),i()}r()})}const Bs=document.getElementById("gl");let pn;function i0(){pn=new jl({canvas:Bs,antialias:ie.gfx!=="low",powerPreference:"high-performance"}),pn.outputColorSpace=be,pn.toneMapping=Ml,pn.toneMappingExposure=1.05,fo(),addEventListener("resize",fo)}const gn=()=>({low:{pr:.75,shadow:0,mapSize:0,far:90,props:.5},medium:{pr:1,shadow:1,mapSize:1024,far:150,props:.8},high:{pr:Math.min(2,devicePixelRatio||1),shadow:2,mapSize:2048,far:240,props:1}})[ie.gfx];function fo(){const i=gn();pn.setPixelRatio(Math.min(i.pr,devicePixelRatio||1)),pn.setSize(innerWidth,innerHeight,!1),pn.shadowMap.enabled=i.shadow>0,pn.shadowMap.type=vl}function s0(i,t,e){const n=document.createElement("canvas");n.width=8,n.height=256;const s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,256);r.addColorStop(0,i),r.addColorStop(.55,t),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,8,256);const a=new Eo(n);return a.colorSpace=be,a}function cc(i,t,e,n=900){const s=new At(new De(n,24,16),new fe({map:s0(i,t,e),side:We,fog:!1,depthWrite:!1}));return s.renderOrder=-10,s}function Is(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function r0(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Is(e,n)*(1-a)+Is(e+1,n)*a)*(1-o)+(Is(e,n+1)*(1-a)+Is(e+1,n+1)*a)*o}function Io(i,t,e=4){let n=.5,s=1,r=0;for(let a=0;a<e;a++)r+=n*r0(i*s,t*s),s*=2,n*=.5;return r}const Zr={};function nn(i){const t=document.createElement("canvas");return t.width=t.height=i,t}let ks=1;function ce(){return ks=ks*1664525+1013904223>>>0,ks/4294967296}function sn(i,t=1,e=!0){const n=new Eo(i);return n.wrapS=n.wrapT=Vs,n.repeat.set(t,t),n.anisotropy=4,e&&(n.colorSpace=be),n}function Tn(i,t,e,n,s){for(let r=0;r<e;r++){i.fillStyle=n[Math.floor(ce()*n.length)];const a=1+ce()*s;i.fillRect(ce()*t,ce()*t,a,a)}}const hc={concrete(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#8a8f98",e.fillRect(0,0,256,256),Tn(e,256,5e3,["#7a7f88","#9a9fa8","#6a6f78","#a8adb6"],3),e.strokeStyle="rgba(30,34,44,.5)",e.lineWidth=2,e.strokeRect(1,1,254,254),e.strokeStyle="rgba(30,34,44,.25)",e.lineWidth=1;for(let n=0;n<6;n++){e.beginPath();let s=ce()*256,r=ce()*256;e.moveTo(s,r);for(let a=0;a<6;a++)s+=(ce()-.5)*30,r+=(ce()-.5)*30,e.lineTo(s,r);e.stroke()}return sn(t)},asphalt(){const t=nn(256),e=t.getContext("2d");return e.fillStyle="#34383f",e.fillRect(0,0,256,256),Tn(e,256,7e3,["#2a2e35","#444850","#3c4048","#50545c"],2.5),sn(t)},grass(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#3d6b3a",e.fillRect(0,0,256,256),Tn(e,256,6e3,["#35602f","#4a7d44","#2e5428","#5a8f50","#6a9a55"],3);for(let n=0;n<1400;n++){e.strokeStyle=["#4f8a46","#3a6f35","#6aa05a"][Math.floor(ce()*3)],e.lineWidth=1;const s=ce()*256,r=ce()*256;e.beginPath(),e.moveTo(s,r),e.lineTo(s+(ce()-.5)*4,r-3-ce()*5),e.stroke()}return sn(t)},sand(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#c9a96e",e.fillRect(0,0,256,256),Tn(e,256,6e3,["#b8975a","#d8ba80","#c0a064","#e0c68e"],2);for(let n=0;n<12;n++)e.strokeStyle="rgba(150,115,60,.18)",e.lineWidth=3,e.beginPath(),e.moveTo(0,ce()*256),e.bezierCurveTo(256*.3,ce()*256,256*.7,ce()*256,256,ce()*256),e.stroke();return sn(t)},metal(){const t=nn(256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#59616e"),n.addColorStop(1,"#3e4550"),e.fillStyle=n,e.fillRect(0,0,256,256),e.strokeStyle="rgba(0,0,0,.45)",e.lineWidth=2,e.strokeRect(2,2,252,252),e.strokeRect(256/2,2,0,252);for(const[s,r]of[[10,10],[246,10],[10,246],[246,246]])e.fillStyle="#2a2f38",e.beginPath(),e.arc(s,r,4,0,6.3),e.fill(),e.fillStyle="#7a8494",e.beginPath(),e.arc(s-1,r-1,1.6,0,6.3),e.fill();Tn(e,256,2500,["rgba(255,255,255,.07)","rgba(0,0,0,.1)"],2),e.fillStyle="rgba(255,255,255,.05)";for(let s=0;s<256;s+=6)e.fillRect(0,s,256,1);return sn(t)},container(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#b8601e",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)e.fillStyle=n%32?"rgba(0,0,0,.18)":"rgba(255,255,255,.08)",e.fillRect(n,0,8,256);return e.strokeStyle="rgba(0,0,0,.5)",e.lineWidth=6,e.strokeRect(3,3,250,250),Tn(e,256,1600,["rgba(80,30,0,.35)","rgba(255,200,140,.15)"],3),sn(t)},crate(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#8a6a3c",e.fillRect(0,0,256,256);for(let n=0;n<8;n++)e.fillStyle=n%2?"#7a5c32":"#957545",e.fillRect(0,n*32,256,30),e.fillStyle="rgba(0,0,0,.25)",e.fillRect(0,n*32+30,256,2);return e.strokeStyle="#4a361c",e.lineWidth=12,e.strokeRect(6,6,244,244),e.beginPath(),e.moveTo(6,6),e.lineTo(250,250),e.stroke(),Tn(e,256,1500,["rgba(0,0,0,.2)","rgba(255,230,180,.12)"],2),sn(t)},rock(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#6e6a66",e.fillRect(0,0,256,256),Tn(e,256,6e3,["#5e5a56","#7e7a76","#4e4a46","#8e8a86"],5);for(let n=0;n<24;n++){e.strokeStyle="rgba(20,18,16,.3)",e.lineWidth=1.5,e.beginPath();let s=ce()*256,r=ce()*256;e.moveTo(s,r);for(let a=0;a<5;a++)s+=(ce()-.5)*40,r+=(ce()-.5)*40,e.lineTo(s,r);e.stroke()}return sn(t)},hexfloor(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#0c1428",e.fillRect(0,0,256,256);const n=32,s=n*Math.sqrt(3);for(let r=-1;r<6;r++)for(let a=-1;a<6;a++){const o=a*n*1.5,l=r*s+(a%2?s/2:0);e.beginPath();for(let c=0;c<6;c++){const h=Math.PI/3*c;e[c?"lineTo":"moveTo"](o+(n-2)*Math.cos(h),l+(n-2)*Math.sin(h))}e.closePath(),e.fillStyle="#121d38",e.fill(),e.strokeStyle="rgba(34,228,255,.35)",e.lineWidth=1.5,e.stroke()}return sn(t)},water(){const t=nn(256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#0e4a6e"),n.addColorStop(1,"#0a3552"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let s=0;s<90;s++){e.strokeStyle=`rgba(160,230,255,${.06+ce()*.12})`,e.lineWidth=1+ce()*1.5,e.beginPath();const r=ce()*256,a=ce()*256;e.moveTo(r,a),e.bezierCurveTo(r+10,a-4,r+24,a+4,r+36,a),e.stroke()}return sn(t)},fabric(){const t=nn(128),e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=3)e.fillStyle="rgba(0,0,0,.09)",e.fillRect(n,0,1,128),e.fillRect(0,n,128,1);return Tn(e,128,1200,["rgba(0,0,0,.08)","rgba(255,255,255,.1)"],2),sn(t)},camo(){const t=nn(256),e=t.getContext("2d");e.fillStyle="#4a5240",e.fillRect(0,0,256,256);for(const n of["#3a4232","#5e6650","#2e3428"]){e.fillStyle=n;for(let s=0;s<18;s++){e.beginPath();const r=ce()*256,a=ce()*256;e.ellipse(r,a,14+ce()*26,8+ce()*16,ce()*3,0,6.3),e.fill()}}return sn(t)}},o0=Object.keys(hc);function uc(i){return Zr[i]||(ks=7+i.length*31,Zr[i]=hc[i]()),Zr[i]}function Ze(i,t=1,e=t){const n=uc(i).clone();return n.needsUpdate=!0,n.repeat.set(t,e),n}const Gs=[{name:"Midnight Ops",main:3099266,sec:1780300,accent:2286847},{name:"Desert Fox",main:9071676,sec:5916196,accent:16756782},{name:"Forest Ranger",main:3824182,sec:2504991,accent:12124010},{name:"Crimson Edge",main:4856354,sec:1837582,accent:16730714},{name:"Arctic Wolf",main:13621476,sec:9082536,accent:5943551}],a0=["Tactical Visor","Headset Beanie","Field Cap","Hooded Mask"],l0=["Assault Pack","Radio Pack","Jet Frame","None"],dc=[1711656,16756782,2286847,15265269],fc=[1316381,5915168,2767402,12634324],ji=[2286847,16756782,16730762,9109322,11569919],ml=new se({color:14264190,roughness:.7});class No{constructor(t){this.lo=t,this.root=new le,this.hips=new le,this.torso=new le,this.head=new le,this.shL=new le,this.shR=new le,this.elL=new le,this.elR=new le,this.hipL=new le,this.hipR=new le,this.knL=new le,this.knR=new le,this.hand=new le,this.gear=new le,this.weapon=null,this.accentMats=[],this.time=0,this.recoil=0,this.aiming=!1,this.moveSpeed=0,this.root.add(this.hips),this.build(t)}mat(t,e="fabric",n=.78,s=1){return new se({color:t,roughness:n,map:Ze(e,s)})}add(t,e,n,s=0,r=0,a=0){const o=new At(e,n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,t.add(o),o}setLoadout(t){this.lo=t,this.build(t)}build(t){const e=this.weapon;for(e&&e.parent?.remove(e);this.hips.children.length;)this.hips.remove(this.hips.children[0]);this.accentMats=[];const n=Gs[t.outfit%Gs.length],s=ji[t.accent%ji.length],r=this.mat(n.main),a=this.mat(n.sec),o=this.mat(dc[t.gloves%4],"fabric",.6),l=this.mat(fc[t.boots%4],"fabric",.55),c=new se({color:s,emissive:s,emissiveIntensity:1.1,roughness:.35});this.accentMats.push(c);const h=new se({color:new te(n.sec).multiplyScalar(1.15),roughness:.6,metalness:.15,map:Ze("camo",1)});this.hips.position.y=.96,this.hips.rotation.set(0,0,0),this.add(this.hips,new Rn(.17,.12,6,14),a,0,0,0).scale.set(1.15,.9,.85),this.torso=new le,this.torso.position.y=.1,this.hips.add(this.torso),this.add(this.torso,new Rn(.19,.3,8,18),r,0,.3,0).scale.set(1.15,1,.78),this.add(this.torso,new zt(.46,.4,.27),h,0,.36,0),this.add(this.torso,new zt(.3,.3,.05),a,0,.4,.15),this.add(this.torso,new zt(.28,.02,.06),c,0,.5,.17);for(const _ of[-1,1])this.add(this.torso,new zt(.1,.12,.07),a,_*.12,.2,.15);this.add(this.torso,new zt(.5,.06,.3),a,0,.1,0),this.add(this.torso,new zt(.06,.06,.06),c,0,.1,.17),this.add(this.torso,new Se(.06,.07,.1,10),ml,0,.62,0),this.head=new le,this.head.position.set(0,.76,0),this.torso.add(this.head),this.add(this.head,new De(.115,20,16),ml,0,0,0).scale.set(.95,1.08,1);for(const _ of[-1,1])this.add(this.head,new De(.014,8,6),new fe({color:1118481}),_*.04,.015,.108);this.add(this.head,new zt(.05,.012,.01),new fe({color:8010282}),0,-.05,.108),this.buildHelmet(t.helmet%4,r,a,c);const u=_=>{const g=_<0?this.shL:this.shR,f=_<0?this.elL:this.elR;for(;g.children.length;)g.remove(g.children[0]);for(;f.children.length;)f.remove(f.children[0]);return g.position.set(_*.27,.5,0),this.torso.add(g),this.add(g,new De(.075,12,10),h,0,0,0),this.add(g,new Rn(.052,.2,6,10),r,0,-.14,0),f.position.set(0,-.29,0),g.add(f),this.add(f,new Rn(.046,.2,6,10),r,0,-.13,0),this.add(f,new zt(.1,.02,.1),c,0,-.04,0),this.add(f,new De(.058,10,8),o,0,-.29,0),f};u(-1);const p=u(1);this.hand=new le,this.hand.position.set(0,-.3,0),p.add(this.hand);const m=_=>{const g=_<0?this.hipL:this.hipR,f=_<0?this.knL:this.knR;for(;g.children.length;)g.remove(g.children[0]);for(;f.children.length;)f.remove(f.children[0]);g.position.set(_*.1,-.05,0),this.hips.add(g),this.add(g,new Rn(.075,.3,6,12),a,0,-.2,0),this.add(g,new zt(.17,.12,.17),r,0,-.14,0),f.position.set(0,-.44,0),g.add(f),this.add(f,new Rn(.062,.3,6,12),a,0,-.2,0),this.add(f,new De(.07,10,8),h,0,.01,.025),this.add(f,new zt(.15,.1,.2),l,0,-.43,.04),this.add(f,new zt(.14,.17,.14),l,0,-.35,-.01),this.add(f,new zt(.152,.015,.2),c,0,-.395,.04)};m(-1),m(1),this.buildBack(t.back%4,a,r,c),this.root.traverse(_=>{_.isMesh&&(_.castShadow=!0)}),e&&this.hand.add(e)}buildHelmet(t,e,n,s){const r=this.head,a=new se({color:new te(Gs[this.lo.outfit%5].sec).multiplyScalar(1.3),roughness:.4,metalness:.3}),o=new se({color:660516,roughness:.1,metalness:.9,emissive:ji[this.lo.accent%5],emissiveIntensity:.35});if(t===0&&(this.add(r,new De(.142,22,14,0,Math.PI*2,0,Math.PI*.62),a,0,.02,-.005).scale.set(1,1,1.05),this.add(r,new zt(.2,.05,.05),o,0,0,.1),this.add(r,new zt(.21,.012,.052),s,0,.032,.103),this.add(r,new zt(.03,.06,.1),n,-.14,-.01,0),this.add(r,new zt(.03,.06,.1),n,.14,-.01,0),this.add(r,new zt(.02,.02,.22),s,0,.14,0)),t===1){this.add(r,new De(.128,20,12,0,Math.PI*2,0,Math.PI*.5),e,0,.03,0),this.add(r,new Ln(.12,.012,8,24,Math.PI),n,0,.04,0).rotation.set(0,0,0);for(const l of[-1,1])this.add(r,new Se(.04,.04,.045,14),n,l*.125,0,0).rotation.z=Math.PI/2,this.add(r,new De(.014,8,6),s,l*.152,0,0);this.add(r,new Se(.004,.004,.1,6),n,-.12,-.05,.05).rotation.x=.8}if(t===2){this.add(r,new De(.128,20,12,0,Math.PI*2,0,Math.PI*.5),a,0,.03,0),this.add(r,new zt(.2,.014,.12),a,0,.03,.12),this.add(r,new zt(.06,.02,.03),s,0,.06,.13);for(let l=0;l<14;l++)this.add(r,new De(.04,8,6),new se({color:3811866,roughness:1}),Math.cos(l/14*6.3)*.1,-.04+Math.random()*.03,-.09-Math.abs(Math.sin(l/14*6.3))*.02)}t===3&&(this.add(r,new De(.14,20,14),e,0,0,-.008).scale.set(1,1.08,1.05),this.add(r,new zt(.21,.07,.04),new se({color:330258,emissive:ji[this.lo.accent%5],emissiveIntensity:.9}),0,.01,.12),this.add(r,new ns(.08,.18,10),e,0,0,-.17).rotation.x=-Math.PI/2+.5,this.add(r,new zt(.17,.09,.05),n,0,-.07,.115))}buildBack(t,e,n,s){const r=this.torso;if(t!==3){if(t===0){this.add(r,new zt(.34,.44,.18),e,0,.36,-.22),this.add(r,new zt(.3,.1,.14),n,0,.62,-.22),this.add(r,new zt(.22,.012,.19),s,0,.36,-.22);for(const a of[-1,1])this.add(r,new zt(.07,.18,.06),n,a*.2,.3,-.22)}if(t===1&&(this.add(r,new zt(.26,.36,.14),e,0,.36,-.2),this.add(r,new Se(.008,.008,.55,6),s,.1,.8,-.2),this.add(r,new De(.02,8,6),s,.1,1.07,-.2),this.add(r,new zt(.2,.08,.02),s,0,.42,-.275)),t===2){this.add(r,new zt(.36,.4,.14),e,0,.38,-.2);for(const a of[-1,1])this.add(r,new Se(.06,.07,.5,14),n,a*.14,.3,-.3),this.add(r,new Se(.045,.05,.05,14),s,a*.14,.03,-.3),this.add(r,new ns(.05,.12,12),new fe({color:6737151,transparent:!0,opacity:.55}),a*.14,-.05,-.3).rotation.x=Math.PI}}}setWeapon(t){if(this.weapon&&this.weapon.parent?.remove(this.weapon),t){t.rotation.y=Math.PI;const e=new le;e.add(t),e.position.set(0,-.04,-.02),e.rotation.set(Math.PI/2,0,0),this.hand.add(e),this.weapon=e}else this.weapon=null}shoot(){this.recoil=1}update(t,e,n=1){this.time+=t*n;const s=this.time;this.recoil=Math.max(0,this.recoil-t*8);const r=Math.sin,a=this.hips,o=!!this.weapon,l=(this.aiming||e==="shoot"||e==="reload")&&o;let c=.96,h=0,u=0,p=0,m=0,_=0,g=0,f=0,d=.08,y=-.08,M=-.3,w=-.3,D=0;if(e==="idle")c+=r(s*1.6)*.006,g=r(s*1.6)*.03,f=-r(s*1.6)*.03,u=-.03,p=.03,D=r(s*.7)*.03,M=-.25,w=-.25;else if(e==="walk"||e==="run"||e==="sprint"||e==="crouchwalk"){const A=e==="walk"?7:e==="run"?10:e==="sprint"?13:6,R=e==="walk"?.55:e==="run"?.85:e==="sprint"?1.1:.5,k=s*A;u=r(k)*R,p=-r(k)*R,m=Math.max(0,-r(k+.9))*R*1.3,_=Math.max(0,r(k+.9))*R*1.3,c+=Math.abs(r(k))*.03*R-.01,g=-r(k)*R*.9,f=r(k)*R*.9,M=-.4-R*.5,w=-.4-R*.5,h=e==="sprint"?.28:e==="run"?.12:.04,D=r(k)*.12,e==="crouchwalk"&&(c-=.28,u-=.5,p-=.5,m+=.9,_+=.9,h=.2)}else e==="jump"?(u=-.7,p=.25,m=1,_=.4,g=-1,f=-1,d=.6,y=-.6,c+=0,h=.05):e==="land"?(c-=.16,u=-.6,p=-.6,m=1.1,_=1.1,h=.25):e==="crouch"?(c-=.3,u=-.95,p=-.8,m=1.7,_=1.55,h=.2,g=-.2,f=-.2):e==="victory"&&(c+=Math.abs(r(s*5))*.07,f=-2.9+r(s*8)*.15,y=-.25,w=-.25,g=-.2+r(s*5)*.25,d=.4,u=r(s*5)*.15,p=-r(s*5)*.15,D=r(s*2.5)*.35);if(e==="reload"&&(g=-.9,d=-.4,M=-1.5),a.position.y=c,a.rotation.x=h,this.torso.rotation.y=D,this.torso.rotation.x=-h*.6,this.hipL.rotation.x=u,this.hipR.rotation.x=p,this.knL.rotation.x=m,this.knR.rotation.x=_,this.shL.rotation.set(g,0,d),this.shR.rotation.set(f,0,y),this.elL.rotation.x=M,this.elR.rotation.x=w,l){const A=this.recoil*.12;this.shR.rotation.set(-1.38+A,-.22,-.1),this.elR.rotation.x=-.15,this.shL.rotation.set(-1.4+A,.55,.3),this.elL.rotation.x=-.6,this.torso.rotation.y=-.18,this.torso.rotation.x-=.02+this.recoil*.05,e==="reload"?(this.shL.rotation.set(-.9+r(s*9)*.2,.2,.55),this.elL.rotation.x=-1.4,this.weapon&&this.weapon.rotation.set(Math.PI/2+.5,0,.35)):this.weapon&&this.weapon.rotation.set(Math.PI/2,0,0)}else o&&(this.shR.rotation.set(-.7,-.15,-.1),this.elR.rotation.x=-.9,this.shL.rotation.x=Math.min(this.shL.rotation.x,-.6),this.shL.rotation.z=.35,this.elL.rotation.x=-1,this.weapon&&this.weapon.rotation.set(Math.PI/2-.35,0,0))}}const Ti={pistol:{id:"pistol",name:"Rook P-9",cat:"Pistol",dmg:26,pellets:1,rate:4.5,mag:12,reload:1.4,range:70,spread:.008,recoil:.9,auto:!1,zoom:1.15,sound:"pistol",blurb:"Reliable sidearm. Accurate and quick to draw."},smg:{id:"smg",name:"Ember-9",cat:"Submachine gun",dmg:13,pellets:1,rate:14,mag:32,reload:1.9,range:55,spread:.022,recoil:.7,auto:!0,zoom:1.2,sound:"smg",blurb:"Very high fire rate for close fights."},rifle:{id:"rifle",name:"VX-7 Vanguard",cat:"Assault rifle",dmg:21,pellets:1,rate:9,mag:30,reload:2.2,range:110,spread:.014,recoil:1,auto:!0,zoom:1.35,sound:"rifle",blurb:"All-round automatic rifle. Balanced damage and range."},shotgun:{id:"shotgun",name:"Thunder-12",cat:"Shotgun",dmg:11,pellets:9,rate:1.3,mag:6,reload:2.8,range:28,spread:.07,recoil:2.4,auto:!1,zoom:1.15,sound:"shotgun",blurb:"Devastating up close, weak at range."},sniper:{id:"sniper",name:"Longwatch X",cat:"Sniper rifle",dmg:95,pellets:1,rate:.85,mag:5,reload:3.2,range:260,spread:.002,recoil:3.2,auto:!1,zoom:3.4,sound:"sniper",blurb:"One-shot power at extreme range. Hold aim to zoom."}},Qs=["pistol","smg","rifle","shotgun","sniper"],Ye=new se({color:1843504,metalness:.7,roughness:.38}),rn=new se({color:3818068,metalness:.6,roughness:.45}),Ns=new se({color:16756782,metalness:.4,roughness:.35,emissive:6961664}),Qr=new se({color:2286847,emissive:2286847,emissiveIntensity:1.2,roughness:.3});function pe(i,t,e,n,s=0,r=0,a=0){const o=new At(new zt(i,t,e),n);return o.position.set(s,r,a),o.castShadow=!0,o}function Bn(i,t,e,n=0,s=0,r=0,a=12){const o=new At(new Se(i,i,t,a),e);return o.rotation.x=Math.PI/2,o.position.set(n,s,r),o.castShadow=!0,o}function hr(i){const t=new le,e=new Te;return e.name="muzzle",i==="pistol"&&(t.add(pe(.05,.07,.26,rn,0,.02,-.1),pe(.045,.1,.06,Ye,0,-.06,0),pe(.052,.012,.2,Qr,0,.058,-.1),Bn(.014,.1,Ye,0,.02,-.28)),e.position.set(0,.02,-.34)),i==="smg"&&(t.add(pe(.06,.1,.38,Ye,0,.02,-.15),pe(.04,.2,.06,rn,0,-.14,-.12),pe(.05,.12,.06,Ye,0,-.08,.04),Bn(.016,.22,rn,0,.03,-.45),pe(.062,.014,.3,Ns,0,.075,-.15),pe(.04,.05,.16,rn,0,0,.22)),e.position.set(0,.03,-.57)),i==="rifle"&&(t.add(pe(.07,.11,.55,Ye,0,.02,-.2),pe(.06,.09,.3,rn,0,0,-.6),Bn(.018,.34,Ye,0,.03,-.9),pe(.045,.2,.08,rn,0,-.15,-.12),pe(.05,.14,.07,Ye,0,-.1,.06),pe(.07,.1,.3,rn,0,-.01,.38),pe(.05,.05,.14,Ye,0,.1,-.22),pe(.072,.014,.4,Qr,0,.078,-.2),pe(.062,.012,.28,Ns,0,0,-.6)),e.position.set(0,.03,-1.08)),i==="shotgun"&&(t.add(pe(.07,.1,.4,rn,0,.02,-.1),Bn(.026,.8,Ye,0,.04,-.7),Bn(.022,.55,rn,0,-.02,-.55),pe(.06,.07,.24,Ns,0,-.02,-.5),pe(.05,.14,.07,Ye,0,-.1,.06),pe(.07,.11,.34,Ye,0,-.01,.34)),e.position.set(0,.04,-1.1)),i==="sniper"&&(t.add(pe(.065,.1,.6,Ye,0,.02,-.15),Bn(.016,.8,rn,0,.03,-.95),Bn(.036,.36,Ye,0,.12,-.2),Bn(.045,.06,Qr,0,.12,-.4),pe(.05,.16,.06,Ye,0,-.12,.04),pe(.06,.1,.4,rn,0,-.01,.42),pe(.05,.14,.05,rn,0,-.12,-.3),pe(.1,.01,.1,Ns,0,0,-1.3)),e.position.set(0,.03,-1.4)),t.add(e),t}const gl={outfit:[0,300,300,350,400],helmet:[0,200,150,250],back:[0,150,300,0],gloves:[0,80,80,80],boots:[0,80,80,80],accent:[0,60,60,60,60]};function c0(){return new Promise(i=>{const t=re;let e="training",n=!0,s=2;const r=new So;r.fog=new rr(1714256,24,330);const a=new Fe(36,innerWidth/innerHeight,.1,2500),o=()=>{a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix()};o(),addEventListener("resize",o),r.add(cc("#050b22","#27427e","#e8905a")),r.add(new Ro(11060479,4864554,1.5));const l=new nc(16763024,2.1);l.position.set(-4,6,9),l.castShadow=gn().shadow>0,l.shadow.mapSize.set(gn().mapSize||512,gn().mapSize||512);const c=l.shadow.camera;c.left=-6,c.right=6,c.top=7,c.bottom=-3,c.far=30,l.shadow.bias=-5e-4,r.add(l);const h=new Fs(2286847,60,16);h.position.set(3.2,2.2,3),r.add(h);const u=new Fs(16756782,40,14);u.position.set(-3.2,2,-2.5),r.add(u);const p=new zm(16777215,140,16,.55,.6);p.position.set(0,7,2.5),p.target.position.set(0,.9,0),p.castShadow=!1,r.add(p,p.target);const m=Ze("hexfloor",3,3),_=Ze("metal",1,1),g=new At(new Se(2.6,2.9,.4,48),new se({map:m,metalness:.6,roughness:.4,color:11189213}));g.position.y=-.2,g.receiveShadow=!0,r.add(g);const f=new At(new Ln(2.45,.04,8,72),new fe({color:2286847}));f.rotation.x=Math.PI/2,f.position.y=.01,r.add(f);const d=new At(new Ln(1.5,.025,8,60),new fe({color:16756782}));d.rotation.x=Math.PI/2,d.position.y=.012,r.add(d);const y=new At(new zt(18,.5,14),new se({map:Ze("metal",8,6),metalness:.5,roughness:.55,color:9082538}));y.position.set(0,-.65,-1),y.receiveShadow=!0,r.add(y);const M=new se({map:_,metalness:.7,roughness:.4,color:8030884});for(const N of[-6.5,6.5])for(const Q of[-5.2,3.2]){const J=new At(new zt(.5,7,.5),M);J.position.set(N,3.2,Q),J.castShadow=!0,r.add(J);const ht=new At(new zt(.06,6.4,.06),new fe({color:Q<0?2286847:16756782}));ht.position.set(N+(N>0?-.28:.28),3.2,Q),r.add(ht)}for(const N of[-5.2,3.2]){const Q=new At(new zt(14,.4,.5),M);Q.position.set(0,6.8,N),r.add(Q)}for(const N of[-6.5,6.5]){const Q=new At(new zt(.5,.4,8.7),M);Q.position.set(N,6.8,-1),r.add(Q)}for(let N=-3;N<=3;N++){const Q=new At(new zt(.15,.2,8.7),M);Q.position.set(N*2,6.95,-1),r.add(Q)}for(let N=-8;N<=8;N++){const Q=new At(new Se(.04,.04,1,8),M);Q.position.set(N*1.05,.2,-6.6),r.add(Q)}const w=new At(new zt(17.6,.06,.08),new fe({color:2286847}));w.position.set(0,.7,-6.6),r.add(w);function D(N,Q,J,ht){const gt=new le,W=new At(new zt(1.8,.9,.7),M);W.position.y=.45,W.castShadow=!0,gt.add(W);const Et=new At(new Pn(1.5,.7),new fe({map:R(ht),side:_n}));return Et.position.set(0,1.35,.1),Et.rotation.x=-.15,gt.add(Et),gt.position.set(N,0,Q),gt.rotation.y=J,r.add(gt),Et}const A=[D(-5,-3.2,.5,2286847),D(5,-3.2,-.5,16756782),D(-5.6,.2,1.2,2286847)];function R(N){const Q=document.createElement("canvas");Q.width=256,Q.height=120;const J=Q.getContext("2d");J.fillStyle="#04101e",J.fillRect(0,0,256,120),J.strokeStyle="#"+N.toString(16).padStart(6,"0"),J.lineWidth=2,J.strokeRect(3,3,250,114);for(let gt=0;gt<9;gt++)J.fillStyle=J.strokeStyle,J.globalAlpha=.6,J.fillRect(12,14+gt*11,20+gt*53%150,5);J.globalAlpha=1,J.beginPath();for(let gt=0;gt<12;gt++)J.lineTo(150+gt*8,80-Math.sin(gt*1.3)*30);J.stroke();const ht=new Eo(Q);return ht.colorSpace=be,ht}const k=Ze("crate",1,1);for(const[N,Q,J]of[[4.6,-.6,.9],[5.3,.4,.7],[-5.2,-1.6,.8]]){const ht=new At(new zt(J,J,J),new se({map:k,roughness:.8}));ht.position.set(N,J/2,Q),ht.rotation.y=N,ht.castShadow=!0,r.add(ht)}const v=new le;v.position.set(-4.2,1.3,.8),r.add(v);const b=new At(new Se(.5,.6,.9,20),M);b.position.set(-4.2,.45,.8),r.add(b);const X=new At(new Ao(.42,2),new fe({color:2286847,wireframe:!0,transparent:!0,opacity:.6}));v.add(X);const q=new At(new Ln(.55,.01,6,40),new fe({color:16756782}));q.rotation.x=1.2,v.add(q);const rt=new Pn(420,420,150,150);rt.rotateX(-Math.PI/2);const U=rt.attributes.position,G=new Float32Array(U.count*3);for(let N=0;N<U.count;N++){const Q=U.getX(N),J=U.getZ(N),ht=Math.hypot(Q,J)/190,gt=Io(Q*.018+5,J*.018+5,5);let W=(1-ht*ht)*34*(.35+gt)-6+gt*8;ht>1&&(W=-6),U.setY(N,W);const Et=new te;W<.8?Et.set(14205064):W<14?Et.set(4160064).lerp(new te(2906672),gt):W<26?Et.set(8024940):Et.set(15397112),G[N*3]=Et.r,G[N*3+1]=Et.g,G[N*3+2]=Et.b}rt.setAttribute("color",new Qe(G,3)),rt.computeVertexNormals();const K=new At(rt,new se({vertexColors:!0,roughness:.95,flatShading:!0}));K.position.set(40,-4,-300),r.add(K);const et=new At(new Pn(1600,1600),new se({map:Ze("water",90,90),color:6994136,roughness:.25,metalness:.4,transparent:!0,opacity:.94}));et.rotation.x=-Math.PI/2,et.position.y=-5.4,r.add(et);const Z=new le;Z.position.set(40,60,-300),r.add(Z);for(let N=0;N<9;N++){const Q=new At(new Ln(30+N*9,3+N*.5,8,60),new fe({color:N%2?2286847:2779848,transparent:!0,opacity:.12}));Q.rotation.x=Math.PI/2,Q.position.y=N*8-30,Q.scale.set(1,1,.6),Z.add(Q)}const st=new Fs(6741503,0,400);st.position.set(40,80,-280),r.add(st);const nt=160,dt=new Xe,pt=new Float32Array(nt*3);for(let N=0;N<nt;N++)pt[N*3]=(Math.random()-.5)*14,pt[N*3+1]=Math.random()*6,pt[N*3+2]=(Math.random()-.5)*10-1;dt.setAttribute("position",new Qe(pt,3));const L=new Sm(dt,new Jl({color:16769200,size:.03,transparent:!0,opacity:.6}));r.add(L);const O=new No(t.loadout);r.add(O.root);let j=.25,it=.25,at=!1,wt=0,_t=0,bt="idle";function Ht(N){s=N,O.setWeapon(hr(Qs[N]))}Ht(2);const z=Ge('<div class="scr" id="lobby"></div>');os().appendChild(z);function _e(){return Math.round(t.xp/Zs(t.level)*100)}const Nt=[["training","Training","Practice range - available now",!0],["solo","Solo","Needs online servers",!1],["duo","Duo","Needs online servers",!1],["squad","Squad","Needs online servers",!1],["ranked","Ranked","Needs online servers",!1]];function Ft(){const N=zs.map(J=>({...J,v:Math.min(J.goal,t.missions[J.id]||0)})),Q=N.filter(J=>J.v>=J.goal&&!t.claimedMissions.includes(J.id)).length;z.innerHTML=`<div class="top"><div class="pf" id="bProf">${Hm(t.avatar,t.name)}<div><div class="pn">${t.name}</div><div class="pid">${t.id}</div></div></div>
      <div class="xpw"><div style="font-size:12px;letter-spacing:.12em"><span style="color:#ffb02e">LV ${t.level}</span> <span style="color:#8fb0d8">${t.xp}/${Zs(t.level)} XP</span></div><div class="xpb"><i style="width:${_e()}%"></i></div></div><div class="sp"></div>
      <div class="chip">${Ki.coin} ${t.credits}</div><button class="ibtn" id="bNote">${Ki.bell}${Q||!t.claimedDay||t.claimedDay!==Xn()?'<span class="dot"></span>':""}</button><button class="ibtn" id="bSet">${Ki.set}</button></div>
      <div class="left">${[["char","Character"],["inv","Inventory"],["col","Collection"],["mis","Missions"],["evt","Events"],["fr","Friends"]].map(([J,ht])=>`<button class="nb" data-k="${J}">${Ki[J]}<span class="t">${ht}</span></button>`).join("")}</div>
      <div class="right">${Nt.map(J=>`<button class="md ${J[0]===e?"sel":""}" data-m="${J[0]}">${J[1]}<small>${J[2]}</small></button>`).join("")}<button class="md" data-m="mm">Matchmaking<small>Server status</small></button></div>
      <div class="hint">DRAG TO ROTATE ${O.weapon,""}</div>
      <button class="btn am play hd" id="bPlay">Play</button>
      <div class="bottom"><div class="panel bc"><b>SEASON 1: VORTEX DAWN</b><br>Level ${t.level}<div class="pr"><i style="width:${_e()}%"></i></div></div>
      <div class="panel bc" id="bDaily" style="cursor:pointer"><b>DAILY MISSIONS</b><br>${N.map(J=>`${J.v>=J.goal?"Done":J.v+"/"+J.goal} ${J.title}`).slice(0,2).join("<br>")}</div>
      <div class="panel bc"><b>EVENT</b><br>No live event yet.<br>Online events need the server.</div>
      <div class="panel bc" id="bRew" style="cursor:pointer"><b>REWARDS</b><br>${t.claimedDay===Xn()?"Daily reward claimed":"Daily reward ready: tap to claim"}<br>${Q?Q+" mission reward(s) ready":""}</div></div>`,z.querySelectorAll(".nb").forEach(J=>J.addEventListener("click",()=>{kt.click(),S(J.dataset.k)})),z.querySelectorAll(".md").forEach(J=>J.addEventListener("click",()=>{kt.click();const ht=J.dataset.m;if(ht==="mm")return S("mm");e=ht,Nt.find(gt=>gt[0]===ht)[3]||S("server"),Ft()})),Gt("bPlay").addEventListener("click",()=>{kt.confirm(),e==="training"?St():S("server")}),Gt("bSet").addEventListener("click",()=>{kt.click(),S("set")}),Gt("bNote").addEventListener("click",()=>{kt.click(),S("note")}),Gt("bProf").addEventListener("click",()=>{kt.click(),S("prof")}),Gt("bDaily").addEventListener("click",()=>{kt.click(),S("mis")}),Gt("bRew").addEventListener("click",()=>{kt.click(),Rt()}),z.querySelectorAll("button").forEach(J=>J.addEventListener("mouseenter",()=>kt.hover()))}function Rt(){const N=e0();N?(kt.confirm(),ii("+"+N+" credits: daily reward"),Ft()):ii("Daily reward already claimed. Come back tomorrow.")}let Xt=null;function Dt(){Xt&&(Xt.remove(),Xt=null)}function S(N){Dt();const Q=x(N);Xt=Ge(`<div class="modal on"><div class="mbox panel">${Q}<div style="margin-top:14px;text-align:right"><button class="btn gh" id="mcl">Close</button></div></div></div>`),z.appendChild(Xt),Gt("mcl").addEventListener("click",()=>{kt.click(),Dt(),Ft()}),Xt.addEventListener("pointerdown",J=>{J.target===Xt&&(Dt(),Ft())}),ct(N)}function x(N){if(N==="server"||N==="mm")return'<h3 class="hd" style="color:#ffb02e">Online matches</h3><div style="font-weight:600;line-height:1.55">Solo, Duo, Squad and Ranked need the real multiplayer server, which is built in a later stage. It is not running yet, so matchmaking is not available and there are no online players to show. No fake players or counts are used.<br><br><b style="color:#22e4ff">Training</b> is fully playable now: a practice range with all five weapons, targets, loot and a minimap.</div><div class="row" style="margin-top:12px"><div>Server status<small>Not deployed</small></div><div style="color:#ffb02e">OFFLINE</div></div>';if(N==="set")return`<h3 class="hd">Settings</h3>
        <span class="lbl">GRAPHICS</span><div class="opts" id="gfxo">${["low","medium","high"].map(Q=>`<div class="op ${ie.gfx===Q?"sel":""}" data-g="${Q}">${Q.toUpperCase()}</div>`).join("")}</div>
        <span class="lbl">MASTER VOLUME</span><input type="range" id="vm" min="0" max="1" step="0.05" value="${ie.master}"><span class="lbl">MUSIC</span><input type="range" id="vmu" min="0" max="1" step="0.05" value="${ie.music}"><span class="lbl">EFFECTS</span><input type="range" id="vs" min="0" max="1" step="0.05" value="${ie.sfx}">
        <span class="lbl">MOUSE / CAMERA SENSITIVITY</span><input type="range" id="sm" min="0.3" max="2.5" step="0.1" value="${ie.mouse}"><span class="lbl">MOBILE CONTROL SENSITIVITY</span><input type="range" id="st" min="0.3" max="2.5" step="0.1" value="${ie.touch}">
        <span class="lbl">CONTROL LAYOUT</span><div class="opts" id="lay">${["right","left"].map(Q=>`<div class="op ${ie.layout===Q?"sel":""}" data-l="${Q}">${Q==="right"?"Right-handed":"Left-handed"}</div>`).join("")}</div>
        <span class="lbl">LANGUAGE</span><div class="opts"><div class="op sel">English</div></div><div class="note">More languages are planned.</div>
        <span class="lbl">ACCOUNT</span><div class="row"><div>${t.name}<small>${t.id} - ${t.guest?"Guest profile":"Local account"}</small></div><button class="btn gh" id="lo">Logout</button></div>
        <span class="lbl">PRIVACY</span><div class="note">Your profile and progress are stored only in this browser on this device. Nothing is sent to any server yet.</div><button class="btn gh" id="wipe" style="margin-top:8px">Delete all local data</button>`;if(N==="note")return`<h3 class="hd">Notifications</h3>${t.claimedDay!==Xn()?'<div class="row"><div>Daily reward is ready<small>Claim 150 credits from Rewards</small></div></div>':""}${zs.filter(Q=>(t.missions[Q.id]||0)>=Q.goal&&!t.claimedMissions.includes(Q.id)).map(Q=>`<div class="row"><div>Mission complete: ${Q.title}<small>Open Missions to claim ${Q.reward} credits</small></div></div>`).join("")}<div class="row"><div>Welcome to Free Strike<small>Training mode is open. Online modes arrive with the server stage.</small></div></div>`;if(N==="prof"){const Q=t.shots?Math.round(t.hits/t.shots*100):0;return`<h3 class="hd">${t.name}</h3><div class="row"><div>Player ID</div><div>${t.id}</div></div><div class="row"><div>Level</div><div>${t.level}</div></div><div class="row"><div>Targets destroyed</div><div>${t.kills}</div></div><div class="row"><div>Headshots</div><div>${t.headshots}</div></div><div class="row"><div>Accuracy</div><div>${Q}%</div></div><div class="row"><div>Training sessions</div><div>${t.matches}</div></div><div class="row"><div>Wins (online)</div><div>${t.wins}</div></div><span class="lbl">HISTORY</span>${t.history.length?t.history.slice(-6).reverse().map(J=>`<div class="row"><div>${J.mode}<small>${new Date(J.t).toLocaleString()}</small></div><div>${J.kills} kills</div></div>`).join(""):'<div class="note">No sessions yet.</div>'}`}return N==="inv"?`<h3 class="hd">Inventory</h3><div class="note" style="margin:0 0 8px">Pick your display weapon. In Training you can pick up every weapon from the lockers.</div>${Qs.map((Q,J)=>{const ht=Ti[Q];return`<div class="row"><div>${ht.name}<small>${ht.cat} - ${ht.blurb}</small><small>DMG ${ht.dmg}${ht.pellets>1?"x"+ht.pellets:""} - RATE ${ht.rate}/s - MAG ${ht.mag} - RELOAD ${ht.reload}s - RANGE ${ht.range}m</small></div><button class="btn ${J===s?"am":"gh"}" data-w="${J}">${J===s?"Equipped":"Show"}</button></div>`}).join("")}`:N==="char"||N==="col"?B():N==="mis"?`<h3 class="hd">Missions</h3><span class="lbl">DAILY (resets every day)</span>${zs.map(Q=>{const J=Math.min(Q.goal,t.missions[Q.id]||0),ht=J>=Q.goal,gt=t.claimedMissions.includes(Q.id);return`<div class="row"><div>${Q.title}<small>${J}/${Q.goal} - reward ${Q.reward} credits + 40 XP</small></div><button class="btn ${ht&&!gt?"am":"gh"}" data-c="${Q.id}" ${ht&&!gt?"":"disabled"}>${gt?"Claimed":ht?"Claim":"In progress"}</button></div>`}).join("")}<span class="lbl">WEEKLY</span><div class="note">Weekly challenges will be added with online progression.</div>`:N==="evt"?'<h3 class="hd">Events</h3><div style="font-weight:600;line-height:1.55">There are no live events right now. Events will appear here once the online server and live operations are running.</div>':N==="fr"?`<h3 class="hd">Friends</h3><div class="row"><div>Your player ID<small>Share it with friends later</small></div><div style="color:#22e4ff">${t.id}</div></div><div style="font-weight:600;line-height:1.55;margin-top:10px">Friend search, requests, online status and squad invites need the multiplayer server, which is built in a later stage. They are not available yet and no fake friends are shown.</div>`:""}function B(){const N=t.loadout,Q=(J,ht,gt,W=!1)=>`<span class="lbl">${J}</span><div class="opts">${gt.map((Et,Vt)=>{const oe=t.unlocked.includes(ht+Vt),qt=gl[ht][Vt];return W?`<div class="sw ${N[ht]===Vt?"sel":""}" data-s="${ht}:${Vt}" style="background:#${Et.toString(16).padStart(6,"0")}${oe?"":";opacity:.45"}" title="${oe?"":qt+" credits"}"></div>`:`<div class="op ${N[ht]===Vt?"sel":""}" data-s="${ht}:${Vt}">${Et}${oe?"":" - "+qt}</div>`}).join("")}</div>`;return`<h3 class="hd">Character</h3><div class="note" style="margin:0 0 4px">Cosmetics only. They never change damage, speed or health. Locked items show their credit price: tap to buy.</div>${Q("OUTFIT","outfit",Gs.map(J=>J.name))}${Q("HELMET / HEAD","helmet",a0)}${Q("BACK ITEM","back",l0)}${Q("GLOVES","gloves",dc,!0)}${Q("BOOTS","boots",fc,!0)}${Q("ACCENT LIGHTS","accent",ji,!0)}`}function ct(N){const Q=Xt;Q.querySelectorAll("[data-s]").forEach(W=>W.addEventListener("click",()=>{const[Et,Vt]=W.dataset.s.split(":"),oe=+Vt,qt=Et+oe;if(!t.unlocked.includes(qt)){const mt=gl[Et][oe];if(t.credits<mt)return kt.deny(),ii("Not enough credits ("+mt+" needed)");t.credits-=mt,t.unlocked.push(qt),kt.confirm(),ii("Unlocked!")}t.loadout[Et]=oe,ki(),O.setLoadout(t.loadout),kt.click(),bt="victory",setTimeout(()=>bt="idle",900),Dt(),S(N)})),Q.querySelectorAll("[data-w]").forEach(W=>W.addEventListener("click",()=>{Ht(+W.dataset.w),kt.click(),Dt(),S(N)})),Q.querySelectorAll("[data-c]").forEach(W=>W.addEventListener("click",()=>{const Et=t0(W.dataset.c);Et&&(kt.confirm(),ii("+"+Et+" credits")),Dt(),S(N)})),Q.querySelectorAll("#gfxo .op").forEach(W=>W.addEventListener("click",()=>{ie.gfx=W.dataset.g,si(),fo(),Dt(),S(N),kt.click()})),Q.querySelectorAll("#lay .op").forEach(W=>W.addEventListener("click",()=>{ie.layout=W.dataset.l,si(),Dt(),S(N)}));const J=(W,Et)=>{const Vt=document.getElementById(W);Vt&&Vt.addEventListener("input",()=>{Et(+Vt.value),si()})};J("vm",W=>{ie.master=W,kt.setVol("master",W)}),J("vmu",W=>{ie.music=W,kt.setVol("music",W)}),J("vs",W=>{ie.sfx=W,kt.setVol("sfx",W),kt.click()}),J("sm",W=>ie.mouse=W),J("st",W=>ie.touch=W);const ht=document.getElementById("lo");ht&&ht.addEventListener("click",()=>{jm(),location.reload()});const gt=document.getElementById("wipe");gt&&gt.addEventListener("click",()=>{confirm("Delete all Free Strike data on this device?")&&(["fs_profiles_v1","fs_current_v1","fs_settings_v1"].forEach(W=>localStorage.removeItem(W)),location.reload())})}const lt=N=>{N.target.closest(".top,.left,.right,.bottom,.play,.modal")||(at=!0,wt=N.clientX,_t=0)},ut=N=>{at&&(it+=(N.clientX-wt)*.012,wt=N.clientX)},It=()=>at=!1;addEventListener("pointerdown",lt),addEventListener("pointermove",ut),addEventListener("pointerup",It);function St(){n=!1,removeEventListener("pointerdown",lt),removeEventListener("pointermove",ut),removeEventListener("pointerup",It),removeEventListener("resize",o),is(z,500).then(()=>{z.remove(),r.traverse(N=>{const Q=N;Q.geometry&&Q.geometry.dispose()}),i("training")})}Ft(),lr(z),kt.playMusic("lobby");const Tt=new ic;let Ot=0;function Yt(){if(!n)return;requestAnimationFrame(Yt);const N=Math.min(.05,Tt.getDelta()),Q=Tt.elapsedTime;_t+=N,!at&&_t>6&&(it+=Math.sin(Q*.3)*.0015),j+=(it-j)*Math.min(1,N*8),O.root.rotation.y=j,O.update(N,bt),f.rotation.z+=N*.3,d.rotation.z-=N*.5,v.rotation.y+=N*.6,q.rotation.z+=N,Z.rotation.y+=N*.05,Z.children.forEach((W,Et)=>W.rotation.z=Q*(.1+Et*.02)),Ot-=N,Math.random()<.004&&(Ot=.25),st.intensity=Ot>0?8e3*Ot:0;const J=L.geometry.attributes.position;for(let W=0;W<nt;W++){let Et=J.getY(W)+N*.05;Et>6&&(Et=0),J.setY(W,Et),J.setX(W,J.getX(W)+Math.sin(Q+W)*N*.02)}J.needsUpdate=!0,et.material.map.offset.x=Q*.004,A.forEach((W,Et)=>W.scale.setScalar(1+Math.sin(Q*2+Et)*.01));const ht=innerWidth/innerHeight,gt=ht<1?7.4:5.6;a.position.set(Math.sin(Q*.2)*.3,1.35+Math.sin(Q*.25)*.03,gt),a.lookAt(0,1.05,0),pn.render(r,a)}Yt(),window.__fsLobby={ch:O,equip:Ht,openPanel:S,scene:r,cam:a}})}const He=95,h0=(i,t)=>{const e=Math.hypot(i+58,t-12);return Math.max(0,1-e/30)**1.4*9},ke=(i,t)=>h0(i,t)+(Io(i*.04,t*.04,3)-.5)*1.3*Math.min(1,Math.hypot(i,t)/18);let po=null;function pc(){po||(po=u0())}function ze(i,t,e,n=16777215,s=.85,r=0){return new se({map:Ze(i,t,e),color:n,roughness:s,metalness:r})}function u0(){const i=new So;i.fog=new rr(10129318,60,gn().far*1.4),i.add(cc("#101f4a","#5a74b0","#f0a468")),i.add(new Ro(12111103,5917240,1.35));const t=new nc(16767144,2.6);t.position.set(-60,70,40),t.castShadow=gn().shadow>0,t.shadow.mapSize.set(gn().mapSize||512,gn().mapSize||512);const e=t.shadow.camera;e.left=-42,e.right=42,e.top=42,e.bottom=-42,e.near=10,e.far=220,t.shadow.bias=-4e-4,i.add(t,t.target);const n=[],s=[],r=[],a=new le;i.add(a);const o=new Pn(He*2,He*2,120,120);o.rotateX(-Math.PI/2);const l=o.attributes.position,c=new Float32Array(l.count*3);for(let L=0;L<l.count;L++){const O=l.getX(L),j=l.getZ(L),it=ke(O,j);l.setY(L,it);const at=Io(O*.09,j*.09,2),wt=new te(it>6?9077880:it>3?6982218:5012798).multiplyScalar(.75+at*.5);c[L*3]=wt.r,c[L*3+1]=wt.g,c[L*3+2]=wt.b}o.setAttribute("color",new Qe(c,3)),o.computeVertexNormals();const h=new se({map:Ze("grass",60,60),vertexColors:!0,roughness:1}),u=new At(o,h);u.receiveShadow=!0,i.add(u);const p=new At(new Pn(900,900),new se({map:Ze("water",100,100),color:5941448,roughness:.3,metalness:.3}));p.rotation.x=-Math.PI/2,p.position.y=-3,i.add(p);for(let L=0;L<70;L++){const O=L/70*6.283,j=He+3+Math.random()*4,it=5+Math.random()*8,at=new At(new Js(it,0),ze("rock",2,2,10130576));at.position.set(Math.cos(O)*j,it*.35-1,Math.sin(O)*j),at.rotation.set(Math.random()*3,Math.random()*3,0),at.castShadow=!0,i.add(at)}const m=(L,O,j,it,at,wt)=>{const _t=new At(new Pn(j,it),new se({map:Ze(at,j/wt,it/wt),roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));_t.rotation.x=-Math.PI/2,_t.position.set(L,ke(L,O)+.03,O),_t.receiveShadow=!0,i.add(_t)};m(0,0,24,24,"concrete",6),m(0,-36,34,44,"concrete",6),m(55,0,44,52,"asphalt",6),m(0,22,6,40,"asphalt",6),m(28,0,40,6,"asphalt",6);const _=(L,O=!0,j=!0)=>{if(L.castShadow=j,L.receiveShadow=!0,i.add(L),O){L.updateMatrixWorld();const it=new Fi().setFromObject(L);n.push({x0:it.min.x,x1:it.max.x,z0:it.min.z,z1:it.max.z,y0:it.min.y,y1:it.max.y})}return L},g=(L,O,j,it,at,wt,_t,bt=0,Ht=!0)=>{const z=new At(new zt(it,at,wt),_t);return z.position.set(L,O+at/2,j),z.rotation.y=bt,_(z,Ht)},f=ze("concrete",1,1);for(const[L,O]of[[-7,-4],[7,-4],[-8,6],[8,7]])g(L,0,O,3,1,.6,f,.2*L);for(const[L,O,j]of[[-4,8,2286847],[4,8,16756782]]){g(L,0,O,.5,2.8,.5,ze("metal",1,1),0);const it=new At(new zt(.5,.15,.5),new fe({color:j}));it.position.set(L,2.9,O),i.add(it)}const d=-62;g(0,0,-24,34,1.1,.8,f);for(const L of[-12,-4,4,12])g(L,0,-22,.4,2.2,3.2,f);g(0,0,d-20,60,9,1.4,ze("concrete",8,2,6975616));for(const L of[-12,-4,4,12])for(const[O,j]of[[-14,"pop"],[-26,"dummy"],[-38,"pop"],[-52,"dummy"]])dt(j,L+(Math.random()-.5)*1.2,-24+O,0);const y=(L,O)=>{dt("rail",O,L,0)};y(-30,-8),y(-44,8),ze("container",1,1);const M=ze("metal",4,3,9082536),w=[12083230,2779816,3836490,11022378,13148202],D=(L,O,j,it=0,at=0)=>{const wt=new se({map:Ze("container",2,1),color:w[at%5],roughness:.7,metalness:.2}),_t=new At(new zt(6.1,2.6,2.4),wt);_t.position.set(L,it*2.6+1.3,O),_t.rotation.y=j,_(_t)};[[38,-14,0,0,0],[38,-14,0,1,1],[46,-18,1.57,0,2],[60,-16,0,0,3],[66,8,1.57,0,4],[66,8,1.57,1,0],[42,20,.3,0,1],[74,-4,0,0,2]].forEach(L=>D(L[0],L[1],L[2],L[3],L[4]));const A=54,R=24,k=22,v=14,b=6,X=(L,O,j,it)=>g(L,0,O,j,b,it,M);X(A,R-v/2,k,.5),X(A-k/2,R,.5,v),X(A+k/2,R,.5,v),X(A-7,R+v/2,8,.5),X(A+7,R+v/2,8,.5),g(A,4.2,R+v/2,6,1.8,.5,M),g(A,b,R,k+1,.4,v+1,ze("metal",6,4,5924472));for(const[L,O]of[[-6,0],[4,-2],[8,2]])g(A+L,0,R+O,2,1.4,2,ze("crate",1,1));const q=-58,rt=12,U=ke(q,rt)+.2;for(const[L,O]of[[-2.5,-2.5],[2.5,-2.5],[-2.5,2.5],[2.5,2.5]])g(q+L,U,rt+O,.4,7,.4,ze("metal",1,3));g(q,U+7,rt,6.5,.3,6.5,ze("metal",2,2));for(const[L,O,j,it]of[[0,-3.1,6.5,.2],[0,3.1,6.5,.2],[-3.1,0,.2,6.5]])g(q+L,U+7.3,rt+O,j,1,it,ze("metal",2,1,8029848));{const L=U+7.3;for(let O=0;O<40;O++){const j=q+3.5+O*.5,it=L-.42*(O+1),at=ke(j,rt);if(it<=at+.45){g(j,at-1,rt,.5,Math.max(.2,it-at+1),1.8,ze("metal",1,1,6977162));break}g(j,at-1,rt,.5,it-at+1,1.8,ze("metal",1,1,6977162))}}const G=ze("crate",1,1,6965802),K=new se({map:Ze("grass",2,2),color:2910772,roughness:1});let et=Math.floor(70*gn().props),Z=0;for(;et>0&&Z++<600;){const L=(Math.random()*2-1)*(He-6),O=(Math.random()*2-1)*(He-6);if(Math.hypot(L,O)<20||L>25&&L<90&&Math.abs(O)<40||Math.abs(L)<40&&O<-20&&O>-88||Math.hypot(L+58,O-12)<12)continue;et--;const j=new le,it=3+Math.random()*3,at=new At(new Se(.2,.3,it,7),G);at.position.y=it/2,at.castShadow=!0,j.add(at);for(let wt=0;wt<3;wt++){const _t=new At(new ns(2.2-wt*.5,2.6,8),K);_t.position.y=it+wt*1.4-.6,_t.castShadow=!0,j.add(_t)}j.position.set(L,ke(L,O),O),i.add(j),n.push({x0:L-.4,x1:L+.4,z0:O-.4,z1:O+.4,y0:0,y1:99})}for(let L=0;L<22*gn().props;L++){const O=(Math.random()*2-1)*(He-8),j=(Math.random()*2-1)*(He-8);if(Math.hypot(O,j)<18)continue;const it=.8+Math.random()*1.6,at=new At(new Js(it,0),ze("rock",1,1));at.position.set(O,ke(O,j)+it*.3,j),at.castShadow=!0,i.add(at),n.push({x0:O-it*.8,x1:O+it*.8,z0:j-it*.8,z1:j+it*.8,y0:0,y1:ke(O,j)+it*1.1})}for(const[L,O]of[[8,14],[10,15],[-12,20],[36,-4],[34,2]]){const j=new At(new Se(.5,.5,1.1,14),new se({color:11024938,roughness:.5,metalness:.5}));j.position.set(L,ke(L,O)+.55,O),_(j)}const st=L=>{const O=new le,j=new At(new Se(.5,.6,.15,16),new se({color:1713208,metalness:.7,roughness:.4}));j.position.y=.08,O.add(j);const it=new At(new Ln(.5,.03,6,24),new fe({color:L}));return it.rotation.x=Math.PI/2,it.position.y=.17,O.add(it),O},nt=(L,O,j,it)=>{const wt=st(L==="weapon"?16756782:L==="ammo"?16769594:L==="health"?3866490:4889343),_t=new le;if(_t.name="it",L==="weapon"){const bt=hr(it);bt.scale.setScalar(.9),bt.position.y=0,_t.add(bt),_t.position.y=.9}else if(L==="ammo"){const bt=new At(new zt(.5,.3,.3),new se({color:5917226,roughness:.7})),Ht=new At(new zt(.52,.06,.32),new fe({color:16769594}));Ht.position.y=.05,_t.add(bt,Ht),_t.position.y=.7}else if(L==="health"){const bt=new At(new zt(.5,.36,.34),new se({color:15922682})),Ht=new At(new zt(.34,.1,.36),new fe({color:16726602})),z=new At(new zt(.1,.34,.36),new fe({color:16726602}));_t.add(bt,Ht,z),_t.position.y=.75}else{const bt=new At(new zt(.46,.5,.2),new se({color:2775720,metalness:.5,roughness:.4,emissive:666218}));_t.add(bt),_t.position.y=.8}wt.add(_t),wt.position.set(O,ke(O,j),j),i.add(wt),r.push({kind:L,w:it,g:wt,x:O,z:j,taken:0})};Qs.forEach((L,O)=>{L!=="pistol"&&nt("weapon",-8+O*4.5,12,L)}),nt("weapon",0,-18,"rifle"),nt("weapon",46,10,"shotgun"),nt("weapon",q+3,rt+3,"sniper"),nt("weapon",54,24,"smg");for(const[L,O]of[[-3,4],[3,4],[30,6],[-40,14],[-10,-26],[10,-26],[50,22],[58,28]])nt("ammo",L,O);for(const[L,O]of[[-6,-2],[32,-8],[-52,8],[56,22],[0,-30]])nt("health",L,O);for(const[L,O]of[[6,-2],[35,8],[-56,16],[50,26],[0,-34]])nt("armor",L,O);for(const[L,O]of[[20,-26],[-26,-10],[70,24]])dt("turret",L,O,0);function dt(L,O,j,it){const at=new le,wt=ke(O,j);at.position.set(O,wt,j);const _t=new se({color:14169130,roughness:.6}),bt=new se({color:15921906,roughness:.6}),Ht=new se({color:2765120,metalness:.5,roughness:.5});let z=60,_e=new P(0,1.62,0),Nt=.38,Ft=.2,Rt=10;if(L==="dummy"){const Xt=new At(new Rn(.28,.7,6,12),_t);Xt.position.y=1;const Dt=new At(new De(.2,14,10),bt);Dt.position.y=1.62;const S=new At(new Se(.04,.04,.6,6),Ht);S.position.y=.3;const x=new At(new Se(.4,.45,.1,14),Ht);x.position.y=.05,[Xt,Dt,S,x].forEach(ct=>{ct.castShadow=!0,at.add(ct)});const B=new At(new Ln(.22,.03,6,16),new fe({color:16777215}));B.position.set(0,1.05,.28),at.add(B)}if(L==="pop"||L==="rail"){z=40,_e.set(0,1.45,0),Nt=.45,Ft=.16;const Xt=new At(new zt(.9,1.5,.08),bt);Xt.position.y=.95,Xt.castShadow=!0,at.add(Xt);for(let x=0;x<4;x++){const B=new At(new js(.4-x*.1,20),x%2?bt:_t);B.position.set(0,1,.045+x*.002),at.add(B)}const Dt=new At(new js(.1,14),new fe({color:16756782}));Dt.position.set(0,1.45,.06),at.add(Dt);const S=new At(new Se(.05,.05,.4,6),Ht);S.position.y=.2,at.add(S),Rt=L==="rail"?20:10}if(L==="turret"){z=150,_e.set(0,1.5,0),Nt=.6,Ft=.25,Rt=40;const Xt=new At(new Se(.5,.7,.9,10),Ht);Xt.position.y=.45;const Dt=new At(new De(.42,16,12),new se({color:4872304,metalness:.7,roughness:.3}));Dt.position.y=1.25;const S=new At(new Se(.07,.07,.9,8),Ht);S.rotation.x=Math.PI/2,S.position.set(0,1.25,.6);const x=new At(new De(.1,10,8),new fe({color:16726602}));x.position.set(0,1.35,.38),[Xt,Dt,S,x].forEach(B=>{B.castShadow=!0,at.add(B)}),at.userData.pivot=Dt}i.add(at),s.push({kind:L,g:at,hp:z,max:z,head:_e,r:Nt,hr:Ft,alive:!0,respawn:0,base:at.position.clone(),ph:Math.random()*6,down:0,pts:Rt,nextShot:2+Math.random()*2,lane:it})}return{scene:i,boxes:n,tg:s,picks:r,sun:t,dyn:a,zones:[{n:"Spawn Plaza",x:0,z:0,r:16},{n:"Firing Range",x:0,z:-45,r:26},{n:"Warehouse Yard",x:55,z:10,r:30},{n:"Sniper Hill",x:-58,z:12,r:20}]}}function mc(){return new Promise(i=>{pc();const t=po,e=re,n=t.scene;t.tg.forEach(T=>{T.alive=!0,T.hp=T.max,T.g.visible=!0,T.g.position.copy(T.base),T.down=0}),t.picks.forEach(T=>{T.taken=0,T.g.visible=!0});const s=new Fe(62,innerWidth/innerHeight,.08,2500),r=()=>{s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix()};addEventListener("resize",r),n.add(s);const a=new No(e.loadout);n.add(a.root);const o={pos:new P(0,ke(0,6),6),vel:new P,yaw:0,pitch:.12,face:0,grounded:!0,crouch:!1,hp:100,armor:0,kills:0,heads:0,shots:0,hits:0,t:0,xp:0,aim:!1,fire:!1,sprint:!1,slot:2,recoilKick:0,spread:0,reloadT:0,reloadN:0,swapT:0,fireCd:0,step:0,hurt:0,dead:0,loot:0,visited:new Set,landT:0,shootAnim:0,paused:!1,over:!1},l=[{id:null,mag:0,res:0},{id:null,mag:0,res:0},{id:"pistol",mag:12,res:36},{id:"knife",mag:0,res:0}],c={},h=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||"ontouchstart"in window&&innerWidth<1100,u=Ge(`<div class="scr" id="hud" style="pointer-events:none">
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
      <div id="tcn" style="display:none"></div></div>`);os().appendChild(u);const p=Ge(`<style>.xl{position:absolute;background:#fff;box-shadow:0 0 3px #000}.hb{height:12px;border-radius:7px;background:#0009;border:2px solid #ffffff44;overflow:hidden}.hb i{display:block;height:100%;width:100%;transition:width .15s}.sk{background:#0a1430cc;border:2px solid #ffffff33;border-radius:8px;padding:3px 9px;font-size:12px;min-width:34px;text-align:center}.sk.sel{border-color:#ffb02e;color:#ffb02e}
      .tb{position:absolute;pointer-events:auto;border-radius:50%;background:#0a143099;border:3px solid #ffffff55;display:flex;align-items:center;justify-content:center;font-family:Lilita;font-size:15px;color:#fff;touch-action:none}.tb:active{background:#22e4ff88}</style>`);document.head.appendChild(p),lr(u),kt.playMusic("none");const m=Ge(`<div class="modal"><div class="mbox panel"><h3 class="hd">Paused</h3><span class="lbl">MOUSE / CAMERA SENSITIVITY</span><input type="range" id="psm" min="0.3" max="2.5" step="0.1" value="${ie.mouse}"><span class="lbl">MOBILE CONTROL SENSITIVITY</span><input type="range" id="pst" min="0.3" max="2.5" step="0.1" value="${ie.touch}"><span class="lbl">MASTER VOLUME</span><input type="range" id="pvm" min="0" max="1" step="0.05" value="${ie.master}"><span class="lbl">EFFECTS</span><input type="range" id="pvs" min="0" max="1" step="0.05" value="${ie.sfx}"><div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end"><button class="btn gh" id="pEx">Exit to lobby</button><button class="btn am" id="pRe">Resume</button></div></div></div>`);u.appendChild(m),m.style.pointerEvents="auto",Gt("psm").oninput=T=>{ie.mouse=+T.target.value,si()},Gt("pst").oninput=T=>{ie.touch=+T.target.value,si()},Gt("pvm").oninput=T=>{ie.master=+T.target.value,kt.setVol("master",ie.master),si()},Gt("pvs").oninput=T=>{ie.sfx=+T.target.value,kt.setVol("sfx",ie.sfx),si()};const _=T=>{o.over||(o.paused=T,m.classList.toggle("on",T),T&&document.pointerLockElement&&document.exitPointerLock())};Gt("pRe").onclick=()=>{_(!1),R()},Gt("pEx").onclick=()=>qt();const g=T=>{if(!o.over){if(c[T.code]=!0,T.code==="Escape"){_(!o.paused);return}o.paused||(T.code==="KeyR"&&st(),T.code==="KeyE"&&dt(),T.code==="Digit1"&&et(0),T.code==="Digit2"&&et(1),T.code==="Digit3"&&et(2),T.code==="Digit4"&&et(3),T.code==="Space"&&nt(),(T.code==="KeyC"||T.code==="ControlLeft")&&(o.crouch=!o.crouch),T.code==="KeyM"&&kt.setVol("master",kt.vol.master>0?0:ie.master))}},f=T=>{c[T.code]=!1},d=T=>{o.paused||o.over||document.pointerLockElement===Bs&&k(T.movementX*.0022*ie.mouse,T.movementY*.0022*ie.mouse)},y=T=>{if(!(o.paused||o.over||h)){if(document.pointerLockElement!==Bs){R();return}T.button===0&&(o.fire=!0),T.button===2&&(o.aim=!0)}},M=T=>{T.button===0&&(o.fire=!1),T.button===2&&(o.aim=!1)},w=T=>{o.paused||o.over||et((o.slot+(T.deltaY>0?1:3))%4)},D=T=>T.preventDefault(),A=()=>{!document.pointerLockElement&&!o.paused&&!o.over&&!h&&_(!0)};addEventListener("keydown",g),addEventListener("keyup",f),addEventListener("mousemove",d),addEventListener("mousedown",y),addEventListener("mouseup",M),addEventListener("wheel",w),addEventListener("contextmenu",D),document.addEventListener("pointerlockchange",A);function R(){if(!h)try{Bs.requestPointerLock()?.catch?.(()=>0)}catch{}}function k(T,C){o.yaw-=T,o.pitch=Math.max(-.9,Math.min(1.1,o.pitch+C))}let v={x:0,y:0,id:-1,ox:0,oy:0},b=-1,X=0,q=0;if(h){const T=ie.layout==="left",C=(ot,Lt,Ut,Kt,ae,ue)=>{const de=Ge(`<div class="tb" style="${T?"left":"right"}:${Lt}px;bottom:${Ut}px;width:${Kt}px;height:${Kt}px">${ot}</div>`);return de.addEventListener("pointerdown",ve=>{ve.stopPropagation(),ae()}),ue&&(de.addEventListener("pointerup",ue),de.addEventListener("pointercancel",ue),de.addEventListener("pointerleave",ue)),u.appendChild(de),de};C("FIRE",24,70,86,()=>o.fire=!0,()=>o.fire=!1),C("JUMP",120,40,62,()=>nt()),C("CROUCH",120,114,58,()=>o.crouch=!o.crouch),C("RELOAD",24,170,56,()=>st()),C("USE",90,186,50,()=>dt()),C("AIM",30,236,52,()=>o.aim=!o.aim),C("SWAP",150,180,52,()=>et(o.slot===2||o.slot+1>3?0:o.slot+1)),Gt("pbtn").style.display="flex",Gt("pbtn").onclick=()=>_(!0);const H=Ge(`<div style="position:absolute;left:${T?"auto":"0"};right:${T?"0":"auto"};bottom:0;width:46vw;height:56vh;pointer-events:auto;touch-action:none"></div>`),tt=Ge('<div style="position:absolute;width:110px;height:110px;border-radius:50%;border:3px solid #ffffff55;background:#ffffff14;display:none"><i style="position:absolute;left:35px;top:35px;width:40px;height:40px;border-radius:50%;background:#22e4ffcc"></i></div>');u.appendChild(H),H.appendChild(tt),H.addEventListener("pointerdown",ot=>{v.id=ot.pointerId;const Lt=H.getBoundingClientRect();v.ox=ot.clientX,v.oy=ot.clientY,tt.style.display="block",tt.style.left=ot.clientX-Lt.left-55+"px",tt.style.top=ot.clientY-Lt.top-55+"px",H.setPointerCapture(ot.pointerId)}),H.addEventListener("pointermove",ot=>{if(ot.pointerId!==v.id)return;let Lt=(ot.clientX-v.ox)/50,Ut=(ot.clientY-v.oy)/50;const Kt=Math.hypot(Lt,Ut);Kt>1&&(Lt/=Kt,Ut/=Kt),v.x=Lt,v.y=Ut,tt.firstElementChild.style.transform=`translate(${Lt*30}px,${Ut*30}px)`,o.sprint=Kt>1.25});const ft=ot=>{ot.pointerId===v.id&&(v.id=-1,v.x=v.y=0,tt.style.display="none",o.sprint=!1)};H.addEventListener("pointerup",ft),H.addEventListener("pointercancel",ft);const xt=Ge(`<div style="position:absolute;${T?"left":"right"}:0;top:0;width:55vw;height:70vh;pointer-events:auto;touch-action:none"></div>`);u.insertBefore(xt,u.firstChild),xt.addEventListener("pointerdown",ot=>{b=ot.pointerId,X=ot.clientX,q=ot.clientY,xt.setPointerCapture(ot.pointerId)}),xt.addEventListener("pointermove",ot=>{ot.pointerId===b&&(k((ot.clientX-X)*.0055*ie.touch,(ot.clientY-q)*.0055*ie.touch),X=ot.clientX,q=ot.clientY)}),xt.addEventListener("pointerup",()=>b=-1)}else{const T=Ge('<div style="position:absolute;left:50%;bottom:12px;transform:translateX(-50%);font-size:11px;letter-spacing:.12em;color:#9fb4d4;text-shadow:0 1px 4px #000;white-space:nowrap">WASD MOVE  -  SHIFT SPRINT  -  C CROUCH  -  SPACE JUMP  -  LMB FIRE  -  RMB AIM  -  R RELOAD  -  E USE  -  1-4 WEAPONS  -  ESC PAUSE</div>');u.appendChild(T)}const rt=()=>l[o.slot];function U(){const T=rt();return T.id&&T.id!=="knife"?Ti[T.id]:null}function G(){const T=rt();a.setWeapon(T.id==="knife"?K():T.id?hr(T.id):null)}function K(){const T=new le,C=new At(new zt(.03,.04,.26),new se({color:13620962,metalness:.9,roughness:.2}));C.position.z=-.2;const H=new At(new zt(.04,.05,.12),new se({color:1711656}));return T.add(C,H),T}function et(T){if(T===o.slot||!l[T].id){l[T].id||Z("Slot "+(T+1)+" is empty");return}o.slot=T,o.reloadT=0,o.swapT=.35,G(),kt.reload(0),Vt()}function Z(T){const C=Gt("nf"),H=document.createElement("div");for(H.textContent=T,H.style.cssText="background:#0a1430cc;border-left:4px solid #22e4ff;padding:4px 10px;margin-bottom:4px;border-radius:6px",C.appendChild(H),setTimeout(()=>H.remove(),3500);C.children.length>5;)C.firstChild.remove()}function st(){const T=rt(),C=U();!C||o.reloadT>0||T.mag>=C.mag||T.res<=0||(o.reloadT=C.reload,o.reloadN=0,kt.reload(0))}function nt(){o.grounded&&!o.dead&&(o.vel.y=6.4,o.grounded=!1,kt.jump())}function dt(){const T=pt();T&&L(T)}function pt(){let T=null,C=2.6;for(const H of t.picks){if(H.taken>0)continue;const tt=Math.hypot(H.x-o.pos.x,H.z-o.pos.z);tt<C&&(C=tt,T=H)}return T}function L(T){if(T.kind==="weapon"){const C=T.w,H=Ti[C];let tt=l.findIndex((ft,xt)=>xt<2&&ft.id===C);tt>=0?(l[tt].res+=H.mag*2,Z("Ammo: "+H.name)):(tt=l[0].id?l[1].id?o.slot<2?o.slot:0:1:0,l[tt]={id:C,mag:H.mag,res:H.mag*2},o.slot=tt,G(),Z("Picked up "+H.name))}else if(T.kind==="ammo")l.forEach(C=>{C.id&&C.id!=="knife"&&(C.res+=Ti[C.id].mag)}),Z("Ammo restocked");else if(T.kind==="health"){if(o.hp>=100){Z("Health is full");return}o.hp=Math.min(100,o.hp+50),Z("+50 health")}else{if(o.armor>=100){Z("Armor is full");return}o.armor=Math.min(100,o.armor+50),Z("+50 armor")}T.taken=18,T.g.visible=!1,kt.pickup(),o.loot++,Us("loot3"),Vt()}function O(T){if(o.dead||o.over)return;const C=Math.min(o.armor,T*.6);o.armor-=C,o.hp-=T-C,o.hurt=.5,Gt("dmg").style.opacity="1",setTimeout(()=>Gt("dmg").style.opacity="0",160),o.hp<=0&&(o.hp=0,o.dead=3,Gt("dead").style.display="flex",o.fire=!1),Vt()}new Gm;const j=new P;function it(T,C,H,tt){let ft=0,xt=tt;const ot=[T.x,T.y,T.z],Lt=[C.x,C.y,C.z],Ut=[H.x0,H.y0,H.z0],Kt=[H.x1,H.y1,H.z1];for(let ae=0;ae<3;ae++)if(Math.abs(Lt[ae])<1e-8){if(ot[ae]<Ut[ae]||ot[ae]>Kt[ae])return 1/0}else{let ue=(Ut[ae]-ot[ae])/Lt[ae],de=(Kt[ae]-ot[ae])/Lt[ae];if(ue>de){const ve=ue;ue=de,de=ve}if(ft=Math.max(ft,ue),xt=Math.min(xt,de),ft>xt)return 1/0}return ft}function at(T,C,H,tt){const ft=j.copy(T).sub(H),xt=ft.dot(C),ot=ft.dot(ft)-tt*tt,Lt=xt*xt-ot;if(Lt<0)return 1/0;const Ut=-xt-Math.sqrt(Lt);return Ut>0?Ut:1/0}function wt(T,C,H,tt=!1){let ft=H,xt="none",ot=null,Lt=!1;for(const Ut of t.boxes){const Kt=it(T,C,Ut,ft);Kt<ft&&(ft=Kt,xt="world")}for(let Ut=.5;Ut<ft;Ut+=.5){const Kt=T.x+C.x*Ut,ae=T.y+C.y*Ut,ue=T.z+C.z*Ut;if(ae<ke(Kt,ue)){ft=Ut,xt="world";break}}if(!tt)for(const Ut of t.tg){if(!Ut.alive||Ut.down>0)continue;const Kt=Ut.g.position,ae=new P(Kt.x,Kt.y+Ut.head.y,Kt.z),ue=new P(Kt.x,Kt.y+(Ut.kind==="turret"?1:(Ut.kind==="dummy",.95)),Kt.z),de=at(T,C,ae,Ut.hr);if(de<ft){ft=de,xt="tgt",ot=Ut,Lt=!0;continue}for(let ve=0;ve<4;ve++){const xn=new P(ue.x,Kt.y+.45+ve*.38,ue.z),Un=at(T,C,xn,Ut.r);Un<ft&&(ft=Un,xt="tgt",ot=Ut,Lt=!1)}}return{t:ft,kind:xt,tgt:ot,head:Lt}}const _t=[],bt=[],Ht=new fe({color:16771496,transparent:!0,opacity:.9}),z=new zt(.04,.04,.04),_e=new fe({color:16765040});function Nt(T,C,H=16771496,tt=.012){const ft=C.clone().sub(T),xt=ft.length(),ot=new At(new Se(tt,tt,xt,5),H===16771496?Ht:new fe({color:H,transparent:!0,opacity:.9}));ot.position.copy(T).addScaledVector(ft,.5),ot.quaternion.setFromUnitVectors(new P(0,1,0),ft.normalize()),n.add(ot),_t.push({m:ot,l:.07})}function Ft(T,C,H=16765040){for(let tt=0;tt<C;tt++){const ft=new At(z,H===16765040?_e:new fe({color:H}));ft.position.copy(T),n.add(ft),bt.push({m:ft,v:new P((Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4),l:.4})}}const Rt=new Fs(16762992,0,12);n.add(Rt);let Xt=0;function Dt(T){const C=a.weapon?.getObjectByName("muzzle");return C?C.getWorldPosition(T):T.copy(o.pos).add(new P(0,1.4,0)),T}function S(T,C,H){const tt=H?C*2:C;T.hp-=tt,o.hits++,x(H,tt,T.hp<=0),kt.hit(H),T.kind!=="turret"&&(T.g.rotation.x=-.15,setTimeout(()=>T.g.rotation.x=0,90)),T.hp<=0&&(T.alive=!1,T.respawn=T.kind==="turret"?14:8,o.kills++,H&&o.heads++,o.xp+=T.pts+(H?5:0),Us("kills10"),H&&Us("head3"),Z((H?"Headshot! ":"Target down. ")+"+"+(T.pts+(H?5:0))+" XP"),Ft(T.g.position.clone().add(new P(0,1,0)),14,T.kind==="turret"?16738858:16777215),T.kind==="turret"&&kt.explode(),T.down=1,Vt())}function x(T,C,H){const tt=Gt("hm");tt.style.opacity="1",tt.style.borderColor=H?"#ff4a5a":T?"#ffb02e":"#fff",setTimeout(()=>tt.style.opacity="0",110);const ft=Gt("dn");ft.textContent=String(Math.round(C)),ft.style.color=T?"#ffb02e":"#fff",ft.style.opacity="1",ft.style.transform="translate(-50%,0)",setTimeout(()=>{ft.style.opacity="0"},380)}const B=new P,ct=new P,lt=new P;function ut(T){const C=rt(),H=U();if(o.fireCd>0||o.reloadT>0||o.swapT>0||o.dead)return;if(C.id==="knife"){o.fireCd=.55,a.shoot(),o.shootAnim=.3,kt.jump(),ct.set(-Math.sin(o.yaw),0,-Math.cos(o.yaw));for(const xt of t.tg){if(!xt.alive||xt.down>0)continue;const ot=xt.g.position.x-o.pos.x,Lt=xt.g.position.z-o.pos.z;if(Math.hypot(ot,Lt)<2.2&&ot*ct.x+Lt*ct.z>.5){S(xt,40,!1);break}}return}if(!H)return;if(C.mag<=0){kt.empty(),o.fireCd=.25,C.res>0&&st();return}C.mag--,o.fireCd=1/H.rate,o.shots++,o.shootAnim=.25,a.shoot(),kt.shot(H.sound),Xt=.05,o.recoilKick+=H.recoil*.006*(o.aim?.6:1),o.spread=Math.min(.06,o.spread+H.spread*.4);const tt=H.spread*(o.aim?.45:1)*(o.crouch?.7:1)*(1+Math.min(1,Math.hypot(o.vel.x,o.vel.z)/6)*1.2)+o.spread*.4;s.getWorldPosition(B);const ft=new P;s.getWorldDirection(ft),Dt(lt);for(let xt=0;xt<H.pellets;xt++){const ot=ft.clone();ot.x+=(Math.random()-.5)*2*tt,ot.y+=(Math.random()-.5)*2*tt,ot.z+=(Math.random()-.5)*2*tt,ot.normalize();const Lt=wt(B.clone().addScaledVector(ot,.6),ot,H.range),Ut=B.clone().addScaledVector(ot,Lt.t+.6);Nt(lt,Ut),Lt.kind==="tgt"&&Lt.tgt?(S(Lt.tgt,H.dmg*Math.max(.4,1-Lt.t/H.range*.5),Lt.head),Ft(Ut,4,16743002)):Lt.kind==="world"&&Ft(Ut,5)}C.mag===0&&C.res>0&&setTimeout(()=>st(),250),Vt()}function It(T,C,H,tt){let ft=ke(T,C);for(const xt of t.boxes)xt.y1>50||T>xt.x0-tt*.5&&T<xt.x1+tt*.5&&C>xt.z0-tt*.5&&C<xt.z1+tt*.5&&H>=xt.y1-.5&&(ft=Math.max(ft,xt.y1));return ft}function St(T,C){for(let H=0;H<2;H++)for(const tt of t.boxes){if(T.y>=tt.y1-.46||T.y+1.7<=tt.y0)continue;const ft=Math.max(tt.x0,Math.min(T.x,tt.x1)),xt=Math.max(tt.z0,Math.min(T.z,tt.z1)),ot=T.x-ft,Lt=T.z-xt,Ut=ot*ot+Lt*Lt;if(Ut<C*C)if(Ut>1e-8){const Kt=Math.sqrt(Ut),ae=(C-Kt)/Kt;T.x+=ot*ae,T.z+=Lt*ae}else{const Kt=T.x-tt.x0,ae=tt.x1-T.x,ue=T.z-tt.z0,de=tt.z1-T.z,ve=Math.min(Kt,ae,ue,de);ve===Kt?T.x=tt.x0-C:ve===ae?T.x=tt.x1+C:ve===ue?T.z=tt.z0-C:T.z=tt.z1+C}}T.x=Math.max(-He+1,Math.min(He-1,T.x)),T.z=Math.max(-He+1,Math.min(He-1,T.z))}let Tt=!1,Ot=0;const Yt=new P;function N(T){if(o.dead>0){o.dead-=T,o.dead<=0&&(o.hp=100,o.armor=0,o.pos.set(0,ke(0,6),6),o.vel.set(0,0,0),Gt("dead").style.display="none",Vt());return}let C=0,H=0;(c.KeyW||c.ArrowUp)&&(H+=1),(c.KeyS||c.ArrowDown)&&(H-=1),(c.KeyD||c.ArrowRight)&&(C+=1),(c.KeyA||c.ArrowLeft)&&(C-=1),v.id>=0&&(C+=v.x,H-=v.y);const tt=Math.hypot(C,H);tt>1&&(C/=tt,H/=tt);const ft=(c.ShiftLeft||c.ShiftRight||o.sprint)&&H>.3&&!o.aim&&!o.crouch&&o.reloadT<=0,xt=o.crouch?2.3:ft?8.2:o.aim?3:5.4,ot=Math.sin(o.yaw),Lt=Math.cos(o.yaw);Yt.set((-ot*H+Lt*C)*xt,0,(-Lt*H-ot*C)*xt);const Ut=o.grounded?14:4;o.vel.x+=(Yt.x-o.vel.x)*Math.min(1,Ut*T),o.vel.z+=(Yt.z-o.vel.z)*Math.min(1,Ut*T),o.vel.y-=18*T,o.pos.x+=o.vel.x*T,o.pos.z+=o.vel.z*T,o.pos.y+=o.vel.y*T,St(o.pos,.42);const Kt=It(o.pos.x,o.pos.z,o.pos.y+.46,.42),ae=o.grounded;o.pos.y<=Kt+.001&&o.vel.y<=0?(!ae&&o.vel.y<-4&&(kt.land(),o.landT=.25),o.pos.y=Kt,o.vel.y=0,o.grounded=!0):o.pos.y>Kt+.15?o.grounded=!1:o.grounded&&o.vel.y<=0&&(o.pos.y+=(Kt-o.pos.y)*Math.min(1,14*T)),Tt=tt>.1,Ot=Math.hypot(o.vel.x,o.vel.z),Tt&&o.grounded&&(o.step+=Ot*T,o.step>(ft?2.2:1.8)&&(o.step=0,kt.step(Ot)));const ue=o.aim||o.fire||o.shootAnim>0||!Tt?o.yaw+Math.PI:Math.atan2(o.vel.x,o.vel.z);if(Tt||o.aim||o.fire){let de=ue-o.face;de=Math.atan2(Math.sin(de),Math.cos(de)),o.face+=de*Math.min(1,12*T)}o.t+=T,a.aiming=o.aim||o.fire,a._sp=ft,o.sprint=!!ft&&(c.ShiftLeft||c.ShiftRight||o.sprint)}function Q(T){const C=U(),H=o.aim&&C?C.zoom:1;s.fov+=(62/H-s.fov)*Math.min(1,T*12),s.updateProjectionMatrix();const tt=o.pos.clone();tt.y+=o.crouch?1.15:1.58;const ft=o.aim?C&&C.id==="sniper"?.6:1.9:3.4,xt=o.aim?.45:.6,ot=.1,Lt=Math.cos(o.pitch),Ut=Math.sin(o.yaw)*Lt,Kt=Math.cos(o.yaw)*Lt,ae=Math.sin(o.pitch),ue=Math.cos(o.yaw),de=-Math.sin(o.yaw);let ve=new P(tt.x+Ut*ft+ue*xt,tt.y+ae*ft+ot,tt.z+Kt*ft+de*xt);const xn=ve.clone().sub(tt),Un=xn.length();xn.normalize();let Gi=Un;for(const F of t.boxes){const V=it(tt,xn,F,Un);V<Gi&&(Gi=Math.max(.4,V-.25))}ve=tt.clone().addScaledVector(xn,Gi);const as=ke(ve.x,ve.z)+.3;ve.y<as&&(ve.y=as),s.position.lerp(ve,Math.min(1,T*20));const ur=new P(tt.x-Ut*20+ue*xt,tt.y-ae*20,tt.z-Kt*20+de*xt);s.lookAt(ur),Gt("sc").style.display=o.aim&&C&&C.id==="sniper"?"block":"none",Gt("xh").style.opacity=o.aim&&C&&C.id==="sniper"?"0":"1";const E=6+o.spread*220+Math.min(10,Ot*1.2);document.querySelectorAll(".xl").forEach((F,V)=>{const $=F.style;V===0&&($.left=-(E+8)+"px"),V===1&&($.left=E-1+"px"),V===2&&($.top=-(E+8)+"px"),V===3&&($.top=E-1+"px")})}function J(T){for(const C of t.tg){if(!C.alive){C.down>0&&(C.down-=T*2,C.g.rotation.x=-Math.min(1.5,(1-C.down)*1.5*2),C.down<=0&&(C.g.visible=!1)),C.respawn-=T,C.respawn<=0&&(C.alive=!0,C.hp=C.max,C.g.visible=!0,C.g.rotation.x=0,C.g.position.copy(C.base),C.down=0);continue}if(C.ph+=T,C.kind==="rail"&&(C.g.position.x=C.base.x+Math.sin(C.ph*.9)*8),C.kind==="pop"){const H=Math.sin(C.ph*.5+C.base.x)>-.3;C.g.position.y=C.base.y+(H?0:-1.6),H||(C.g.visible=!0)}if(C.kind==="turret"){const H=o.pos.x-C.g.position.x,tt=o.pos.z-C.g.position.z,ft=Math.hypot(H,tt);if(C.g.userData.pivot,ft<38&&!o.dead&&(C.g.rotation.y=Math.atan2(H,tt),C.nextShot-=T,C.nextShot<=0)){C.nextShot=1.6;const xt=new P(C.g.position.x,C.g.position.y+1.3,C.g.position.z),ot=new P(o.pos.x,o.pos.y+1.1,o.pos.z),Lt=ot.clone().sub(xt),Ut=Lt.length();Lt.normalize(),wt(xt,Lt,Ut,!0).kind==="none"&&(Nt(xt,ot.clone().add(new P((Math.random()-.5)*1.5,Math.random()-.5,(Math.random()-.5)*1.5)),16726602,.02),kt.shot("smg"),Math.random()<.55&&O(6))}}}}function ht(T){for(let C=_t.length-1;C>=0;C--){const H=_t[C];H.l-=T,H.l<=0&&(n.remove(H.m),H.m.geometry.dispose(),_t.splice(C,1))}for(let C=bt.length-1;C>=0;C--){const H=bt[C];H.l-=T,H.v.y-=12*T,H.m.position.addScaledVector(H.v,T),H.l<=0&&(n.remove(H.m),bt.splice(C,1))}Xt-=T,Rt.intensity=Xt>0?60:0,Xt>0&&(Dt(lt),Rt.position.copy(lt));for(const C of t.picks)if(C.taken>0)C.taken-=T,C.taken<=0&&(C.g.visible=!0);else{const H=C.g.getObjectByName("it");H&&(H.rotation.y+=T*1.6)}}const gt=Gt("mm"),W=gt.getContext("2d");function Et(){W.clearRect(0,0,160,160),W.save(),W.translate(80,80),W.rotate(o.yaw);const T=80/55;W.fillStyle="#16284a",W.fillRect(-80,-80,160,160),W.strokeStyle="#ffffff22",W.lineWidth=1,W.strokeRect((-He-o.pos.x)*T,(-He-o.pos.z)*T,He*2*T,He*2*T),W.fillStyle="#3a4a3a";for(const C of t.boxes)C.y1>50||W.fillRect((C.x0-o.pos.x)*T,(C.z0-o.pos.z)*T,Math.max(2,(C.x1-C.x0)*T),Math.max(2,(C.z1-C.z0)*T));for(const C of t.tg)C.alive&&(W.fillStyle=C.kind==="turret"?"#ff9a2a":"#ff4a5a",W.beginPath(),W.arc((C.g.position.x-o.pos.x)*T,(C.g.position.z-o.pos.z)*T,2.5,0,6.3),W.fill());for(const C of t.picks)C.taken<=0&&(W.fillStyle=C.kind==="health"?"#3aff7a":C.kind==="armor"?"#4a9aff":"#ffe23a",W.fillRect((C.x-o.pos.x)*T-2,(C.z-o.pos.z)*T-2,4,4));W.restore(),W.fillStyle="#fff",W.beginPath(),W.moveTo(80,72),W.lineTo(86,88),W.lineTo(80,84),W.lineTo(74,88),W.closePath(),W.fill()}function Vt(){Gt("hpn").textContent=String(Math.round(o.hp)),Gt("hpb").style.width=o.hp+"%",Gt("arn").textContent=String(Math.round(o.armor)),Gt("arb").style.width=o.armor+"%";const T=rt(),C=U();Gt("wn").textContent=T.id==="knife"?"Combat Knife":C?C.name:"",Gt("am").textContent=C?T.mag+" / "+T.res:"-",Gt("sl").innerHTML=l.map((tt,ft)=>`<div class="sk ${ft===o.slot?"sel":""}">${ft+1} ${tt.id?tt.id==="knife"?"KNIFE":Ti[tt.id].name.split(" ")[0].toUpperCase():"-"}</div>`).join("");const H=t.tg.filter(tt=>tt.alive&&tt.kind!=="turret").length;Gt("tc").innerHTML=`TARGETS DESTROYED <b style="color:#ffb02e">${o.kills}</b> &nbsp;|&nbsp; TARGETS REMAINING <b style="color:#22e4ff">${H}</b>`}function oe(){const T=(-o.yaw*180/Math.PI%360+360)%360,H=["N","NE","E","SE","S","SW","W","NW"][Math.round(T/45)%8];Gt("cmp").textContent=H+" "+Math.round(T)+"°"}function qt(){if(o.over)return;o.over=!0,mt=!1,_(!1),o.over=!0,document.exitPointerLock?.();const T=o.shots?Math.round(o.hits/o.shots*100):0,C=o.xp+10,H=20+o.kills*5,tt=Uo(C);e.credits+=H,e.kills+=o.kills,e.headshots+=o.heads,e.shots+=o.shots,e.hits+=o.hits,e.matches++,e.history.push({t:Date.now(),mode:"Training",kills:o.kills,place:0,xp:C,time:Math.round(o.t)}),ki();const ft=Ge(`<div class="modal on" style="z-index:50"><div class="mbox panel"><h3 class="hd" style="color:#22e4ff">Session results</h3>
        <div class="row"><div>Mode</div><div>Training</div></div><div class="row"><div>Survival time</div><div>${Math.floor(o.t/60)}:${String(Math.floor(o.t%60)).padStart(2,"0")}</div></div><div class="row"><div>Targets destroyed</div><div>${o.kills}</div></div><div class="row"><div>Headshots</div><div>${o.heads}</div></div><div class="row"><div>Shots fired / accuracy</div><div>${o.shots} / ${T}%</div></div><div class="row"><div>Items collected</div><div>${o.loot}</div></div>
        <div class="row"><div>XP earned</div><div style="color:#ffb02e">+${C}${tt?" (LEVEL UP x"+tt+")":""}</div></div><div class="row"><div>Credits earned</div><div style="color:#ffb02e">+${H}</div></div><div class="row"><div>Placement</div><div>Not ranked in Training</div></div>
        <div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap"><button class="btn gh" id="rSt">View statistics</button><button class="btn" id="rAg">Play again</button><button class="btn am" id="rLb">Return to lobby</button></div></div></div>`);u.appendChild(ft),ft.style.pointerEvents="auto",kt.confirm();const xt=()=>{removeEventListener("keydown",g),removeEventListener("keyup",f),removeEventListener("mousemove",d),removeEventListener("mousedown",y),removeEventListener("mouseup",M),removeEventListener("wheel",w),removeEventListener("contextmenu",D),removeEventListener("resize",r),document.removeEventListener("pointerlockchange",A),p.remove(),n.remove(a.root,s,Rt),_t.forEach(ot=>n.remove(ot.m)),bt.forEach(ot=>n.remove(ot.m))};Gt("rLb").onclick=async()=>{xt(),await is(u,400),u.remove(),i()},Gt("rAg").onclick=async()=>{xt(),await is(u,300),u.remove(),await mc(),i()},Gt("rSt").onclick=()=>{ii("Lifetime: "+e.kills+" targets, "+e.headshots+" headshots, "+(e.shots?Math.round(e.hits/e.shots*100):0)+"% accuracy")}}let mt=!0;const I=new ic;let Mt="";l[2].id="pistol",o.slot=2,G(),Vt(),ii(h?"Left stick moves, right side looks":"Click the screen to capture the mouse"),Z("Training range: shoot targets, pick up loot"),window.__fs={st:o,slots:l,W:t,hurt:O,finish:qt,cam:s,ch:a,castRay:wt,take:L,swap:et};function yt(){if(!mt)return;requestAnimationFrame(yt);const T=Math.min(.05,I.getDelta());if(!o.paused){if(o.fireCd=Math.max(0,o.fireCd-T),o.swapT=Math.max(0,o.swapT-T),o.shootAnim=Math.max(0,o.shootAnim-T),o.landT=Math.max(0,o.landT-T),o.spread=Math.max(0,o.spread-T*.08),o.recoilKick*=Math.pow(.001,T),o.recoilKick>5e-4&&(o.pitch+=o.recoilKick*T*18),o.reloadT>0){const ot=U();if(o.reloadT-=T,ot&&o.reloadN===0&&o.reloadT<ot.reload*.5&&(o.reloadN=1,kt.reload(1)),o.reloadT<=0){const Lt=rt();if(ot){const Ut=ot.mag-Lt.mag,Kt=Math.min(Ut,Lt.res);Lt.mag+=Kt,Lt.res-=Kt}Vt()}}N(T);const C=U();o.fire&&(C?C.auto||o.fireCd<=0:rt().id==="knife")?ut():!o.fire&&C&&C.auto,J(T),ht(T);let H="idle";const tt=a._sp;o.grounded?o.landT>0?H="land":o.reloadT>0?H="reload":o.shootAnim>0?H="shoot":o.crouch?H=Tt?"crouchwalk":"crouch":Tt&&(H=tt?"sprint":Ot>4.8?"run":"walk"):H="jump",o.dead>0&&(H="victory"),a.root.position.copy(o.pos),a.root.rotation.y=o.face,a.update(T,H,H==="walk"||H==="run"||H==="sprint"?Math.max(.6,Ot/5.4):1);const ft=pt(),xt=Gt("pr");ft?(xt.style.display="block",xt.textContent=(h?"USE":"E")+" - "+(ft.kind==="weapon"?"Pick up "+Ti[ft.w].name:ft.kind==="ammo"?"Take ammo":ft.kind==="health"?"Use medkit":"Equip armor plate")):xt.style.display="none";for(const ot of t.zones)Math.hypot(o.pos.x-ot.x,o.pos.z-ot.z)<ot.r&&Mt!==ot.n&&(Mt=ot.n,Gt("zn").textContent=ot.n.toUpperCase(),o.visited.has(ot.n)||(o.visited.add(ot.n),Us("explore2"),Z("Discovered: "+ot.n)));o.hurt>0&&(o.hurt-=T),t.sun.position.set(o.pos.x-60,70,o.pos.z+40),t.sun.target.position.copy(o.pos),t.sun.target.updateMatrixWorld(),Q(T),Et(),oe()}pn.render(n,s)}yt()})}async function d0(){const i=location.search,t=/[?&]fast=/.test(i);/[?&]nointro=/.test(i)||await Xm(),i0();const n=[{label:"Loading game fonts",group:"assets",weight:2,run:async()=>{await Promise.all([document.fonts.load("28px Lilita"),document.fonts.load("800 16px Exo")])}},...o0.map(s=>({label:"Generating texture: "+s,group:"assets",weight:1,run:()=>{uc(s)}})),{label:"Starting audio engine",group:"assets",weight:1,run:()=>{kt.init(),kt.setVol("master",ie.master),kt.setVol("music",ie.music),kt.setVol("sfx",ie.sfx)}},{label:"Connecting to servers",group:"server",weight:2,run:async()=>(await new Promise(s=>setTimeout(s,t?10:500)),"offline")},{label:"Building characters and weapons",group:"battlefield",weight:3,run:()=>{const s=new So,r=new No({outfit:0,helmet:0,back:0,gloves:0,boots:0,accent:0});s.add(r.root),Qs.forEach(a=>s.add(hr(a))),s.add(new Ro(16777215,4473924,1)),pn.compile(s,new Fe)}},{label:"Preparing training battlefield",group:"battlefield",weight:5,run:()=>{pc()}}];for(await Ym(n),await n0();;)await c0(),await mc()}d0().catch(i=>{console.error(i),document.body.insertAdjacentHTML("beforeend",'<pre style="position:fixed;z-index:99;color:#f66;top:0;left:0;padding:10px">'+String(i)+"</pre>")});
